# Topic 6.2 Story Draft: State Expansion

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**

**Resume here (2026-12-11):** Review passes 2 and 3 fixed and logged. Jeff asked on 2026-12-11 for ten new slide templates and photorealistic AI reconstructions in the style of Unit 4, made with the Canva connector (generate, place full-bleed, export 1920x1080). Next: the templates (round 14), the pictures (prompts in docs/TOPIC-6-2-IMAGE-PROMPTS.md), review pass 4 on the rebuilt deck, topic audit, report.
Drafted 2026-12-08 from the CED source file, for the build Jeff started with "Build 6.2 for
BeHistorical. Run it." The Phase 9 reviewers check this story against the CED source file and the
scholarship; the record of what they found is in `docs/TOPIC-6-2-CLAIM-LEDGER.md`, under "Review
findings". Nothing ships until Jeff says "ship it".

**Taught:** no dates yet. The schedule ends with the Semester 1 Final (18 December 2026) and names
no Unit 6 day; 6.1 has none either. The build adds no schedule entries; the dates are an open item
in the report.

**Branch baseline:** `claude/topic-6-2-build`, branched from `main` at `a7ca68bf` (Topic 6.1, shipped
2026-12-09). No other branch has commits not on `main`. 6.1's open adjacent findings (the shared
BeInTheRoom reflection line, the text-card alt text) are read in section 2.

**CED source: `scripts/lib/ced-source/unit-6.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, p. 117 (topic page) and pp. 113 and 114 (Unit at a Glance). This draft quotes
that file and nothing else for what the CED requires. The Unit 6 story map
(`docs/UNIT-6-STORY-MAP.md`) section for 6.2 is a proposal for Jeff; section 8 says where this story
follows it.

---

## 1. What the CED requires (p. 117)

- **Learning objective B** (Governance): Compare processes by which state power shifted in various parts of the world from 1750 to 1900.

Key Concepts, all five:

- **KC-5.2.I.A**: Some states with existing colonies strengthened their control over those colonies and in some cases assumed direct control over colonies previously held by non-state entities.
- **KC-5.2.I.B**: European states as well as the United States and Japan acquired territories throughout Asia and the Pacific, while Spanish and Portuguese influence declined.
- **KC-5.2.I.C**: Many European states used both warfare and diplomacy to expand their empires in Africa.
- **KC-5.2.I.D**: Europeans established settler colonies in some parts of their empires.
- **KC-5.2.II.B**: The United States, Russia, and Japan expanded their land holdings by conquering and settling neighboring territories.

- **Reasoning move:** Comparison, the CED's reasoning process for 6.2 (Unit at a Glance, pp. 113 and
  114). The objective asks students to **compare processes**, not to list empires. So the story
  compares the *ways* power shifted, with one set of questions asked of every case: **who held power
  before, how did it change hands, and who moved in?** A comparison names one way two processes were
  alike and one way they differed, and says why.
- **Suggested skill:** 4.B Contextualization, "Explain how a specific historical development or
  process is situated within a broader historical context." (The CED prints it under the label
  "Sourcing and Situation"; `unit-6.js` records that misprint.) The deck models the move on Japan's
  taking of Taiwan in 1895, set inside Japan's industrialization (Topic 5.6); the Skill Builder asks
  students to do it themselves on the Berlin Conference of 1884 to 1885.
- **Thematic focus:** Governance (GOV).
- **Illustrative examples (optional):** Non-state to state colonial control: the shift from King
  Leopold II's private ownership of the Congo to the Belgian government; the shift from the Dutch East
  India Company to Dutch government control in Indonesia and Southeast Asia. European states that
  expanded empires in Africa: Britain in West Africa, Belgium in the Congo, the French in West Africa.
  Settler colonies: New Zealand. The story uses all of them, because each is the clearest case of its
  road, and adds British India (1858) as the best-documented company-to-state takeover.
- **Sample activity:** the CED gives none for 6.2.

**Three things in these sentences that are easy to drop.**
1. **"Processes," plural, and "compare."** Five Key Concepts describe at least five different ways
   power shifted. A story that tells the scramble for Africa and stops has answered a different
   question.
2. **"Non-state entities."** KC-5.2.I.A is about who held a colony before the state did: a company
   (the Dutch East India Company, the British East India Company, the Royal Niger Company) or a king
   in his private capacity (Leopold II). The process is a change of *ruler*, often with no change of
   border.
3. **"Neighboring territories" and "the United States and Japan."** Empire was not only European and
   not only overseas. KC-5.2.II.B is the CED's reminder that conquering and settling the land next
   door is state expansion too.

## 2. Constraint check (what students already see, and what is out of line)

Read only for contradictions, not as the source of the story. Surfaces read: the lesson data and
renderer config (both written by `scripts/build-unit6.js` from a shared template), the First & 10
entry in `scripts/lib/f10-content.js`, the deep reading `scripts/lib/deep-reading-content/topic-6-2.js`,
the BeInTheRoom scenario `beintheroom/unit-6/the-flag-over-the-congo.html`, the map spec in
`scripts/lib/instructional-map-specs.js`, the deep audit, the unit story map, and the 6.1 story and
audit (what students were last taught, and what 6.1 handed forward).

**Consistent with the CED:**
- The renderer config's `collegeBoardKeyConcepts` carries learning objective B and all five Key
  Concepts in the CED's wording (finished from the source file by `alignTopicConcepts`).
- 6.1 hands forward: "Those were the reasons people gave. How did states actually take and hold the
  land?" That sentence is the BeReady bridge.
- The deep reading already corrects the most common myth (the Berlin Conference did not draw Africa's
  borders) and already covers Japan, Russia and the United States.

**Out of line, each fixed inside this build:**
1. **Templated architecture** (story map conflict 5): the lesson is generated from a template shared
   by 6.2 to 6.8. Its targets ("I can use specific evidence from King Leopold II and the Belgian Congo
   and British and French rule in West Africa..."), criteria, lecture title ("Power, Process, and
   Consequence"), lecture cards ("Case one... Case two..."), map key, Primary Source ("Adapted period
   claim: Supporters described state expansion as necessary..."), BeSurreal ("a machine labeled
   progress"), Skill Builder ("Comparison and causation practice") and both checkpoints name no
   content a student could learn from. **Fix:** 6.2's lesson data becomes hand-owned, as 6.1's is,
   and the generator stops writing it.
2. **A Key Concept paraphrase on a lecture card** (story map conflict 3): the first card prints the
   generator's paraphrase of KC-5.2.I.A ("States strengthened existing colonies and established
   direct control..."). Removed with the template.
3. **The learning objective as the subtitle** (story map conflict 2): 6.2's matches the CED. Kept.
4. **The reasoning move and skill on the page.** The reading's badges read "Comparison, Causation";
   its questions are badged Evidence Usage, Causation, Argumentation; Checkpoint 2 "checks
   comparison, qualification, and significance"; no checkpoint declares a skill; nothing teaches 4.B
   Contextualization. **Fix:** Checkpoint 2 declares Comparison; the Skill Builder teaches 4.B.
5. **The First & 10** is long, written above a ninth grader, and carries teacher language ("The CED's
   central claim...", "On the exam, the phrase..."). It also carries claims to check or narrow:
   "the Maxim gun, the first true machine gun"; Omdurman (1898, Sudan) as a West African case; "deaths
   of millions" in the Congo stated as settled; Kenya and Southern Rhodesia (settled mostly after
   1900); Korea "which Japan would formally annex in 1910" (after the period); and three questions
   that do not ask for a comparison of processes until the last. Rewritten from this story.
6. **The map** is titled "c. 1850-1914" (past the period), shows Japan expanding "into Taiwan and
   Korea" (Korea is 1910), and has no New Zealand, no Congo and no Dutch East Indies, which are the
   CED's own examples. Rebuilt.
7. **The Evidence Lab** carries three author's summaries in the quoted-source plate ("After the 1857
   rebellion, rule transferred from the East India Company to the Crown."), which the Evidence Lab
   standard forbids, and a Hawai'i card whose caption ("Five years between the overthrow and the
   annexation, which is itself part of the evidence") hands students the inference. Replaced with the
   documents themselves: the 1858 Proclamation, the Berlin Act, the Treaty of Waitangi, the Treaty of
   Shimonoseki and the 1898 Treaty of Paris, in their own words, plus the Berlin Conference engraving.
8. **BeInTheRoom, "The Flag over the Congo" (Brussels, 1908):** its roles include a "Congolese
   community representative" in a Brussels debate where none sat; its choices are invented policies;
   its reflection is the shared template line 6.1's audit found above a ninth grader. Story map
   conflict 9: 1908 is just past the period. **Fix:** rebuilt as the real 1908 vote in the Belgian
   Chamber on annexing the Congo, saying on the page that it falls just after 1900, with its own
   reflection question (the 6.1 audit's proposed fix for the shared template).
9. **The deep reading** is kept and read against this story; corrections are made where it
   disagrees (Phase 7).
10. **Title.** The page reads "State Expansion"; the CED adds "from 1750 to 1900" (story map
    conflict 4). Kept as 6.1 kept its title (call 1).
11. **Leftovers:** `first10.note` says "build your feedback prompt" (the reading's coach builder was
    retired 2026-08-31). Removed.

## 3. The ninth-grade story

Topic 6.1 ended with a question: those were the reasons people gave for empire, so how did states
actually take and hold the land? A map of the world in 1900 shows the answer as colors: most of
Africa, India, Indonesia and the Philippines all painted the color of some other country. But a map
shows *where* power ended up, not *how* it got there. And it got there by different roads. **Today's
question: how did state power shift between 1750 and 1900, and how were the ways different?** To
compare them, ask the same three questions of every case: **Who held power before? How did it
change hands? Who moved in?**

**I. From company to government.** In Unit 4 you met joint-stock companies like the Dutch East
India Company, private businesses that their governments let raise armies, make treaties and rule
territory. By 1800 the British East India Company governed millions of people in India. The first road to more state power was
simple: **a government took a colony away from the company, or the king, that held it.** The Dutch
East India Company went bankrupt; when its charter ran out on 31 December 1799, the Dutch government
took over its lands and its debts, and over the 1800s it pushed its rule across the islands that are
now Indonesia. In India, the British East India Company ruled much of the subcontinent with its own
army. After a great rebellion in 1857 (Topic 6.3 tells that side of it), Parliament ended company
rule in 1858, and on 1 November 1858 a proclamation from Queen Victoria was read across India: she
had "resolved ... to take upon Ourselves the Government of the territories in India, heretofore
administered in trust for Us by the Honourable East India Company." The same land had a new ruler.
In 1900 the British government did the same thing in West Africa, taking over the territory the Royal
Niger Company had run since 1886. The strangest case was the Congo. At the Berlin Conference of 1884
to 1885, the European powers accepted King Leopold II of Belgium's claim to a huge territory in
Central Africa. But it was not Belgium's: it was **Leopold's own state**. His agents forced people to
collect wild rubber, with violence and terror. Reports of the abuses, from missionaries and from a
British consul, Roger Casement, in 1904, shamed Belgium into acting, and in 1908 the Belgian parliament
voted to take the Congo from its king. A takeover changed who ruled. It did not, by itself, end forced
labor.

**II. New flags over Asia and the Pacific.** In the 1500s, Spain and Portugal had led the age of
ocean empires. By the 1800s they were fading, and newer, industrial powers were moving in. Britain
took Burma; France took Vietnam, Cambodia and Laos; Germany took part of New Guinea in 1884. Two
powers that were not European joined them. **Japan**, which had industrialized quickly after
1868 (Topic 5.6), beat Qing China in a war in 1894 to 1895, and in the Treaty of Shimonoseki China
gave Japan the island of **Taiwan**. The **United States** beat Spain in 1898; in the Treaty of Paris
that December Spain gave up the Philippines and Guam (and Puerto Rico, in the Caribbean), and the
United States paid Spain twenty million dollars. The same year the United States annexed Hawai'i,
whose queen had been overthrown five years earlier. In 1899 Spain sold most of its last Pacific
islands to Germany. **Spain's Pacific empire was gone, and Portugal kept only small footholds in Asia,
such as Goa, Macau and part of Timor.**

**III. Africa: war and diplomacy.** In 1870, apart from French Algeria and the British and Boer lands in the south, European states held
mostly trading posts on Africa's coasts. By 1914 only two African states, Ethiopia and Liberia, were still independent. Two tools did it, and
they worked together. **Diplomacy** came first: at the Berlin Conference (November 1884 to February
1885), fourteen states, with no African state invited, agreed on rules for claiming African land, such as
telling the other powers about a new claim on the coast and actually controlling it. **The conference
did not draw Africa's borders**; most were drawn later, in dozens of treaties between European
powers, and in treaties that agents pressed on African rulers, who often did not understand them as
giving away their land. **Warfare** did the rest. France sent armies inland from Senegal for years
and joined its conquests into French West Africa, beginning in 1895; one West African leader,
Samory Touré, fought France until his capture in 1898 (6.3 tells his side). Britain fought the Asante
kingdom more than once and took over the Royal Niger Company's lands. Industrial tools from Unit 5,
steamships, quinine against malaria and rifles that fired faster, made many of these wars short and
one-sided.

**IV. Settlers who came to stay.** In British India, around 1900, the top civil service had about a
thousand British men, ruling (with Indian clerks and an army of mostly Indian soldiers) almost 300
million people. Most British people in India expected to go home one day. A **settler colony** was different: large numbers
of people from the ruling country moved in, took land and made it their home. New Zealand is the
CED's example. On 6 February 1840, British officials and Māori chiefs signed the **Treaty of
Waitangi**. The English text says the chiefs gave the Queen "all the rights and powers of
Sovereignty"; the Māori text, which most chiefs signed, used a word closer to "governorship," and
promised the chiefs full authority over their lands. Then settlers came. By 1858 settlers outnumbered
Māori. Wars over authority and land were fought from 1845 to 1872, most in the 1860s, and after 1863 the government took large areas of
land from Māori it called rebels. France did something similar in **Algeria** after 1830. In a
settler colony, the fight was over the land itself.

**V. Growing next door.** Some states did not cross an ocean at all. **The United States, Russia and
Japan grew by conquering and settling the land next to them.** The United States bought the
Louisiana territory from France in 1803, forced Native nations west of the Mississippi after the
Indian Removal Act of 1830, and took California and the Southwest from Mexico in a war that ended in
1848; settlers and railroads followed. **Russia** pushed south into the Caucasus and Central Asia,
taking Tashkent in 1865 and Samarkand in 1868, swallowing the khanate of Kokand in 1876, and making
the rulers of Bukhara and Khiva answer to Russia.
**Japan** made the northern island of Ezo part of Japan in 1869, renamed it Hokkaido and sent settlers
onto the land of the Ainu people, and in 1879 it ended the Ryukyu kingdom and made it Okinawa
Prefecture. Because the land was next door, people at home often called this "expansion," not
empire. For the people who already lived there, conquest and settlers looked much the same.

**VI. Compare the roads.** Ask the three questions of each road. *Who held power before?* A company
or a king (road 1), another empire (road 2), African states and peoples (road 3), Māori chiefs (road
4), Native nations, khanates and kingdoms next door (road 5). *How did it change hands?* By a law or
proclamation, by a treaty after a war, by a sale, by conquest. *Who moved in?* Officials and soldiers
in most colonies; settlers by the hundred thousand in New Zealand, Algeria, the American West and
Hokkaido. **Every road ended in the same place: one state ruling land that other people had ruled.**
The roads differed in who did the taking, which tools they used, and whether the newcomers came to
govern or came to stay. And one place could travel more than one road: the Congo went from a
conference table, to a king's private state, to a government's colony. **Next, in 6.3: every one of
those maps was drawn over people who were already there. What did they do?**

## 4. The spine

**Different roads, one destination.** Between 1750 and 1900, states took and held land by five
roads: a government took over from a company or a king; new powers reached across the ocean to Asia
and the Pacific as Spain and Portugal faded; Europeans divided Africa by war and diplomacy; settlers
moved in to stay; and the United States, Russia and Japan grew next door. Every road ended with one
state ruling land that other people had ruled.

Wall version: **Five roads to empire. Different roads, one destination: a state ruling land that
other people had ruled.**

Why this spine: the objective's verb is "compare" and its object is "processes." A road is a process,
and five roads are five things to compare. The destination states the similarity, so students can
never forget that a comparison needs one; the three questions (who before, how, who moved in) are the
differences. It also guards against the topic's main misconception, that empire meant only Europeans
sailing to Africa.

## 5. Must-have evidence and what each one proves

| Evidence | CED anchor | What it proves |
|---|---|---|
| Dutch East India Company's charter ends, 31 December 1799; Dutch state takes over its lands and debts | KC-5.2.I.A (CED example) | A **company's colony became a state's**, and the state then pushed its rule further. |
| Queen Victoria's Proclamation, 1 November 1858, after the Government of India Act | KC-5.2.I.A | The clearest **change of ruler with no change of border**, in the state's own words. |
| Royal Niger Company's lands to the British government, 1 January 1900 | KC-5.2.I.A; KC-5.2.I.C (Britain in West Africa, CED example) | The company-to-state road in Africa too. |
| Leopold II's Congo Free State (1885); Casement, 1904; Belgian vote, August 1908 | KC-5.2.I.A; KC-5.2.I.C (CED examples) | A **king's private colony** taken over by his country, and a takeover that **did not by itself end** forced labor. |
| Burma, Vietnam, New Guinea; Japan takes Taiwan, 1895; United States takes the Philippines and Guam, pays $20 million, 1898; Hawai'i, 1898; Spain sells its last Pacific islands, 1899; Portugal's small footholds | KC-5.2.I.B | **New powers in, old powers out**, including two that were not European. |
| Berlin Conference, 1884 to 1885: fourteen states, no Africans, rules for claims | KC-5.2.I.C (diplomacy) | Diplomacy set **rules**, not borders. |
| France's conquest of West Africa; French West Africa from 1895; Samory Touré captured 1898; Britain and the Asante | KC-5.2.I.C (warfare; CED examples) | Warfare **turned claims into control**. |
| British India's thin layer of officials; the ICS about 1,000 men around 1900 | KC-5.2.I.D (by contrast) | What a colony **without** settlers looked like. |
| Treaty of Waitangi, 1840; settlers outnumber Māori by 1858; wars to 1872; confiscation after 1863; Algeria after 1830 | KC-5.2.I.D (New Zealand is the CED example) | In a settler colony **the land itself** was the prize. |
| Louisiana 1803, Indian Removal Act 1830, Mexican Cession 1848; Russia in Central Asia 1865 to 1876; Hokkaido 1869, Okinawa 1879 | KC-5.2.II.B | **Conquest and settlement next door** were state expansion too. |

Named examples are evidence inside a claim. None earns its own slide unless the story needs it.

## 6. Narrative beats

1. **Teacher Preflight.**
2. **BeReady.** No notes. Three prompts from memory:
   (a) From 6.1: name two of the four ideas used to justify empire. (Social Darwinism, nationalism,
       the civilizing mission, religious conversion.)
   (b) From Unit 4: what was a joint-stock company such as the Dutch East India Company, and what was
       it allowed to do? (A company owned by investors who shared its risks and profits; its
       government let it trade, fight, make treaties and govern.)
   (c) From 6.1: who at home did an empire need to persuade? (Parliaments, voters, soldiers,
       churchgoers.)
   **Bridge:** 6.1's hand-off: "Those were the reasons people gave. How did states actually take and
   hold the land?"
3. **Topic question on screen, over a real historical scene** (the Berlin Conference engraving):
   How did state power shift between 1750 and 1900, and how were the ways different?
4. **Road map** (the outline's section headers).
5. **First & 10.**
6. **The three questions** (section I opens): who held power before, how did it change hands, who
   moved in.
7. **From company to government** (section I, KC-5.2.I.A): the Dutch East India Company, India 1858,
   the Royal Niger Company.
8. **A king's colony** (section I, KC-5.2.I.A): the Congo, 1885 to 1908.
9. **New flags over Asia and the Pacific** (section II, KC-5.2.I.B): who rose, who faded.
10. **Contextualize it** (section II, 4.B modeled): Japan takes Taiwan, 1895, inside Japan's
    industrialization.
11. **Rules, not borders** (section III, KC-5.2.I.C): the Berlin Conference.
12. **Claims into control** (section III, KC-5.2.I.C): war in West Africa, and the tools of Unit 5.
13. **Settlers who came to stay** (section IV, KC-5.2.I.D): India's officials against New Zealand's
    settlers.
14. **Growing next door** (section V, KC-5.2.II.B): the United States, Russia, Japan.
15. **Compare the roads** (section VI, learning objective B): alike and different.
16. **Retelling slide** (section 7).
17. **Work Time launch pad.**
18. **Landing, over a real historical scene.**

## 7. Retelling slide

A comparison matrix a student can redraw from memory: the five roads as rows, and for each the
example and how power changed hands.

| Road | Example | How power changed hands |
|---|---|---|
| Take over | India, 1858; the Congo, 1908 | A law or proclamation: company or king to government |
| Asia and Pacific | Taiwan, 1895; the Philippines, 1898 | A treaty after a war; a payment |
| War and diplomacy | Berlin, 1884 to 1885; French West Africa | Rules agreed in Europe, then conquest |
| Settlers | New Zealand, 1840 onward | A treaty, then settlers, wars and land taken |
| Next door | The United States, Russia, Japan | Conquest, purchase and settlement of neighbors' land |

Result line: **Different roads, one destination: a state ruling land that other people had ruled.**

Why this shape: the reasoning move is Comparison. A matrix puts the cases side by side on the same
questions, which is what a comparison is; the result line is the similarity, and the rows are the
differences. The retelling slide's notes name the myths and how to correct each from the matrix.

## 8. Owns / bridge-only (from the unit story map)

- **6.2 owns:** KC-5.2.I.A, KC-5.2.I.B, KC-5.2.I.C (the Berlin Conference as diplomacy), KC-5.2.I.D
  (New Zealand), KC-5.2.II.B (the United States, Russia and Japan).
- **Bridge only:** the reasons given for empire (6.1): retrieved in BeReady and not retaught. The
  1857 rebellion (6.3): named as the event that ended company rule; its causes and its fighters are
  6.3's. Samory Touré and the Asante (6.3): named as the people the conquest met; their resistance is
  6.3's. The Congo's rubber as an export economy (6.4): named as forced labor, the reason for the
  scandal; the economy is 6.4's. The industrial tools (Unit 5, 5.5 and 5.6): named as why the wars
  were short, not taught. Japan's industrialization (5.6): retrieved as context for 4.B. Hawai'i's
  overthrow and the Opium Wars' treaty ports (6.5, economic imperialism): Hawai'i is named only as an
  annexation; China's treaty ports are left to 6.5.
- **Story map change:** none to ownership. The spine's wording is tightened ("Different roads, one
  destination") from the map's list of processes; the meaning is the same, and the map's own
  comparison pairs (company to state; overseas to overland; war to diplomacy; rule to settlement) are
  the story's three questions.
- **Hands to 6.3:** "Every one of those maps was drawn over people who were already there. What did
  they do?" (the story map's line).

## 9. Fact-check list (the full claim ledger is `docs/TOPIC-6-2-CLAIM-LEDGER.md`)

The new claims, and the ones most likely to be wrong by the defect classes Units 2 to 6.1 kept
finding:

- **Quotations,** each against the original text: Queen Victoria's Proclamation (1 November 1858);
  the Treaty of Waitangi, English text (6 February 1840); the Treaty of Shimonoseki, Article 2 (17
  April 1895); the Treaty of Paris, Article III (10 December 1898); the General Act of Berlin
  (26 February 1885).
- **Dates and numbers:** the Dutch East India Company's charter end (31 December 1799); the Government
  of India Act (2 August 1858); the Royal Niger Company's charter (1886) and its end (1 January 1900);
  the Congo Free State (1885), Casement (1904), the Belgian votes (Chamber 20 August, Senate 9
  September 1908) and annexation (15 November 1908); the Berlin Conference (15 November 1884 to 26
  February 1885), fourteen states; French West Africa (1895); Samory Touré captured (29 September
  1898); New Guinea (1884); Taiwan (1895); the Philippines, Guam and $20 million (1898); Hawai'i (7
  July 1898); the German-Spanish treaty (1899); Ethiopia and Liberia (by 1914); Waitangi (1840);
  settlers outnumber Māori (by 1858); the New Zealand Wars (1845 to 1872); the Settlements Act (1863);
  Algeria (1830); Louisiana (1803); Indian Removal (1830); Guadalupe Hidalgo (1848); Tashkent (1865),
  Samarkand (1868), Kokand (1876); Hokkaido (1869); Okinawa (1879); the ICS about 1,000 men around
  1900.
- **Superlatives and single causes to keep out:** "the Berlin Conference divided Africa"; "the first
  machine gun"; "millions died in the Congo" stated as a settled number; "Japan's empire included
  Korea" (1910, after the period); "Europeans" as the only empire builders; "the takeover ended the
  abuse."
- **Claims about meaning,** stated with care: what the Māori text of Waitangi said (the word
  kāwanatanga, "governorship"); that African rulers "often did not understand" a treaty as giving
  away their land.

## 10. Visual requirements per beat

Pictures are checked in Phase 6. The shell cannot reach Wikimedia Commons in this session, and no
generator key is set, so the deck uses only pictures already verified and mirrored in the repository;
every other beat is drawn by a text template, and the report lists the pictures to fetch.

| Beat | Historical object or visual | Why it carries the claim | Watch for |
|---|---|---|---|
| 3, 18 | Adalbert von Roessler's engraving of the Berlin Conference, 1884 (in the repo) | A real scene: Europeans deciding about Africa with a map of Africa on the wall and no African in the room. | The engraving names the delegates printed under it; it is an illustration, not a photograph. |
| 7 | Joseph Mulder's engraving of the Dutch East India Company's warehouse and shipyard in Amsterdam (in the repo) | What a company that ruled colonies looked like: a business. | Made about 1694, a century before the company's end. |
| 8 | A photograph of the Congo rubber regime, or of Casement's report | The abuse that drove the takeover. | Graphic atrocity photographs: not on a projected slide. Shopping list only. |
| 10 | Utagawa Kokunimasa, "Our army's great victory at Pyongyang Castle," 1894 (in the repo, from 5.6) | Japan's war with China, which brought Taiwan. | A Japanese celebratory print, not a neutral record. |
| 13 | A photograph or painting of the Treaty of Waitangi signing, or of a settler town | Settlers who came to stay. | The best-known painting of the signing is a 20th-century reconstruction. Shopping list. |
| 14 | John Gast, "American Progress," 1872 | The United States' own picture of growing next door. | It is an ideology picture (6.1's subject) as much as a record. Shopping list. |
| 16 | The comparison matrix (template) | | |

## 11. Calls made in this build (reported for Jeff to overrule)

Under the standing rule, nothing here waits for Jeff. Each call is listed with its reason in the final
report.

1. **Title:** the page keeps "State Expansion" (the CED's title without "from 1750 to 1900," as every
   Unit 6 page does). The reading's title is "Five Roads to Empire," on the reading, both lesson
   files, the deck and Canvas.
2. **Lesson data becomes hand-owned**, as 6.1's is: `scripts/build-unit6.js` stops writing
   `assets/data/lesson-6-2-state-expansion.js` and still writes 6.2's renderer config, reading, shell
   and BeInTheRoom room.
3. **Skill Builder skill:** moves to the CED's suggested skill, 4.B Contextualization, practiced on the
   Berlin Conference.
4. **Learning targets:** three. (1) How a state took direct control of a colony a company or a king
   had held, and how European states used war and diplomacy in Africa (KC-5.2.I.A, KC-5.2.I.C).
   (2) How new powers gained lands in Asia and the Pacific as Spain and Portugal faded, how settler
   colonies worked, and how the United States, Russia and Japan grew next door (KC-5.2.I.B,
   KC-5.2.I.D, KC-5.2.II.B). (3) Compare two processes: one similarity, one difference, and why
   (learning objective B, Comparison). Checkpoint 1 assesses Targets 1 and 2; Checkpoint 2 assesses
   Target 3 and declares Comparison.
5. **Primary Source:** Queen Victoria's Proclamation of 1 November 1858, its opening, verbatim, with
   three questions. The adapted placeholder is removed.
6. **Map module:** a map of the five roads, with the CED's own examples: India, the Dutch East Indies,
   the Congo, West Africa, New Zealand, the Philippines and Taiwan, the American West, Central Asia
   and Hokkaido. The "c. 1850-1914" title and Korea are removed.
7. **Evidence Lab:** the documents of the roads, each quoting only the source: the Berlin Conference
   engraving, the General Act of Berlin, the 1858 Proclamation, the Treaty of Waitangi, the Treaty of
   Shimonoseki and the Treaty of Paris (1898).
8. **BeSurreal:** a clerk of the East India Company in Calcutta on 1 November 1858, the day the
   Proclamation is read: same desk, same city, a new ruler.
9. **BeInTheRoom:** rebuilt as the vote in the Belgian Chamber, August 1908, on taking the Congo from
   Leopold II, said on the page to fall just after the period, with its own reflection question.
10. **Deep reading:** kept, checked against this story and the ledger, and corrected where it
    disagrees.
11. **Required modules** (Phase 8): 02 First & 10, 05 Skill Builder (4.B on the Berlin Conference), 06
    Checkpoint 1, 07 Evidence Lab (the treaties side by side, which a comparison needs), 10 Checkpoint
    2. The Primary Source and BeInTheRoom are optional.
