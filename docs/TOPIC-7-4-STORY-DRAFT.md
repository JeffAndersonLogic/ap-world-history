# Topic 7.4 Story Draft: Economy in the Interwar Period

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**

Drafted 2026-12-27 from the CED source file, for the build Jeff started with "Do this for 7.4" and
confirmed with "yes, publish 7.3 and build 7.4". His answers for this topic: the lesson opens on **Brazil
burning its coffee**; students keep notes by **growing one comparison chart**, country by country; the
build **stops finished, before students see it**. His picture rulings, the last one standing: pictures from
the combined lessons may be reused, and **no new pictures are made** ("Stop building images"). ChatGPT
reviews the finished build before he decides to ship. The Phase 9 reviewers check this story against the
CED source file and the scholarship; what they find is in `docs/TOPIC-7-4-CLAIM-LEDGER.md`, under
"Review findings". Nothing ships until Jeff says "ship it".

**Taught:** no dates yet. The build adds no schedule entries; the dates are an open item in the report.

**Branch baseline:** `claude/dreamy-ptolemy-g554u9`, on top of the finished Topic 7.3 build and `main` at
`de743385`. The session's git rules name the branch, so the usual `claude/topic-7-4-build` is not used.

**CED source: `scripts/lib/ced-source/unit-7.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, p. 133 (topic page) and pp. 127 and 128 (Unit at a Glance). This draft quotes
that file and nothing else for what the CED requires.

---

## 1. What the CED requires (p. 133)

- **Learning objective D** (Economics Systems): Explain how different governments responded to economic crisis after 1900.

Key Concepts, both on the page:

- **KC-6.3.I.B:** Following World War I and the onset of the Great Depression, governments began to take a more active role in economic life.
- **KC-6.3.I.A.i:** In the Soviet Union, the government controlled the national economy through the Five Year Plans, often implementing repressive policies, with negative repercussions for the population.

**Reasoning move:** Comparison.

- **Suggested skill:** 2.C, Explain the significance of a source's point of view, purpose, historical
  situation, and/or audience, including how these might limit the use(s) of a source. The deck models it
  on Lázaro Cárdenas's radio address of 18 March 1938; the Skill Builder asks students to do it
  themselves on Joseph Stalin's speech of 19 November 1928. These are the two sources the CED's own
  sample activity names. The Primary Source module adds Franklin Roosevelt's First Inaugural Address
  (4 March 1933), so students meet three leaders and three audiences.
- **Thematic focus:** Economics Systems (ECN).
- **Illustrative examples (optional, never required):** "Government intervention in the economy": the New
  Deal; the fascist corporatist economy; governments with strong popular support in Brazil and Mexico.
  This story uses all three, because the reasoning move is Comparison and the learning objective says
  "different governments": a comparison needs cases that differ.
- **Sample activity (optional, p. 129):** excerpts of Cárdenas's 1938 speech and Stalin's 1928 speech,
  asking for each author's purpose and audience and how they are similar and different. The two skill
  tasks carry it.

**Three things in these words that are easy to drop.**

1. **"Following World War I and the onset of the Great Depression."** Two causes, in order. A 7.4 answer
   that starts in October 1929 loses the first. The war is where governments learned they could run an
   economy (7.3's hand-off), so the story starts there.
2. **"In the Soviet Union" is a Key Concept of its own, and it is not a response to the crash.** The first
   Five-Year Plan began on 1 October 1928, a year before Wall Street fell. The old lesson told it as one of
   "four answers to one collapse". The story says what crisis the Soviet leaders were answering: a poor
   farming country, short of grain in its cities, that feared being crushed by richer enemies.
3. **"Often implementing repressive policies, with negative repercussions for the population."** Required
   content, not a side note. The factories and the famine belong in one story, because one paid for the
   other.

## 2. Constraint check (what students already see, and what is out of line)

Surfaces read: `assets/data/lesson-7-4-interwar-economy.js`, `assets/data/lesson-7-4-renderer-config.js`,
the First & 10 entry in `scripts/lib/reading-content/unit-7.js`, `scripts/lib/deep-reading-content/topic-7-4.js`,
the BeInTheRoom entry in `scripts/build-unit7-rooms.js` (*The Oil Expropriation Order*), the story map and
the deep audit.

**Consistent with the CED:** the lesson carries learning objective D and both Key Concepts; the targets
cover comparison and the Soviet case.

**Out of line, each fixed inside this build:**
1. **Wrong order of events.** "Four answers to one collapse" makes the Five-Year Plan (1928) and Italy's
   ban on strikes (1926) answers to a crash that had not happened. **Fix:** each case says what went wrong
   there, and when.
2. **The suggested skill is not taught.** The Skill Builder teaches comparison again. **Fix:** 2.C on
   Stalin's 1928 speech, modeled in the deck on Cárdenas's.
3. **The Primary Source is spliced.** Sentences from different parts of Roosevelt's inaugural are run
   together with no mark, and the condition on "broad Executive power" (only if Congress failed to act) is
   dropped. **Fix:** the exact text, with the condition and with every cut marked.
4. **A myth as a title.** The BeSurreal is "The Trains That Ran on Coffee". Coffee as locomotive fuel was a
   trial in January 1932. **Fix:** rewritten on the burning itself.
5. **The BeInTheRoom** carries a Key Concept the CED does not give 7.4 (KC-6.2.III), a paraphrased
   objective, a second reasoning skill, and evidence dated after the decision (the April 1938 gifts, the
   decree itself). **Fix:** all four.
6. **Evidence Lab text cards** summarize where an object exists. **Fix:** real objects.
7. **Exam language and leftovers** in the First & 10 (`builderBody`, "build your AI Coach prompt").
   **Fix:** rewritten; removed.
8. **Portraits of dictators** carry the Italian and Soviet lecture cards. **Fix:** pictures of what each
   government did.

## 3. The ninth-grade story

**In June 1931, on the mudflats beside the port of Santos, Brazil's government began to burn coffee.** At
first it was the lower-grade coffee; soon good coffee was burning too. It lay in long mounds, sack after
sack was emptied onto them, and the fires smoldered
day and night. In 1933 a reporter for *Time* wrote that "day after day, month after month, clouds of oily,
aromatic smoke billow up from the dumps." By 1944 Brazil had destroyed about 78 million sacks, about as
much coffee as the whole world drank in three years. **Why would a government pay to destroy the thing its
country lived on?** And why was a government running the coffee business at all?

**The war showed that governments could run an economy.** From 1914 to 1918 governments had taken over
railways, set prices and decided what factories made (7.3). The United States government ran the country's
railroads from the end of 1917 until 1920. When the war ended most of these controls were taken off within
a few years, and most governments went back to leaving prices and jobs to **the market**. But people had
seen what a government could do.

**Then the world economy broke.** After the war the world's money moved in a circle: American banks lent to
Germany, Germany paid **reparations** (payments for war damage) to Britain and France, and Britain and
France paid back what they had borrowed from the United States in the war. The circle ran on American
loans, which were already slowing in 1928. The United States economy was already
shrinking by August 1929. In **October 1929** prices on the New York stock market crashed. People and
businesses spent less. About 9,000 American banks closed between 1930 and 1933 (some only for a time), and
many families lost savings. Loans to other countries dried up. In 1930 the United States raised
its **tariffs** (taxes on imports), other countries raised theirs, and by 1933 the value of world trade had
fallen by about two-thirds. This was the **Great Depression**: the tariff did not cause it, but it helped to shrink trade. About one American worker in four had no job in 1933; about six million Germans were registered as
unemployed in early 1932. In countries that lived by selling one crop, the price of that crop collapsed.
Coffee earned Brazil about 70 percent of its export money. Governments there had bought up extra coffee to
hold its price, off and on, since 1906; by 1929 there was too much, and the price was falling before the Wall
Street crash. Between 1929 and 1931 the price of its
coffee in New York fell from about 22 cents a pound to under 9.

People who had lost their jobs, farms and savings wanted someone to act, and the only thing big enough to
act was the government. So governments took charge again. **But not in
the same way, and not all in answer to the crash:** Italy banned strikes in 1926, and the Soviet plan began in
1928. To compare them, ask
each one the same four questions: **What went wrong? What did the government take charge of? Who gained,
and who paid? And who could say no?**

**The United States: the New Deal.** Franklin Roosevelt became president on 4 March 1933. He told the
country that putting people to work should be treated "as we would treat the emergency of a war", and some
of his new agencies were copied from wartime ones. His **New Deal** put the government to work on jobs,
farm prices and safety. It hired millions of people: young men in the Civilian Conservation Corps planted
about three billion trees, and between 1935 and 1943 the Works Progress Administration gave jobs to about
8.5 million people. It paid farmers to grow less, so prices would rise: in 1933 it paid cotton farmers to
plow up about 10 million acres of growing cotton, and bought and killed about 6 million young pigs. Brazil
was not the only country destroying food and crops to raise a price. In 1935 the Wagner Act protected many
workers' right to join a union and strike, and **Social Security** set up old-age pensions. Not everyone
gained: farm workers and household workers were left out of Social Security at first, which shut out most
Black workers, and landowners who took the cotton money pushed many Black and white sharecroppers off the
land. But people could say no. The **Supreme Court** blocked two of the New Deal's biggest programs, in
1935 and 1936, and voters could throw Roosevelt out; in 1936 they reelected him in a landslide. The New
Deal did not end the Depression: about 19 percent of workers were still without a regular job in 1938.

**Italy: the fascist corporatist economy.** Benito Mussolini's Fascists had been in power since 1922, and by
the end of 1926 every other party was banned. **Fascism** put the nation and its leader above everyone's
rights. The Fascist government's answer to a troubled economy was **corporatism**: owners and workers in
each industry would sit together in one body, a **corporation**, with the state in charge, and no one would
fight over pay. In 1926 it banned strikes and independent unions, and in 1934 it set up 22 corporations.
On paper, both sides had a voice. In practice, owners kept control of their companies, and workers, with no
union of their own and no right to strike, could not refuse the government's pay cuts of 1927, 1930 and
1934. (Prices were falling too, so the story never says that everyone got poorer.) When the Depression
pushed Italy's big banks close to failure, the government rescued them and created a state company, **IRI**, in
1933 to take over the businesses they had owned; by the late 1930s the state controlled about four-fifths of Italy's
shipbuilding and nearly half its steel. No court or election could stop Mussolini. The king could dismiss
him, and did not until 1943.

**Brazil and Mexico: governments with strong popular support.** In Brazil, **Getúlio Vargas** took power in
an armed revolt in 1930, as coffee collapsed. His government bought the coffee no one would buy and burned
it, so that less coffee on the market would hold the price up. At first the money came mostly from a new tax on
exported coffee. It may have slowed the fall. It did not bring the price back, and Colombia and other
growers sold more. Vargas also reached out to city workers. He gave them labor laws and, in 1940, a
**minimum wage**, and many of them cheered him. In return the state ran the unions. In 1937 he closed
congress, banned parties and made himself dictator, and strikes became illegal. Farm workers, most of the
people who grew the coffee, got little of it.

In Mexico the trouble was older than the crash: a few owners held most of the land, and foreign companies
pumped most of the oil. The Constitution of 1917, written in the revolution (7.1), said that the nation could
take back both. **Lázaro Cárdenas**, president from 1934 to 1940, did. He gave out about 44 million acres,
far more than all the presidents before him together, most of it as **ejidos**, land held by a
village community. In 1938 foreign oil companies refused to obey a Mexican Supreme Court ruling on workers'
pay, and on 18 March Cárdenas went on the radio and announced that the nation was taking over their
property. This is **nationalization**. Crowds filled Mexico City to support him, and women lined up to give
jewelry and chickens to help pay the companies. Workers and farmers gained; the oil companies lost their
property, and Mexico later paid them. Cárdenas also brought workers' and farmers' groups into the ruling
party, which tied them to the government, and that party won every presidential election until 2000. But
when his term ended in 1940, he left.

**The Soviet Union: the Five-Year Plans.** The Soviet Union was not answering the crash. Its first
**Five-Year Plan** began on 1 October 1928, a year before. Its leaders feared something else. The Soviet
Union was the only communist state among richer capitalist countries, most of its people were farmers, and
its cities were short of grain. "Either we do this, or we shall be forced to the wall," **Joseph Stalin**
told Communist Party leaders that November: catch up with the richest countries, fast. Now the government
did not only guide the economy. It **ran** nearly all of it. Planners in Moscow set targets for steel, coal and electricity
for the whole country (a **command economy**). Whole cities rose around steel mills, as at
Magnitogorsk, where the first workers lived in tents. By official figures, steel output rose from about 4
million tons in 1928 to nearly 18 million in 1937. The government claimed it had ended unemployment, and in
1931, with the capitalist world out of work, its trade office in New York said 100,000 people had applied to
move there.

**The people paid for it.** To feed the new cities and to buy foreign machines, the state needed grain. So it
forced peasants to give up their land and animals and join **collective farms** (**collectivization**): about
4 percent of peasant households were in them in 1929, more than 90 percent by 1936. Peasants who resisted,
or were only called rich (**kulaks**), were arrested, and about 1.8 million people were deported to far-off
regions in 1930 and 1931. Brigades of activists searched homes and poked the ground with metal rods for
hidden grain. A law of August 1932 made taking grain from a collective farm's field a crime that could be
punished by death. The state kept taking grain, and kept selling some abroad, while people starved. In the
early 1930s at least 5 million people died of hunger and the disease that came with it, worst of all in
Ukraine and Kazakhstan. In Kazakhstan the path was different: herding families were forced to settle, about
nine in ten of their animals were lost, and the herds had been their food. The famine was caused by government
policy. (Whether it was meant to destroy the
Ukrainians as a people is a question for 7.8.) More than 100,000 prisoners were made to dig a canal to the
White Sea, and thousands died. In the cities, bread was rationed until 1935 and workers' pay bought less.
Who could say no? No one, safely: there was one party, no free election, no independent union, no free press
and no court that could stop the plan.

**Back to the coffee.** Why would a government pay to destroy the thing its country lived on? Because the
world economy had broken, people wanted someone to act, and the war had shown that governments could. All
five governments did more in their economies than governments had done in peacetime before 1914. What
differed was how much they controlled, who gained and who paid, and whether anyone could say no. In the
United States courts could stop a law and voters could remove a president. In the Soviet Union, where no
one could safely object, the plan went on while millions starved.

## 4. The spine

**The war showed that governments could run an economy, and the Depression made many people demand that they do
more. Five governments took charge, some of them before the crash. They differed in what they controlled, who gained and who paid, and whether
anyone could say no. The Soviet government took control of nearly everything, starting a year before the crash, and
millions paid with their lives.**

Wall version: **The market broke. Governments took charge. Ask who gained, who paid, and who could say no.**

The spine carries both Key Concepts and the reasoning process. It returns at the open (why would a
government burn coffee?), with every row added to the chart, at the skill (who a leader is talking to shows
who could say no), and at the close.

## 5. Must-have evidence, each with a "so what"

| Evidence | Claim it proves | Mechanism | Consequence |
|---|---|---|---|
| Brazil burns about 78 million sacks of coffee, 1931 to 1944 | Governments took charge of prices (KC-6.3.I.B) | Less coffee on the market should hold the price up | It may have slowed the fall; rivals sold more |
| US railroads run by the government, 1917 to 1920 | The war was the rehearsal | Total war needed the whole economy | New Deal agencies copied wartime ones |
| The loan circle, and US lending slowing in 1928 | Why one country's crash became the world's | Loans, reparations, war debts | When loans stopped, the circle broke |
| About 9,000 US banks failed; trade value down two-thirds; 1 in 4 and 6 million out of work | The onset of the Great Depression | Savings, loans, spending and jobs fell together | People demanded action |
| 10 million acres of cotton plowed up; CCC; WPA | The New Deal took charge of prices and jobs | Pay farmers to grow less; hire the unemployed | Help for many; the Depression went on |
| Social Security and who was left out; sharecroppers | Who gained, and who paid | Farm and household workers excluded; owners kept payments | Most Black workers left out at first |
| Supreme Court rulings, 1935 and 1936; the 1936 election | Someone could say no | Courts and voters | Two programs blocked; the president kept |
| Strikes banned 1926; 22 corporations 1934; pay cuts | The fascist corporatist economy | Owners and workers in one body under the state | Owners gained; workers paid |
| IRI, 1933 | The Depression pushed Italy's state in deeper | It took over what the rescued banks had owned | Four-fifths of shipbuilding by the late 1930s |
| Vargas's minimum wage and state-run unions | Popular support and control together | Gifts to city workers in exchange for loyalty | Cheers, and no legal strikes |
| 44 million acres; oil, 18 March 1938 | Popular support in Mexico | The Constitution of 1917 used at last | Village land; a national oil company |
| Cárdenas, 1938; Stalin, 1928; Roosevelt, 1933 | 2.C: audience and purpose matter | Nation; Party leaders; citizens and Congress | Who a leader must persuade shows who could say no |
| First Five-Year Plan, 1 October 1928 | Not a response to the crash (KC-6.3.I.A.i) | Fear, backwardness, grain shortage | The state ran everything |
| Steel, about 4 to nearly 18 million tons (official) | The plans built heavy industry | Targets set in Moscow | New cities; missed targets hidden |
| Collectivization, 1.8 million deported, famine | Repressive policies, negative repercussions | Grain taken to feed cities and buy machines | At least 5 million dead |

## 6. Narrative beats

**Opening.** BeReady retrieves 7.3 (what governments took charge of in the war) and 7.1 (Mexico's
constitution, Russia's revolution). Bridge, 7.3's hand-off: "Governments learned in the war how to run a
whole economy. After the war, and after the crash of 1929, how would they use that power?" The question
slide: **Why would a government burn its own country's coffee?**

**I. The puzzle (LO D).** The coffee mounds at Santos; the *Time* line; the four questions.

**II. From war to crash (KC-6.3.I.B).** The war as rehearsal; the loan circle; the crash and how it spread;
the price of a crop.

**III. The New Deal (KC-6.3.I.B).** Jobs, prices, safety; who was left out; who could say no. Row 1.

**IV. Fascist Italy (KC-6.3.I.B).** Corporatism on paper and in practice; IRI. Row 2.

**V. Brazil and Mexico (KC-6.3.I.B).** The coffee answered; Vargas; land and oil; 2.C modeled on
Cárdenas. Rows 3 and 4.

**VI. The Soviet Union (KC-6.3.I.A.i).** Why 1928; the plan; the cost. Row 5.

**VII. Who could say no?** The finished chart as the retelling slide; landing on the hand-off to 7.5 and 7.6.

## 7. The retelling slide

**The finished chart: five governments, four questions.** Students have added one row at a time, copying the
highlighted words. The finished chart is their notes. A student who can read across a row can explain one
government's response, and one who can read down a column has a comparison, which is the learning objective
and the reasoning process together.

## 8. Owns / bridge-only (from the unit story map)

- **Owns:** KC-6.3.I.B and KC-6.3.I.A.i, and learning objective D.
- **Bridge only:** how the war economies worked (7.3, retrieved); the mandates, colonies and anticolonial
  resistance (7.5), named once in the hand-off; Germany's unemployed and Hitler (7.6), a number here and a
  hand-off, never an explanation; the famine as a mass atrocity and the debate over intent (7.8), named as
  7.8's question; Mexico's and Russia's revolutions (7.1), retrieved.
- **Hands to 7.5:** "Governments took charge at home. But most of the world's people in Africa and much of
  Asia lived under someone else's government. What happened when they asked for a say?"

## 9. Visuals each beat needs

No new pictures are made for this topic (Jeff, 2026-12-27). Every beat uses a real photograph, poster or
document already in the repository or verified on Commons, a reconstruction already made for 7.3 or the
combined lesson 7.4 + 7.5, or a slide built from type and drawn shapes.

| Beat | What it must carry | Kind |
|---|---|---|
| Question slide | The puzzle | The line for free coffee in Chicago, February 1931. No verified photograph of the burning was found, so the burning is told in words |
| II | The war as rehearsal | 7.3's munitions factory reconstruction |
| II | The crash spreading | The crowd outside the stock exchange, 1929; a cause chain |
| III | Government jobs | WPA poster; the Social Security signing; the soup kitchen line |
| IV | Corporatism on paper | The regime's own poster, 1930s, of the "corporate order" |
| V | Vargas and industry | The Volta Redonda steelworks, a real photograph from the 1940s |
| V | Popular support | The gifts at the Palace of Fine Arts (reconstruction, 7.45) |
| VI | The plan and its cost | The 1930 plan poster; Magnitogorsk camp (reconstruction, 7.45); the Kharkiv street photograph, 1933 |
| Map | Five governments | A generated map |

## 10. Decisions made in the build, for Jeff to overrule

1. **Five governments, not four.** Brazil and Mexico are one example in the CED. They get separate rows
   because they differ on the fourth question: Vargas made himself dictator; Cárdenas left when his term ended.
2. **The famine is taught as the cost of the plan**, with the numbers, and the word genocide is left to 7.8.
3. **Three sources, three audiences.** Roosevelt, Cárdenas and Stalin each get one short, exact excerpt.
