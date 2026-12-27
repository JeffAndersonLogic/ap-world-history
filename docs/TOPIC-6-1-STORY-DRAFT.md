# Topic 6.1 Story Draft: Rationales for Imperialism

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**
Drafted 2026-12-08 from the CED source file, for the build Jeff started with "Start Reset 2:
build-topic 6.1." The Phase 9 reviewers check this story against the CED source file and the
scholarship; the record of what they found is in `docs/TOPIC-6-1-CLAIM-LEDGER.md`, under "Review
findings". Nothing ships until Jeff says "ship it".

**Build finished (2026-12-08):** Phases 0 to 10 done on `claude/gracious-cray-a7xe6f`; the review loop stopped at its three-pass safety valve (see the claim ledger). Waiting for Jeff's "ship it" and for 6.1's class dates.
(six cards), the Madagascar Vote scenario, the teacher deck and the student deck. Next: deep reading
check, Class Pulse model answers, Canvas overview (Phase 8), the claim ledger's PENDING rows, then
the Phase 9 review loop and the `APPROVED_UNIT6_REWRITE_BLOB` fingerprint.

**Change from beat 7, decided in Phase 7:** the deck models 4.B on the 1899 Pears' Soap
advertisement, not on Ferry's speech, because the Skill Builder asks students to contextualize Ferry
themselves and a model on the same speech would hand them the answer.

**Taught:** no dates yet. The schedule runs through 5.3 (9 December 2026), the semester finals
follow, and Jeff has not named dates for Unit 6. The build adds no schedule entries; the dates are
an open item in the report.

**Branch baseline:** `claude/gracious-cray-a7xe6f`, the one branch this session may push to (the
skill's `claude/topic-6-1-build` name is overridden by the session's branch rule, and the report
says so). The branch carries `main` at `91d62ae8` (the Unit 6 to 9 CED source files and the Unit 6
story map) plus the eBook by-region work waiting for CI. No other branch with commits not on `main`
touches Unit 6; the last Unit 6 commit on `main` before the CED source file was `0eec7841`
(6.5 and 6.8, Indian hand weaving), which this build does not touch.

**CED source: `scripts/lib/ced-source/unit-6.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, p. 116 (topic page) and pp. 113 and 114 (Unit at a Glance). This draft quotes
that file and nothing else for what the CED requires. The Unit 6 story map
(`docs/UNIT-6-STORY-MAP.md`) section for 6.1 was drafted the same day and goes through this build's
reviewer loop; section 8 says where this story follows it.

---

## 1. What the CED requires (p. 116)

- **Learning objective A** (Cultural Developments and Interactions): Explain how ideologies contributed to the development of imperialism from 1750 to 1900.

Key Concept, the only one:

- **KC-5.2.III**: A range of cultural, religious, and racial ideologies were used to justify imperialism, including Social Darwinism, nationalism, the concept of the civilizing mission, and the desire to religiously convert indigenous populations.

- **Reasoning move:** Causation, the CED's reasoning process for 6.1 (Unit at a Glance, pp. 113 and
  114). The objective asks how ideologies "contributed to" imperialism: they were **one cause among
  several**, and the Key Concept says how they worked: they "were used to justify" it. So the causal
  claim this story builds is **ideas helped empire happen by persuading the people whose votes,
  money, sons and faith an empire needed that taking other people's land was right.** It never
  becomes "ideas caused empire": the economic motives belong to 6.4 and 6.5, and the steamships,
  guns and medicine to 6.2.
- **Suggested skill:** 4.B Contextualization, "Explain how a specific historical development or
  process is situated within a broader historical context." Each argument sits inside a context
  students already know: Social Darwinism inside the nineteenth century's trust in science (5.1);
  nationalism inside the rivalry of new and old nation-states (5.1 and 5.2); the civilizing mission
  inside industrial Europe's sense of its own power (5.10); conversion inside a religious revival that
  built missionary societies from the 1790s. The skill is modeled on one speech: Jules Ferry in the
  French Chamber of Deputies, 28 July 1885.
- **Thematic focus:** Cultural Developments and Interactions (CDI).
- **Illustrative examples:** the CED prints none for 6.1. Every example in this story is the build's
  choice, and each is a claim in the ledger.
- **Sample activity:** the CED gives none for 6.1.

**Three things in these sentences that are easy to drop.**
1. **"Were used to justify."** The Key Concept describes arguments people made, not facts about the
   world. A story that says Europeans "were more advanced" and so ruled, even in passing, teaches the
   ideology instead of the history. Every claim of superiority on every surface is reported as
   somebody's claim.
2. **"Contributed to."** One cause, not the cause. A strong answer says how the ideas helped and also
   what else was driving empire.
3. **"A range of cultural, religious, and racial."** Four ideologies of three kinds, and they were
   not all the same kind of thing: one claimed to be science, one was loyalty, one a sense of duty and
   one a faith. Many who held one held others, and they often reinforced each other (Ferry used three
   in one speech).

## 2. Constraint check (what students already see, and what is out of line)

Read only for contradictions, not as the source of the story. Surfaces read: the lesson data
(`assets/data/lesson-6-1-rationales-for-imperialism.js`, hand-owned), the renderer config (written by
`scripts/build-unit6.js`, with the 6.1 Evidence Lab pool and the scenario), the First & 10 entry in
`scripts/lib/reading-content/unit-6.js`, the deep reading `scripts/lib/deep-reading-content/topic-6-1.js`,
the BeInTheRoom scenario `beintheroom/unit-6/the-mission-memorandum.html`, the deep audit and the unit
story map, and the 5.10 story draft (what students were last taught).

**Consistent with the CED:**
- The lesson data's `collegeBoardKeyConcepts` carries learning objective A and KC-5.2.III in the CED's
  wording (corrected on 2026-12-08, `efabc936`). The deep audit calls 6.1 aligned: its three learning
  targets divide KC-5.2.III cleanly.
- 5.10 hands forward: "Industrial states now needed raw materials and markets, and had new tools to
  take them. That is Unit 6." That sentence is the BeReady bridge.
- The deep reading already makes the point this story needs most: Herbert Spencer, who coined
  "survival of the fittest", opposed imperialism, so an idea does its political work through whoever
  takes it up.

**Out of line, each fixed inside this build:**
1. **A dash in running prose** in the subtitle students see ("ideologies — Social Darwinism ...
   conversion — were used"), story map conflict 7.
2. **The reasoning move and skill on the page.** The reading's badges read "Developments and
   Processes, Causation, Argumentation"; the Skill Builder teaches "Argumentation: Cause vs.
   Justification"; Checkpoint 2 says it checks "the unit's argumentation focus"; neither checkpoint
   declares a skill; nothing teaches the CED's suggested skill, 4.B Contextualization.
3. **No context for why a justification was needed.** Every surface lists four ideologies; none says
   who had to be persuaded, or why a government that had steamships and guns needed a reason at all.
   That is the causal mechanism, and it is missing.
4. **Placeholders and unverified text on the student page:**
   - The Primary Source prints "[Verify the stanza verbatim against a reliable public-domain edition
     before final publication.]" to students, and its stanza is mangled ("Half devil and half child.,
     Rudyard Kipling").
   - The lesson data's Evidence Lab task (shadowed by the renderer config) carries "[Sources are
     summarized ... verify exact excerpts ...]", and its BeInTheRoom description "[Scenario blueprint,
     HTML build pending ...]".
   - The Rhodes evidence card puts an author's summary ("Expansion is framed as a racial and national
     mission.") inside the quoted-source plate.
5. **Overreaching or wrong claims:**
   - The map says "by 1900, European powers controlled roughly 80% of the world's land surface" (twice,
     plus the key). The figure usually cited is about 84 percent by 1914, and it counts former colonies
     such as the Americas. Removed; the map module is rebuilt (call 5).
   - The reading: factories "faster than domestic markets could absorb them" (an economic motive, 6.4
     and 6.5's, and contested); "Germany unifying in 1871, Italy doing the same" (Italy, 1861);
     "Within a decade, European thinkers had stripped his biological framework"; religious conversion
     "was not cynical in the way Social Darwinism was" (a judgment no source supports).
   - The lecture card: mission stations "often preceded formal colonial control" and the disruption of
     religion "weakened existing social structures, making communities more vulnerable" (stated as a
     rule).
6. **Ownership drift into 6.2.** The Evidence Lab carries the Berlin Conference picture, a BeHistorical
   map of imperial claims, and a "Berlin Act and effective occupation" card (whose claim, that a
   paper claim "was not enough to hold territory," also overstates Article 35, which covered new
   coastal claims). The lecture's missionary card shows the Berlin Conference. All three are how
   states took land, which is 6.2's. They are replaced with evidence of the arguments.
7. **BeSurreal:** a missionary "in central Africa in 1880" visited by "a colonial administrator from
   the capital": no colonial capital governed central Africa in 1880, and the scene teaches
   conversion only. Rewritten.
8. **BeInTheRoom, "The Mission Memorandum" (London, 1890):** an invented committee asked to endorse an
   invented protectorate. Replaced with a room built on a real debate (call 8).
9. **Leftovers:** `first10.note` says "build your AI Coach prompt"; the reading carries a
   `builderBody` about the retired AI Coach builder and "then open your AI Coach"; unpadded question
   numbers ("Q1"); the Skill Builder prompt says "your AI Coach will push on it".
10. **Title** (story map conflict 4): the page reads "Rationales for Imperialism"; the CED adds "from
    1750 to 1900" (call 1).

## 3. The ninth-grade story

Unit 5 ended with a turn: industrial states needed raw materials and markets, and they had new tools
to take them. Unit 6 is what they did with that power. But having the power to take a place is not
the same as having a reason. **Today's question: what reasons did people give for empire, and how did
those reasons help it happen?**

**I. Why an empire needed reasons.** By the late 1800s, the countries building empires were run, more
and more, by elected parliaments. Taxpayers paid for every expedition, and voters chose the people who
voted the money. Young men had to sign up as soldiers and officials, and churchgoers gave the money
that sent missionaries abroad. Cheap newspapers carried every campaign to millions of readers. So a
government that wanted an empire had to **persuade** people at home. The arguments it used are called
**ideologies**: sets of ideas that explain how the world works and say what is right. The CED names
four that "were used to justify imperialism." Watch one politician use three of them in one speech.

On 28 July 1885, Jules Ferry, who had been France's prime minister until that spring, stood up in the
Chamber of Deputies to ask for money for a military expedition to Madagascar. He gave, in his own
words, three kinds of reasons: "economic ideas," "ideas of civilization," and ideas "of a political and
patriotic order." France's factories needed outlets for their goods (6.4 and 6.5 take up that
reason). France must not, by staying home, "descend from the first rank to the third or the fourth."
And: "the superior races have a right because they have a duty. They have the duty to civilize the
inferior races." Ferry was not describing the world. He was trying to win a vote.

**II. "Science" says so: Social Darwinism.** In 1859 Charles Darwin argued that living things change
over many generations because the creatures best suited to their surroundings tend to survive and have
young (natural selection). In 1864 the English writer Herbert Spencer called this "survival of the
fittest." Darwin wrote about human ancestry and race himself in 1871, and shared many of the prejudices of his time. But natural selection only describes how living things change; it does not say who should rule. Other writers claimed that it did: races and nations, they said, compete like animals, so the strong rightly rule the weak. That is
**Social Darwinism**. It took a much older belief in a **racial hierarchy**, a ranking of peoples with
Europeans on top, and dressed it in the language of science, at a time when many readers trusted
science more than anything (5.1). Its trick was to turn power into proof: if Britain ruled India, that
showed the British were "fitter," so British rule was natural. Cecil Rhodes, who made a fortune in
South African diamonds, wrote in 1877, "I contend that we are the finest race in the world and that the
more of the world we inhabit the better it is for the human race." **The twist:** Spencer himself
opposed imperialism all his life. Once an idea is out in the world, the people who use it decide what
it is for.

**III. The nation's place: nationalism.** Topics 5.1 and 5.2 showed nationalism, loyalty to a nation,
building new states such as Italy (1861) and Germany (1871). After 1871 the great powers measured
themselves against each other, and colonies became a way to keep score: a country with an empire was a
first-rank power, a country without one was falling behind. That was Ferry's "first rank" argument. In
Germany, a latecomer to empire, the foreign secretary Bernhard von Bülow told the Reichstag in 1897
that Germany wanted to put no one in the shade but demanded "our place in the sun." Newspapers turned
far-off campaigns into national victories. **Nationalism** made empire feel like patriotism: to doubt it
was to doubt your own country.

**IV. A duty to "civilize": the civilizing mission.** The **civilizing mission** was the claim that
ruling other peoples was a duty, even a sacrifice, because the rulers were bringing them something
better: schools, railways, law, medicine, an end to the slave trade. It was older than Darwin. In
British India in 1835, the official Thomas Macaulay argued for English-language schools to create "a
class of persons, Indian in blood and colour, but English in taste, in opinions, in morals, and in
intellect." In 1899 the British poet Rudyard Kipling urged the United States, which had just taken the
Philippines, to "Take up the White Man's burden," and called the Filipinos "Half-devil and
half-child." That is **paternalism**: treating whole peoples as children who need a guardian. The
argument hid two things: the people being "civilized" were never asked, and they already had
civilizations of their own. At least one listener said so out loud. A few days after Ferry's speech,
Georges Clemenceau answered him in the same chamber: "Superior races? Inferior races? That is easily
said!" and called Ferry's case a claim that force comes before right.

**V. Saving souls: religious conversion.** From the 1790s, a Protestant religious revival in Britain
founded **missionary societies** (the Baptist Missionary Society in 1792, the London Missionary
Society in 1795, the Church Missionary Society in 1799), paid for by ordinary churchgoers, to send
missionaries to Asia, Africa and the Pacific. Catholic missions grew too, many of them French. Most
missionaries went for their faith, not for a flag: they learned local languages, translated the Bible
and ran schools. But the **desire to convert** people became an argument for empire in two ways. At
home it made empire sound like a mission of love: in 1857 the missionary explorer David Livingstone
told an audience at Cambridge that he was going back to Africa "to try to make an open path for
commerce and Christianity." And abroad, an attack on missionaries could become a reason for a state
to act: when France and Spain sent warships to Vietnam in 1858, they gave the execution of Catholic
missionaries as a reason.

**VI. Put it together: how the ideas helped cause empire.** The ideas were not the only cause. Factories
wanted cotton, rubber and markets (6.4 and 6.5), and steamships, rifles and quinine made conquest
possible (6.2). What the ideas did was different: they **persuaded**. They got parliaments to vote the
money, young men to enlist, churchgoers to give, and officials to believe they were doing good. They
**reinforced each other**: Ferry put race, nation and civilizing in one speech. And they **were hard to
argue with**: if conquest succeeded, Social Darwinism called that proof, and if a people resisted, the
civilizing mission called that a sign they needed civilizing. Each argument was about people who were
not in the room when it was made. **Next, in 6.2: those were the reasons people gave. How did states
actually take and hold the land?**

## 4. The spine

**Empire had to be sold at home.** Four ideas did the selling: science (Social Darwinism), the nation
(nationalism), duty (the civilizing mission) and faith (conversion). Each persuaded someone an empire
needed, and each was about people who were never asked.

Why this spine: the Key Concept says the ideologies "were used to justify"; the objective says they
"contributed to" imperialism. "Sold at home" carries both: who the argument was for (the voters,
soldiers, donors and officials an empire needed) is the mechanism by which an idea becomes a cause.
It also guards against the main misconception, that the ideas were true descriptions, because a
thing that is sold is a claim, not a fact.

## 5. Must-have evidence and what each one proves

| Evidence | CED anchor | What it proves |
|---|---|---|
| Parliaments, taxpayers, soldiers, donors and newspapers in the late 1800s | LO A ("contributed to") | The **mechanism**: why a justification was needed at all. |
| Jules Ferry, Chamber of Deputies, 28 July 1885 | KC-5.2.III (nationalism, civilizing mission, racial hierarchy) | The ideologies were **arguments made to win a vote**, and they **reinforced each other** in one speech. |
| Darwin 1859; Spencer's "survival of the fittest," 1864; Social Darwinism applied to races and nations | KC-5.2.III ("Social Darwinism") | A **racial ideology dressed as science**, which turned power into proof. |
| Rhodes, 1877 | KC-5.2.III ("racial ideologies") | How a builder of empire **wrote** that belief. |
| Spencer opposed imperialism | KC-5.2.III ("were used") | An idea's political work is done **by whoever uses it**. |
| Italy 1861, Germany 1871; Bülow's "place in the sun," 1897; Ferry's "first rank" | KC-5.2.III ("nationalism") | Colonies as a **scoreboard of national rank**. |
| Macaulay, 1835; Kipling, 1899 | KC-5.2.III ("civilizing mission") | Rule framed as a **duty**, older than Darwin and spoken to the United States too; **paternalism**. |
| Clemenceau, 31 July 1885 | KC-5.2.III ("were used to justify") | The arguments **were contested at home**; they were claims, not facts. |
| Missionary societies, 1792 to 1799; Livingstone, 1857 | KC-5.2.III ("the desire to religiously convert") | Conversion as a **sincere faith** that also became **an argument for empire**. |
| France and Spain in Vietnam, 1858 | KC-5.2.III (conversion) | The execution of missionaries given as **a reason for a state to act**. |

Named examples are evidence inside a claim. None earns its own slide unless the story needs it.

## 6. Narrative beats

1. **Teacher Preflight.**
2. **BeReady.** No notes. Three prompts from memory:
   (a) From 5.10: by 1900, what did industrial factories need more of from the rest of the world?
       (Raw materials such as cotton and rubber, and markets to sell to.)
   (b) From 5.1: what is nationalism? (Loyalty to a nation, a people who share a language, history or
       culture, and the belief that it should have its own state.)
   (c) From 5.2: name one new nation-state that unified in the 1860s or 1870s. (Italy, 1861; Germany,
       1871.)
   **Bridge:** "Industrial states needed the world's raw materials and markets, and had new tools to
   take them. But having the power to take a place is not the same as having a reason. Today: what
   reasons did they give, and how did those reasons help empire happen?"
3. **Topic question on screen, over a cinematic picture:** What reasons did people give for empire, and
   how did those reasons help it happen?
4. **Road map** (the outline's section headers).
5. **First & 10.**
6. **Why an empire needed reasons** (section I): the people an empire needed at home.
7. **One speech, three reasons: Ferry, 28 July 1885** (section I, KC-5.2.III), with the skill (4.B)
   modeled on it: the speech in its context.
8. **"Science" says so** (section II, KC-5.2.III): Darwin, Spencer, Social Darwinism, Rhodes, and the
   twist.
9. **The nation's place** (section III, KC-5.2.III): the scoreboard, Bülow.
10. **A duty to "civilize"** (section IV, KC-5.2.III): Macaulay, Kipling, paternalism.
11. **"Easily said": the argument contested** (section IV, KC-5.2.III): Clemenceau.
12. **Saving souls** (section V, KC-5.2.III): the societies, Livingstone, Vietnam 1858.
13. **How the ideas helped cause empire** (section VI): persuaded, reinforced, hard to argue with.
14. **Retelling slide** (section 7).
15. **Work Time launch pad.**
16. **Landing, over a cinematic picture.**

## 7. Retelling slide

A cause chain, so a student can redraw it from memory:

**Context:** industrial power and rivalry; parliaments, taxpayers, soldiers, churchgoers and newspapers
→ **The need:** an empire needed people at home to pay, serve, give and believe → **Four arguments:**
science (Social Darwinism), the nation (nationalism), duty (the civilizing mission), faith (conversion)
→ **The effect:** votes for money, men in uniform, missionaries abroad, officials sure they were right →
**Result:** empire grew faster and was harder to oppose.

Result line: **Empire had to be sold at home. Four ideas sold it. None of them asked the people it was
about.**

Why this shape: the reasoning move is Causation and the objective's verb is "contributed to." The chain
shows the mechanism (persuasion of the people an empire needed) between the ideas and the result, which
is what separates "the ideas helped cause" from "the ideas caused." The retelling slide's notes name the
other causes (6.2, 6.4, 6.5) so a student can place the ideas among them.

## 8. Owns / bridge-only (from the unit story map)

- **6.1 owns:** KC-5.2.III, all four ideologies, with what each claimed and who it persuaded.
- **Bridge only:** the conquests themselves (6.2): Madagascar, Vietnam and the Philippines are named as
  where an argument was aimed, not taught; the Berlin Conference leaves the 6.1 surfaces. Resistance by
  the colonized (6.3): not taught; Clemenceau's reply is an argument at home, inside 6.1's "were used to
  justify." The economic motives (6.4 and 6.5): Ferry's "outlets" are named as his first reason and left
  to them. Nationalism as a new idea (5.1) and unification (5.2): retrieved in BeReady and one clause.
- **Story map change:** none to ownership. The spine's wording is tightened ("Empire had to be sold at
  home") from the map's "Empires needed reasons that sounded right to the people at home"; the meaning is
  the same.
- **Hands to 6.2:** "Those were the reasons people gave. How did states actually take and hold the
  land?" (the story map's line).

## 9. Fact-check list (the full claim ledger is `docs/TOPIC-6-1-CLAIM-LEDGER.md`)

The new claims, and the ones most likely to be wrong by the defect classes Units 2 to 5 kept finding:

- **Quotations,** each against the original text and an edition: Ferry (28 July 1885, the Assemblée
  nationale's text; Fordham's English version misdates it 28 March 1884); Clemenceau (31 July 1885
  on the Assemblée nationale's page; some sources say 30 July, so students read "a few days later"); Rhodes (1877); Bülow (6 December 1897); Macaulay (2 February 1835); Kipling
  (1899); Livingstone (4 December 1857, wording varies between reports).
- **Dates and numbers:** Darwin 1859; Spencer 1864; Italy 1861; Germany 1871; the societies 1792, 1795,
  1799; France and Spain in Vietnam 1858; Ferry "prime minister until that spring" (his government fell on 30
  March 1885).
- **Superlatives and single causes to keep out:** "ideas caused empire"; "Europeans were more advanced";
  "missionaries were agents of empire"; "Darwin was a Social Darwinist"; "Europe controlled 80 percent of
  the world by 1900"; "the first."
- **Claims about motive,** stated with care: "most missionaries went for their faith"; "Spencer opposed
  imperialism"; the reasons France gave in 1858.

## 10. Visual requirements per beat

Pictures are checked in Phase 6.

| Beat | Historical object or visual | Why it carries the claim | Watch for |
|---|---|---|---|
| 3 | A parliament chamber in debate, 1880s (cinematic reconstruction or a period engraving) | The question: empire argued at home, before a vote. | Not a specific identifiable sitting unless it is one. |
| 7 | A period portrait or engraving of Jules Ferry | One man, one speech, three reasons. | A portrait is not evidence of the speech. |
| 8 | Herbert Spencer portrait (in the repo) | The man behind the phrase, who opposed empire. | Spencer is not the Social Darwinist imperialist; caption says so. |
| 9 | Linley Sambourne, "The Rhodes Colossus," Punch, 1892 (in the repo) | National pride and one man's ambition over a continent. | A cartoon by a British magazine. |
| 10 | Kipling's poem as text; a period advertisement that uses the "burden" | The civilizing mission sold to ordinary readers. | Racist imagery: show it only if the slide's purpose is to question it. |
| 12 | A missionary society magazine page, a mission school photograph, or a portrait of Livingstone | Conversion as faith and as argument. | A posed photograph made for donors. |
| 14 | The cause chain (template) | | |
| 16 | Landing, cinematic | The spine. | |

## 11. Calls made in this build (reported for Jeff to overrule)

Under the standing rule, nothing here waits for Jeff. Each call is listed with its reason in the final
report.

1. **Title:** the page keeps "Rationales for Imperialism" (the CED's title without "from 1750 to 1900,"
   which every Unit 6 page drops and the hub, eBook and Canvas use). The reading's title is "Selling
   Empire at Home," on the reading, both lesson files, the deck and Canvas.
2. **Skill Builder skill:** moves to the CED's suggested skill, 4.B Contextualization, practiced on
   Ferry's 1885 speech.
3. **Learning targets:** three. (1) Why an empire needed reasons that persuaded people at home
   (context, LO A). (2) What each of the four ideologies claimed (KC-5.2.III). (3) How the ideologies
   contributed to imperialism, and what they left out (LO A, Causation). Checkpoint 1 assesses Targets
   1 and 2; Checkpoint 2 assesses Target 3 and the learning objective and declares Causation.
4. **Primary Source:** Kipling, "The White Man's Burden" (1899), first stanza, verbatim, with three
   questions. The placeholder is removed.
5. **Map module:** a map of the speeches, not of the conquests: where each argument in this story was
   made (Paris, London, Berlin, Cambridge, Calcutta) and where it was aimed (Madagascar, the
   Philippines, Vietnam, India, southern Africa). The 80 percent claim is removed.
6. **Evidence Lab:** evidence of the arguments, not of the conquests: the Rhodes Colossus cartoon, and
   text plates of Rhodes (1877), Ferry (1885), Clemenceau (1885), Bülow (1897) and Livingstone (1857),
   each quoting only the source. The Berlin Conference, the claims map and the Berlin Act card leave
   for 6.2.
7. **BeSurreal:** a French deputy on the evening of 28 July 1885, after Ferry's speech, deciding how to
   vote on the Madagascar money.
8. **BeInTheRoom:** replaced with a room built on the July 1885 debate if the outcome of the vote can be
   verified, so the debrief can tell students what really happened; otherwise the existing room is
   rewritten around real arguments. Decided in Phase 7 and recorded here.
9. **Deep reading:** kept, checked against this story and the ledger, and corrected where it disagrees.
10. **Required modules** (Phase 8): 02 First & 10, 05 Skill Builder (4.B on Ferry), 06 Checkpoint 1,
    08 Primary Source (Kipling), 10 Checkpoint 2. Evidence Lab optional.
