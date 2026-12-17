# Topic 7.3 Story Draft: Conducting World War I

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**

**Resume here (2026-12-17):** Phases 1 to 8 built and pushed. Review pass 1 (page truth and history) is fixed and logged in the claim ledger (commits 80a25aa9, dea7be1b, c9823ea4). Review passes 1 to 3 fixed and logged; the targeted fourth pass (safety valve) is running. Still to do after a clean pass: move the readings-golden pin, browser suite, slide screenshots, topic-audit record and audit index, the Phase 10 report.

Drafted 2026-12-17 from the CED source file, for the build Jeff started with "Build BeHistorical 7.3.
Create 5-6 photorealistic cinematic historical recreations that minimize repetition and are
historically accurate. Also come up with 5 new templates for the presentation. Be creative and tell me
if any of my rules are limiting you in the quality of your output for the entire topic. Run it." The
Phase 9 reviewers check this story against the CED source file and the scholarship; the record of what
they found is in `docs/TOPIC-7-3-CLAIM-LEDGER.md`, under "Review findings". Nothing ships until Jeff
says "ship it".

**Taught:** no dates yet. The schedule ends with the Semester 1 Final (18 December 2026) and names no
Unit 7 day. The build adds no schedule entries; the dates are an open item in the report.

**Branch baseline:** the session's working branch `claude/optimistic-keller-8wlocs`, created from
`main` at `4498a79c` (Topic 7.2's audit, the last commit of the 7.2 build, which is on `main`). 7.1
and 7.2 are both on `main`, so nothing is waiting on another branch. This session's git rules name the
branch; the build-topic skill's usual name, `claude/topic-7-3-build`, is not used, and the report says
so.

**CED source: `scripts/lib/ced-source/unit-7.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, p. 132 (topic page) and pp. 127 and 128 (Unit at a Glance). This draft quotes
that file and nothing else for what the CED requires.

---

## 1. What the CED requires (p. 132)

- **Learning objective C** (Technology and Innovation): Explain how governments used a variety of methods to conduct war.

Key Concepts, both on the page:

- **KC-6.2.IV.A.i**: World War I was the first total war. Governments used a variety of strategies, including political propaganda, art, media, and intensified forms of nationalism, to mobilize populations (both in the home countries and the colonies) for the purpose of waging war.
- **KC-6.1.III.C.i**: New military technology led to increased levels of wartime casualties.

- **Reasoning move:** Continuity and Change, the CED's reasoning process for 7.3 (Unit at a Glance,
  pp. 127 and 128). Not Causation, though the topic is full of causes: the question the CED asks of
  7.3 is **how the conduct of war changed, and what kept going**. The story answers it in three
  places, the battlefield, the home front and the empire, and ends on what changed and what did not.
  The CED's own word "first" (the first total war) is a change claim, and "intensified forms of
  nationalism" is a continuity claim: the nationalism of 7.2 kept going, made stronger.
- **Suggested skill:** 3.B Claims and Evidence in Sources, "Identify the evidence used in a source to
  support an argument." The deck models it on a government source that argues (section V: Britain's
  Bryce Report of 1915, its four conclusions and the evidence it says it used), and the Skill Builder
  asks students to do it themselves on a colonial source (section VI: Gandhi's April 1918 letter to the
  Viceroy of India, arguing that Indians should give "every available man" to the war). The Primary
  Source module adds a third source that argues against the propaganda (Wilfred Owen, "Dulce et Decorum
  Est"). The skill is identifying the evidence a source uses, not judging the source: sourcing (2.C) and
  argument (6.D) are other topics' skills, and the story keeps them as one question each at most.
- **Thematic focus:** Technology and Innovation (TEC).
- **Illustrative examples:** none. The CED's 7.3 page gives no illustrative examples, so every named
  case here (the trenches, the Somme, gas, tanks, aircraft and U-boats, conscription, munitions work,
  rationing, the Bryce Report, the Somme film, official war art, the party truces, India, French West
  Africa, the East African carriers) is chosen by this story as evidence inside one of the two Key
  Concepts.
- **Sample activity:** none for 7.3 in the source file.

**Three things in these words that are easy to drop.**

1. **"Both in the home countries and the colonies."** A 7.3 answer that stays on the European home
   front misses half the Key Concept. The colonies get a section of their own (VI), with numbers, the
   methods used on them (recruiting by persuasion, by promises and by force), and the people who paid.
2. **"Governments used a variety of strategies ... to mobilize populations."** The subject of the
   sentence is governments, and the verb is mobilize. Propaganda, art, media and nationalism are the
   government's tools, not moods of the time. The story keeps asking who made the poster, the film or
   the painting, and what the government wanted people to do.
3. **"Increased levels of wartime casualties."** The claim is that the dead multiplied because of the
   technology, which needs a mechanism, not only a number: machine guns, quick-firing artillery and
   wire made defense stronger than attack, so armies dug in, and every attempt to break through cost
   lives on a new scale. Each new weapon built to end the deadlock added its own casualties.

## 2. Constraint check (what students already see, and what is out of line)

Read only for contradictions, not as the source of the story. Surfaces read: the lesson data
(`assets/data/lesson-7-3-conducting-wwi.js`), the renderer config
(`assets/data/lesson-7-3-renderer-config.js`), the First & 10 entry in
`scripts/lib/reading-content/unit-7.js`, the deep reading `scripts/lib/deep-reading-content/topic-7-3.js`,
the BeInTheRoom entry in `scripts/build-unit7-rooms.js` (*The Ministry of Information*), the Unit 7
story map and the deep audit.

**Consistent with the CED:**
- `collegeBoardKeyConcepts` carries learning objective C and both Key Concepts in the CED's wording.
- The targets and the two checkpoints cover mobilization (home and colonies) and technology and
  casualties.
- The deep audit's verdict ("Preserve") holds for coverage.

**Out of line, each fixed inside this build:**
1. **The suggested skill is not taught.** The Skill Builder teaches HIPP sourcing (2.C) on a poster; the
   First & 10's skill tags are "Continuity and Change, Sourcing, Argumentation". Nothing teaches 3.B,
   identifying the evidence a source uses. **Fix:** the deck models 3.B on the Bryce Report; the Skill
   Builder teaches 3.B on Gandhi's 1918 letter; the reading's callouts carry Continuity and Change and
   3.B.
2. **The reasoning move is mislabeled in two places.** Checkpoint 2 carries `skill: 'Causation'`, and the
   BeInTheRoom alignment says "Causation and sourcing". **Fix:** both say Continuity and Change.
3. **The BeInTheRoom names Key Concepts the Fall 2026 CED does not give 7.3** (`'KC-6.2.IV.B–C'`, the
   same defect 7.1's build fixed in its own scenario). **Fix:** KC-6.2.IV.A.i and KC-6.1.III.C.i.
4. **Myths and overreaches on the page:**
   - "The machine gun canceled that promise" and "Machine guns made massed infantry attacks suicidal and
     drove both sides into trench warfare": a sole cause. Machine guns, quick-firing artillery, rifles,
     wire and railways together made defense stronger than attack, and artillery, not the machine gun,
     caused most wounds. **Fix:** the mechanism told with all its parts.
   - "Newsreels and radio broadcasts carried curated images of the war into theaters and homes": there
     was no radio broadcasting to homes in 1914 to 1918 (public broadcasting began in the 1920s). **Fix:**
     newspapers, newsreels and official films; radio removed.
   - "Germany's Weltpolitik and its claim to a 'place in the sun'" as wartime nationalism: Weltpolitik
     was Germany's prewar foreign policy (7.2), not a wartime mobilization strategy. **Fix:** wartime
     examples (the party truces of August 1914, the enemy as a monster).
   - "Roughly 20 million died": mixes soldiers and civilians from different estimates. **Fix:** about 9
     million soldiers killed, as 7.2 says, and about 21 million wounded; civilian deaths given as a range
     with the reason estimates differ.
   - "Your Country Needs You" given as the poster's words: the 1914 poster in the lesson reads
     "Britons: [Lord Kitchener] Wants You"; "Your Country Needs You" is the wording of a different version.
     **Fix:** each poster named by its own words.
   - "Over a million Indian soldiers fought for the British Empire, from the Western Front to the Middle
     East": broadly right, but the soldiers and the non-combatants are counted differently by different
     sources. **Fix:** "about a million Indian soldiers and non-combatants served overseas", sourced.
   - "Uncle Sam Wants You ... aimed a pointing finger at every man of military age" placed beside 1914:
     the poster is from 1917, when the United States entered the war. **Fix:** dated.
   - "Hundreds of thousands of West African, North African, and Indochinese troops": true in sum, but
     unnamed numbers. **Fix:** about 200,000 soldiers from French West Africa (the tirailleurs
     sénégalais), sourced.
   - The colonial section's "unpaid invoice" metaphor and "File this away for Unit 8" are teacher
     framing; the consequences belong to 7.5 and Unit 8. **Fix:** one bridge sentence.
5. **The First & 10 is written in exam language** ("heavily tested", "On the exam", "When the AP asks")
   and has a leftover `builderBody` and a `first10.note` telling students to "build your AI Coach prompt"
   (the builder was retired 2026-08-31). **Fix:** rewritten; the leftovers removed.
6. **Lecture-card images repeat** (Sargent's *Gassed* on two cards) and the Uncle Sam poster is captioned
   as evidence of "a war of national destiny", which it does not show. **Fix:** each card carries its own
   picture, captioned for what it is.
7. **The Evidence Lab** has two author-written text cards (a battle summary and a summary of the Defence
   of the Realm Act). **Fix:** real objects where they exist; a text card only where the evidence is a
   text, quoted, not summarized.
8. **The BeSurreal** says Wellington House "produced over a thousand propaganda publications" and names
   Kipling at the meeting. Kipling was invited and did not attend; the publication count needs a source.
   **Fix:** narrowed to what the sources agree on, in the ledger.

## 3. The ninth-grade story

**In August 1914 most leaders expected a short war** (Britain's war minister, Kitchener, was one of the few who warned of a long one). The wars Europe remembered had been short:
Prussia beat Austria in seven weeks in 1866 and broke France's main armies in about six weeks in 1870.
Soldiers marching off in 1914 were told they would be home before the leaves fell, or by Christmas.
By Christmas the armies on the Western Front were not moving at all. They had dug in. A line of
trenches ran more than 400 miles (about 650 kilometers) from the coast of Belgium to the border of
Switzerland, and it hardly moved for more than three years. **How do you fight a war that no one can win quickly?**
The governments' answer was to use up everything they had: their soldiers, their factories, their
farms, their money, their newspapers and artists, their people's love of their nation, and their
colonies. **World War I became the first total war, and its new weapons killed on a scale no war had
reached before.**

The CED asks how the way war was fought **changed**, and what **kept going**. The story looks in three
places: the battlefield, the home front and the empire.

**The battlefield: new weapons, a frozen front.** By 1914 a defender had weapons that could kill at long
range and fast: rifles that fired again and again, **machine guns** that could spray hundreds of bullets
a minute, and **quick-firing artillery** that could drop shells on ground it had already measured. In
front of the trenches lay **barbed wire**, which held attackers still where the guns were aimed. Behind
the line, **railways** brought fresh soldiers to a threatened spot faster than an attacker could walk
there. An attacker had men on foot. So **defense was stronger than attack**: an attack could take a
trench and sometimes a second one, but not break through. The armies dug in, and the war became a long
**stalemate**, which the generals tried to end with **attrition**: wear the enemy down until he ran out
of men. On **1 July 1916**, the first day of the Battle of the Somme, the British Army suffered 57,470
casualties (dead, wounded, missing and captured), about 19,240 of them killed: the worst day in its
history. Shells, more than bullets, did most of the killing and wounding.

**New weapons to break the deadlock, and more ways to die.** Every army hunted for a way through, and
each new weapon added its own dead. **Poison gas**: on 22 April 1915, near Ypres in Belgium, German
troops released chlorine gas from cylinders, the first large-scale use of a lethal gas; soon both sides
used it, then deadlier phosgene and, from 1917, mustard gas, which burned the skin and lungs. Gas masks
answered each new gas. **Tanks**: armored machines that could cross wire and trenches, first sent into
battle by the British on 15 September 1916. **Aircraft**: at first they only watched the enemy; within
four years they fought each other and dropped bombs, and German airships and airplanes bombed British
towns, killing civilians far from any front. **Submarines**: German U-boats sank merchant ships, and on
7 May 1915 sank the liner *Lusitania*, killing nearly 1,200 people. By November 1918 about **9 million
soldiers** had been killed and about **21 million** wounded. Estimates of the civilians who died, from
hunger, disease and attacks, run from about 6 to 13 million, because no one counted them carefully.

Not everything changed. Soldiers still walked into battle, and millions of horses still pulled the guns
and the supply wagons. Disease still killed. And the war in the east, where the front was far longer,
kept moving far more than the war in the west. By 1918 the armies had learned to combine artillery,
infantry, tanks and aircraft, and the front moved again.

**The home front: a whole society at war.** A long war of attrition needed more of everything: more
soldiers, more shells, more food, more money. So governments did what no government had done on this
scale before. This is **total war**: a war in which **civilians, industry and the government itself**
are all mobilized (organized and put to work) for the war. Most of the powers already drafted young men
into their armies; Britain relied on volunteers until early 1916, then began **conscription**
(requiring men to serve). In 1915 Britain ran short of shells, and the government set up a **Ministry
of Munitions** to run the factories that made them; by 1918 almost a million British women worked
making munitions. Governments took over railways, set prices and **rationed** food. Britain's navy
blockaded Germany, cutting off its imports of food, and German families went hungry. Governments
borrowed from their own people by selling **war bonds**. And they controlled what people could read:
four days after Britain entered the war, Parliament passed the **Defence of the Realm Act**, which let
the government censor the press and take over land and buildings.

**Winning minds: propaganda, art, media and nationalism.** A government could draft a man; it still
needed millions of people to keep working, buying bonds, eating less and sending their sons. So
governments used the strategies the Key Concept names. **Intensified nationalism** came first. On
4 August 1914, France's leaders called for a **"sacred union"** (*union sacrée*), and Germany's parties
agreed to a **party truce** (*Burgfrieden*): the quarrels of politics would stop until victory. The
nationalism of 7.2 kept going, made stronger by the government. **Political propaganda** told people
why to fight and whom to hate: posters (Britain's "Britons: [Lord Kitchener] Wants You", 1914; America's
"I Want You for U.S. Army", 1917, after the United States joined the war), pamphlets, speeches and
stories of the enemy's crimes. In September 1914 Britain's government secretly asked famous writers,
among them Arthur Conan Doyle, Thomas Hardy and H. G. Wells, to write for the cause, and published their
work through ordinary publishers so that readers would not know the government was behind it. **Media**:
newspapers printed what the censors allowed, and in August 1916 Britain's official film *The Battle of
the Somme* was seen, by one estimate, by about 20 million people in Britain in six weeks, close to half
the population; some of its scenes were staged. **Art**: governments paid artists to paint the war;
Britain sent official war artists to the front from 1916.

**The skill: identify the evidence (3.B).** Propaganda argues, and an argument uses evidence. In May
1915 a British government committee led by Viscount Bryce published a report on what the German army had
done in Belgium. Its argument: "It is proved" that the German army carried out "deliberate and
systematically organised massacres of the civil population." Its evidence, in its own words: "More than
1,200 depositions" (written statements) from Belgian witnesses and British soldiers, taken down by
lawyers who "had no authority to administer an oath", with the witnesses' names left out; and diaries
taken from dead German soldiers. The report was translated and spread around the world. Identifying that
evidence is the skill. Historians later found that the German army really did kill about 6,500 Belgian
and French civilians in 1914, but that some of the report's worst stories could not be confirmed. A
student who identifies the evidence can see both why the report persuaded people and why it needed
checking.

**The empire: mobilizing the colonies.** The Key Concept says governments mobilized populations
**"both in the home countries and the colonies."** The great powers were empires (7.2), and they used
their colonies' people as soldiers and workers. **India** sent about a million soldiers and
non-combatants overseas, to France, East Africa, Gallipoli, Egypt and Mesopotamia; in all, about 1.4
million Indians served in the war. **France** recruited about 200,000 soldiers from **French West
Africa**, the *tirailleurs sénégalais*, about 134,000 of whom fought in Europe, and tens of thousands of
soldiers and workers from Indochina and North Africa. Britain and France also brought about 140,000
workers from **China**, which was not a colony, to work behind the lines in France. In **East Africa**,
where Britain and Germany fought over Germany's colony, hundreds of thousands of African men were made to
carry supplies on their heads, and tens of thousands of the carriers in British service died, most from
disease, hunger and overwork.

Colonial governments mobilized these people with the same tools as at home, and with one more: force.
Some soldiers volunteered for pay; many were taken by chiefs and officials who had quotas to fill.
Governments also used **promises**. In 1918 France sent Blaise Diagne, the first Black African elected to
France's Chamber of Deputies, to recruit in West Africa; tens of thousands joined in a few months, on promises of
better treatment for soldiers and their families, and citizenship for some decorated veterans. And colonial leaders used their own **nationalism** to recruit. In
April 1918 **Mohandas Gandhi**, after a war conference called by the Viceroy of India, wrote to the
Viceroy that "we should give to the Empire every available man for its defence," because "if we serve to
save the Empire, we have in that very act secured Home Rule." He went from village to village asking men
to enlist; "hardly one or two," he wrote later, would come forward at first. Whether the promises were
kept is the story of 7.5 and Unit 8.

**What changed, and what kept going.** War changed from a contest of armies to a contest of **whole
societies**: the government reached into factories, kitchens, newspapers, art and colonies, and new
weapons multiplied the dead. What kept going: the empires, which relied on their colonies more than ever;
nationalism, now made stronger by governments; and much of the old way of fighting, soldiers on foot and
horses in their millions. The war ended with the armistice of 11 November 1918. Governments came out of
it having learned to run a whole economy; when the Great Depression hit, many would try it again (7.4).

## 4. The spine

**The powers expected a short war. New weapons froze the front and multiplied the dead, so governments
mobilized everything, at home and in the colonies, with propaganda, art, media and fierce nationalism:
the first total war. War changed from a contest of armies to a contest of whole societies; empire and
nationalism kept going.**

Wall version: **A short war froze. New weapons multiplied the dead. Whole societies, and their colonies,
were made to fight.**

The spine carries both Key Concepts and the reasoning process. It returns at the open (a short war
that froze), at each place the story looks (what changed here, and what kept going?), at the 3.B model
(what evidence did the government use to move people?), and at the close (armies to whole societies).

## 5. Must-have evidence, each with a "so what"

| Evidence | Claim it proves | Mechanism | Consequence |
|---|---|---|---|
| The expected short war (1866, 1870; "home by Christmas") | What war had been: short contests of armies | Leaders planned for a quick victory | The plans failed, and the change began |
| The trench line, end of 1914 | Defense was stronger than attack | Machine guns, artillery, wire and railways against men on foot | A long war of attrition |
| The first day of the Somme, 1 July 1916 | New technology raised casualties (KC-6.1.III.C.i) | Attacks across ground covered by guns | 57,470 British casualties in one day |
| Gas (Ypres, 22 April 1915; mustard gas, 1917) | Each new weapon added its own dead | A weapon built to break the deadlock | Masks answered it; more gases followed |
| Tanks (15 September 1916) and aircraft | New technology to break the stalemate | Crossing wire and trenches; watching, fighting, bombing | Civilians bombed far from the front |
| U-boats and the *Lusitania* (7 May 1915) | The war at sea reached civilians | Sinking merchant and passenger ships | Nearly 1,200 dead; anger in Britain and the US |
| About 9 million soldiers killed, 21 million wounded | Casualties at a new level | All of the above, over four years | Civilian deaths too, estimates 6 to 13 million |
| Conscription (Britain, 1916) and the Ministry of Munitions (1915) | Total war: civilians and industry mobilized | The state ran manpower and factories | Almost a million British women in munitions by 1918 |
| Rationing, the blockade, war bonds, DORA (1914) | Total war: government institutions mobilized | The state took over food, money and news | Hunger in Germany; censorship everywhere |
| Union sacrée and Burgfrieden (4 August 1914) | Intensified nationalism as a government strategy | Politics stopped for the nation | Nationalism of 7.2 kept going, stronger |
| Posters (1914, 1917) and Wellington House's writers | Political propaganda | Persuasion, some of it secret | Volunteers, bonds, hatred of the enemy |
| *The Battle of the Somme* film (1916) and official war artists | Media and art | The government's picture of the war | About 20 million viewers in six weeks (an estimate) |
| The Bryce Report (1915) | 3.B: a source's argument and its evidence | 1,200 unsworn, unnamed depositions; diaries | Persuasive, partly confirmed, partly not |
| India (about 1.4 million served) | Colonies mobilized: soldiers | Recruiting, pay, quotas | Fought in Europe, Africa and the Middle East |
| French West Africa (about 200,000) and Diagne's 1918 drive | Colonies mobilized: promises and force | Quotas; promises of citizenship | Tens of thousands more in 1918 |
| China's workers and East Africa's carriers | Colonies (and China) mobilized: labor | Workers behind the lines; carriers by force | Tens of thousands of carriers dead in British service |
| Gandhi's letter, April 1918 | 3.B on a colonial source; nationalism used to recruit | Service now for Home Rule later | The promise question passed to 7.5 and Unit 8 |

## 6. Narrative beats

**Opening.** BeReady retrieves 7.2 (the four causes; what the powers expected; why the war became
global) and 7.1 (Russia and the Ottomans, broken by this war). Bridge, from 7.2's hand-off: "The powers
expected a short war. How do you fight a war that uses up a whole society?" The question slide: **How do
you fight a war no one can win quickly?**, over the reconstruction of a new trench line in Flanders,
December 1914.

**I. A short war that froze (LO C).** What war had been (1866, 1870); what the powers expected; the
Marne and the race to the sea; the trench line by Christmas 1914. Three places to look: the battlefield,
the home front, the empire.

**II. New weapons, a frozen front (KC-6.1.III.C.i).** Why defense beat attack, as a cross-section of no
man's land; attrition; the first day of the Somme.

**III. Weapons to break the deadlock (KC-6.1.III.C.i).** Gas, tanks, aircraft, U-boats: each an answer,
each a new way to die; the totals; what did not change.

**IV. A whole society at war (KC-6.2.IV.A.i, sentence one).** Total war defined; the government's levers:
conscription, munitions, women's work, rationing and the blockade, bonds, DORA.

**V. Winning minds (KC-6.2.IV.A.i, the strategies).** Intensified nationalism (the party truces);
propaganda (posters, the secret writers); media (the Somme film); art (official war artists); 3.B
modeled on the Bryce Report.

**VI. The colonies (KC-6.2.IV.A.i, "both in the home countries and the colonies").** India, French West
Africa, China's workers, East Africa's carriers; force, pay and promises; Gandhi's letter (the Skill
Builder's source, read here).

**VII. What changed, and what kept going.** The retelling slide (rewired: what the state reached in 1870
and in 1916); landing: the cost, a cemetery in France being laid out after the war, and the hand-off to
7.4.

## 7. The retelling slide

**Rewired**: two diagrams side by side. On the left, a war before 1914: the government wired to its army
and its treasury. On the right, the first total war: the government wired to soldiers (conscription),
factories (munitions and women's work), food (rationing and the blockade), money (bonds), minds
(propaganda, art, media, nationalism) and the colonies (soldiers, workers, carriers), with the new
weapons and the casualties at the front, and a "kept going" line (empire, nationalism, soldiers on foot
and horses). A student who can redraw it can answer the learning objective (the methods governments
used) and the reasoning process (what changed and what kept going).

## 8. Owns / bridge-only (from the unit story map)

- **Owns:** KC-6.2.IV.A.i and KC-6.1.III.C.i, and learning objective C.
- **Bridge only:** the causes of the war (7.2, retrieved, not retold); the Russian Revolution and the
  Ottoman collapse (7.1); the peace treaties, the mandates and the colonies' postwar demands (7.5 and
  Unit 8), named as the question the promises left; the interwar economy (7.4), named in the hand-off;
  the Armenian genocide (7.8), which happened during this war and is taught in 7.8, not here; the
  conduct of the Second World War (7.7), which the 1918 methods foreshadow.
- **Hands to 7.4:** "Governments learned in the war how to run a whole economy. After the war, and after
  the crash of 1929, how would they use that power?"

## 9. Visuals each beat needs

Pictures are chosen in Phase 6, after this story. Jeff asked for five or six photorealistic cinematic
reconstructions that minimize repetition and are historically accurate: one place, season and kind of
scene for each, and none of them a battle in progress or a wound. The real objects (posters, the
Somme photograph, Sargent's *Gassed*, the Mark I tank, the Indian troops) carry the evidence.

| Beat | What the picture must carry | Kind |
|---|---|---|
| Question slide | A war that froze: the first trenches | AI reconstruction: a new trench line in Flanders at dawn, December 1914 |
| III | New technology reaching civilians | AI reconstruction: a German airship caught in searchlights over London, 1915 to 1916 |
| IV | The home front as a front | AI reconstruction: women at work in a British munitions factory, 1917 |
| V | Media mobilizing a nation | AI reconstruction: a British cinema audience watching the Somme film, 1916 |
| VI | Colonial labor | AI reconstruction: a line of carriers in the East African bush, 1917 |
| Landing | The cost | AI reconstruction: a war cemetery in France being laid out, 1919 |
| II | Why defense beat attack | Generated cross-section (no man's land) and the 1916 Somme trench photograph |
| Evidence Lab | Real objects only | The 1914 Kitchener poster, the 1916 Somme trench photograph, the Indian cyclists (1916), Sargent's *Gassed* (1919), the Mark I tank (1916), the 1917 Uncle Sam poster, and a real text for the Bryce Report |

## 10. Open decisions for Jeff (the build makes each call and reports it; nothing here stops the build)

1. **Unit 7 story map.** The 7.3 section was a proposal. This build follows it and fills it in (the
   spine above); the map's 7.3 section is updated to match.
2. **Required modules.** The build chooses 02 First & 10, 05 Skill Builder, 06 Checkpoint 1, 07 Evidence
   Lab and 10 Checkpoint 2, as in 7.1 and 7.2. The Primary Source (Owen) and the BeInTheRoom (*The
   Ministry of Information*) are early-finisher options.
3. **Dates.** None on the schedule; listed in the report.
4. **The Bryce Report.** It is taught as a source whose evidence students identify, not as a lie and not
   as the truth. The notes give the historians' finding (Horne and Kramer, 2001: about 6,500 civilians
   killed) and say which kinds of story could not be confirmed, without repeating them for students.
5. **Gandhi.** His 1918 recruiting is taught in his own words. It surprises students, and it should: it
   shows colonial nationalism used to mobilize for an empire, in hope of self-rule. The story does not
   judge it; 7.5 and Unit 8 carry what came after.
