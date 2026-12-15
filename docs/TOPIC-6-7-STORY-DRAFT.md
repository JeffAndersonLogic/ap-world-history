# Topic 6.7 Story Draft: Effects of Migration

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**

**Resume here (2026-12-15):** Passes 1 to 3 fixed and logged in the ledger; targeted pass 4 (history, deep reading and the home end) running. Next: fix and log pass 4, finish `docs/topic-audits/topic-6-7-2026-12-15.md` (placeholders PASS_SUMMARY and PASS3_HISTORY_FIXED), `npm run build:audit-index`, delete this line, the Phase 10 report.

Drafted 2026-12-15 from the CED source file, for the build Jeff started with "Build BeHistorical 6.7.
Create 5-6 photorealistic cinematic historical recreations that minimize repetition and are historically
accurate. Also come up with 5 new templates for the presentation ... Run it." The Phase 9 reviewers
check this story against the CED source file and the scholarship; the record of what they found is in
`docs/TOPIC-6-7-CLAIM-LEDGER.md`, under "Review findings". Nothing ships until Jeff says "ship it".

**Taught:** no dates yet. The schedule ends with the Semester 1 Final (18 December 2026) and names no
Unit 6 day; 6.1 to 6.6 have none either. The build adds no schedule entries; the dates are an open item
in the report.

**Branch baseline:** `claude/focused-lovelace-ll4398` (the branch this session was given) at `20c41dee`,
which is `main` (the weekly topic audit sweep of 2026-12-14, after Topic 6.6 shipped). 6.6 is on
`main`, so this build starts from it. No remote branch has commits touching 6.7 or the shared Unit 6
files that `main` lacks.

**CED source: `scripts/lib/ced-source/unit-6.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, p. 123 (topic page) and pp. 113 and 114 (Unit at a Glance). This draft quotes that
file and nothing else for what the CED requires. The Unit 6 story map (`docs/UNIT-6-STORY-MAP.md`)
section for 6.7 is a proposal for Jeff; section 8 says where this story follows it.

---

## 1. What the CED requires (p. 123)

- **Learning objective H** (Social Interactions and Organization): Explain how and why new patterns of migration affected society from 1750 to 1900.

Key Concepts, all three of them:

- **KC-5.4.III.A**: Migrants tended to be male, leaving women to take on new roles in the home society that had been formerly occupied by men.
- **KC-5.4.III.B**: Migrants often created ethnic enclaves in different parts of the world that helped transplant their culture into new environments.
- **KC-5.4.III.C**: Receiving societies did not always embrace immigrants, as seen in the various degrees of ethnic and racial prejudice and the ways states attempted to regulate the increased flow of people across their borders.

- **Reasoning move:** Causation, the CED's reasoning process for 6.7 (Unit at a Glance, pp. 113 and 114).
  The objective asks **how and why** migration affected society, so the story is a causal argument
  about effects, told at **both ends of the journey**: in the home society (the men left, so women
  took on their work) and in the receiving society (migrants built enclaves, and their hosts met them
  with prejudice and with laws). The causal question for every migration is **Who left, who stayed,
  what did the newcomers build, and how were they met?**
- **Suggested skill:** 5.B Making Connections, "Explain how a historical development or process relates
  to another historical development or process." The deck models the move on one connection between
  the topic's own Key Concepts: **exclusion laws (KC-5.4.III.C) kept Chinese wives in China and
  Chinatowns mostly male (KC-5.4.III.A), which made the district associations and the enclave matter
  even more (KC-5.4.III.B)**, and the mostly male Chinatown was then used as an argument for more
  exclusion (a House committee report of 1892: "They, as a rule, have no families here"), so the
  connection runs in a loop: each development made the next one stronger. The Skill Builder asks
  students to make a connection of their own: **the mostly male migration and the women who ran
  households at home** (Sicily, or Taishan), or **an enclave and the prejudice it met** (the Irish in
  Philadelphia, the Chinese in San Francisco).
- **Thematic focus:** Social Interactions and Organization (SIO), as the CED prints it.
- **Illustrative examples (optional):** *Migrant ethnic enclaves:* Chinese in Southeast Asia, the
  Caribbean, South America, and North America; Indians in East and Southern Africa, the Caribbean, and
  Southeast Asia; Irish in North America; Italians in North and South America. *Regulation of
  immigrants:* Chinese Exclusion Act; White Australia policy. **The story uses** the Chinese in
  Southeast Asia (Singapore) and North America (San Francisco), Indians in Southern Africa (Natal) and
  the Caribbean (Trinidad), the Irish in North America, Italians in North and South America (New York,
  Buenos Aires), and both regulation examples, each as evidence inside a claim. It names the Chinese in
  the Caribbean and South America and the Indians in East Africa and Southeast Asia only in the map and
  the notes: the story does not need a slide for each.

**Four things in these sentences that are easy to drop.**
1. **"Tended to be."** The CED does not say all migrants were men. Most were, among the Chinese, the
   Indians and the Italians; among the Irish, women went in about equal numbers. The story keeps the
   tendency and its exception.
2. **"In the home society."** KC-5.4.III.A is about the place migrants *left*, not the place they
   reached. The women in it are the wives, mothers and daughters who stayed. The story has a whole
   section on the home end.
3. **"Helped transplant their culture."** An enclave was not only where migrants lived; it was how they
   carried language, food, worship, festivals and their own associations into a new place. The story
   names what each enclave carried.
4. **"Various degrees" and "states attempted to regulate."** Prejudice was not the same for every group:
   it ran from insults and riots to killings and to laws that named one people. And regulation was done
   by *states*, with laws, taxes and tests at the border. The story shows both: the degrees, then the
   laws.

## 2. Constraint check (what students already see, and what is out of line)

Read only for contradictions, not as the source of the story. Surfaces read: the lesson data and renderer
config (both written by `scripts/build-unit6.js` from a shared template), the First & 10 entry in
`scripts/lib/f10-content.js`, the deep reading `scripts/lib/deep-reading-content/topic-6-7.js`, the
BeInTheRoom scenario `beintheroom/unit-6/the-exclusion-hearing.html`, the Evidence Lab cards in the
generator's `MODULE07_EVIDENCE`, the map spec in `scripts/lib/instructional-map-specs.js`, the unit story
map, and the 6.6 story, reading and audit (what students were last taught, and what 6.6 handed forward).

**Consistent with the CED:**
- The lesson data's `collegeBoardKeyConcepts` carries the learning objective and all three Key Concepts
  in the CED's wording, with the illustrative examples (finished from the source file by
  `alignTopicConcepts`).
- 6.6 hands forward: "Millions arrived somewhere new, and millions of families were left behind. What
  changed for both?" That sentence is the BeReady bridge, and its two halves are this story's two ends.

**Out of line, each fixed inside this build:**
1. **Templated architecture** (story map conflict 5): the targets, criteria, lecture title ("Effects of
   Migration: Power, Process, and Consequence"), lecture cards, map caption, Primary Source, BeSurreal,
   Skill Builder and both checkpoints name no content a student could learn from. **Fix:** 6.7's lesson
   data becomes hand-owned, as 6.1's to 6.6's are, and the generator stops writing it.
2. **Key Concept paraphrases** (story map conflict 3): the generator's `kc` strings shorten the CED
   ("tended to be male" and "in the home society" are where paraphrases go wrong), and a lecture bullet
   carries one as if it were the CED. **Fix:** the CED sentences everywhere; no surface quotes a
   paraphrase.
3. **The reasoning move and skill on the page.** The reading's badges read "Comparison, Causation,
   Continuity and Change"; nothing teaches 5.B. **Fix:** the reading's callouts carry Causation and
   Making Connections; Checkpoint 2 declares Causation; the Skill Builder teaches 5.B.
4. **The First & 10** is written in exam language ("graders reward") and quotes paraphrases as the CED.
   It carries claims to check or narrow (the Page Act, the "bachelor society", Rock Springs, the 1871 Los
   Angeles killings, Kearney, Gandhi). Rewritten from this story.
5. **The Evidence Lab** carries author's summaries standing in for documents (the Exclusion Act, the
   White Australia policy and remittances, each as a short summary), which the Evidence Lab standard
   forbids. **Fix:** documents and objects in their own words, each with a prompt a ninth grader can
   answer from what is on the card. The Harper's Weekly picture of San Francisco's Chinatown (1880),
   already mirrored, is kept if its caption checks out.
6. **BeInTheRoom, "The Exclusion Hearing"** is set in San Francisco in 1882 and asks for a recommendation
   to Congress (story map conflict 8). The 1882 debate was in Washington; the hearings held in San
   Francisco were the congressional joint committee's in 1876. **Fix:** rebuilt from documented facts and
   set where and when its events happened. The file name is kept so no link breaks.
7. **The deep reading** ("Two Societies, Both Changed") is close to this story's two ends and is checked
   against it in Phase 7: its exam section ("Building an Answer That Scores") is rewritten, and anything
   that belongs to 6.6 (why migrants left) is cut to a bridge.
8. **The map** (`topic-6-7`, "Effects of Migration, c. 1850-1914") runs past the period. **Fix:** the
   title ends at 1900 and the map shows this story's enclaves and laws.
9. **Title.** The page reads "Effects of Migration", as the CED does. Kept.
10. **Leftovers:** `first10.note` and the lesson's other template lines are replaced with the hand-owned
    file.

## 3. The ninth-grade story

Topic 6.6 ended with a question: millions arrived somewhere new, and millions of families were left
behind. What changed for both? **Today's question: when millions of people moved between 1750 and 1900,
what changed in the places they left and the places they reached?** For every migration, ask four
questions: **Who left? Who stayed? What did the newcomers build? How were they met?**

**I. Who left: mostly young men.** Most of the people who crossed oceans for work were young men, and
many planned to come home. In 1890 there were more than 25 Chinese men in the United States for every
Chinese woman. Indian indentured workers were mostly men too: the colonial government ordered recruiters
to send 40 women for every 100 men, a rule that shows how few women had been going. More than a
million Sicilians left their island between 1880 and 1914, most of them men. The CED says migrants
**tended** to be male, and it means *tended*: Irish women left in about the same numbers as Irish men,
and many went alone, to work as servants in American cities. A pattern with an exception is still a
pattern.

**II. The home end: who stayed, and what they took on.** When the men left, someone still had to pay
the debts and the rent, deal with officials and raise the children. In many villages that someone was a
woman.
- **Sicily:** a historian who studied one Sicilian town, Sutera, found that the wives of men in America
  managed the money their husbands sent home, bought or built houses, dealt with officials, and made
  decisions men had made before. Some husbands came back; some sent less money over time; some never
  returned.
- **Taishan, in southern China:** in the villages that sent men to California, many families lived on
  money from abroad. A man might come home for a visit every few years and leave again; his wife, a
  "Gold Mountain wife", raised the children and ran the household, often for decades. Many families chose
  to keep wives in the village, and after 1875 American law also kept most of them from joining their
  husbands.
- **What changed and what did not:** women took on new roles, but the money still came from the men
  abroad, and in Taishan most wives still lived inside their husbands' families. The roles were new;
  what the family lived on was not. (Narrowed in review pass 1: Sicilian households were not
  generally the husband's extended family.)

**III. A home away from home: why migrants built enclaves.** A migrant who arrived in a strange city
needed a bed, a job, someone who spoke his language, food he knew, a place to worship and someone to
lend him money or settle a quarrel. The fastest place to find all of that was a neighborhood of people
from home. Those neighborhoods are **ethnic enclaves**, and they **carried culture into a new place**.
- **San Francisco's Chinatown:** district associations, which joined together as the Chinese Six
  Companies, housed newcomers, lent money, helped with legal trouble, settled disputes and spoke for the
  community to the city. Temples, stores, theaters and newspapers carried Chinese life to California.
- **Singapore:** a British port that drew Chinese migrants until most of its people were Chinese. Clan
  and dialect associations, temples and shophouses on the river made Chinese life there, not only Chinese
  work.
- **Trinidad and Natal:** Indian indentured workers (Trinidad from 1845, Natal from 1860) brought their
  languages, their religions and their festivals. In Trinidad, the Muharram procession, called Hosay,
  became a yearly festival that Indians of different faiths, and some Afro-Trinidadians, took part in.
- **The Irish and the Italians:** Irish Catholic parishes in Boston, New York and Philadelphia were
  churches, schools and help in hard times. Italians built mutual aid societies (in Buenos Aires,
  Unione e Benevolenza dates from 1858) and neighborhood festivals in New York.

**IV. Not always welcome: degrees of prejudice.** Receiving societies wanted migrant labor, but many did
not want the migrants. The CED says prejudice came in **various degrees**, and the story shows the range.
- **Irish Catholics in Philadelphia, 1844:** anti-Catholic mobs burned two Catholic churches, St.
  Michael's and St. Augustine's, and people were killed in the street fighting.
- **Indians in Trinidad, 1884:** the colonial government banned the Hosay processions from entering San
  Fernando; when the processions came on, police fired, and at least nine people were killed (one historian counts 22).
- **Chinese in the American West:** in San Francisco a party led by Denis Kearney, himself an immigrant
  from Ireland, made "The Chinese must go!" its slogan. In 1885 white miners at Rock Springs, Wyoming,
  killed at least 28 Chinese miners. No one was convicted.
- **Italians in New Orleans, 1891:** a mob killed eleven Italian men who had been held in jail after the
  murder of the city's police chief.
- **The degrees:** insults and job notices; riots and burned churches; killings; and, worst for a whole
  people, laws that named them. Prejudice was racial as well as religious: European migrants, once they
  had lived in the United States long enough, could become citizens. The Chinese could not.

**V. Walls of law.** States began to control who could cross their borders, and the first walls were
built against Asian migrants, brick by brick:
- **1855, Victoria (Australia):** a £10 tax on every Chinese arrival, and a limit on how many a ship
  could carry.
- **1875, the United States (the Page Act):** barred women brought in for prostitution and had American consuls in Asia check women
  before they sailed; officials used it to turn away most Chinese women who tried to come.
- **1882, the United States (the Chinese Exclusion Act):** stopped Chinese laborers from entering for
  ten years (merchants, teachers, students and travelers could still come, under the 1880 treaty the act
  carried out), and said no court could make a Chinese
  immigrant a citizen. It was renewed in 1892, made permanent in 1902 and not repealed until 1943.
- **1885, Canada:** a $50 head tax on most Chinese immigrants (merchants, students and a few others were exempt), raised later.
- **1897, Natal:** a test in a European language that let officials keep out Indians without naming
  them.
- **1901, Australia (just past the period):** the same idea as a **dictation test** of 50 words in any
  European language the officer chose. The White Australia policy was built on it; between 1902 and
  1909 only 52 of 1,359 people who took the test passed it.

**VI. Put it together: both ends, tied together.** Migration changed **both ends of the journey**. At
home, most of the migrants were men, so women took on work men had done. Abroad, migrants built
enclaves that carried their culture, and many of their hosts met them with prejudice and with laws.
And the two ends were tied: **the laws that kept Chinese wives out of the United States kept them in
Taishan, running households for decades, and kept Chinatown mostly men, who leaned even harder on the
district associations.** And the circle closed: a House committee in 1892, the year Congress renewed
exclusion, wrote that the Chinese "as a rule, have no families here; all are men", and used it as a
reason to keep them out. One development made the others stronger. **Women took over at home. Migrants
built home away from home. Many hosts built walls.** **Next, in 6.8: ideas, conquest, resistance, trade
and migration: which change mattered most?**

*Make the connection (5.B):* **the Chinese Exclusion Act (1882) relates to the Gold Mountain wives of
Taishan**: because the law (and the Page Act before it) kept Chinese wives from joining their husbands,
families were split for decades, and women at home ran households on money sent from abroad.

## 4. The spine

**Between 1750 and 1900 migration changed both ends of the journey. Most migrants were young men, so in
the places they left, women took on work and decisions men had held. In the places they reached,
migrants built ethnic enclaves that carried their language, faith, food and associations into a new
place. And many receiving societies met them with prejudice, from riots to killings, and with laws that
taxed, tested or shut out whole peoples. The two ends were tied: the laws that kept migrants' families
out kept the enclaves mostly male and the women at home in charge.**

Wall version: **Women took over at home. Migrants built home away from home. Many hosts built walls.**

Why this spine: LO H asks how and why migration affected society, and the spine answers it at both ends:
KC-5.4.III.A at home, KC-5.4.III.B and KC-5.4.III.C abroad, each as an effect with its cause (mostly
male migration; the needs of newcomers; fear of competition and racial and religious prejudice). The
reasoning move is Causation, and the last sentence is the 5.B connection between the Key Concepts. It
guards against the topic's myths: that migrants were all men (the Irish); that enclaves were only places
of poverty (they were how culture traveled); that prejudice was the same for every group (degrees); that
immigration laws were always neutral (they named or targeted peoples); that "No Irish need apply" signs
were everywhere (not used here; the claim is contested); and that migration changed only the place
migrants reached.

## 5. Must-have evidence and what each one proves

| Evidence | CED anchor | What it proves |
|---|---|---|
| More than 25 Chinese men for every Chinese woman in the United States, 1890 | KC-5.4.III.A | Migrants **tended to be male**. |
| The 40 women per 100 men rule for Indian indenture, and the ships carrying fewer | KC-5.4.III.A | Mostly men, even under a rule meant to send women. |
| More than a million Sicilians, mostly men, 1880 to 1914 | KC-5.4.III.A | The same pattern in Europe. |
| Irish women emigrating in about equal numbers, many as servants | KC-5.4.III.A ("tended to") | The exception that keeps the claim honest. |
| Sutera's migrants' wives managing money, land and decisions (Reeder) | KC-5.4.III.A | **New roles in the home society.** |
| Taishan's Gold Mountain wives (Hsu) | KC-5.4.III.A | New roles, held for decades. |
| The Six Companies in San Francisco's Chinatown | KC-5.4.III.B; CED example: Chinese in North America | An enclave **meets needs** and speaks for its people. |
| Singapore: mostly Chinese by the later 1800s; clan associations and temples | KC-5.4.III.B; CED example: Chinese in Southeast Asia | Culture carried, not only work. |
| Indian indenture to Trinidad (1845) and Natal (1860); Hosay | KC-5.4.III.B; CED example: Indians in the Caribbean and Southern Africa | A festival **transplanted**. |
| Irish parishes; Unione e Benevolenza (Buenos Aires, 1858) | KC-5.4.III.B; CED examples: Irish in North America, Italians in South America | Churches and mutual aid as enclave institutions. |
| Philadelphia 1844; Hosay 1884; Kearney and Rock Springs 1885; New Orleans 1891 | KC-5.4.III.C ("various degrees") | **Degrees** of prejudice, religious and racial. |
| Naturalization open to Europeans, closed to Chinese (Exclusion Act, section 14) | KC-5.4.III.C ("racial prejudice") | Prejudice written into law. |
| Victoria 1855, Page Act 1875, Exclusion Act 1882, Canada 1885, Natal 1897, Australia 1901 | KC-5.4.III.C; CED examples: Chinese Exclusion Act, White Australia | **States regulated** the flow of people. |
| The dictation test: 50 words, any European language, 52 of 1,359 passed (1902 to 1909) | KC-5.4.III.C; CED example: White Australia | A test designed to be failed. |

Named examples are evidence inside a claim. None earns its own slide unless the story needs it.

## 6. Narrative beats

1. **Teacher Preflight.**
2. **BeReady.** No notes. Three prompts from memory:
   (a) From 6.6: name one reason people left home between 1750 and 1900. (Famine, too little land, war,
       falling prices, work abroad.)
   (b) From 6.6: name one kind of migrant who did not choose freely. (Enslaved, indentured, convict.)
   (c) From 6.6: what did the steamship make possible besides a faster trip? (Going home again; return
       migration.)
   **Bridge:** 6.6's hand-off: "Millions arrived somewhere new, and millions of families were left
   behind. What changed for both?"
3. **Topic question on screen, over a cinematic scene** (the Singapore River, about 1890): When millions
   of people moved, what changed in the places they left and the places they reached?
4. **Road map** (the outline's section headers).
5. **First & 10.**
6. **Who left** (section I, KC-5.4.III.A): the ratios, and the Irish exception.
7. **Who took over** (section II, KC-5.4.III.A): new template **role swap**, the jobs that moved from him
   to her.
8. **Sicily** (section II, KC-5.4.III.A): over the Sicilian village reconstruction.
9. **Gold Mountain wives** (section II, KC-5.4.III.A): Taishan; what changed and what did not.
10. **Why enclaves form** (section III, KC-5.4.III.B): new template **main street**, each storefront an
    institution and the need it met.
11. **San Francisco's Chinatown** (section III, KC-5.4.III.B): over the Chinatown reconstruction.
12. **Enclaves around the world** (section III, KC-5.4.III.B): Singapore, Trinidad and Natal, Boston and
    New York, Buenos Aires.
13. **Hosay** (section III to IV, KC-5.4.III.B): a festival carried from India, over the Hosay
    reconstruction; and what happened in 1884.
14. **Degrees of prejudice** (section IV, KC-5.4.III.C): from insults to laws.
15. **Walls of law** (section V, KC-5.4.III.C): new template **brick wall**, the laws by date.
16. **The Chinese Exclusion Act** (section V, KC-5.4.III.C): what it said, in its own words.
17. **The dictation test** (section V, KC-5.4.III.C): over the wharf reconstruction; the White Australia
    policy.
18. **Make the connection** (section VI, 5.B modeled): new template **feedback loop**, exclusion, split
    families, the mostly male enclave, and the 1892 report that turned it into a reason for more exclusion.
19. **Retelling slide** (section 7): new template **both ends**.
20. **Work Time launch pad.**
21. **Landing, over a cinematic scene** (a Taishan village: the wife who stayed).

## 7. Retelling slide

Two shores a student can redraw from memory: the home society on the left, the receiving society on the
right, and what flowed between them in the middle.

| The home end (who stayed) | Between them | The receiving end (who arrived) |
|---|---|---|
| Wives in Sicily and Taishan ran money, land and households | Men went out; letters and money came back | Enclaves carried language, faith, food and associations |
| Women took on roles men had held | Some men came home; many did not | Prejudice in degrees, from riots to killings |
| The family was still the husband's | Laws kept wives from joining | Laws taxed, tested or shut out whole peoples |

Under it: **Women took over at home. Migrants built home away from home. Many hosts built walls.**

Why this shape: the reasoning move is Causation and LO H asks about effects on *society*, so the slide
has one column for each society a migration changed and one for what tied them. A student who can draw
two shores and fill them has the topic. The cells stay short; Checkpoint 2 asks students to explain the
links, which the slide does not do for them. The notes name the myths and how to correct each from the
slide.

## 8. Owns / bridge-only (from the unit story map)

- **6.7 owns:** KC-5.4.III.A, KC-5.4.III.B and KC-5.4.III.C.
- **Bridge only:** why migrants left and how they traveled (6.6): the hand-off line, and "mostly young
  men" as the start of the effect. Indenture is named as how Indians reached Trinidad and Natal, not
  taught again. Gandhi's work in Natal begins in 1893 and belongs mostly to Unit 7; at most one clause.
  The 1900s and later (the Exclusion Act's repeal in 1943, Angel Island, the end of White Australia) are
  dates in a clause, not stories.
- **Story map change:** none to the spine ("Migration changed both ends of the journey. Most migrants
  were men, so women at home took on work men had done. Migrants built neighborhoods that carried their
  culture with them. And many receiving countries met them with prejudice and passed laws to keep them
  out."). This story keeps it and adds the connection that ties the two ends together (5.B). It corrects
  the map's "most migrants were men" to the CED's "tended to be male", with the Irish exception.
- **Hands to 6.8:** "Ideas, conquest, resistance, trade and migration: which change mattered most?" (the
  story map's line).

## 9. Fact-check list (the full claim ledger is `docs/TOPIC-6-7-CLAIM-LEDGER.md`)

The claims most likely to be wrong, by the defect classes Units 2 to 6.6 kept finding:

- **Quotations,** each against the original text: the Chinese Exclusion Act (1882), its preamble,
  section 1 and section 14; the Immigration Restriction Act 1901, section 3(a); any slogan quoted
  ("The Chinese must go!").
- **Dates and numbers:** the 1890 Chinese sex ratio; the 40 women per 100 men rule; a million Sicilians
  1880 to 1914; Irish women's share; Trinidad 1845, Natal 1860; Singapore's Chinese share; Unione e
  Benevolenza 1858; Philadelphia 1844 and its churches; Hosay 30 October 1884 and its dead; Rock Springs
  2 September 1885 and its dead; New Orleans 14 March 1891, eleven men; Victoria 1855 and £10; Page Act 3
  March 1875; Exclusion Act 6 May 1882, ten years, 1892, 1902, 1943; Canada 1885, $50; Natal 1897;
  Australia 1901 and the dictation test, 52 of 1,359.
- **Superlatives, myths and single causes to keep out:** "all migrants were men"; "No Irish need apply"
  signs everywhere; "the Chinese Exclusion Act was the first immigration law" (it was the first to bar a
  people by nationality; say so with the source's words); "the largest lynching" (contested; not used);
  "enclaves were slums"; "women were freed" by migration (new roles, old families).
- **Claims about meaning,** stated with care: ethnic enclave; remittance; Gold Mountain wife; head tax;
  dictation test; naturalization.

## 10. Visual requirements per beat

Pictures are checked in Phase 6. Jeff asked for five or six photorealistic cinematic reconstructions
that minimize repetition and are historically accurate. **Six, each a different place, landscape and
light, each used once, and none repeating a scene 6.6 used** (6.6 had Genoa's quay, an Irish road,
Hawaiian cane, the Aapravasi Ghat, the Chincha guano cliffs and the pampa): a tropical river at golden
hour, a Sicilian hill town at hard noon, a foggy American city street, a Caribbean festival at dusk, a
glaring white wharf, and a misty green Chinese village.

| Beat | Visual | Why it carries the claim | Watch for |
|---|---|---|---|
| 3 | Reconstruction: the Singapore River at Boat Quay, about 1890 | The question: a port built by migrants | No lettering; lighters with palm-mat roofs; queues; no tyres, motor boats or modern buildings |
| 8 | Reconstruction: a migrant's wife in a Sicilian hill town, about 1900, with a letter from America | Women at home took on new roles | Stone houses, black and dark dress, no lettering legible, no cars, no electric wires |
| 11 | Reconstruction: a street in San Francisco's Chinatown, about 1885, in morning fog | An enclave that carried culture | Signboards blank or indistinct; queues; 1880s dress; wooden and brick buildings; no cars or electric streetcars |
| 13 | Reconstruction: a Hosay procession in Trinidad, 1880s, at dusk | A festival transplanted | Tadjahs (decorated tomb models), tassa drums, torches; 1880s dress; no violence on screen |
| 17 | Reconstruction: an officer reading a dictation test to an arriving passenger on a West Australian wharf, about 1902 | A test designed to be failed | No legible text; period uniforms; steamship; harsh light |
| 21 | Reconstruction: a woman in a Taishan village, Guangdong, 1890s | The landing: the wife who stayed | Grey brick houses, rice paddies; no diaolou towers (mostly 1920s); no lettering |
| 7, 10, 15, 18, 19 | The new templates (role swap, main street, brick wall, feedback loop, both ends) | Diagrams, no picture | Dates and numbers only from the ledger |
| 16 | The Exclusion Act's own words | The tool is a document | Quote only the verified text |

Real objects are used where they exist: the Harper's Weekly picture of Chinatown (1880), already
mirrored, and any verified Commons scan of the Exclusion Act or a period photograph. A real object
outranks an AI scene, and no AI picture appears in the Evidence Lab.

## 11. Calls made in this build (reported for Jeff to overrule)

Under the standing rule, nothing here waits for Jeff. Each call is listed with its reason in the final
report.

1. **Title:** the page keeps "Effects of Migration". The reading's title is "Both Ends of the Journey",
   on the reading, both lesson files, the deck and Canvas.
2. **Lesson data becomes hand-owned**, as 6.1's to 6.6's are: `scripts/build-unit6.js` stops writing
   `assets/data/lesson-6-7-effects-of-migration.js` and still writes 6.7's renderer config, reading,
   shell and BeInTheRoom room.
3. **Skill Builder skill:** the CED's suggested skill, 5.B Making Connections, practiced on mostly male
   migration and the women at home, or an enclave and the prejudice it met.
4. **Learning targets:** four. (1) How mostly male migration left women at home to take on roles men
   had held (KC-5.4.III.A). (2) How migrants built ethnic enclaves that carried their culture into new
   places (KC-5.4.III.B). (3) How receiving societies met immigrants with degrees of prejudice and with
   laws to regulate who came in (KC-5.4.III.C). (4) The learning objective itself (Causation).
   Checkpoint 1 assesses Targets 1 to 3; Checkpoint 2 assesses Target 4 and declares Causation.
5. **Primary Source:** the Chinese Exclusion Act (1882), its preamble and the sections that suspended
   laborers and barred naturalization, quoted from the act's text.
6. **Map module:** the enclaves of this story and the walls of law, by date.
7. **Evidence Lab:** documents and objects only, from the ledger's verified list: the Harper's Weekly
   Chinatown picture (1880), the Exclusion Act, the rebuilt map; others as verified.
8. **BeSurreal:** a constructed scene, said so on the page.
9. **BeInTheRoom:** "The Exclusion Hearing" rebuilt from documented facts as "The Return Certificate"
   (Phase 7, 2026-12-15: a district association hall in San Francisco, 1882, where a laborer with a
   wife in Taishan weighs staying against going home; no testimony from the 1876 hearings could be
   verified to quote, so the room is not a hearing). It is set where its events
   happened. The file name is kept, so no link breaks.
10. **Deep reading:** kept where it agrees with this story; its exam framing rewritten; 6.6 material cut
    to a bridge.
11. **Required modules** (Phase 8): 02 First & 10, 05 Skill Builder (5.B), 06 Checkpoint 1, 07 Evidence
    Lab, 10 Checkpoint 2. The Primary Source and BeInTheRoom are optional.
12. **Five new slide templates** (Jeff's request): role swap, main street, brick wall, feedback loop,
    both ends. Each is built for a shape the catalog did not have, added to the catalog with an example,
    and covered by the slide-template tests.
