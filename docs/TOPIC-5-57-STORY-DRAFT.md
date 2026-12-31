# Combined Lesson 5.57 Story Draft: Topics 5.5 and 5.7, Power, Money, and Markets

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**
Drafted 2026-12-19 from the CED source file for Day 2 of the January 2027 paired-lesson pilot
(Green Thursday 2027-01-07, Silver Friday 2027-01-08; Jeff's decision of 2026-12-19). One
combined lesson page teaches both topics as one story. Students never see the internal id
`5.57`; they see "Topics 5.5 and 5.7" or "5.5 + 5.7", derived from
`scripts/lib/combined-lessons.js`. Nothing ships until Jeff says "ship it".

**Branch baseline:** `claude/dreamy-archimedes-chxy3v` at `c24ac771`, which carries session 1's
combined-lesson plumbing and Day 1 (5.4 + 5.6). The original 5.5 and 5.7 pages, their data,
readings and decks are not edited. Their approved stories (`docs/TOPIC-5-5-STORY-DRAFT.md`,
`docs/TOPIC-5-7-STORY-DRAFT.md`) and claim ledgers are this lesson's raw material and its floor
for accuracy: every fact below either comes from a VERIFIED or NARROWED row of those ledgers, in
the wording that row approved, or is new and has its own row in `docs/TOPIC-5-57-CLAIM-LEDGER.md`.

**CED source: `scripts/lib/ced-source/unit-5.js`**, transcribed 2026-10-20 from the Fall 2026 CED,
Course Framework V.1: p. 104 (Topic 5.5), p. 106 (Topic 5.7) and p. 95 (Unit at a Glance, the
reasoning processes). This draft quotes that file and nothing else for what the CED requires.

---

## 1. What the CED requires

### Topic 5.5, Technology of the Industrial Age (p. 104)

- **Learning objective F** (Technology and Innovation): Explain how technology shaped economic production over time.
- **KC-5.1.I.B**: The development of machines, including steam engines and the internal combustion engine, made it possible to take advantage of both existing and vast newly discovered resources of energy stored in fossil fuels, specifically coal and oil. The fossil fuels revolution greatly increased the energy available to human societies.
- **KC-5.1.I.E**: The “second industrial revolution” led to new methods in the production of steel, chemicals, electricity, and precision machinery during the second half of the 19th century.
- **KC-5.1.IV**: Railroads, steamships, and the telegraph made exploration, development, and communication possible in interior regions globally, which led to increased trade and migration.
- Reasoning process: Causation. Suggested skill: 1.B Developments and Processes, "Explain a
  historical concept, development, or process." Thematic focus: Technology and Innovation (TEC).
- Illustrative examples: none printed. Sample activity (p. 97, activity 2, optional): rank five
  technologies for a *Scientific American* article. Not used in this lesson (no time in one block
  shared with 5.7); the original 5.5 page and its BeInTheRoom keep it.

### Topic 5.7, Economic Developments and Innovations in the Industrial Age (p. 106)

- **Learning objective H** (Economics Systems, as the CED prints it): Explain the development of economic systems, ideologies, and institutions and how they contributed to change in the period from 1750 to 1900.
- **KC-5.1.III.A**: Western European countries began abandoning mercantilism and adopting free trade policies, partly in response to the growing acceptance of Adam Smith’s theories of laissez-faire capitalism and free markets.
- **KC-5.1.III.B**: The global nature of trade and production contributed to the proliferation of large-scale transnational businesses that relied on new practices in banking and finance.
- **KC-5.1**: The development of industrial capitalism led to increased standards of living for some, and to continued improvement in manufacturing methods that increased the availability, affordability, and variety of consumer goods.
- Reasoning process: Continuity and Change. Suggested skill: 5.B Making Connections, "Explain how a
  historical development or process relates to another historical development or process."
- Illustrative examples (**optional**; the CED says they are "provided as" examples and are not
  required): transnational businesses, HSBC and "Unilever based in England and the Netherlands and
  operating in British West Africa and the Belgian Congo"; financial instruments, stock markets and
  limited-liability corporations. This story uses all four, because each carries a link in the chain,
  and dates Unilever honestly (it was agreed in 1929 and began in 1930, out of nineteenth-century businesses).
- Sample activity: none.

### The combined lesson

- **Reasoning move:** Causation (5.5's CED reasoning process) and Continuity and Change (5.7's).
  The story is one chain of causes, and each link in the economy is told as a change from what came
  before, with what carried on. The two moves fit because the CED's own sentences join them: global
  trade, made possible by railroads, steamships and the telegraph, "contributed to" transnational
  businesses, which "relied on" new banking and finance; and "continued improvement in manufacturing
  methods" (5.5's new methods) increased the availability and affordability of goods. **Checkpoint 2
  declares Causation**: it asks for the chain from one technology through finance to cheaper goods.
  Continuity and change is practiced in Checkpoint 1 (where tariffs stayed or came back) and named
  on the retelling slide.
- **Suggested skills:** both. 5.B (relate one development to another) is the Skill Builder,
  because it is the move that joins the two topics: one technological development related to one
  economic development. 1.B (explain a process) is modeled in the lecture on the steam engine and
  used in Checkpoint 1, step 1.
- **The union.** The lesson's `collegeBoardKeyConcepts` is exactly both pages: learning objectives F
  and H, the six Key Concepts above, and 5.7's four illustrative examples. Nothing from any other
  topic.

**Things in these sentences that are easy to drop when two topics share a day.**
1. **Oil and the internal combustion engine** (KC-5.1.I.B): one beat, with the honest date (the big
   effects came after 1900).
2. **Chemicals and precision machinery** (KC-5.1.I.E): all four methods on one slide.
3. **Migration** (KC-5.1.IV): trade alone is half the Key Concept.
4. **Free trade and Adam Smith** (KC-5.1.III.A), with both qualifiers: "began" and "partly." The
   brief for this pilot names it as the 5.7 Key Concept most at risk of being squeezed out by
   business and finance.
5. **"For some"** and **"availability, affordability, and variety"** (KC-5.1).

## 2. Constraint check (what students already see, and what is out of line)

Read for contradictions only. Surfaces read: the 5.5 and 5.7 lesson data and renderer configs,
their First & 10 entries in `scripts/lib/reading-content/unit-5.js`, both decks, both story drafts
and ledgers, the Day 1 schedule entry and day plan (5.4 + 5.6), and the 5.6 reading's hand-off.

- **The originals are consistent with the CED** (rebuilt in October under the CED rule) and are not
  edited. Their targets, criteria and Key Concept wording are the floor here.
- **What students met on Day 1** (5.4 + 5.6, January 5 and 6): factories spreading from Britain, and
  states that built industry themselves. 5.6's reading names "Topic 5.5 showed how steam, steel,
  railroads and the telegraph let industry make far more"; on this schedule students have not yet
  had 5.5. Nothing on the 5.6 page is changed (it is an original page); this lesson's BeReady
  retrieves 5.3, 5.4 and 5.6, which students have had, and does not ask for 5.5. Recorded as an
  adjacent finding for Jeff, not fixed.
- **No conflict with the CED** in any surface this lesson reuses.

## 3. The ninth-grade story

**Where we left off.** Factories were spreading (5.4), and some governments built them on purpose
(5.6). But a factory needs two things before it can make anything: power to turn its machines, and
money to build it. In 1750 both were scarce. This is the story of how the world got far more of
each, and what that did to the things people could buy.

**Before, about 1750.** Almost all the energy people used came from things that grow: food for the
muscles of people and animals, and wood for fire. Wind and water turned some mills and moved ships.
Each had a limit: a water wheel works only where a stream flows strongly, a forest takes decades to
grow back, a horse gets tired. Trade had limits too. Under mercantilism (4.5), most European rulers
believed a kingdom grew strong by selling more than it bought, so governments taxed imports, banned
some foreign goods and gave a few companies the sole right to trade in a region. And most
businesses belonged to one family or a few partners, who could lose everything they owned if the
business failed.

**Part 1: More power.** Coal is a fossil fuel, the remains of plants buried for millions of years,
with energy stored inside it; oil is another. In 1712 Thomas Newcomen set up a steam engine near
Dudley Castle, in the English Midlands, to pump water out of a coal mine. James Watt found in 1765
that cooling the steam in a separate chamber kept the cylinder hot (patented 1769); his engines
used less than a third of the coal. In the 1780s Watt and Matthew Boulton built engines that turned
wheels, so a mill could run on coal wherever coal could be brought, not only beside a river. Britain
mined about 65 million tons of coal in 1854 and about 225 million in 1900, and by about 1900 coal
supplied about half of all the energy used in the world. That is the fossil fuels revolution. Oil
came next: Edwin Drake struck oil at Titusville, Pennsylvania, in 1859, and for the rest of the
century most of it became kerosene for lamps. An internal combustion engine burns its fuel inside
itself: Nikolaus Otto built one in 1876, and Carl Benz patented a car in 1886. But the United States
had only about 8,000 cars in 1900; the big changes came after.

**New methods.** After 1850, with so much energy, people found new ways to make things: the second
industrial revolution. Bessemer's process (1856) made steel quickly; the United States went from
about 69,000 tons in 1870 to about 10 million in 1900. William Perkin made a dye, mauve, from coal
tar in 1856, and German companies such as BASF (1865) built laboratories to invent more. Edison's
Pearl Street Station (1882) sold electric power, though in 1899 motors gave less than 5 percent of
the power in American factories. And machine tools cut parts so exactly that one fit any copy:
interchangeable parts.

**Part 2: Longer reach.** Coal drove the machines that moved things; iron built the first railways and steamships, and from the 1860s and 1870s cheaper steel made longer-lasting rails and later stronger ships. Russia had
27 kilometers of railway in 1840 and more than 53,000 in 1900; the first railroad across the United
States was finished in 1869. By steamship the Atlantic crossing from England took about two weeks in
the 1860s, against about 53 days under sail for emigrants from Norway. From 1866 cables under the
Atlantic carried telegraph messages without a lasting break; in 1870 a cable reached Bombay, and in
1871 cables reached Hong Kong. Goods, people and news now reached the interiors of continents. Wheat
cost 57.6 percent more in Liverpool than in Chicago in 1870 and 15.6 percent more by 1913, and about
55 million Europeans moved to the Americas and Australia between 1850 and 1914.

**Part 3: New rules for trade.** Cheap wheat from far away was only useful to British buyers if the
law let it in. In 1776 Adam Smith had attacked "the mercantile system": "If a foreign country can
supply us with a commodity cheaper than we ourselves can make it, better buy it of them ..." Later
writers called ideas like his laissez-faire. Britain's Corn Laws kept out cheap foreign grain to
protect landowners. Manchester's factory owners and merchants campaigned against them from 1838;
famine struck Ireland in 1845; and in 1846 Parliament repealed them. By 1860 Britain had ended its
tariffs on imported factory goods, and in the 1860s treaties lowered tariffs across much of Western
Europe. Smith's ideas were part of the reason, but only part: manufacturers wanted cheap food and
open markets, and the famine forced the issue. And the change was not for good everywhere. In the
late 1870s cheap grain from the American prairies and from Russia, carried by railways and ships,
drove grain prices down, and from 1879 Germany put tariffs back on grain and iron. The United States
kept its tariffs high. Britain, which had repealed the Corn Laws in 1846 and reached free trade by 1860 for its own reasons, kept it and
let the cheap grain in; Germany protected its farmers and its iron makers. The same technology met two different rules.

**Part 4: Bigger business, new money.** A railway cost more than any family could
pay (many steamship lines stayed partnerships, helped by mail payments). Companies that sold shares were not new (the VOC, 1602), but three practices in banking and
finance changed who could invest and how. Each British railway company got its own Act of Parliament, which gave its investors limited
liability: an owner could lose only what he had put in. Laws of 1855 and 1856 gave the same
protection to almost any company, without asking Parliament. Stock markets let investors buy and sell shares; in the mid-1840s
crowds of British investors bought railway shares. And banks lent money, changed currencies and paid
bills between distant ports. With trade and production stretching around the world, some businesses
grew to match. The bank known today as HSBC opened in Hong Kong in 1865 to serve trade with China, then
in Shanghai and London; by 1900 it worked in 16 countries and territories. William Lever sold
Sunlight Soap from 1884, made with oils from tropical plants; he registered its name in the United
States, became a limited company in 1890, and sold shares to the public from 1894. In 1929 Lever
Brothers and Dutch margarine makers agreed to join; Unilever began on 1 January 1930, twin companies in England and the Netherlands, the company the CED names.

**Part 5: Cheaper goods, for some.** Factories kept improving how they made things, and trains and
ships kept carrying goods farther, so goods became more available, affordable and varied. By 1815
the coarsest cotton yarn cost about a third of its early 1780s price. Soap came in wrapped,
branded bars. Fruit, tea and wheat arrived from far away. But standards of living rose "for some."
One careful estimate finds British working families' standard of living rose by less than 15 percent
from the 1780s to the 1850s, faster from about 1860. Many city workers stayed poor (5.9), and many of
the people who grew the cotton, palm oil and tea did not share the gains (Unit 6).

**What changed, what continued.** Changed: far more energy, new methods, long reach; freer trade in
Britain and, for a time, much of Western Europe; companies that anyone could invest in, crossing
borders; cheaper, more varied goods. Continued: muscles and wood still gave about as much of the
world's energy as coal until about 1900; tariffs never disappeared; selling shares was old; and the
gains went to some and not others.

**So, how did technology shape production, and how did economic systems and institutions change?**
Machines unlocked coal and then oil, and new methods made steel, chemicals, electricity and precise
machines; railroads, steamships and the telegraph carried goods, people and news into the interiors
of continents, so trade and migration grew. Building those costly railways needed new money, and free trade,
chosen in Britain in 1846 for its own reasons, later let the cheap grain in: Britain and much of Western Europe moved toward free trade, partly persuaded by Adam
Smith, and limited liability, stock markets and banks let businesses such as HSBC and Lever Brothers
grow across borders. Together they made goods cheaper and more varied, for some.

**And it hands on a turn.** Not everyone gained, and not everyone accepted this new economy. Workers
organized, reformers pushed for new laws, and some thinkers imagined a different system: Topic 5.8,
on Day 3.

## 4. The spine

**New machines and new money built each other. Coal, steam and steel let factories make far more and
carried goods, people and news into the interiors of continents. Railways sold shares to pay their costs; limited liability, stock markets and banks helped big businesses cross borders. Britain moved to free trade, for its own reasons. Goods became cheaper and more varied, for some.**

Shorter for the wall: **More power. Longer reach. New rules, new money. Cheaper goods, for some.**

Each phrase is a Key Concept: "coal, steam ... make far more" is KC-5.1.I.B and KC-5.1.I.E; "carried
... into the interiors of continents" is KC-5.1.IV; "free trade" is KC-5.1.III.A; "limited liability,
stock markets and banks helped big businesses cross borders" is KC-5.1.III.B; "cheaper and more varied,
for some" is KC-5.1. "Built each other" is the causal claim the lesson defends: the technology made
global trade and costly firms; the finance paid for the technology.

## 5. Must-have evidence and what each one proves

Evidence inherited from the 5.5 and 5.7 stories keeps their wording and their ledger rows.

| Evidence | CED anchor | What it proves |
|---|---|---|
| Energy in 1750: muscles, wood, wind, water | KC-5.1.I.B (before) | The limit fossil fuels broke. |
| Newcomen 1712; Watt 1765 and 1769; rotary engines in the 1780s | KC-5.1.I.B | Machines turned coal into motion. |
| Britain's coal, 65 million tons (1854) to 225 million (1900); half the world's energy by about 1900 | KC-5.1.I.B | The amount: the fossil fuels revolution. |
| Drake 1859; Otto 1876; Benz 1886; 8,000 US cars in 1900 | KC-5.1.I.B | Oil and the second engine, and when. |
| Bessemer 1856; Perkin 1856 and BASF 1865; Pearl Street 1882; interchangeable parts | KC-5.1.I.E | Four new methods. |
| Russia's railways; 1869; steamship two weeks against 53 days; telegraph across the US 1861; Atlantic cable 1866; Bombay 1870; Hong Kong 1871 | KC-5.1.IV | Reach into interiors; news across oceans. |
| Wheat gap 57.6 to 15.6 percent; 55 million Europeans | KC-5.1.IV | More trade, more migration. |
| Mercantilism (4.5); Smith 1776 in his own words | KC-5.1.III.A | The before, and the idea. |
| Corn Laws repealed 1846; tariffs on factory goods ended by 1860; 1860s treaties | KC-5.1.III.A | The change, "partly" from Smith. |
| Cheap prairie and Russian grain by rail and ship; Germany's tariff of 1879; US tariffs | KC-5.1.III.A ("began") and KC-5.1.IV | **The joining link**: the same technology met two different rules (Britain free trade by 1860; Germany back to tariffs). Continuity. |
| Railways cost more than a family could pay; the 1840s railway-share boom | KC-5.1.III.B and KC-5.1.IV | **The joining link**: technology needed new money. |
| Limited liability 1855 and 1856; stock markets; banks; the VOC, 1602 | KC-5.1.III.B | New tools; what was old. |
| HSBC 1865, 16 countries and territories by 1900; Hong Kong cables 1871 | KC-5.1.III.B | A transnational business built on trade, banking and the wire. |
| Lever: Sunlight 1884, US name, limited company 1890, shares 1894; Unilever 1929 | KC-5.1.III.B | A business crossing borders on finance; Unilever dated honestly. |
| Cotton yarn about a third of its early 1780s price by 1815; branded soap; food from afar | KC-5.1 | More, cheaper, more kinds. |
| Under 15 percent rise 1780s to 1850s, faster after about 1860; the poor of 5.9; growers in Unit 6 | KC-5.1 | "For some." |

## 6. Narrative beats

1. Teacher Preflight.
2. **BeReady**, no notes: (a) 5.3, what turned the machines at Arkwright's mill at Cromford? (b) 4.5,
   what did mercantilism say made a kingdom strong? (c) 5.6, who paid for the first factories in Egypt
   and Japan? **Bridge:** "A factory needs power and money. In 1750 power came from muscles, wood, wind
   and water, and money came from families or the state. What happened when both grew?"
3. **Question**, over a cinematic picture: How did new machines and new money change what the world
   could make, sell and buy?
4. Road map (seven sections and put it together). 5. First & 10.
6. **I · The world of 1750**: limits on energy, rules on trade, family business (KC-5.1.I.B, before).
7. **II · More power**: the steam engine (KC-5.1.I.B). 8. The fossil fuels revolution (KC-5.1.I.B).
9. Oil and the internal combustion engine (KC-5.1.I.B).
10. **III · New methods**: four methods (KC-5.1.I.E).
11. **IV · Longer reach**: railroads (KC-5.1.IV). 12. Ships and wires (KC-5.1.IV).
13. More trade, more migration (KC-5.1.IV).
14. **V · New rules for trade**: Adam Smith (KC-5.1.III.A). 15. Britain changes its rules (KC-5.1.III.A).
16. Others follow, for a while, and cheap grain pushes Germany back (KC-5.1.III.A).
17. **VI · Bigger business, new money**: the 5.B model, one technology and one economic change
    related. 18. Old idea, new rules: shares and limited liability (KC-5.1.III.B). 19. HSBC (KC-5.1.III.B).
20. Lever's soap (KC-5.1.III.B).
21. **VII · Cheaper goods, for some**: more, cheaper, more kinds (KC-5.1). 22. For some (KC-5.1).
23. **Retelling slide**. 24. AP synthesis: both objectives in two sentences.
25. Work Time: Skill Builder, Checkpoint 1, Primary Source, Checkpoint 2.
26. Landing and the hand-off to 5.8.

## 7. Retelling slide

A cause chain a student can redraw from memory, five links, each naming its topic:

**More power** (steam engines unlock coal, then oil; new methods: steel, chemicals, electricity,
precise machines) **→ longer reach** (railroads, steamships, the telegraph into interiors; more trade
and migration) **→ new rules** (free trade in Britain, 1846 to 1860, partly Smith; tariffs back in Germany
from 1879) **→ new money** (limited liability, stock markets, banks; HSBC, Lever) **→ cheaper goods,
for some.**

Result line: **More power. Longer reach. New rules, new money. Cheaper goods, for some.**

Why this shape: the declared reasoning move for the lesson's writing is Causation, and the chain is
where the two topics meet. The notes carry the continuity row (what did not change) so the 5.7 move
is said aloud.

## 8. Owns / bridge-only

- **Owns:** everything both pages own (see sections 8 of the 5.5 and 5.7 drafts).
- **Bridge only:** the factory system and Arkwright (5.3); the spread of industry (5.4);
  state-built industry (5.6, Day 1); workers, unions, Marx (5.8, Day 3, the hand-off); city poverty
  (5.9, one clause); migrants' reasons and lives, the opium trade, Unilever's Congo plantations
  (Unit 6, one clause each).
- **Dropped for time, kept on the original pages:** Jevons on coal, the ranking of five technologies,
  the "why partly" ranking slide, the stock-market print slide. Each is a richer version of something
  this lesson already says, not a Key Concept.
- **Hands to 5.8:** "Not everyone gained from this new economy, and not everyone accepted it."

## 9. Fact-check list

The claim ledger is `docs/TOPIC-5-57-CLAIM-LEDGER.md`. Inherited claims cite their 5.5 or 5.7 row;
the new claims, all in the joining links, are: telegraph cables reached Hong Kong in 1871; cheap
American and Russian grain, helped by railways, drove grain prices down in the late 1870s and
preceded Germany's 1879 tariff; a railway cost more than a family could pay (5.7's story, kept).

## 10. Visual requirements per beat

**Updated 2026-12-23: Jeff supplied five AI-generated reconstructions**, placed on the question
slide (factory city), ships and wires (the Great Eastern, beside the real 1866 print of the same
ship), the Corn Laws (big loaf, little loaf), HSBC (Hong Kong harbor) and "for some" (a Paris
department store). Each is labeled on screen and none is used as evidence. The story and its claims
did not change. The landing keeps the Liverpool dock fruit stands (1893), and every other slide
reuses its original picture, verified by the 5.5 and 5.7 builds.

## 11. Calls made in this build (reported for Jeff to overrule)

1. **Required modules**: 02, 05, 06, 08, 10, as the pilot routine requires.
2. **Primary Source**: Adam Smith, *The Wealth of Nations* (1776), the 5.7 passage, with questions
   rewritten so the third needs railways and steamships. Jevons stays on the original 5.5 page.
3. **Skill Builder**: 5.B, one technological development related to one economic one.
4. **BeInTheRoom**: neither original scenario covers both topics (the five technologies is 5.5 only;
   the Corn Law vote is 5.7 only), so Module 09 shows the "coming soon" placeholder rather than link
   half the lesson. Jeff may link either as an optional extension.
5. **BeSurreal**: the 5.7 grocer's shop, which already joins the two topics (soap by railway, oils by
   ship, a brand, "for some").
6. **Map**: a new generated map, joining the 5.5 and 5.7 maps' places.
