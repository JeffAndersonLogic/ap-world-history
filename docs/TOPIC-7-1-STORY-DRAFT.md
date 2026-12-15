# Topic 7.1 Story Draft: Shifting Power After 1900

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**

Drafted 2026-12-15 from the CED source file, for the build Jeff started with "Build BeHistorical 7.1.
Create 5-6 photorealistic cinematic historical recreations that minimize repetition and are
historically accurate. Also come up with 5 new templates for the presentation. Be creative and tell me
if any of my rules are limiting you in the quality of your output for the entire topic. Run it." The
Phase 9 reviewers check this story against the CED source file and the scholarship; the record of what
they found is in `docs/TOPIC-7-1-CLAIM-LEDGER.md`, under "Review findings". Nothing ships until Jeff
says "ship it".

**Taught:** no dates yet. The schedule ends with the Semester 1 Final (18 December 2026) and names no
Unit 6 or Unit 7 day. The build adds no schedule entries; the dates are an open item in the report.

**Branch baseline:** `claude/stoic-dijkstra-eyfqad` (the branch this session was given, which the
session's instructions require in place of `claude/topic-7-1-build`) at `3ae99924`, which is `main`.
No remote branch has commits touching 7.1 or the shared Unit 7 files that `main` lacks. Topics 6.7 and
6.8 have not had their story-first builds yet; 7.1 does not depend on their readings (Unit 7's First &
10 is a different file from Unit 6's).

**CED source: `scripts/lib/ced-source/unit-7.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, p. 130 (topic page) and pp. 127 and 128 (Unit at a Glance). This draft quotes
that file and nothing else for what the CED requires. The Unit 7 story map (`docs/UNIT-7-STORY-MAP.md`)
was drafted in this build, from the same file, because Unit 7 had none.

---

## 1. What the CED requires (p. 130)

- **Learning objective A** (Governance): Explain how internal and external factors contributed to change in various states after 1900.

Key Concepts, all three of them:

- **KC-6.2.I**: The West dominated the global political order at the beginning of the 20th century, but both land-based and maritime empires gave way to new states by the century’s end.
- **KC-6.2.I.A**: The older, land-based Ottoman, Russian, and Qing empires collapsed due to a combination of internal and external factors. These changes in Russia eventually led to communist revolution.
- **KC-6.2.II.D**: States around the world challenged the existing political and social order, including the Mexican Revolution that arose as a result of political crisis.

- **Reasoning move:** Continuity and Change, the CED's reasoning process for 7.1 (Unit at a Glance,
  pp. 127 and 128). The learning objective asks how factors **contributed to change in states**, so
  the story is a story of change with its mechanism named: old orders broke **when pressure from inside
  (internal factors) met pressure from outside (external factors)**, and new states took their place.
  The move then asks the continuity question every time: **what changed, and what kept going?** The
  answers are the topic's sharpest lesson: new names and new claims about who should rule (a republic,
  a revolutionary constitution, a communist state, a nation-state), and much that carried on
  (strongmen and armies, foreign pressure, and the West's place at the top). KC-6.2.I sets the
  continuity frame for the whole century: the West dominated in 1900, the land empires broke first,
  and the maritime empires gave way only "by the century's end."
- **Suggested skill:** 4.B Contextualization, "Explain how a specific historical development or
  process is situated within a broader historical context." The deck models it on **Russia in 1917
  inside the First World War** (why the revolution came in 1917 and not in 1905), on its own section.
  The Skill Builder asks students to contextualize one fall of their own: **the Qing inside the
  imperialism of Unit 6** (unequal treaties, defeat by Japan, the Boxer indemnity), or **Díaz's Mexico
  inside the foreign investment of the export economies** (Topics 6.4 and 6.5).
- **Thematic focus:** Governance (GOV).
- **Illustrative examples:** none. The CED's 7.1 page gives no illustrative examples, so every named
  case here is either in a Key Concept (the Ottoman, Russian and Qing empires; Russia's communist
  revolution; the Mexican Revolution) or chosen by this story as evidence inside a claim.
- **Sample activity:** none for 7.1 in the source file.

**Three things in these sentences that are easy to drop.**
1. **"A combination of internal and external factors."** Not one or the other, and not a list: the
   two kinds worked together. Every collapse is told with both, and the story says how they combined.
2. **"These changes in Russia eventually led to communist revolution."** "Eventually": the tsar fell
   in February 1917 to a revolution that was not communist; the Bolsheviks took power in October from
   the Provisional Government that replaced him. Two revolutions, in order.
3. **"Arose as a result of political crisis"** and **"challenged the existing political and social
   order."** Mexico is not one of the three empires. It is in the topic because its revolution began
   with a political crisis (a rigged election and an aged ruler) and went on to challenge the social
   order (who owned land, oil and labor's rights). Both halves are taught.

## 2. Constraint check (what students already see, and what is out of line)

Read only for contradictions, not as the source of the story. Surfaces read: the lesson data
(`assets/data/lesson-7-1-shifting-power.js`), the renderer config, the First & 10 entry in
`scripts/lib/reading-content/unit-7.js`, the deep reading `scripts/lib/deep-reading-content/topic-7-1.js`,
the BeInTheRoom entry in `scripts/build-unit7-rooms.js` (*The Petrograd Order*), and the deep audit.

**Consistent with the CED:**
- `collegeBoardKeyConcepts` in the renderer config carries the learning objective and all three Key
  Concepts in the CED's wording.
- The targets and checkpoints cover the right content: the three empires, Russia's revolution and
  Mexico's.

**Out of line, each fixed inside this build:**
1. **The reasoning move on the page is Causation, not Continuity and Change.** The Skill Builder says
   "Topic 7.1 is a causation topic"; the last lecture card says "Every collapse in this topic is a
   causation problem"; the First & 10's skill tags and callouts are Causation, Comparison and
   Argumentation; the BeInTheRoom alignment says "Causation and comparison"; nothing teaches 4.B.
   **Fix:** the reading's callouts carry Continuity and Change and Contextualization; the Skill Builder
   teaches 4.B; Checkpoint 2 asks what changed and what continued; the lecture card and BeInTheRoom
   alignment are corrected.
2. **The BeInTheRoom names Key Concepts 7.1 does not have** (`'KC-6.2.I.A–C'`). **Fix:** the three real
   codes.
3. **The First & 10** is written above a ninth grader and in exam language ("The AP exam will ask
   you", "the AP exam cares about the sequence", "A strong claim takes a position"). It carries claims
   to check or narrow: "Britain ruled a quarter of the world's land and people" in 1900; "the West had
   nearly all of it"; "two millennia of imperial rule" (fine, but say how); "Europeans called the
   Ottoman Empire 'the sick man of Europe,' but the diagnosis fit all three"; "Mexican Revolution
   (1910–1920)" stated as fixed; "labor rights few industrial democracies matched." It credits the
   Qing's fall to "a contested republican era shaped by Sun Yat-sen" without saying who actually rose
   on 10 October 1911. It has a leftover `builderBody` (the AI Coach builder was retired 2026-08-31).
   **Fix:** rewritten from this story.
4. **The lesson data's success criterion for Russia** reads as a list to memorize ("trace the chain
   ... the Revolution of 1905, the February Revolution, the failure of the Provisional Government, and
   the October Revolution"), and the Mexico criterion names "Zapata and Villa" as required evidence.
   Neither is wrong, but neither asks for change and continuity. **Fix:** criteria rewritten to the
   story; Zapata and Villa stay as evidence, not as a checklist.
5. **The Primary Source** is an "adapted excerpt" of Lenin's April Theses that puts words in Lenin's
   mouth: "All power to the Soviets" and "The land must be transferred to the peasants" are not
   sentences of the theses (thesis 6 calls for confiscating the landed estates and nationalizing all
   land, to be disposed of by local soviets). **Fix:** the text is quoted from a published translation,
   with cuts marked.
6. **The Evidence Lab's two text plates** (the Treaty of Portsmouth and the Qing abdication) are
   author's summaries labeled as records. **Fix:** each plate quotes the document's own words from a
   published text, or is replaced.
7. **The map** is a world map of 1898, which fits KC-6.2.I but shows nothing of 1923. Kept, with a
   prompt that asks what changed by 1923 (the students have the reading for that), and checked in
   Phase 9.

## 3. The ninth-grade story

**In 1900, a handful of industrial countries sat on top of the world.** Britain, France, Germany and
the other industrial powers of Western Europe, with the United States, ruled colonies on every
inhabited continent. They had the factories, the warships and the banks. Next to them stood four old
orders that looked as if they would last: the Qing dynasty in China (ruling from Beijing since 1644),
the Romanov tsars in Russia (since 1613), the Ottoman sultans (for about six hundred years), and, in
Mexico, Porfirio Díaz (in power, with one four-year break, since 1876). **By 1923 all four were gone.**

**Each one fell when pressure from inside met pressure from outside.** Pressure from inside, an
*internal factor*: poor farmers who wanted land, peoples who wanted a nation of their own, rulers who
would not share power. Pressure from outside, an *external factor*: defeat in war, foreign armies,
foreign debts. Neither kind alone brought any of them down.

**China first.** For sixty years foreign powers had beaten the Qing in war and forced unequal treaties
on China (6.5). Japan beat China in 1895. In 1900 the Boxers, a peasant movement, attacked foreigners
and Chinese Christians, and the court backed them; an army of eight foreign nations took Beijing, and
the 1901 settlement made China pay 450 million taels of silver, with interest, over 39 years. Then the
court tried to save itself by changing: a modern New Army, new schools, an end to the old examinations
in 1905, elected provincial assemblies. The reforms trained the very people who turned on it. In 1911
the court took over provincial railways, to be built with foreign loans; protests followed, and on 10
October 1911 New Army soldiers in Wuchang rebelled. Province after province broke away. On 12 February
1912 the court gave up the throne for the six-year-old emperor, Puyi. **More than two thousand years
of rule by emperors ended.** What carried on: the general Yuan Shikai took power, tried to make himself
emperor in 1915, and after his death in 1916 China split among warlords. Foreign powers kept their
special rights.

**Mexico was not an empire, but its old order broke the same way.** Díaz brought order and railways;
foreign investors, many from the United States and Britain, put well over a billion dollars into
Mexico's railways, mines and oil. The gains went to a few: great estates swallowed village land, and by
1910 most rural families owned no land of their own. In 1910 Díaz, now eighty, had his challenger,
Francisco Madero, arrested and declared himself the winner again. That **political crisis** became a
revolution: Madero called for revolt on 20 November 1910, and Díaz resigned in May 1911. But it did not
stop with a new president. Emiliano Zapata's villagers in the south fought for their land; Pancho
Villa's armies in the north fought too; leaders fought each other for most of a decade, and the 1921
census counted almost a million fewer Mexicans than the census of 1910. The **Constitution of 1917**
challenged the existing order: the land and what lay under it belonged first to the nation, estates
could be broken up for villages, workers had an eight-hour day and the right to strike, and the Church's
power was limited. What carried on: generals still ruled, and the largest handouts of land came only in
the 1930s.

**Russia's tsar broke in a war.** Nicholas II ruled alone. In 1904 and 1905 Russia lost a war to Japan,
and in January 1905 troops fired on workers marching to the palace with a petition (Bloody Sunday).
Strikes and revolts forced the tsar to allow an elected Duma, but he kept the final say. Then came the
First World War: millions of soldiers killed, wounded or captured, food short in the cities, prices
rising. In February 1917, by Russia's old calendar, women workers in Petrograd marched for bread;
strikes spread; soldiers sent to stop them joined them; and Nicholas II gave up the throne. A
**Provisional Government** took over and kept Russia in the war, and put off giving land to the
peasants. Lenin's **Bolsheviks** promised "Peace, Land, and Bread," and in October 1917 they seized
power. **These changes in Russia led to communist revolution.** Lenin made peace with Germany in March
1918 at a huge cost in land and won a civil war. What carried on: one party ruled without free
elections, with a secret police, and by the end of 1922 it had brought most of the old empire's land
back under one government, the Soviet Union.

**The Ottomans lost the most slowly.** Nationalist movements had already turned much of the Balkans
into new states. The empire defaulted on its debts in 1875, and from 1881 a council run for its
European lenders collected some of its taxes. In 1908 the Young Turks, officers and officials who
wanted to save the empire by making it modern, forced the sultan to restore the constitution. It kept
losing anyway: Libya to Italy (1911 to 1912) and nearly all of its European land in the Balkan Wars
(1912 to 1913). In 1914 it entered the First World War on Germany's side, and in 1918 it lost: British
and French forces held its Arab lands, and Allied warships anchored off Istanbul. The 1920 peace treaty
would have carved up even Anatolia, the Turkish heartland. An Ottoman officer, Mustafa Kemal, led a
national army from Ankara and won. The sultanate ended in 1922, and on 29 October 1923 the **Republic of
Turkey** was declared, with Kemal as its president. What carried on: its leaders had been Ottoman
officers and officials, and the Arab lands did not go free; Britain and France ruled them as mandates
(7.5).

**Put together:** in thirteen years four old orders, three of them dynasties, fell, and each new state
claimed to rule for the people, the nation or the workers instead of for a dynasty. That is the change.
Strong rulers and armies, foreign pressure, and the West at the top are the continuity: Britain and
France ruled more land after the war than before it. The maritime empires gave way only later in the
century (Unit 8).

## 4. The spine

**Squeezed from inside and outside, the old orders broke. New states took their place, but much kept
going, and the West still sat on top, for now.**

Wall version: **Pressure inside. Pressure outside. The old orders broke. Much kept going.**

The spine carries both halves of the reasoning move: the change and how it happened (internal plus
external factors), and the continuity. It returns at the open (four old orders in 1900), at each fall
(inside, outside, what came next, what kept going), and at the close (the succession board).

## 5. Must-have evidence, each with a "so what"

| Evidence | Claim it proves | Mechanism | Consequence |
|---|---|---|---|
| The West's colonies, warships and banks in 1900 | KC-6.2.I's starting point | Industrial power became political power | The old land empires were squeezed by it from outside |
| The Boxer War and the 1901 indemnity | An external factor on the Qing | Defeat and debt to foreign powers | A weaker court that had to reform or fall |
| The New Policies (New Army, schools, 1905 exam abolition, assemblies) | An internal factor the court created itself | Reform trained the people who turned on it | Wuchang, 10 October 1911 |
| The 1911 railway loans and protests | Internal and external combined | Foreign loans set off provincial anger | The revolt spread |
| Puyi's abdication, 12 February 1912; Yuan Shikai; the warlords | Change and continuity | The emperor went; a strongman, then warlords, ruled | A republic in name, divided in fact |
| Díaz's railways, foreign investment and landless villages | Internal and external pressure in a state that was not an empire | Growth for a few | Anger in the countryside |
| The 1910 election and Madero's call to revolt | KC-6.2.II.D's "political crisis" | A rigged election | Díaz resigned, May 1911 |
| Zapata and Villa; the 1921 census | The revolution became social and long | Villagers and armies fought for land | A decade of war |
| The Constitution of 1917 (land and subsoil, labor, Church) | "Challenged the existing political and social order" | New rules for who owns land and oil | Land reform, mostly in the 1930s (continuity) |
| The Russo-Japanese War and Bloody Sunday, 1905 | The cracks came before the war | Defeat outside and anger inside | A Duma with little power |
| The First World War (losses, food, prices) | The context that explains 1917 (4.B) | War broke the army and fed the cities' hunger | February 1917 |
| February and October 1917 | "Eventually led to communist revolution" | Two revolutions, in order | The Bolsheviks in power |
| Brest-Litovsk, the civil war, the Soviet Union (1922) | Change and continuity | A new state built on the old empire's land | One-party rule |
| Ottoman debt (1875, 1881) and Balkan losses (1912 to 1913) | External factors before the war | Lenders and new nations | A shrinking, poorer empire |
| The Young Turks (1908) | An internal factor: reform from within | A constitution, then war | Defeat in 1918 |
| Defeat, occupation and the Republic (1918 to 1923) | Change | A national army and a new state | A Turkish nation-state; Arab lands under mandates |

## 6. Narrative beats

**Opening.** BeReady retrieves Unit 6 (unequal treaties and spheres of influence in China, 6.5; Japan
joining the imperial powers, 6.2; and what the industrial powers held in 1900). Bridge: "In 1900 the
industrial powers sat on top of the world. The old empires beside them were about to break." The
question slide: **Why did the old empires fall after 1900,
and what changed when they did?**, over the reconstruction of foreign troops parading through the
Forbidden City in August 1900.

**I. On top of the world (KC-6.2.I).** The century's two ends: 1900, the West on top and four old
orders; 2000, the empires gone and new states everywhere. 7.1 is the first crack. Then the squeeze:
internal plus external factors.

**II. China: reform too late (KC-6.2.I.A).** The squeeze on the Qing (outside: defeats, the Boxer War,
the indemnity, foreign loans; inside: reformers, soldiers and provinces the court had created). The
fall: Wuchang to the abdication. What changed and what kept going.

**III. Mexico: a political crisis (KC-6.2.II.D).** Díaz's order; the 1910 election; Zapata and
Villa; the Constitution of 1917, checked against what happened after.

**IV. Russia: war breaks the tsar (KC-6.2.I.A).** 1905; the First World War as the context
(Contextualization modeled here); February 1917 in the bread line; the Provisional Government's
choice; October; "Peace, Land, and Bread" checked against what happened after.

**V. The Ottomans: an empire becomes a nation (KC-6.2.I.A).** The squeeze; the Young Turks; defeat
and occupation; Mustafa Kemal and the Republic; what kept going.

**VI. What changed, what kept going.** The four falls side by side: the succession board. Landing:
Ankara, October 1923.

## 7. The retelling slide

**The succession board**: one row for each old order (the Qing, Díaz's Mexico, the Romanovs, the
Ottomans), with the pressure from inside, the pressure from outside, the year it fell, what came next,
and what kept going. A student who can redraw it from memory can answer the learning objective with
both halves of the reasoning move.

## 8. Owns / bridge-only (from the unit story map)

- **Owns:** KC-6.2.I, KC-6.2.I.A, KC-6.2.II.D.
- **Bridge only:** why the First World War began (7.2) and how it was fought (7.3), named only as the
  war that broke Russia and the Ottomans; the mandates (7.5); the Five-Year Plans and Mexico's 1938
  oil expropriation (7.4); the Armenian genocide (7.8), never taught as a side point of the Ottoman
  fall; decolonization (Unit 8); unequal treaties and the Opium Wars (6.5) and the Taiping Rebellion
  (5.8), retrieved, not retold.
- **Hands to 7.2:** "Two of the four old orders were finished off by one war. Why did the great powers
  go to war in 1914?"

## 9. Visuals each beat needs

Pictures are chosen in Phase 6, after this story. Jeff asked for five or six photorealistic cinematic
reconstructions that minimize repetition and are historically accurate: one place, season and kind of
scene for each, none of them battle, no violence pictured.

| Beat | What the picture must carry | Kind |
|---|---|---|
| Question slide | Foreign power inside the oldest of the old orders | AI reconstruction: foreign troops parading through the empty Forbidden City, August 1900 |
| II, the change | The emperor gone, and a sign of the new order on ordinary people | AI reconstruction: men having their queues cut in a city street, early 1912 |
| III | The revolution as a fight over land | AI reconstruction: Zapatista villagers beside a sugar hacienda in Morelos, about 1912 |
| IV | War and hunger in the capital | AI reconstruction: women in a bread line in Petrograd, February 1917 |
| V | Defeat and occupation | AI reconstruction: Allied warships in the Bosphorus off Istanbul, November 1918 |
| Landing | A new state, and what kept going | AI reconstruction: Ankara, October 1923, the modest assembly building; men still in fezzes |
| Map | KC-6.2.I in 1900 | The existing world map of 1898 |
| Evidence Lab | Real objects only | The existing photographs and portrait, with plates quoting documents' own words |

## 10. Questions for Jeff (the build makes each call and reports it; nothing here stops the build)

1. **Unit 7 story map.** Drafted in this build because none existed. The 7.1 section is decided here;
   the 7.2 to 7.9 sections are proposals for his review.
2. **Required modules.** The build chooses 02 First & 10, 05 Skill Builder, 06 Checkpoint 1, 07
   Evidence Lab and 10 Checkpoint 2, as in 6.6. The Primary Source (Lenin's April Theses) and the
   BeInTheRoom (*The Petrograd Order*) are early-finisher options.
3. **Dates.** None on the schedule; listed in the report.
4. **The Armenian genocide.** Left to 7.8 by the unit map. The Ottoman section tells the war, the
   defeat and the Republic without it; the teacher notes name it so a question can be answered and
   sent to 7.8.
5. **Pictures.** Six AI reconstructions planned (section 9). If no generator is available in the
   session, the prompts are saved and the slides fall back to real pictures already in the repo.
