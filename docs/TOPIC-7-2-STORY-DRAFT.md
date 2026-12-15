# Topic 7.2 Story Draft: Causes of World War I

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**

Drafted 2026-12-15 from the CED source file, for the build Jeff started with "Build BeHistorical 7.2.
Create 5-6 photorealistic cinematic historical recreations that minimize repetition and are
historically accurate. Also come up with 5 new templates for the presentation. Be creative and tell me
if any of my rules are limiting you in the quality of your output for the entire topic. Run it." The
Phase 9 reviewers check this story against the CED source file and the scholarship; the record of what
they found is in `docs/TOPIC-7-2-CLAIM-LEDGER.md`, under "Review findings". Nothing ships until Jeff
says "ship it".

**Taught:** no dates yet. The schedule ends with the Semester 1 Final (18 December 2026) and names no
Unit 7 day. The build adds no schedule entries; the dates are an open item in the report.

**Branch baseline:** `claude/topic-7-2-build`, branched from the 7.1 working branch
`claude/stoic-dijkstra-eyfqad` at `ac08c3ca` (7.1 Phases 1 to 4: the Unit 7 story map, 7.1's story
draft and claim ledger). 7.1 has not reached `main` and its build is still running in another session,
so this branch starts from its work, as the build-topic skill requires, and the report says so. The two
topics share `scripts/lib/reading-content/unit-7.js`, `scripts/build-unit7-rooms.js` and the slide
template library; this build changes only 7.2's entries in the shared files.

**CED source: `scripts/lib/ced-source/unit-7.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, p. 131 (topic page) and pp. 127 and 128 (Unit at a Glance). This draft quotes
that file and nothing else for what the CED requires.

---

## 1. What the CED requires (p. 131)

- **Learning objective B** (Governance): Explain the causes and consequences of World War I.

Key Concept, the only one on the page:

- **KC-6.2.IV.B.i**: The causes of World War I included imperialist expansion and competition for resources. In addition, territorial and regional conflicts combined with a flawed alliance system and intense nationalism to escalate the tensions into global conflict.

- **Reasoning move:** Causation, the CED's reasoning process for 7.2 (Unit at a Glance, pp. 127 and
  128). The Key Concept is itself a causal argument in two sentences, and the story keeps its shape.
  **Sentence one names where the tension came from**: imperialist expansion and competition for
  resources. **Sentence two names how the tension became a world war**: territorial and regional
  conflicts **combined with** a flawed alliance system and intense nationalism **to escalate** it. So
  the story is told as **tension, then escalation**: competition for empire made the great powers
  rivals; quarrels over land, a web of promises and fierce national pride turned one murder in
  Sarajevo into a war of every great power in Europe, and then, through their empires, of the world.
- **Suggested skill:** 1.B Developments and Processes, "Explain a historical concept, development, or
  process." The process is the **escalation** itself: the deck models 1.B on the five weeks of July
  1914 (section VI), naming each step, the decision that made it, and which of the four causes it
  shows. The Skill Builder asks students to explain the process themselves, step by step, with the
  cause at each step.
- **Thematic focus:** Governance (GOV).
- **Illustrative examples:** none. The CED's 7.2 page gives no illustrative examples, so every named
  case here (Morocco, the naval race, Bosnia, the Balkan Wars, the alliances, Sarajevo, the July Crisis)
  is chosen by this story as evidence inside one of the Key Concept's four causes.
- **Sample activity:** none for 7.2 in the source file.

**Three things in these words that are easy to drop.**

1. **"Causes and consequences."** The learning objective asks for both; the Key Concept names only
   causes. The deep audit's repair stands: the topic stays about causes and ends with a short bridge
   to the consequences the next topics teach (empires broken, 7.1; a peace and mandates, 7.5; economic
   crisis, 7.4), never a second lesson.
2. **"Combined with ... to escalate."** The four causes are not a list to memorize (the old "MAIN"
   acronym, which also adds militarism and drops "regional conflicts"). The CED's claim is that they
   worked **together**, and that three of them did the **escalating**. A student must be able to say
   how each one pushed the next step.
3. **"Into global conflict."** A war that began between Austria-Hungary and Serbia became global
   because the great powers were empires: their colonies, dominions and allies fought too, from
   Togoland to the Pacific, and Japan and the Ottoman Empire joined in 1914. That is where sentence
   one (imperial expansion) returns at the end.

## 2. Constraint check (what students already see, and what is out of line)

Read only for contradictions, not as the source of the story. Surfaces read: the lesson data
(`assets/data/lesson-7-2-causes-wwi.js`), the renderer config (`assets/data/lesson-7-2-renderer-config.js`),
the First & 10 entry in `scripts/lib/reading-content/unit-7.js`, the deep reading
`scripts/lib/deep-reading-content/topic-7-2.js`, the BeInTheRoom entry in `scripts/build-unit7-rooms.js`
(*The July Crisis Telegram*), the Unit 7 story map and the deep audit.

**Consistent with the CED:**
- `collegeBoardKeyConcepts` carries the learning objective and KC-6.2.IV.B.i in the CED's wording.
- The targets and checkpoints cover the four causes, and the cause structure matches the Key Concept.
- The Skill Builder already says "causation".

**Out of line, each fixed inside this build:**
1. **The suggested skill is not taught.** Nothing on the page teaches 1.B (explain a process); the
   Skill Builder and the reading's callouts teach ranking and argument (6.D-style work that belongs to
   7.9). **Fix:** the Skill Builder teaches 1.B on the escalation; the reading's callouts carry
   Causation and the process; ranking stays as one question, not the frame.
2. **"Consequences" is not taught at all** (the deep audit's finding). **Fix:** a short closing bridge
   in the reading and on the last story slide names the consequences and sends each to the topic
   that teaches it, as the story map says. The checkpoints stay on causes, because the Key Concept
   does.
3. **The Primary Source puts words in the Kaiser's mouth.** It is an "adapted excerpt" of the 6 July
   1914 telegram that opens "His Majesty the Kaiser desires me to say that Austria-Hungary may rely
   upon Germany's full support" and adds "the present moment is more favorable than a later one,"
   neither of which is in the telegram. **Fix:** the telegram quoted from the 1924 Carnegie Endowment
   translation (*Outbreak of the World War: German Documents Collected by Karl Kautsky*, No. 15), with
   cuts marked.
4. **Myths and overreaches on the page**: "the Berlin Conference divided [Africa] on paper" (it set
   rules for claiming the coast and the Congo basin; most of the partition came by treaties and
   conquest after it); "an ultimatum designed to be refused" and "drafted to be refused" stated as fact
   (Vienna's leaders expected and largely wanted refusal, but say it as their aim, with the evidence);
   "alliance obligations ... exactly what it promised" (Italy, an ally, stayed out in 1914 and Britain
   had no treaty obligation to France); "the 'powder keg of Europe'" said to be what "Europeans called
   the Balkans" (the page gives no source for who called it that, or when; keep it as our metaphor); "roughly 29 dreadnought-type battleships to
   Germany's 17" (mixes battleships and battlecruisers). **Fix:** rewritten from this story, each
   claim in the ledger.
5. **The First & 10 is written in exam language** ("The AP exam will ask you which layer mattered
   most", "On the exam, connect it", "Strong AP writing") and has a leftover `builderBody` and a
   `first10.note` telling students to "build your AI Coach prompt" (the builder was retired
   2026-08-31). **Fix:** rewritten; the leftovers removed.
6. **Lecture-card images repeat** (the alliance map three times, the Rhodes cartoon twice, the
   Sarajevo illustration twice) and the Rhodes cartoon is captioned as evidence of nationalism and the
   naval race, which it does not show. **Fix:** each card carries its own picture or the local art.
7. **The BeSurreal** says the driver "had not been told the route had changed" and Princip was
   standing "outside a Sarajevo delicatessen" (Schiller's delicatessen is the traditional account;
   both are commonly told but the first is disputed in detail). **Fix:** narrowed to what the
   sources agree on, in the ledger.

## 3. The ninth-grade story

**On 28 June 1914 a nineteen-year-old student shot two people in Sarajevo, a city in Bosnia, then part
of Austria-Hungary.** They were Archduke Franz Ferdinand, the man next in line to rule Austria-Hungary,
and his wife Sophie. Five weeks later every great power in Europe but Italy was at war. By November the
war had spread to Africa, the Middle East and the Pacific. **Why did one murder become a world war?**

The CED's answer has two parts. **First, tension**: the great powers were empires, competing with each
other all over the world. **Second, escalation**: three more things took that tension and made it a
general war: quarrels over land, a web of promises, and fierce pride in the nation.

**Tension: competing for empire.** By 1914 a handful of European states, with the United States and
Japan, ruled most of the world. (Unit 6 told how.) Seven European states had claimed almost all of
Africa, which left little to grab without taking it from a rival. They wanted land, raw materials and
markets: rubber, cotton, copper and, more and more, oil. **Germany**, united only in 1871, came late and
wanted "a place in the sun." Twice it challenged France over **Morocco**. In 1905 the Kaiser landed at
Tangier and spoke up for Morocco's independence; at a conference in 1906 Britain backed France. On 1
July 1911 a small German gunboat, the *Panther*, anchored at **Agadir**; Britain warned Germany off in
public, and in November Germany accepted a slice of the French Congo and let France take Morocco. War
was avoided both times, but each crisis pushed Britain and France closer and left Germany feeling
surrounded. At sea, Germany built a battle fleet, and Britain, which depended on its navy and its
empire, answered with HMS *Dreadnought* (1906) and a race to build more great battleships than Germany.
Britain stayed ahead, but it now treated Germany as its main rival.

**Escalation 1: quarrels over land.** Some quarrels were in Europe itself. France had lost **Alsace and
Lorraine** to Germany in 1871. The hottest quarrel was in the **Balkans**, where the Ottoman Empire was
retreating (7.1). **Austria-Hungary** had run Bosnia since 1878 and annexed it in 1908; Serbia, which
wanted Bosnia's South Slavs, was furious, and Russia, Serbia's protector, had to back down when Germany
stood by Austria-Hungary. In the **Balkan Wars** of 1912 and 1913, Serbia and its neighbors took almost
all of the Ottomans' European land, and Serbia nearly doubled in size. Austria-Hungary, an empire of
many peoples, saw a bigger Serbia as a danger to its own survival. Russia did not want to back down a
second time.

**Escalation 2: a web of promises.** The great powers had split into two groups. **Germany and
Austria-Hungary** had been allies since 1879, and Italy joined them in 1882: the **Triple Alliance**.
**France and Russia** became allies in 1894. **Britain** settled its quarrels with France in 1904 and
with Russia in 1907: the **Triple Entente**. The alliances were meant to scare rivals out of a war. Their
flaws: they tied every local quarrel to the whole of Europe; some promises were secret, so no one was
sure what the other side would do; Britain's were not promises at all, so Germany could hope Britain
would stay out; and the generals' plans ran on fixed timetables. Germany's plan, if it had to fight
Russia, was to strike France first, through neutral Belgium, before Russia's huge army was ready. Its
generals treated Russia mobilizing (calling up its armies) as the start of war.

**Escalation 3: pride in the nation.** **Nationalism** ran through all of it. In the Balkans it meant
peoples who wanted a nation of their own: the gunman, **Gavrilo Princip**, belonged to Young Bosnia, a
group of students who wanted Bosnia's South Slavs out of Austria-Hungary and joined to Serbia, and
officers of a secret Serbian society, the Black Hand, gave them pistols and bombs. To the rulers of
Austria-Hungary that same nationalism threatened to break their empire apart. In the great powers it
meant pride, newspapers that sneered at rival nations, and leaders who believed that backing down
would cost them their standing, and perhaps their empire.

**Five weeks.** The process is the **escalation**, and each step was a decision:
- **28 June:** Franz Ferdinand and Sophie are killed in Sarajevo.
- **5 and 6 July:** Germany promises to "faithfully stand by Austria-Hungary," whatever it does about
  Serbia: the **Blank Check**.
- **23 July:** Austria-Hungary sends Serbia an **ultimatum** with 48 hours to answer. Its leaders
  expected it to be refused.
- **25 July:** Serbia accepts most of it but refuses to let Austro-Hungarian officials take part in an
  investigation inside Serbia. Austria-Hungary breaks off relations.
- **28 July:** Austria-Hungary declares war on Serbia. Russia backs Serbia.
- **30 July:** Russia orders its whole army to mobilize.
- **1 August:** Germany declares war on Russia. France, Russia's ally, mobilizes.
- **3 August:** Germany declares war on France.
- **4 August:** German armies cross into **Belgium**; Britain, which had promised in 1839 to protect
  Belgium's neutrality, declares war on Germany.

Not every promise held: **Italy**, an ally of Germany, declared itself neutral, saying the alliance was
for defense only, and joined the other side in 1915. The alliances did not decide alone; leaders made
choices at every step, but the alliances and the war plans made each choice harder to stop.

**Global conflict.** Because the powers were empires, a European war was a world war almost at once.
When Britain declared war, so did India, Canada, Australia, New Zealand and South Africa, which
Britain spoke for. Fighting began in German Togoland in August. Japan, allied with Britain, declared war
on Germany on 23 August and took its colonies in China and the Pacific. The Ottoman Empire joined
Germany at the end of October. In September, soldiers of the Indian Army landed at Marseille to fight
in France. Imperialism had built the tension; now the empires carried the war around the world.

**What the war left (the consequences, carried by later topics).** About 9 million soldiers were
killed (7.3 tells how). Four empires fell, the Russian, German, Austro-Hungarian and Ottoman (7.1 told
two of them). New states appeared in eastern Europe; Britain and France took over Germany's colonies
and the Ottomans' Arab lands as mandates (7.5); Europe's economies came out of the war deep in debt
(7.4); and the peace itself helped cause the next war (7.6).

## 4. The spine

**Competing for empire built the tension. Quarrels over land, a web of promises and fierce national
pride escalated it, so one murder in Sarajevo became a world war.**

Wall version: **Empires built the tension. Land, promises and pride lit it. One murder, a world war.**

The spine carries the Key Concept's two sentences in order (tension, then the three escalators) and
the learning objective's question. It returns at the open (one murder, a world war), at each cause
(which part of the fuse is this?), at the five weeks (which cause is at work in this step?), and at the
close (the empires carry the war around the world).

## 5. Must-have evidence, each with a "so what"

| Evidence | Claim it proves | Mechanism | Consequence |
|---|---|---|---|
| Africa claimed by seven European states by 1914 | Imperialist expansion and competition | Little left to take without taking from a rival | Rivalry moved from distant land to each other |
| Morocco, 1905 to 1906 and 1911 (Agadir) | Competition for colonies brought the powers near war | Germany tested France; Britain backed France | Britain and France closer; Germany felt surrounded |
| The naval race (*Dreadnought*, 1906) | Competition for power and trade at sea | Each new ship looked like a threat | Britain treated Germany as its chief rival |
| Alsace-Lorraine (1871) | A territorial conflict inside Europe | A lost province kept France and Germany apart | France and Germany on opposite sides |
| Bosnia, 1908 to 1909 | A regional conflict | Austria-Hungary annexed; Serbia and Russia humiliated | Russia unwilling to back down again |
| The Balkan Wars, 1912 to 1913 | Regional conflicts as Ottoman power retreated | Serbia nearly doubled | Austria-Hungary feared for its survival |
| The two groups (1879, 1882, 1894, 1904, 1907) | A flawed alliance system | Every local quarrel tied to all of Europe | A Balkan war could not stay local |
| Germany's war plan and Belgium (1839 treaty) | The flaw in the plans | Fight Russia meant strike France through Belgium | Britain came in on 4 August |
| Young Bosnia, Princip and the Black Hand | Intense nationalism | South Slav nationalism against an empire | The murder of 28 June |
| Austria-Hungary's fear and the great powers' pride | Intense nationalism among the powers | Backing down looked like weakness | Each side chose the next step |
| The Blank Check, 6 July | The alliance system at work | Germany's promise freed Austria-Hungary to act | The ultimatum |
| The ultimatum, the reply and the declarations (23 July to 4 August) | Escalation into a general war (1.B, the process) | One decision set off the next | Every great power but Italy at war |
| Italy's neutrality | The alliances were not automatic | Leaders chose | A myth corrected |
| The empires at war (India, Togoland, Japan, the Ottomans, Marseille) | "Into global conflict" | Empires brought their colonies and allies | A world war |

## 6. Narrative beats

**Opening.** BeReady retrieves 7.1 (four old orders broke from pressure inside and outside; which
two did a war finish off?) and Unit 6 (the Scramble for Africa; why industrial powers wanted colonies).
Bridge, from 7.1's hand-off: "Two of the four old orders were finished off by one war. Why did the great
powers go to war in 1914?" The question slide: **Why did one murder in Sarajevo become a world war?**,
over the reconstruction of the riverside at Sarajevo on the morning of 28 June 1914.

**I. One murder, a world war (LO B).** Europe in 1914: five great powers and their empires. The two
parts of the answer: tension, then escalation.

**II. Competing for empire (KC-6.2.IV.B.i, sentence one).** Africa claimed; Morocco twice (Agadir,
1911); the naval race. The near misses, crises settled without war, begin here.

**III. Quarrels over land (sentence two: territorial and regional conflicts).** Alsace-Lorraine;
Bosnia 1908; the Balkan Wars. The near misses continue: 1908, 1912 to 1913, each settled.

**IV. A web of promises (sentence two: a flawed alliance system).** The two groups and what was wrong
with them; the war plan and Belgium.

**V. Pride in the nation (sentence two: intense nationalism).** Young Bosnia and the Black Hand;
Austria-Hungary's fear; pride and the press.

**VI. Five weeks (the escalation, 1.B modeled).** The calendar of July 1914; the decisions, telegram by
telegram (the Blank Check read in its own words); Italy's choice.

**VII. A world war, and what it left.** The empires go to war; the consequences named and sent
forward. The retelling slide (the powder and the fuse); landing: Marseille, September 1914.

## 7. The retelling slide

**The powder and the fuse**: four kegs for the four causes (imperial competition, quarrels over land,
the web of promises, nationalism), each with one piece of evidence, and one fuse running from Sarajevo
through the five weeks to "a world war", with each step marked by the cause it shows. A student who can
redraw it can answer the learning objective's "causes" half and explain the process (1.B). The
metaphor is the course's, not the period's, and the notes say so.

## 8. Owns / bridge-only (from the unit story map)

- **Owns:** KC-6.2.IV.B.i, and learning objective B's causes; the consequences only as a bridge.
- **Bridge only:** how the war was fought, its weapons, propaganda and casualties (7.3); the collapse of
  the Russian and Ottoman empires (7.1, retrieved, not retold); the peace treaties and mandates (7.5);
  postwar economies (7.4); the causes of the Second World War (7.6); the Armenian genocide (7.8), not
  mentioned in this topic; the Scramble for Africa and the rationales for imperialism (Unit 6),
  retrieved, not retold.
- **Hands to 7.3:** "The powers expected a short war. How do you fight a war that uses up a whole
  society?"

## 9. Visuals each beat needs

Pictures are chosen in Phase 6, after this story. Jeff asked for five or six photorealistic cinematic
reconstructions that minimize repetition and are historically accurate: one place, season and kind
of scene for each, none of them a battle, and no violence pictured (the murder is told, never shown).

| Beat | What the picture must carry | Kind |
|---|---|---|
| Question slide | An ordinary morning in Sarajevo, before | AI reconstruction: the riverside quay and the town hall, 28 June 1914 |
| II | Competition for empire on another continent | AI reconstruction: Agadir from the kasbah, a small German warship in the bay, July 1911 |
| III | A border redrawn by the Balkan Wars | AI reconstruction: a new Serbian border post in the Macedonian hills, 1913 |
| V | Nationalism and mobilization among ordinary people | AI reconstruction: Parisians reading the general mobilization poster, 2 August 1914 |
| VI | Decisions made by telegram | AI reconstruction: a foreign ministry telegraph room at night, July 1914 |
| Landing | The empires carry the war around the world | AI reconstruction: soldiers of the Indian Army landing at Marseille, September 1914 |
| IV | The alliances | Generated diagram (the web of promises) and the existing 1914 alliance map |
| Evidence Lab | Real objects only | The 1914 alliance map, Punch's Rhodes Colossus (1892), the *Domenica del Corriere* Sarajevo illustration (1914), the French mobilization poster (1914), Kladderadatsch's *Der Stänker* (1914), a 1913 Balkan map |

## 10. Open decisions for Jeff (the build makes each call and reports it; nothing here stops the build)

1. **Unit 7 story map.** The 7.2 section was a proposal in the map the 7.1 build drafted. This build
   follows it and fills it in (the spine above); the map's 7.2 section is updated to match.
2. **Required modules.** The build chooses 02 First & 10, 05 Skill Builder, 06 Checkpoint 1, 07
   Evidence Lab and 10 Checkpoint 2, as in 6.6 and 7.1. The Primary Source (the Blank Check) and the
   BeInTheRoom (*The July Crisis Telegram*) are early-finisher options.
3. **Dates.** None on the schedule; listed in the report.
4. **The ranking question.** "Which cause mattered most?" is 7.9's job (6.D). It stays in 7.2 as one
   First & 10 question and an early-finisher prompt, not as the frame of the Skill Builder.
5. **Who was to blame.** Historians still argue how much each government is responsible (Fischer and
   his critics; Clark's *Sleepwalkers*). The story names decisions, not a verdict, and the notes say
   the argument exists.
