# Topic 7.5 Story Draft: Unresolved Tensions After World War I

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**

Drafted 2026-12-28 from the CED source file, for the build Jeff started with "Yes, build 7.5. If there are
already high res photorealistic pics then skip that step." They exist (four reconstructions made for the
combined lesson 7.4 + 7.5, each 1920 by 1080), so **no new pictures are made**. The Phase 9 reviewers check
this story against the CED source file and the scholarship; what they find is in
`docs/TOPIC-7-5-CLAIM-LEDGER.md`, under "Review findings". Nothing ships until Jeff says "ship it".

**Taught:** no dates yet. The build adds no schedule entries; the dates are an open item in the report.

**Branch baseline:** `claude/charming-clarke-mnlsbk`, from `main` at `123ecdd0`, which carries the finished
Topic 7.4. The session's git rules name the branch, so the usual `claude/topic-7-5-build` is not used.

**CED source: `scripts/lib/ced-source/unit-7.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, p. 134 (topic page) and pp. 127 and 128 (Unit at a Glance). This draft quotes
that file and nothing else for what the CED requires.

---

## 1. What the CED requires (p. 134)

- **Learning objective E** (Governance): Explain the continuities and changes in territorial holdings from 1900 to the present.

Key Concept, on the page:

- **KC-6.2.I.B:** Between the two world wars, Western and Japanese imperial states predominantly maintained control over colonial holdings; in some cases, they gained additional territories through conquest or treaty settlement and in other cases faced anti-imperial resistance.

**Reasoning move:** Continuity and Change.

- **Suggested skill:** 2.C, Explain the significance of a source's point of view, purpose, historical
  situation, and/or audience, including how these might limit the use(s) of a source. The deck models it on
  Article 22 of the League of Nations Covenant. The Skill Builder asks students to do it on the letter
  Georges Clemenceau sent the German delegation, the source the CED's own sample activity names.
- **Thematic focus:** Governance (GOV).
- **Illustrative examples (optional, never required):** "Territorial gains": the transfer of former German
  colonies to Great Britain and France under the system of League of Nations mandates; Manchukuo/Greater
  East Asia Co-Prosperity Sphere. "Anti-imperial resistance": the Indian National Congress; West African
  resistance (strikes/congresses) to French rule. This story uses all four, because each one carries a
  different part of the Key Concept sentence.
- **Sample activity (optional, p. 129):** a quickwrite on Clemenceau's reply to the German delegation, asking
  for the weaknesses in his argument. The Skill Builder carries it. The CED dates the letter May 1919; the
  letter itself is dated 16 June 1919 (it answers a German note of 29 May), so the page prints 16 June.

**Three things in these words that are easy to drop.**

1. **"Predominantly maintained control" is the main clause.** The new land and the protests are the exciting
   part. The sentence says that most empires mostly kept what they had. A lesson that never explains *how*
   they kept it has skipped the continuity.
2. **"Western and Japanese."** Japan was an empire before Manchuria: Taiwan, Korea, and from 1919 the
   islands it was given. It belongs in the story from the start.
3. **"From 1900 to the present"** (the learning objective) runs past 1939. Unit 8 owns how the colonies
   became independent. This topic gives the line its two ends and one short look ahead.

## 2. Constraint check (what students already see, and what is out of line)

Surfaces read: `assets/data/lesson-7-5-unresolved-tensions.js`, `assets/data/lesson-7-5-renderer-config.js`,
the First & 10 entry in `scripts/lib/reading-content/unit-7.js`, `scripts/lib/deep-reading-content/topic-7-5.js`,
the BeInTheRoom entry in `scripts/build-unit7-rooms.js` (*The Mandate Map*), the story map and the deep audit.

**Consistent with the CED:** learning objective E, KC-6.2.I.B, and all four illustrative examples.

**Out of line, each fixed inside this build:**
1. **An absolute as the subtitle.** "Empires did not end in 1918, they reorganized": four did end (7.1, 7.2).
   **Fix:** the winners' empires held on, and some grew.
2. **The continuity is missing.** Nothing explains how a few officials ruled so many people. **Fix:** a
   section of its own.
3. **Later results told as causes.** "Borders drawn without regard ... sowed future conflict" sits in a
   success criterion, with the Sykes-Picot lines shown as the mandates' borders. **Fix:** cut.
4. **The suggested skill is not taught.** The Skill Builder teaches continuity and change again. **Fix:** 2.C.
5. **Material from 7.6.** Reparations, the war-guilt clause and the racial equality clause in the Evidence
   Lab; Ethiopia in the deep reading. **Fix:** cut, or one bridge sentence.
6. **Wrong or stretched facts.** "British troops" fired at Amritsar (they were Indian Army soldiers under a
   British officer); Blaise Diagne as the face of strikes and congresses (he was a deputy who worked with the
   French government); a quotation Article 22 does not contain; Manchuria explained by autarky, which 7.4 does
   not teach. **Fix:** each corrected.
7. **The BeInTheRoom** carries a Key Concept code the CED does not give 7.5, a paraphrased objective and
   language far above ninth grade. **Fix:** rewritten on one decision, Syria in August 1919.
8. **Answers printed beside the questions** (the map key, the deep reading's closing pairs). **Fix:** cut.
9. **Leftovers** in the First & 10 (`builderBody`, "AI Coach prompt") and exam jargon. **Fix:** rewritten; removed.

## 3. The ninth-grade story

**On 2 July 1919, delegates from across Syria met in Damascus and wrote down what they wanted.** For four
hundred years the Ottoman sultan had ruled their land. Now the Ottomans had lost the war. The delegates'
first point was short: "We ask absolutely complete political independence for Syria ..." The Syria they meant took in
Lebanon and Palestine too. They gave the paper to
an American commission that had come to ask people what they wanted. They had a reason to hope. In 1918 the
American president, Woodrow Wilson, had said that "peoples may now be dominated and governed only by their
own consent." That idea is called **self-determination**: a people chooses who governs it. Syrians were not
the only ones asking. That same spring there were crowds in the streets of Korea, Egypt and India. One year
later, a French army marched into Damascus. **They asked for a say. What happened?**

**The winners divided the map.** The war had broken four empires (7.2). Two of them, the German and the
Ottoman, had ruled land in Africa, the Pacific and the Middle East, and that land did not go free. On
7 May 1919 the leaders of Britain, France, the United States and Italy decided who would run most of Germany's
colonies. In April 1920, Britain and France shared out most of the Ottomans' Arab lands. Each piece was called a
**mandate**: land ruled by one of the winners in the name of the **League of Nations**, the new body meant to
keep the peace. The winners chose who got what. The League approved the terms and read a report once a year.
Britain took most of German East Africa (renamed Tanganyika, most of today's Tanzania), Palestine and Iraq. France took most of
Cameroon and Togo, and Syria and Lebanon. Japan took Germany's islands in the North Pacific. Gaining land by
an agreement at the end of a war is called **treaty settlement**.

The rules were written in Article 22 of the League's Covenant. It said the mandates were for "peoples not yet
able to stand by themselves under the strenuous conditions of the modern world," and that looking after them
was "a sacred trust of civilisation." Read who is speaking. The winners wrote it, for the world to read, and
it explained why they should keep the land. About who would rule, it made a promise to only
some people: for some former Ottoman lands, the people's wishes "must be a principal consideration." The
African and Pacific lands were promised nothing like it.

The Syrians had already said what they wished. They would accept help from the United States or Britain for
no more than twenty years, and nothing from France. The American commission reported that a French mandate
over all of Syria could not be recommended. The report was put away and not printed until 1922. France got
Syria. In July 1920 its army beat a small Syrian force outside Damascus and took the city the next day. In
Iraq, thousands of people died in a revolt against Britain in 1920. Britain then gave Iraq a king, and in
1932 it became independent, with British air bases still inside it.

**Most colonies simply stayed colonies.** This part is the easiest to miss.
Britain still ruled India. France still ruled most of West Africa. Japan still ruled Korea and Taiwan. With
its mandates, the British Empire was the largest in history, about a quarter of the world's land. How could so
few hold so many?
- **People.** India had about 350 million people. About a thousand top officials, some of them Indian, ran the
  provinces that Britain ruled directly, where about three in four of them lived.
  Indian clerks, police and soldiers did most of the work of ruling. More than 500 princes ruled their own
  states, about two-fifths of the land, under British control.
- **Law.** In French West Africa an official could fine or jail an African without any court.
- **Taxes and work.** The people who were ruled paid for it. West Africans under France owed a tax in cash, and in
  most colonies healthy men also had to work about 8 to 13 days a year on roads and public works for no pay.
- **Force.** When Koreans began to march for independence in March 1919, hundreds of thousands joined, perhaps as many as
  two million. Japan's police
  and soldiers crushed the movement. Japan counted about 550 dead; a Korean count was about 7,500.

**Japan took more land by conquest.** Japan's army guarded a railway in Manchuria, in the northeast of China.
Its officers wanted all of Manchuria: its coal, iron and soybeans, and a wall of land against the Soviet
Union. When the Depression hurt Japan, more people were ready to listen. On the night of **18 September
1931** Japanese officers set off a small explosion on their own railway near the city of Mukden and blamed
the Chinese. They had no orders from Tokyo. The government said that the fighting must not spread, but the army
kept going. In a few months it held a land about as big as France and Germany together. In March 1932 a new country was
announced there, **Manchukuo**, and later that year Tokyo recognized it. Its
ruler was Puyi, the last emperor of China (7.1), and Japanese officers made the decisions. The new state said it had been
created "by the will of the thirty million people." A League commission, already sent to find
out what had happened in Manchuria, reported that there had been no "genuine and spontaneous independence movement." The League voted 42 to 1
against Japan. Japan walked out and gave notice that it was leaving the League, and Japan kept Manchuria. In 1940 Japan announced a plan for a region
under its leadership, much of it not yet in its hands, with a friendly name, the **Greater East Asia Co-Prosperity Sphere**: Asian peoples doing well together, with Japan at the
center. Put it beside "a sacred trust." The winners of 1919 and Japan both said that they were ruling for the good of the ruled.

**India pushed back.** The **Indian National Congress**, begun in 1885, asked for Indians to have a say in
their own government. More than a million Indians served overseas for Britain in the war (7.3), and many hoped
for self-rule in return. A law of December 1919 gave a small share of provincial
government. But first, in March, came a law that let the government jail people without a trial. On 13 April 1919, in the city of **Amritsar**, a British officer ordered Indian Army soldiers to fire
on a crowd in a walled garden. The official count was 379 dead; the Congress said about 1,000. **Mohandas
Gandhi**, now the leader of the Congress, saw the empire's weak point: it ran on Indian work. He asked Indians to stop
working for it, buying from it and paying it. In 1920 people left British
schools, courts and jobs and stopped buying British cloth. In December 1929 the Congress demanded complete
independence. Then he picked salt. It was a crime to make salt without the government's permission, and
everyone, rich or poor, paid a tax on it. On **6 April 1930**, after a walk of about 240 miles, Gandhi picked up a lump of salty mud on the
beach at Dandi and broke the law. All along the coast people made salt. More than 60,000 were jailed. What did it win?
In 1931 the government freed most of the prisoners and let people near the sea make salt, but the tax stayed. The bigger change came
later, after more protests and long talks: a British law of 1935 gave about 30 million Indians the right to vote. In 1937
about half of them did, and the Congress won control of most of the provinces. What
did it not change? Most adults could not vote, and Britain kept the army and foreign affairs.

**West Africa pushed back too.** In February 1927, at a congress against colonial rule in Brussels, Lamine
Senghor spoke. He came from Senegal, and poison gas had ruined his lungs while he fought for France. A badly
wounded French soldier got a pension of 15,390 francs a year, he said; an African soldier got 1,800. "When we
are needed to be slaughtered or to perform heavy labor, we are Frenchmen. But when it comes to giving us our
rights, we are no longer Frenchmen ..." In January 1933 in Lomé, in the French mandate of Togo, thousands of people, about
four in five of them women who traded in the markets, protested against new taxes. The new taxes were put
on hold, but troops came, people were shot dead, and the city was fined. In September 1938 railway workers at Thiès, in Senegal, went on
strike when their leader was sent away. Soldiers shot at least six of them dead. The strikers won a promise that they would not be punished. **Protests won some things: a tax put on hold, a strike without
punishment. No French colony in West Africa won self-rule before 1939.**

**1939: what changed, and what kept going?** Changed: German and Ottoman lands had new rulers. Japan held
Manchuria. Iraq was independent on paper, with British bases. Indians ran provincial governments. In
India the movement against empire was bigger and better organized. Kept going: most of the colonies of 1919 were
still colonies, still ruled by people they had not chosen. That changed after 1945. Then the League's
replacement, the United Nations, began with 51 members. It has 193 today, and many of the new ones are former
colonies. Namibia, one of the mandates of 1919, became independent only in 1990. Unit 8 tells how.

So, they asked for a say. What happened? The empires held on, and some grew. But the people asking did not
stop.

## 4. The spine

**After the war, people across Asia and Africa asked for a say in who ruled them. The empires that won held
on to most of their colonies, and some gained more land: by treaty settlement (the mandates) or by conquest
(Manchuria). People pushed back, and empires gave ground in a few places, but in 1939 most colonies were
still colonies.**

Wall version: **They asked for a say. Empires held on, and some grew. People pushed back.**

Four letters carry it through the lesson and into the retelling: **H** held, **T** gained by treaty, **C**
gained by conquest, **P** people pushed back. H is the continuity; T and C are the change; P is what grew.

## 5. Must-have evidence, each with a "so what"

| Evidence | Claim it proves | Mechanism | Consequence |
|---|---|---|---|
| The Damascus resolution, 2 July 1919 | People asked for a say | Wilson's words gave them an argument | Their wish was on paper when France took over |
| The mandates, 1919 and 1920 | Empires gained land by treaty settlement | Winners chose; the League approved | Britain, France, Japan and others grew |
| Article 22 | How the winners explained it (2.C) | "Not yet able to stand by themselves" | Rule described as a duty |
| Damascus, July 1920 | A treaty settlement still needed force | The French army | Syria under France until 1946 |
| A thousand officials, 500 princes, 350 million people | How empires held on (the main clause) | Local people did most of the ruling | Rule was cheap, and could be refused |
| Fines without a court; tax and unpaid work | How empires held on | Law and taxes made by the ruler | The ruled paid for it |
| Korea, March 1919 | Japan held on as Western empires did | Police and soldiers | Thousands of casualties; Korea stayed Japanese |
| Mukden, 1931, and Manchukuo, 1932 | Land gained by conquest | Officers acted; Tokyo said stop, then accepted it | A puppet state; Japan left the League |
| Amritsar, 1919 | Britain held on by force too | An officer's order | Many Indians gave up on British promises |
| Non-cooperation and salt, 1920 and 1930 | Resistance hit the weak point | The empire ran on Indian work and taxes | 60,000 jailed; elections in 1937 |
| Senghor, 1927; Lomé, 1933; Thiès, 1938 | West Africans resisted French rule | A congress, a tax protest, a strike | Small wins; no self-rule |
| 1939, and 1945 to today | Continuity and change (LO E) | Compare the same map at two dates | Most change came after 1945 (Unit 8) |

## 6. Narrative beats

**Opening.** BeReady retrieves 7.2 (the four empires the war broke), 6.2 (what makes a colony a colony) and
7.3 (what colonial soldiers hoped for). Bridge, 7.4's hand-off: "Governments took charge at home. But most
people in Africa, and many in Asia, lived under someone else's government. What happened when they asked for
a say?" The question slide shows the crowd in Damascus.

**I. They asked for a say.** Damascus; self-determination; Korea, Egypt, India the same spring; the four letters.

**II. The winners divide the map (T).** Who took what; Article 22 read closely and sourced; Damascus, 1920.

**III. Most colonies stayed colonies (H).** How so few held so many; law, tax and work; Korea.

**IV. Japan takes Manchuria (C).** Mukden; Manchukuo and Puyi; what Japan said and what the commission found.

**V. India pushes back (P).** Amritsar; the weak point; salt; what it changed.

**VI. West Africa pushes back (P).** Senghor; Lomé; Thiès.

**VII. 1939: what changed, what kept going?** The balance; 1900 to the present; the retelling; the hand-off.

## 7. The retelling slide

**Eight dated events and four letters.** Each row is an event from the lesson with an empty box. Students
write H, T, C or P, then use the row to say it aloud. The first row is done as the model. A student who can
code the rows has the Key Concept sentence; one who can say which letter stayed the same from 1919 to 1939
has the continuity.

## 8. Owns / bridge-only (from the unit story map)

- **Owns:** KC-6.2.I.B and learning objective E, with the mandates, the Ottoman Arab lands included.
- **Bridge only:** how the empires fell (7.1, 7.2), retrieved; the Depression (7.4), one sentence for Japan;
  Germany's anger at the peace, Italy, Ethiopia and appeasement (7.6), the hand-off only; the Armenian
  genocide (7.8), sent there if raised; how colonies became independent (Unit 8), one slide.
- **Hands to 7.6:** "The peace left Germany angry, and Japan had shown that a country could take land by
  force and keep it. Who tried it next?"

## 9. Visuals each beat needs

The build made no new pictures. Later the same day Jeff made five from prompts and asked for them to be added
("add these images and publish"). They carry slide 6 (Damascus) and four new slides: the school language in
Cameroon, the people who left Mukden, the walkout at Geneva, and the Congress at Lahore. Each new slide holds one
fact that sits under the same spine; the story and the First & 10 are unchanged. Prompts, checks and retouching:
`docs/TOPIC-7-5-IMAGE-PROMPTS.md`.

| Beat | What it must carry | Kind |
|---|---|---|
| Question slide | People asking for a say | The real photograph of a crowd in Damascus, 1920 |
| II | Who divided the map | The four leaders at Paris, 27 May 1919 (photograph) |
| II | Two rules in one article | Article 22's own words |
| III | How few held many | Drawn in type |
| IV | A ruler who did not rule | The portrait of Puyi as emperor of Manchukuo |
| V | Ordinary people breaking the law | Salt on the Gujarat shore (reconstruction, 7.45); the Salt March photograph |
| VI | The three protests | Reconstructions made for 7.45: Brussels, Lomé, Thiès; the portrait of Senghor |
| Map | Held, treaty, conquest | A generated map |

## 10. Decisions made in the build, for Jeff to overrule

1. **The lesson opens in Damascus, not on the salt beach.** 7.4 ends by asking what happened when people asked
   for a say, and Damascus is people doing exactly that. The combined lesson 7.4 + 7.5 keeps salt.
2. **A whole section on how empires held on.** It is the main clause of the Key Concept, and no surface taught it.
3. **The Skill Builder uses the CED's own Clemenceau letter**, with its real date.
4. **Students keep notes with four letters (H, T, C, P)** in place of 7.4's chart.
5. **The BeInTheRoom moves to 28 August 1919**, the day the American commission's report on Syria was finished.
