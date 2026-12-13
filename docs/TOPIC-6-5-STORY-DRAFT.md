# Topic 6.5 Story Draft: Economic Imperialism

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**

Drafted 2026-12-13 from the CED source file, for the build Jeff started with "Build 6.5 in BeHistorical
... Run it". The Phase 9 reviewers check this story against the CED source file and the scholarship; the
record of what they found is in `docs/TOPIC-6-5-CLAIM-LEDGER.md`, under "Review findings". Nothing ships
until Jeff says "ship it".

**Taught:** no dates yet. The schedule ends with the Semester 1 Final (18 December 2026) and names no
Unit 6 day; 6.1 to 6.4 have none either. The build adds no schedule entries; the dates are an open item
in the report.

**Branch baseline:** `claude/trusting-hawking-ckrx11` (the branch this session was given) at `fa6c7251`,
which is `main` (Topic 6.4, browser layout fixes). 6.4 is on `main`, so this build starts from it. One
unshipped branch touches Unit 6 lesson data, `claude/practical-hawking-c09li6` (2026-12-09, "Heimler's
History clip on every topic", including `lesson-6-5-economic-imperialism.js`); it is not on `main` and
is reported as an adjacent finding, because this build makes the 6.5 lesson data hand-owned and that
branch's 6.5 hunk will conflict, as its 6.4 hunk already does.

**CED source: `scripts/lib/ced-source/unit-6.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, p. 120 (topic page) and pp. 113 and 114 (Unit at a Glance). This draft quotes that
file and nothing else for what the CED requires. The Unit 6 story map (`docs/UNIT-6-STORY-MAP.md`)
section for 6.5 is a proposal for Jeff; section 8 says where this story follows it.

---

## 1. What the CED requires (p. 120)

- **Learning objective E** (Economics Systems): Explain how various economic factors contributed to the development of the global economy from 1750 to 1900.

Key Concepts, both of them:

- **KC-5.2.I.E**: Industrialized states and businesses within those states practiced economic imperialism primarily in Asia and Latin America.
- **KC-5.1.II.C**: Trade in some commodities was organized in a way that gave merchants and companies based in Europe and the U.S. a distinct economic advantage.

- **Reasoning move:** Causation, the CED's reasoning process for 6.5 (Unit at a Glance, pp. 113 and
  114). The objective asks how **economic factors** contributed to the global economy, so the story is a
  causal chain with economic links in it: **the push** (factories that needed buyers and raw goods,
  merchants who needed something China would buy, banks with money to lend), **the tools** (warships and
  treaties, loans and investment, control of the ships, the credit and the markets where prices were
  set), and **what came next** (countries that kept their own rulers but lost control of their trade, and
  a world economy in which merchants and companies in Europe and the United States kept the advantage).
  The causal question for every case is **Who set the terms, how, and who gained?**
- **Suggested skill:** 4.B, "Explain how a specific historical development or process is situated within
  a broader historical context." (Printed on p. 120 under the label "Sourcing and Situation"; the source
  file's header records why its name is Contextualization.) The deck models the move on the Treaty of
  Nanjing (1842), set inside the bigger story of industrial Britain's search for buyers and the tea,
  silver and opium trade; the Skill Builder asks students to do it on the building of the Buenos Aires
  docks (1887 to 1897), set inside the bigger story of Argentina's export boom and British money looking
  for profit abroad.
- **Thematic focus:** Economics Systems (ECN), as the CED prints it.
- **Illustrative examples (optional):** *Industrialized states practicing economic imperialism:* Britain
  and France expanding their influence in China through the Opium Wars; the construction of the Port of
  Buenos Aires with the support of British firms. *Commodities that contributed to European and American
  economic advantage:* opium produced in the Middle East or South Asia and exported to China; cotton grown
  in South Asia and Egypt and exported to Great Britain and other European countries; palm oil produced in
  sub-Saharan Africa and exported to European countries; copper extracted in Chile. The story uses five of
  the six: both state examples, and opium, cotton and palm oil. **Copper in Chile is left to the teacher
  notes and the deep reading**, because Chile was a leading copper producer through the mid-1800s with Chilean
  and British firms in the mines, and the large American-owned mines came only after 1904 (ledger): it is the CED's own reminder that
  the advantage held in "some commodities", not every one, and it is told that way.
- **Sample activity:** the CED prints none for 6.5.

**Three things in these sentences that are easy to drop.**
1. **"States and businesses."** Economic imperialism was not only governments. The East India Company
   grew the opium and owned the steamship *Nemesis*; private firms (Jardine Matheson, Russell & Company)
   carried the opium; Barings Bank raised the money for the Buenos Aires docks; British companies owned
   most of Argentina's railways; the Royal Niger Company held a charter over the Niger trade. Each case in
   the story names the business as well as the state.
2. **"Primarily in Asia and Latin America."** The word is *primarily*: not only. Egypt and the Ottoman
   lands are the clearest cases outside those two regions, and the story says so. It also says why Asia
   and Latin America: there, large independent states (the Qing Empire, the new republics of Latin
   America from Topic 5.3) still ruled, so industrial powers worked through trade, treaties and loans
   rather than conquest.
3. **"Trade in some commodities."** The Key Concept is about how the *trade was organized* (who owned the
   ships, who lent the money, where the price was set, where the cloth or soap was made), not about who
   grew the crop. West African brokers and Egyptian farmers grew and moved the goods (6.4); the advantage
   lay in the parts of the trade that Europeans and Americans controlled.

## 2. Constraint check (what students already see, and what is out of line)

Read only for contradictions, not as the source of the story. Surfaces read: the lesson data and renderer
config (both written by `scripts/build-unit6.js` from a shared template), the First & 10 entry in
`scripts/lib/f10-content.js`, the deep reading `scripts/lib/deep-reading-content/topic-6-5.js`, the
BeInTheRoom scenario `beintheroom/unit-6/the-customs-house-loan.html`, the map spec in
`scripts/lib/instructional-map-specs.js`, the unit story map, and the 6.4 story, reading and audit (what
students were last taught, and what 6.4 handed forward).

**Consistent with the CED:**
- The lesson data's `collegeBoardKeyConcepts` carries learning objective E and both Key Concepts in the
  CED's wording, with all six illustrative examples (finished from the source file by
  `alignTopicConcepts`).
- 6.4 hands forward: "Selling raw goods and buying finished ones sounds like a fair trade. In Topic 6.5:
  who set the terms?" That sentence is the BeReady bridge, and the reading's title.

**Out of line, each fixed inside this build:**
1. **Templated architecture** (story map conflict 5): targets ("I can use specific evidence from British
   and French pressure on China through the Opium Wars and British investment in the port of Buenos Aires
   to support a defensible historical claim"), criteria, lecture title ("Power, Process, and
   Consequence"), lecture cards ("Case one ... reveals the role of policy, bargaining, and coercion"), map
   key, Primary Source, BeSurreal, Skill Builder and both checkpoints name no content a student could learn
   from. **Fix:** 6.5's lesson data becomes hand-owned, as 6.1's to 6.4's are, and the generator stops
   writing it.
2. **The learning objective is paraphrased** (story map conflict 2): the generator's `lo`, which the
   reading and the lesson print, drops "various". Fixed to the CED's words.
3. **Key Concept paraphrases** (story map conflict 3): the generator's `kc` strings ("Industrialized
   states and businesses practiced economic imperialism in Asia and Latin America"; "Global commodity
   trade was organized to benefit merchants and companies in Europe and the United States") drop
   "primarily", "within those states", "some" and "distinct", and the first lecture card prints one.
   **"Global commodity trade" for "trade in some commodities" changes the claim.** Replaced with the CED
   sentences; the card is rewritten.
4. **The reasoning move and skill on the page.** The reading's badges read "Causation, Continuity and
   Change"; its callouts are labeled Causation, Continuity and Change and Argumentation; Checkpoint 2
   "checks comparison, qualification, and significance"; nothing teaches 4.B. **Fix:** the reading's
   callouts carry Causation and Contextualization; Checkpoint 2 declares Causation; the Skill Builder
   teaches 4.B.
5. **The First & 10** is written above a ninth grader and in exam language ("the CED states", "The exam
   rewards", "earns points", "A top response"). It carries claims to check or narrow: "a massive, illegal
   trade ... addicting hundreds of thousands" (no source for the count), "some twenty thousand chests"
   (sources give 20,283 and 21,306 chests surrendered), "a crushing indemnity" (the treaty's sum is $21
   million, paid over four years), "British policy and the flood of cheap Lancashire textiles reversed the
   relationship" (5.4's story, told there with its debate), "British force increasingly pushed past the
   African middlemen to seize the trade directly", "a relationship so tight ..." (Argentina as near
   colony, which the scholarship disputes). It drifts into material the CED gives no topic here (the
   Ottoman Public Debt Administration as a full case, the 1890s spheres of influence by country, Chilean
   copper "chains" stated as British-run). Rewritten from this story.
6. **The Evidence Lab** carries four author's summaries in the quoted-source plate ("China opened treaty
   ports and paid an indemnity.", "Foreign capital financed major railway expansion."), which the
   Evidence Lab standard forbids, captions that hand students the inference ("which is what makes it the
   clearest case of this topic"), and a photograph titled "Grain silos at Puerto Madero" that shows
   warehouses and hydraulic cranes at Dock 1 (its painted sign reads "DIQUE-1 SECCION-4"). **Fix:**
   documents in their own words (the Treaty of Nanjing, 1842; the 1911 *Encyclopaedia Britannica* on the
   opium trade and on the Buenos Aires docks), the *Nemesis* print (1843), the photograph captioned for
   what it shows, and the map rebuilt.
7. **BeInTheRoom, "The Customs House Loan" (Buenos Aires, 1884):** a British-led syndicate offering a loan
   "in exchange for revenue guarantees and commercial privileges" at a customs house, and choices such as
   "Approve the loan only with labor protections and transparent accounts", are invented; the docks were
   approved by Congress in 1882 and built from 1887 on Hawkshaw's plan with money raised through Barings.
   **Fix:** rebuilt from documented facts (Congress's choice in 1882 between Madero's plan, financed and
   designed in London, and Luis Huergo's plan), with its own reflection question.
8. **The deep reading** ("Control Without a Flag") is checked against this story in Phase 7 and
   rewritten where it disagrees or drifts.
9. **The map** (`topic-6-5.svg`) is checked against this story's places and rebuilt if it lacks them
   (Phase 7).
10. **Title.** The page reads "Economic Imperialism"; the CED adds "from 1750 to 1900" (story map conflict
    4). Kept, as 6.1 to 6.4 kept theirs (call 1).
11. **Leftovers:** `first10.note` and the lesson's other template lines are replaced with the hand-owned
    file; the reading's coach builder line, if present, is removed.

## 3. The ninth-grade story

Topic 6.4 ended with a question: selling raw goods and buying finished ones sounds like a fair trade, so
who set the terms? **Today's question: how did industrial countries and their companies come to control
the trade of places they did not rule, and how did that shape the world economy between 1750 and 1900?**
For every case, ask: **Who set the terms? How? Who gained?**

**I. A trade without a flag.** By the 1800s Britain's factories made more cloth, iron and machines than
people in Britain could buy, and they needed raw materials from abroad (6.4). So industrial countries
wanted three things from the rest of the world: **buyers** for their goods, **cheap raw materials**, and
**places to invest** the money their banks and investors had piled up. Sometimes they took a country and
ruled it as a colony (6.2). But often they did not need to. When an industrial state or its businesses
control another country's trade or money without ruling it, historians call it **economic imperialism**.
The College Board says it happened "primarily in Asia and Latin America", where large independent
states, like China's Qing Empire and the new republics of Latin America, still ruled.

**II. China: tea, silver and opium.** Britain's people drank more and more Chinese tea, and China wanted
few British goods, so British merchants paid for tea with silver. Merchants needed something China would
buy. They found **opium**, a drug made from poppies. The **East India Company** grew opium in Bengal, in
India, and sold it at auction in Calcutta to private British merchants, who smuggled it into China, where
it was banned. American merchants carried opium from the Ottoman Empire, in the Middle East. Opium
coming into China rose from about 4,000 chests a year in 1790 to about 40,000 by the late 1830s, and
Chinese officials blamed it for addiction and for silver flowing out of China. In 1839 the emperor's
commissioner, **Lin Zexu**, seized more than 20,000 chests of opium from foreign merchants at Canton and
destroyed it. Britain sent warships. In the **First Opium War** (1839 to 1842), British steam warships
and guns, among them the East India Company's iron steamship *Nemesis*, beat China's navy and forts.

**III. The unequal treaties.** The **Treaty of Nanjing** (1842) made China open five ports to British
merchants, give Hong Kong to Britain, pay $21 million, six million of it for the destroyed opium, and end
the old system that made foreigners trade only through licensed Chinese merchants at Canton. It also
promised a fixed, published tariff, the tax on goods coming in and out. A second treaty in 1843 set the
tariffs low (five percent on goods the list did not name), let British subjects be tried in their own consuls' courts instead of
Chinese courts, and promised Britain any right China gave another country. Historians call these
**unequal treaties**: China signed them after losing a war, and they gave rights to foreigners and none
back. In the **Second Opium War** (1856 to 1860), **Britain and France** fought China together and
forced more: eleven more ports, foreign diplomats in Beijing, and the opium trade made legal. **China
kept its emperor and its land, but it could no longer set its own tariffs, judge foreigners on its own
soil or keep opium out.**

**IV. Argentina: a port built with British money.** Argentina, independent since the 1810s, sold beef,
hides, wool and later wheat to Britain (6.4). But Buenos Aires sat on a wide, shallow river: big ships
anchored about twelve miles out, and goods came ashore in small boats or in carts driven out into the
water. In 1882 Argentina's Congress approved a merchant named **Eduardo Madero**'s plan for new docks. The
plan was drawn by a British engineer, **Sir John Hawkshaw**, and the money was raised in London through
**Barings Bank**. Work began in 1887; the first dock opened in 1889 and the last in 1897. British
companies built and owned many of Argentina's railways (most of them by the early 1900s), and the main
lines ran to Buenos Aires and its port. Argentina was never a colony. Its own leaders invited the British money, and its landowners
grew rich selling beef and wheat. But the loans had to be repaid in London. In 1890 the boom collapsed: Barings, which had
lent heavily to Argentina, nearly went bankrupt, and Argentina's economy shrank by about a tenth in a year. **Historians
still argue whether this was empire. They agree on where the money, the shipping and the biggest profits
were: in Britain.**

**V. Organizing the trade: cotton and palm oil.** The second Key Concept is about how the trade in some
goods was organized. **Cotton:** India had been the world's great maker of cotton cloth; by the 1800s it
sent raw cotton to Britain and bought back British machine-made cloth (Topic 5.4). Egypt's cotton (6.4)
became by far the largest part of what Egypt sold abroad. European firms ran the export houses of
Alexandria and the banks that bought the crop for shipment overseas. Egypt's ruler, Isma'il, borrowed huge sums from European
banks for railways, canals and the Suez Canal (opened 1869). In 1875, deep in debt, he sold Egypt's
shares in the canal to Britain; in 1876 a commission of European creditors began overseeing Egypt's
debts; and in 1882, after an Egyptian revolt led by Ahmed Urabi, Britain invaded and occupied Egypt.
**Control through debt ended in an army.** **Palm oil:** African brokers ran the palm oil trade inland
(6.4), but European firms owned the ships, and the oil was sold in Britain, above all in Liverpool.
When palm oil prices fell in the 1880s, British firms wanted to buy straight from the producers. **Jaja
of Opobo**, a former enslaved boy who had become a broker-king, sold palm oil directly to British buyers
and taxed British traders. In 1887 a British vice-consul invited him to talks, seized him aboard a British
ship and had him sent into exile, in the end to the Caribbean. The year before, Britain had chartered the **Royal Niger Company** to run the Niger
trade.

**VI. Put it together.** The economic push came from industrial Europe and the United States: factories
that needed buyers and raw materials, merchants who needed something to sell, and banks with money to
lend. The tools were warships and unequal treaties, loans and investment, and control of the ships,
credit and markets. What came next was a world economy in which much of Asia, Latin America and Africa
sold raw goods and food and bought finished goods, while the most profitable parts of the trade (making
the goods, shipping them, lending the money, setting the price) stayed in Europe and the United States.
**Who set the terms decided who gained.** **Next, in 6.6: goods were not the only thing the new
steamships carried.**

*Contextualize it (4.B):* the Treaty of Nanjing (1842) **sits inside a bigger story**: Britain's
factories needed buyers, Britain's tea drinkers needed silver to pay China, and British merchants had
found opium to sell in its place. That bigger story explains why a war about opium ended in a treaty about
ports and tariffs: what Britain wanted from China was trade on its own terms.

## 4. The spine

**Whoever set the terms of trade kept the advantage, and an industrial power could set them without ever
raising its flag.** Between 1750 and 1900, factories that needed buyers and raw materials, merchants
who needed goods to sell and banks with money to lend pushed industrial states and their businesses to
take control of other countries' trade, primarily in Asia and Latin America: by war and unequal treaties
(China), by loans and investment (Argentina, Egypt), and by owning the ships, the credit and the markets
where prices were set (cotton, palm oil, opium). The countries kept their own rulers; the profits went
to merchants and companies in Europe and the United States.

Wall version: **No flag needed. Guns, loans and control of the trade set the terms, and whoever set the
terms kept the advantage.**

Why this spine: the objective asks how *economic factors* contributed to the global economy, and the
spine names them (buyers, raw materials, money to invest) as the push; the first Key Concept is economic
imperialism by "states and businesses ... primarily in Asia and Latin America", and the spine's tools are
both states' and businesses', in China and Argentina; the second Key Concept is trade "organized in a way
that gave merchants and companies based in Europe and the U.S. a distinct economic advantage", which is
"whoever set the terms kept the advantage". The reasoning move is Causation, and the spine is a causal
chain (push, tools, what came next). It guards against the topic's myths: that economic imperialism means
no force (the Opium Wars, Egypt in 1882, Jaja in 1887), that it means colonial rule (China and Argentina
kept their governments), that the countries it reached gained nothing (Argentine landowners), and that
every commodity worked this way (copper in Chile, in the teacher notes).

## 5. Must-have evidence and what each one proves

| Evidence | CED anchor | What it proves |
|---|---|---|
| Factories needing buyers and raw materials; banks with money to invest | LO E (economic factors) | The **push**: why industrial countries reached for other countries' trade. |
| Tea, silver and opium: Bengal opium sold at Calcutta auction to private merchants, smuggled into China; American merchants with Ottoman (Smyrna) opium; about 4,000 chests (1790) to about 40,000 (late 1830s) | KC-5.1.II.C (CED example: opium from South Asia or the Middle East) | A **commodity trade organized** by a company and private merchants to give them the advantage, against a state that had banned it. |
| Lin Zexu, 1839: more than 20,000 chests seized and destroyed; the First Opium War (1839 to 1842); the *Nemesis* | KC-5.2.I.E (CED example: the Opium Wars) | **Force** opened the trade: a state and a company's warship. |
| Treaty of Nanjing (1842) and the 1843 supplement: five ports, Hong Kong, $21 million, the Cohong ended, a fixed low tariff (five percent on unlisted goods), consular courts, most-favored-nation | KC-5.2.I.E | The **tool**: unequal treaties took control of China's trade without taking China. |
| Second Opium War (1856 to 1860), Britain and France: eleven more ports, diplomats in Beijing, opium legalized | KC-5.2.I.E (CED example: Britain *and France*) | The pattern **grew**, and other powers joined it. |
| Buenos Aires: ships anchored about twelve miles out; Madero's plan (1882), Hawkshaw, Barings; docks 1887 to 1897; British-owned railways running to the port | KC-5.2.I.E (CED example: the Port of Buenos Aires) | **Investment** as the tool: British firms built and paid for the port of a country that was never a colony. |
| The Baring crisis, 1890; Argentina's economy shrank by about a tenth | KC-5.2.I.E | Who carried the **risk**; and the historians' debate (Argentine leaders invited the money). |
| Indian raw cotton out, British cloth back (bridge from 5.4); Egyptian cotton by far the largest export; European export houses and banks | KC-5.1.II.C (CED example: cotton from South Asia and Egypt) | **The trade organized** so the profitable steps were in European hands. |
| Isma'il's loans, the Suez shares sold to Britain (1875), the debt commission (1876), the British occupation (1882) | KC-5.2.I.E ("primarily": a case outside Asia and Latin America) | **Debt** turned into control, and control into an army. |
| Palm oil sold in Britain, above all Liverpool; prices fell in the 1880s; Jaja of Opobo exiled, 1887; the Royal Niger Company's charter, 1886 | KC-5.1.II.C (CED example: palm oil from sub-Saharan Africa) | When an African broker set his own terms, **the British used force** to take them back. |
| Copper in Chile: a leading producer in the mid-1800s, Chilean and British firms in the mines; the large American-owned mines only after 1904 (teacher notes, deep reading) | KC-5.1.II.C ("some commodities") | The advantage was **not universal**. |

Named examples are evidence inside a claim. None earns its own slide unless the story needs it.

## 6. Narrative beats

1. **Teacher Preflight.**
2. **BeReady.** No notes. Three prompts from memory:
   (a) From 6.4: name one export economy and what its land gave. (Egyptian cotton, palm oil, guano ...)
   (b) From 6.4: what did exporters buy with their profits? (Finished goods: cloth, tools, rails.)
   (c) From Unit 5 (5.3 or 5.4): name one country in Latin America that won independence, or one thing
       that happened to India's hand weavers when British machine-made cloth arrived.
   **Bridge:** 6.4's hand-off: "Selling raw goods and buying finished ones sounds like a fair trade. Who
   set the terms?"
3. **Topic question on screen, over a cinematic scene** (the *Nemesis* print, 1843): How did industrial
   countries and their companies come to control the trade of places they did not rule?
4. **Road map** (the outline's section headers).
5. **First & 10.**
6. **A trade without a flag** (section I, KC-5.2.I.E): the three wants and the definition.
7. **Tea, silver and opium** (section II, KC-5.1.II.C): the opium trade organized by a company and
   merchants.
8. **Lin Zexu and the First Opium War** (section II, KC-5.2.I.E).
9. **The Treaty of Nanjing, and contextualize it** (section III, KC-5.2.I.E; 4.B modeled).
10. **The Second Opium War** (section III, KC-5.2.I.E): Britain and France; what China kept and lost.
11. **Buenos Aires: the river and the docks** (section IV, KC-5.2.I.E).
12. **Argentina: railways, profits and 1890** (section IV, KC-5.2.I.E), and the historians' debate.
13. **Cotton: India and Egypt** (section V, KC-5.1.II.C).
14. **Egypt: debt into occupation** (section V, KC-5.2.I.E).
15. **Palm oil and Jaja of Opobo** (section V, KC-5.1.II.C).
16. **Retelling slide** (section 7).
17. **Work Time launch pad.**
18. **Landing, over a cinematic scene.**

## 7. Retelling slide

A table a student can redraw from memory: four cases as rows; for each, the economic push, the tool, and
who set the terms; under it, the causal line.

| Case | The push | The tool | Who set the terms |
|---|---|---|---|
| China | Tea bought with silver; opium to sell | War and unequal treaties | Britain, then France and others |
| Argentina | British money looking for profit; beef and wheat to sell | Loans and British-built docks and railways | Shared, but the money was in London |
| Egypt | Cotton, and loans for canals and railways | Debt, then occupation (1882) | European creditors, then Britain |
| Palm oil | Soap and machine grease for British factories | Ships, credit and the British market; force against Jaja | British firms |

Under it: **The push: factories needing buyers and raw goods, banks with money to lend. The tools:
guns, loans and control of the trade. What came next: countries kept their rulers, and the advantage
stayed in Europe and the United States.**

Result line: **No flag needed. Whoever set the terms kept the advantage.**

Why this shape: the reasoning move is Causation, so the columns are the push and the tool, and the last
column is the Key Concept's own question (who had the advantage). The cells stay short labels; Checkpoint
2 asks students to explain the links, which the table does not do for them. The retelling slide's notes
name the myths and how to correct each from the table.

## 8. Owns / bridge-only (from the unit story map)

- **6.5 owns:** KC-5.2.I.E and KC-5.1.II.C.
- **Bridge only:** export economies themselves (6.4): the cotton, palm oil and Argentine beef are named as
  6.4 taught them, and what 6.5 adds is who controlled the trade. India's hand weavers and British cloth
  (5.4): one sentence. Latin American independence (5.3): one clause. The Qing's attempts to reform
  (5.8): not taught. The Taiping Rebellion and the Boxers (6.3): not taught. The 1898 scramble for
  concessions in China and the "spheres of influence" (6.2's KC-5.2.I.B territories in Asia): named only
  in teacher notes. The Ottoman Public Debt Administration (1881): one clause in the teacher notes and deep
  reading, as the "primarily" example beside Egypt. Leopold's Congo (6.2, 6.4): not retold. Chinese and
  Indian indentured migration (6.6): the hand-off only.
- **Story map change:** none to the spine ("industrial states and their businesses could control a
  country without ruling it: by war and unequal treaties (the Opium Wars), by loans and ownership of ports
  and railways (British firms in Buenos Aires), and by organizing the trade in goods like cotton, opium,
  palm oil and copper so that merchants and companies in Europe and the United States kept the
  advantage"), which this story keeps. One change: **copper is moved from the story to the teacher notes**,
  because the record does not support telling Chilean copper as a case of European or American advantage
  for most of 1750 to 1900 (ledger). The map's "must-have so what" is kept: control without a flag, and
  "primarily" means not only.
- **Hands to 6.6:** "Goods were not the only thing the new steamships carried." (the story map's line).

## 9. Fact-check list (the full claim ledger is `docs/TOPIC-6-5-CLAIM-LEDGER.md`)

The claims most likely to be wrong, by the defect classes Units 2 to 6.4 kept finding:

- **Quotations,** each against the original text: the Treaty of Nanjing, 29 August 1842 (the Wikisource
  transcription of the treaty's scanned English text); the 1911 *Encyclopaedia Britannica*, "Opium" and
  "Buenos Aires (city)" (Wikisource transcriptions).
- **Dates and numbers:** opium about 4,000 chests (1790) and about 40,000 (late 1830s); Lin Zexu 1839,
  more than 20,000 chests; First Opium War 1839 to 1842; the *Nemesis* at Anson's Bay, 7 January 1841;
  Treaty of Nanjing 1842, five ports, $21 million, six for the opium; the 1843 supplement, five percent on
  unlisted goods; Second Opium War 1856 to 1860, eleven more ports, opium legalized 1858; Buenos Aires ships about
  twelve miles out; Congress 1882; work from 1887; first dock 1889; finished 1897; Baring crisis 1890;
  Argentina's real GDP down about 11 percent, 1890 to 1891; the Suez Canal 1869; shares sold 1875; the
  Caisse 1876; occupation 1882; Jaja exiled 1887; the Royal Niger Company's charter 1886; palm oil prices
  falling in the 1880s.
- **Superlatives, myths and single causes to keep out:** "economic imperialism means no force"; "China
  was a colony" or "China was carved up" (it kept its government; the 1898 leases are 6.2's); "Argentina
  was a British colony"; "opium caused the war" alone (the trade, the silver and the treaty's aims belong
  together); "the opium trade ended in 1842" (it grew, and was legalized in 1858); "Britain alone" (France
  in the second war; American merchants in the opium trade); "every commodity was organized this way"
  (copper); any "first", "largest" or "crushing".
- **Claims about meaning,** stated with care: what "economic imperialism" means (control of another
  country's trade or money without ruling it as a colony); what "unequal treaty" means (a treaty signed
  after defeat that gave one side rights and the other none back); what "tariff" means.

## 10. Visual requirements per beat

Pictures are checked in Phase 6. Three verified period pictures are already in the repository (Wikimedia
Commons copies with credits in `assets/images/commons/manifest.json`): Edward Duncan's print of the
*Nemesis* destroying Chinese war junks in Anson's Bay, 7 January 1841 (published in London, 1843,
dedicated to the East India Company's directors; National Maritime Museum); a photograph of warehouses
and hydraulic cranes at Dock 1 of the Madero port, Buenos Aires, about 1900; and the medal for the
opening of the Suez Canal, 17 November 1869. The beats whose point is a document (the Treaty of Nanjing,
the 1911 *Britannica* figures) carry the document's own words on the slide.

| Beat | Visual | Why it carries the claim | Watch for |
|---|---|---|---|
| 3 | The *Nemesis* print (1843) | A company's iron steamship opening a trade by force | A British print made for the Company's directors: a point of view, not a neutral record |
| 7 | Reconstruction or text: an opium auction at Calcutta, or the opium chests | The trade organized by a company | No invented interior; label any AI scene |
| 9 | The treaty's own words (text plate) | The tool is a document | Quote only the verified text |
| 11 | The Dock 1 photograph, about 1900 | Docks built to move exports | Warehouses and cranes, not grain silos |
| 12 | The instructional map (rebuilt): the five cases | Where control reached without a flag | Not a colonial map; mark which places were colonies |
| 14 | The Suez opening medal (1869) | The canal Egypt borrowed to build | A French medal; say who made it |
| 16 | The table (template) | | |
| 18 | Reconstruction: ships at anchor off Buenos Aires, carts in the shallows, about 1880 | The landing on "who set the terms" | Sailing ships and steamers of the 1880s; carts in shallow water as the 1911 *Britannica* describes |

## 11. Calls made in this build (reported for Jeff to overrule)

Under the standing rule, nothing here waits for Jeff. Each call is listed with its reason in the final
report.

1. **Title:** the page keeps "Economic Imperialism". The reading's title is "Who Set the Terms?", on the
   reading, both lesson files, the deck and Canvas.
2. **Lesson data becomes hand-owned**, as 6.1's to 6.4's are: `scripts/build-unit6.js` stops writing
   `assets/data/lesson-6-5-economic-imperialism.js` and still writes 6.5's renderer config, reading, shell
   and BeInTheRoom room.
3. **Skill Builder skill:** the CED's suggested skill, 4.B Contextualization, practiced on the building of
   the Buenos Aires docks (the 1911 *Britannica* card).
4. **Learning targets:** three. (1) How industrial states and their businesses practiced economic
   imperialism, primarily in Asia and Latin America, with China and Argentina (KC-5.2.I.E). (2) How trade
   in some commodities (opium, cotton, palm oil) was organized so that merchants and companies in Europe
   and the United States had the advantage (KC-5.1.II.C). (3) Explain how various economic factors
   contributed to the development of the global economy from 1750 to 1900 (learning objective E,
   Causation). Checkpoint 1 assesses Targets 1 and 2; Checkpoint 2 assesses Target 3 and declares
   Causation.
5. **Primary Source:** the Treaty of Nanjing (1842), Articles 2 to 5 and the opening of Article 10, with
   three questions that go past what the deck models.
6. **Map module:** the five cases, marking which places were ruled as colonies and which were not.
7. **Evidence Lab:** the Treaty of Nanjing (1842); the 1911 *Britannica* on the opium trade; the 1911
   *Britannica* on the Buenos Aires docks; the *Nemesis* print (1843); the Dock 1 photograph, captioned
   for what it shows; the rebuilt map.
8. **BeSurreal:** a cup of tea in a London house, 1830s, tracing the silver that paid for it and the opium
   that replaced the silver.
9. **BeInTheRoom:** "The Customs House Loan" is replaced by a room built from documented facts: Argentina's
   Congress, 1882, choosing between Madero's plan (a British engineer's design, money raised in London) and
   Huergo's plan (an Argentine engineer's design), with its own reflection question. The file name is
   kept, so no link breaks, and the title changes.
10. **Deep reading:** rewritten to this story where it drifts; copper in Chile told there as the "some
    commodities" qualification; the Ottoman debt administration as one clause.
11. **Required modules** (Phase 8): 02 First & 10, 05 Skill Builder (4.B on the Buenos Aires docks), 06
    Checkpoint 1, 07 Evidence Lab, 10 Checkpoint 2. The Primary Source and BeInTheRoom are optional.
