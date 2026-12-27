'use strict';

/**
 * Topic 6.5, Economic Imperialism: the deep reading.
 *
 * Why this exists. The success criteria name the Opium Wars, British investment
 * in Buenos Aires, and cotton exports from South Asia and Egypt, and ask for
 * variation. The concept that unites them, informal empire, is genuinely hard,
 * because its whole point is that the thing being explained is invisible on a
 * political map. A student cannot see it, so they need a TEST for it, and
 * section 01 is that test: who sets the tariff, who runs the customs house,
 * whose courts try foreigners, and where does the railway go.
 *
 * Four things carried deliberately:
 *
 *   1. The decisive clause of the Opium War settlement is not Hong Kong and not
 *      the five ports. It is the fixed tariff in the 1843 supplementary treaty,
 *      which removed protection and fiscal capacity in one line, and the
 *      most-favored-nation clause, which made every future concession universal.
 *      Students remember the ports; the tariff is what did the damage.
 *   2. Argentina is the case with no conquest, no unequal treaty and, after 1850, no gunboat, which
 *      is exactly why it teaches the concept. A willing local elite is part of
 *      the mechanism rather than an absence of one.
 *   3. Cotton is two roads to one position. India, a colony, lost its export
 *      markets and hand spinning under a tariff it did not write; the honest
 *      version keeps the handloom weavers who adapted. Egypt, never a British
 *      colony before 1882, borrowed its way to European creditors and then a
 *      British army. The Ottoman debt administration of 1881 is one clause,
 *      as another case outside the CED's "primarily".
 *   4. Palm oil and copper carry the CED's word "some". Palm oil shows the
 *      trade organized, and what happened to Jaja of Opobo when he sold
 *      direct; copper in Chile shows a commodity whose control historians
 *      still debate before 1900. (Rewritten 2026-12-13 from the approved story,
 *      docs/TOPIC-6-5-STORY-DRAFT.md. The Japan section it replaced was not
 *      in this topic's story, and the Taiping and Boxer material is not
 *      taught in 6.5.)
 */

module.exports = {
  topicKey: 't6-5',
  slug: 'topic-6-5-economic-imperialism',
  sourceFile: 'deep-reading-topic-6-5-economic-imperialism.html',
  lessonFile: 'lesson-6-5-economic-imperialism.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 6.5: Control Without a Flag',
  eyebrow: 'Topic 6.5 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'Control Without a <em>Flag</em>',
  deck: `China as a whole was never made a colony. Argentina had been independent since the <span class="num">1810</span>s. Neither appears in a European color on a map of <span class="num">1900</span>, and in both, foreigners came to control key parts of the economy: in China the treaty ports and the trade they handled, in Argentina the railways and much of the debt. In China foreigners also set the tariff and stood outside the local courts. In Argentina they did neither, and that difference is the most useful thing in this chapter. Egypt borrowed its way to the same kind of control, and the trade in opium, cotton and palm oil was organized so that the most profitable steps stayed in Europe. This chapter is about the kind of power that does not show up on the map, why it was often preferred to conquest, and how to prove it is there.`,
  meta: ['Five sections', 'The test, China, Argentina, cotton and Egypt, palm oil and copper', 'Read alongside the First & 10'],
  footerNote: 'Topic 6.5 &nbsp;·&nbsp; Control Without a Flag &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `The hard thing about this topic is that its subject is invisible on a map, so section 01 gives you four diagnostic questions and everything after it applies them. If you are revising one case, read section 01 first anyway, because an exam answer that describes the Opium Wars without naming the mechanism is a narrative rather than an explanation.`,
    steps: [
      `<b>01 The test:</b> four questions that detect informal empire, and why it was often preferred to conquest.`,
      `<b>02 China:</b> the treaty clause that mattered, and why it was not Hong Kong.`,
      `<b>03 Argentina:</b> economic dependence with no conquest, no treaty and a willing local elite.`,
      `<b>04 Cotton and Egypt:</b> what a tariff asymmetry does to an industry, and how a country that borrowed lost control of its money.`,
      `<b>05 Palm oil and copper:</b> a trade organized for the merchants who owned the ships, and a commodity that shows why the College Board says &ldquo;some&rdquo; and why a strong answer names which.`,
      `<b>Then the closing section</b>, which turns all of it into comparison sentences you can write.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'test',
      num: '01',
      accent: 'gold',
      name: 'Four Questions That Detect an Empire With No Colonies',
      navLabel: 'The test',
      dates: 'c. 1830 to 1914 &nbsp;·&nbsp; What informal empire is, and why it was cheaper',
      thesis: `<span class="kt">Economic imperialism</span> is control over a country's economic decisions without responsibility for governing it, and it was frequently the preferred option rather than the fallback, because it delivers the returns of empire while somebody else pays for the police, the courts and the famine relief.`,
      parts: [
        {
          heading: 'The four diagnostic questions',
          blocks: [
            { p: `Because nothing on a map shows it, you detect informal empire by asking what a sovereign state normally controls and checking whether this one does.` },
            { p: `<b>1. Who sets the tariff?</b> This is the single most revealing question in the topic. A tariff is two things at once: the tool with which a state protects an infant industry, and in the nineteenth century one of the largest sources of government revenue in countries with no income tax. A state that cannot change its own tariff has lost the ability to protect its producers and the ability to raise more money from trade when it needs to, in one clause.` },
            { p: `<b>2. Who collects the customs, and who has first claim on it?</b> If a foreign-run service collects the revenue and remits it to foreign bondholders before the government sees it, the state's budget is being administered from outside whatever the constitution says.` },
            { p: `<b>3. Whose courts try foreigners?</b> <span class="kt">Extraterritoriality</span> means a foreign national accused of a crime is tried by his own consul under his own law. It removes an entire class of person from the state's jurisdiction, and it is the clause that most consistently produced humiliation and nationalist reaction, because it is visible in daily life in a way a tariff schedule is not.` },
            { p: `<b>4. Where does the railway go, and who owns it?</b> Infrastructure has a geometry, and the geometry records the purpose. Lines radiating from producing regions to a few export ports, above all one, owned and operated by foreign companies on guaranteed returns, are an export apparatus. Lines connecting cities to each other are a national market.` }
          ]
        },
        {
          heading: 'Why an empire would choose this',
          blocks: [
            { p: `The historians John Gallagher and Ronald Robinson made the argument in <span class="num">1953</span> that Britain in the mid-nineteenth century, the supposed era of anti-imperial free trade, was expanding its power continuously, and simply used trade, investment and treaties where those sufficed and annexation where they did not. Their formulation is worth memorizing because it is the whole topic in a sentence: <b>informal control where possible, formal control where necessary</b>.` },
            { p: `The reasoning is fiscal, and it is the same reasoning as Topic 6.2's. A colony must be administered: officials, garrisons, courts, roads, and a response when the harvest fails. Those costs fall on the imperial treasury and have to be defended in a legislature. A treaty port costs a consul and a gunboat that is passing anyway. If the objective is a market, a commodity and a secure return on investment, informal control delivers all three and leaves the governing to somebody else.` },
            { p: `Two consequences follow that are worth having ready. First, the two forms are not stages, and it is a mistake to imagine informal empire as a preliminary to conquest; after the Anglo-French blockade of Buenos Aires from 1845 to 1850, Britain did not use force against Argentina again in this period, yet its investors shaped the country&rsquo;s economy for the rest of the century. Second, informal empire requires a partner. Somebody local has to sign the treaty, service the loan and want the railway, which is why section 03 spends as much time on the Argentine elite as on British capital.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not treat "they were never colonized" as though it settled anything, and do not treat every trade relationship as imperialism either. Both errors come from having no test, which is what section 01 exists to supply. Foreign investment is not by itself domination: the United States and the British dominions were enormous importers of British capital in this period, and Russia of French capital, and nobody describes them as informally ruled. What distinguishes the cases here is the loss of specific sovereign powers, above all the power to set a tariff, the power to try foreigners in your own courts, and the power to spend your own customs revenue. Apply the four questions and the answer becomes evidential rather than rhetorical, which is exactly what a rubric rewards.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Informal control where possible, formal control where necessary. <em>The mechanism is that annexation carries the full cost of administration, garrisons, courts, famine relief, charged to the imperial treasury and argued through a legislature, while a treaty securing tariff terms, legal immunity and investment protection delivers the market and the commodity for the price of a consul, so a power annexes only when the informal arrangement stops working.</em>`,
        limit: `The framework can be stretched until it covers all trade, which drains it of meaning. Restrict it to cases where identifiable sovereign powers were surrendered, and say which ones.`,
        comparison: `Against the <em>chartered companies</em> of Unit 4 (Topics 4.4 and 4.5): the Dutch and English East India Companies were private bodies exercising sovereign powers, an intermediate form between trade and rule. Informal empire is the same problem solved in the opposite direction, keeping the sovereignty local and removing the powers that matter, which is why the tariff clause deserves more of your attention than the flag.`
      },
      terms: [
        ['Informal empire', 'Control over a state\'s economic decisions without responsibility for governing it, detected by which sovereign powers are missing.'],
        ['Tariff autonomy', 'The power to set import duties, which can protect a country&rsquo;s own industries and is one of the largest sources of state revenue.'],
        ['Extraterritoriality', 'The rule that foreigners are tried by their own consuls under their own law, removing them from local jurisdiction.'],
        ['Most-favored-nation clause', 'The provision granting each signatory any concession given to any other, which turns one concession into all of them.'],
        ['Free trade imperialism', 'Gallagher and Robinson\'s argument that trade and treaties were instruments of expansion, not an alternative to it.']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'china',
      num: '02',
      accent: 'iron',
      name: 'The Clause That Mattered Was Not Hong Kong',
      navLabel: 'China',
      dates: '1839 to 1901 &nbsp;·&nbsp; Nanjing, the Bogue, Tianjin, and the Customs Service',
      thesis: `Everyone remembers the ceded island and the five ports. The provisions that actually converted a defeat into a permanent structural condition were the fixed <b>tariff</b> in the <span class="num">1843</span> supplementary treaty, which took away China's power to set its own rates in one line, and the <b>most-favored-nation</b> clause, which guaranteed that any concession granted to anyone was granted to everyone forever.`,
      parts: [
        {
          heading: 'The silver problem, and the war over it',
          blocks: [
            { p: `Britain wanted tea, in quantities that had become a national habit and a substantial source of British customs revenue. China wanted almost nothing Britain made, so tea was paid for in silver, and the outflow was politically intolerable in London. The solution the East India Company arrived at was triangular: grow opium under monopoly in Bengal, auction it at Calcutta to private traders, and let those traders smuggle it into China, where the sale earned the silver that bought the tea. The Company kept its own hands technically clean, since its ships did not carry the drug into Chinese waters.` },
            { p: `By the <span class="num">1830</span>s the volume had reversed the flow of silver, which was a monetary crisis for a state whose taxes were reckoned in silver and paid by peasants earning copper, alongside a widespread addiction problem. In <span class="num">1839</span> the Daoguang emperor sent <b>Lin Zexu</b> to Canton, where he confiscated and publicly destroyed a very large quantity of opium and wrote to Queen Victoria asking why Britain sold abroad a drug he believed, wrongly, was banned at home. Britain sent an expeditionary force, citing the destroyed property and the treatment of its subjects.` },
            { p: `The <b>Treaty of Nanjing</b> in <span class="num">1842</span> imposed a large indemnity, ceded Hong Kong, opened five ports to residence and trade, and abolished the Cohong merchant monopoly. The <b>supplementary treaty of the Bogue</b> the following year added the three clauses that did the lasting work: a tariff fixed at a low rate, which China could not raise without foreign consent; extraterritorial jurisdiction for British subjects; and most-favored-nation treatment. Opium itself was not legalized until the second war, which is a detail worth knowing, because it means the first war was fought to protect a trade that remained illegal in the country it was fought against.` }
          ]
        },
        {
          heading: 'The ratchet, and what a customs service is for',
          blocks: [
            { p: `Now the mechanism, which is what separates a good answer from a chronology. The fixed tariff meant Chinese producers had no protection against machine-made imports and the Chinese state could not raise the rate when it needed money, which it urgently did in the middle of the century. The duties themselves still came in, and grew as trade grew: the treaties capped the rate, they did not take the money. The most-favored-nation clause meant every subsequent concession to any power, and there were many, automatically extended to all the others, so the system could only ever tighten. That is a <b>ratchet</b>: it has no reverse.` },
            { p: `The second war, from <span class="num">1856</span> to <span class="num">1860</span>, ran the same machinery further. The Treaties of Tianjin and the Convention of Peking opened many more ports and the interior to travel and missionary activity, legalized opium, permitted foreign legations in Beijing, added Kowloon, and imposed further indemnities; British and French troops looted the Summer Palace, and British troops burned it on Lord Elgin&rsquo;s order. By <span class="num">1900</span> there were dozens of treaty ports, several with foreign-administered concession areas.` },
            { p: `The clearest single institution is the <b>Imperial Maritime Customs Service</b>, which from the <span class="num">1860</span>s collected China's foreign-trade duties under a foreign Inspector-General, Robert Hart, for nearly half a century. It is genuinely complicated and worth writing carefully: it was efficient and honest, it produced China's most reliable statistics, it funded lighthouses and a postal service, and Hart regarded himself as a servant of the Chinese government. The Qing government went on receiving this money, and by the late <span class="num">1800</span>s it made up roughly a quarter to a third of the central government's income. It was so steady that foreign banks would lend against it. That became a trap. After China lost a war to Japan in <span class="num">1895</span> it borrowed abroad to pay the indemnity, and after <span class="num">1901</span> it owed another, so most customs revenue was already promised to foreign creditors before it arrived.` },
            { note: {
              kind: 'howknow',
              label: 'How we know: the treaties are public and the smuggling accounts are not',
              html: `The formal side of this story is exceptionally well evidenced. Treaty texts were published, ratified and printed in both languages, the Customs Service produced meticulous annual trade returns, and both the British parliamentary papers and the Qing archives preserve the negotiations, including Lin Zexu&rsquo;s memorials and his letter to Victoria. What is far weaker is the quantitative history of the opium trade itself, because it was illegal: the chest counts come from Company auction records at the Calcutta end and from estimates at the Chinese end, consumption figures are inferences, and the number of users in China was a contested political number at the time, inflated by campaigners and minimized by traders. Use the treaty provisions, which are exact, to carry your argument, and treat the drug statistics as orders of magnitude.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `A fixed tariff removes protection and caps revenue together. <em>The mechanism is that a treaty capping import duties at a low rate simultaneously exposes domestic producers to machine-made imports and denies the state the power to raise the rate when it needs money to respond, and a most-favored-nation clause then extends every later concession to every power automatically, so the arrangement can tighten and cannot loosen.</em>`,
        limit: `China&rsquo;s nineteenth-century crisis was not caused by the treaties alone. Great internal rebellions killed far more people than the Opium Wars did, and fiscal and administrative problems predated 1839, so the treaty system is best written as a constraint that removed the state&rsquo;s tools for handling its own emergencies.`,
        comparison: `Against <em>Egypt</em> in section 04: two different routes, war in one case and debt in the other, to a similar destination by about 1900, foreigners with a first claim on the state&rsquo;s revenue. That convergence is good evidence that the target was control of trade and money rather than territory.`
      },
      terms: [
        ['Treaty of Nanjing', 'The 1842 settlement imposing an indemnity, ceding Hong Kong, opening five ports and ending the Cohong monopoly.'],
        ['Treaty of the Bogue', 'The 1843 supplement adding the fixed tariff, extraterritoriality and most-favored-nation treatment, the clauses that lasted.'],
        ['Treaty port', 'A port opened to foreign residence and trade, dozens by 1900, several with foreign-administered concession areas.'],
        ['Imperial Maritime Customs', 'The foreign-run service collecting China\'s trade duties from the 1860s, efficient, a major source of Qing revenue, and by about 1900 mostly pledged to foreign creditors.'],
        ['Unequal treaty', 'A treaty China signed after losing a war that gave foreigners rights and gave China none like them.']
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'argentina',
      num: '03',
      accent: 'rust',
      name: 'No Unequal Treaty, No Conquest, and the Railways Still Go to the Port',
      navLabel: 'Argentina',
      dates: '1860 to 1914 &nbsp;·&nbsp; British capital, Buenos Aires, and the Baring crisis',
      thesis: `Argentina is the case that teaches the concept, because none of the coercive apparatus of the China case is present in this period. There was no conquest, no unequal treaty, no extraterritoriality and no loss of tariff autonomy. There was capital, and the shape it built, and a domestic elite whose interests were served by building it that way.`,
      parts: [
        {
          heading: 'What British capital built, and what shape it built it in',
          blocks: [
            { p: `From the <span class="num">1860</span>s Argentina absorbed one of the largest shares of British overseas investment. It went into railways above all, and into the port works at Buenos Aires, tramways, gasworks, waterworks, banks, insurance, meat-packing plants and the telegraph. Many of the railway companies operated under guaranteed minimum returns, meaning the Argentine state undertook to top up profits to an agreed rate if traffic fell short, a provision that transferred the commercial risk to the country and left the return with the investor.` },
            { p: `The port shows the pattern in one project. Buenos Aires sat on the wide, shallow Río de la Plata, and big ships anchored about twelve miles out while goods came ashore in small boats and carts driven into the water. In <span class="num">1882</span> Argentina&rsquo;s Congress chose a plan put forward by a merchant, Eduardo Madero, over a rival plan by the Argentine engineer Luis Huergo, after a bitter debate. Madero&rsquo;s docks were designed by the British engineer Sir John Hawkshaw and paid for with money raised in London through Barings; work began in <span class="num">1887</span>, the first dock opened in <span class="num">1889</span> and the last in <span class="num">1897</span>. The choice was Argentina&rsquo;s own, and the engineering, the money and the interest payments ran through London.` },
            { p: `The geometry is the evidence. The network radiates from Buenos Aires into the pampas and back, engineered to bring wheat, wool and chilled beef to the docks. It was not laid out to connect the interior provinces to one another, and the consequence was an economy in which the port city grew into a metropolis while internal regional exchange stayed thin. Apply the fourth diagnostic question from section 01 to a rail map of Argentina in <span class="num">1910</span> and you have your answer without needing a treaty text.` },
            { p: `Britain took the other end of the exchange. Argentine beef, mutton and grain fed British cities at prices no domestic agriculture could match, which was one of the material foundations of British free trade politics, and British manufactures and coal came the other way. The relationship was so tight that Argentina's monetary conditions moved with London's, which is how the crisis arrived.` },
            { p: `In <span class="num">1890</span> and <span class="num">1891</span> Argentine provincial and national borrowing collapsed into default. <b>Baring Brothers</b>, the London house that had underwritten much of it, was left holding unsalable Argentine paper and came close to failing, which would have taken a substantial part of the City with it; the Bank of England organized a rescue. The episode is instructive in both directions. Argentina suffered a severe depression it had not caused alone, and London discovered that a private bank's exposure to a distant country's finances had become a matter of national concern.` }
          ]
        },
        {
          heading: 'The partner, and why it is part of the mechanism',
          blocks: [
            { p: `The temptation is to describe this as something done to Argentina, and the evidence does not support it. The landowning elite of the pampas, organized politically and dominant in the state after <span class="num">1880</span>, wanted precisely what was built. Railways to the port raised the value of their land enormously; open trade brought cheap British manufactures and expensive British capital; European immigration supplied labor. They were not being tricked, and there was a domestic argument about it: interior provinces won tariff protection for their sugar and wine from the 1880s, while craft textiles lost out to imports, and the export economy as a whole was built around the coastal landowners&rsquo; interest.` },
            { p: `That is why informal empire belongs in this unit rather than in a chapter about trade. The mechanism runs through an alignment of interests: a foreign investor and a local elite both gain from an arrangement whose costs fall on people represented by neither. Once the railway is built, the land tenure fixed, the debt contracted and the export sector established, the structure persists regardless of what any later government prefers, because reversing it means defaulting on debts, alienating investors and reorganizing the whole basis of the country's earnings.` },
            { p: `Argentina by <span class="num">1913</span> had one of the highest per-capita incomes in the world, which is the fact that makes the case genuinely difficult and therefore worth using. The dependence produced real prosperity for several decades and it produced a structure with a narrow range of exports, foreign-owned infrastructure and external debt. Those exports went to several markets, with Britain the largest and Germany, France and Belgium also buying, but all of them depended on demand in Europe. The twentieth century, when those markets shrank and the terms of trade turned, is when the bill arrived.` }
          ]
        }
      ],
      useThis: {
        tool: `Structure outlasts the decision that made it. <em>The mechanism is that once railways run to one port, land tenure is set around an export crop, and the state&rsquo;s debts are contracted abroad, the pattern persists whatever a later government wants, because changing it requires defaulting, alienating the investors the economy runs on, and rebuilding infrastructure that took fifty years and other people&rsquo;s money to lay.</em>`,
        limit: `Argentina kept its tariff autonomy, its courts and its foreign policy, and it grew rich, so calling it a colony is wrong; the accurate claim is dependence with sovereignty intact, which is a weaker and more defensible thing to argue.`,
        comparison: `Against <em>China</em> in section 02: China lost specific sovereign powers by treaty at gunpoint and Argentina lost none, and both ended the period with foreign-owned infrastructure, foreign-held debt and an economy organized around what outsiders wanted to buy. Two roads, one destination, which is the comparison a question about variation is looking for.`
      },
      terms: [
        ['Guaranteed return', 'The undertaking to top up a railway company\'s profits to an agreed rate, moving commercial risk onto the host state.'],
        ['Rail geometry', 'A network running mainly to the export ports, above all Buenos Aires, an export apparatus rather than a national market, and the clearest visible evidence.'],
        ['Baring crisis', 'The 1890 Argentine default that nearly destroyed a major London bank and required a Bank of England rescue.'],
        ['Dependent development', 'Real prosperity built on a narrow range of exports sold abroad, which persists until the terms of trade turn.'],
        ['Local partner', 'The domestic elite whose interests aligned with foreign investors, without whom informal empire does not function.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'cotton',
      num: '04',
      accent: 'oxide',
      name: 'Cotton Going Out, Cloth Coming In, and a Debt Called In',
      navLabel: 'Cotton and Egypt',
      dates: '1813 to 1882 &nbsp;·&nbsp; India&rsquo;s tariffs, Egypt&rsquo;s loans, and the drain',
      thesis: `India had been the world&rsquo;s great maker of cotton cloth and ended the nineteenth century exporting raw cotton and importing cloth; Egypt grew cotton for European mills, borrowed from European banks, and ended up occupied. India was a colony and Egypt was not, which is exactly why the pair is useful: two roads to the same position, a supplier of raw cotton whose trade and money were run from Europe.`,
      parts: [
        {
          heading: 'The asymmetry, and what it did',
          blocks: [
            { p: `Indian cotton cloth was a global commodity long before Britain made any: fine muslins, printed calicoes and dyed cloth traded across the Indian Ocean and into Europe, where they had been popular enough for English weavers to obtain protective legislation against them in the early eighteenth century. That protection is where the story starts, because it establishes that the initial advantage was Indian.` },
            { p: `Three changes reversed it. Mechanized spinning and then weaving in Lancashire, described in Topic 5.3, drove the cost of yarn and plain cloth down by an order of magnitude. British duties on Indian textiles entering Britain were kept high while British goods entered India at low rates, which is the <b>tariff asymmetry</b> at the center of the case, and its significance is that India, being governed by the party it was trading with, had no ability to answer with protection of its own. And the ending of the East India Company's monopoly in <span class="num">1813</span> opened India as a market to every British manufacturer at once.` },
            { p: `The mechanism is the same as section 02's, stated for a colony rather than a treaty state: <b>an economy that cannot set its own tariff cannot protect an industry under attack</b>, and the question of whether it should have is not one it gets to decide. Add to this the fiscal transfer that Indian critics named the <b>drain</b>: the Home Charges, covering the costs of the India Office in London, pensions for British officials, and interest on debt incurred for railways and wars, all remitted annually from Indian revenues. Dadabhai Naoroji built the case in detail in the <span class="num">1870</span>s and after, and the argument was politically decisive for Indian nationalism regardless of how economists have since scored the magnitude.` }
          ]
        },
        {
          heading: 'What the evidence supports, and what it does not',
          blocks: [
            { p: `Here is where a careful answer separates itself. The strongest and least disputed part of the claim concerns <b>spinning</b>. Hand spinning, which was overwhelmingly women's work and an enormous source of supplementary household income across rural India, was destroyed by machine-spun yarn, and it was not replaced. The export trade in Indian cloth collapsed too, losing markets it had held for centuries.` },
            { p: `Handloom <b>weaving</b> is where the older account overstated. Indian weavers did not vanish. Many bought cheap machine yarn and continued to weave, moved into finer or specialized cloth that mills did not make, and the sector survived in large numbers into the twentieth century. Historians including Tirthankar Roy have argued that the aggregate scale of deindustrialization has been overstated and that its incidence varied greatly by region and product, while others maintain the traditional stronger version. Meanwhile an Indian-owned mechanized cotton industry grew in Bombay from the <span class="num">1850</span>s and in Ahmedabad from the <span class="num">1860</span>s and exported yarn to China.` },
            { p: `So the defensible sentence, and the one to write, is this: India's cotton economy was restructured rather than simply destroyed, with hand spinning eliminated, export markets lost and the country converted into a supplier of raw cotton and a market for cloth, under a tariff regime it did not control and could not answer, while handloom weaving adapted and survived and a domestic mill industry eventually emerged. Egypt reached a similar position by another road, which is the next part.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Two opposite errors are available here and the second is now the more common in a well-taught class. The first is to write that Britain destroyed Indian industry outright and that India would otherwise have industrialized, which asserts a counterfactual nobody can test and understates the survival of weaving and the growth of Bombay mills. The second is to conclude, from the fact that the older account was overstated, that the tariff asymmetry did not matter, which does not follow at all: the asymmetry is documented, the loss of hand spinning is documented, and a colony&rsquo;s inability to set its own trade policy is the mechanism whether or not the aggregate number was as large as once claimed. State the mechanism, state the part of the outcome the evidence firmly supports, and name the dispute over magnitude. That is what a historian does with a contested quantity, and it reads as command of the material rather than as hedging.`
            } }
          ]
        },
        {
          heading: 'Egypt: debt, then an army',
          blocks: [
            { p: `Egypt grew cotton for European mills (Topic 6.4 tells why its land could), and cotton became by far the largest part of what Egypt sold abroad. The trade was organized from outside: European firms ran the export houses of Alexandria, which bought the crop and shipped it overseas, and the banks that financed them. Egypt was formally part of the Ottoman Empire and governed by its own ruler, the khedive, so none of this needed a new treaty or a flag.` },
            { p: `The control came through money. Egypt&rsquo;s ruler, Isma&rsquo;il, borrowed huge sums from European banks to build railways and canals and to finish the <b>Suez Canal</b>, which opened in <span class="num">1869</span>. In <span class="num">1875</span>, deep in debt, he sold Egypt&rsquo;s shares in the canal to Britain. In <span class="num">1876</span> a commission acting for Egypt&rsquo;s European <b>creditors</b> (the Caisse de la Dette) began overseeing Egypt&rsquo;s debts, and European officials soon sat inside the government itself. In <span class="num">1882</span>, after an Egyptian revolt led by Ahmed Urabi, Britain invaded and occupied Egypt. Control through debt ended in an army.` },
            { p: `Egypt is also a reminder that the College Board&rsquo;s word is &ldquo;primarily&rdquo;: mostly in Asia and Latin America, not only there. The Ottoman Empire went the same way: after it stopped paying its foreign loans in full in the <span class="num">1870</span>s, a decree of <span class="num">1881</span> set up the Ottoman Public Debt Administration, run by representatives of its European creditors, to collect certain taxes and pay the bondholders.` }
          ]
        }
      ],
      useThis: {
        tool: `Trade policy set by the competitor. <em>The mechanism is that a colony&rsquo;s tariff was written by the country whose manufacturers it competed with, so British cloth entered India at low duty while Indian cloth met high duties in Britain, and India had no instrument with which to answer, which converted a technological gap that might have been temporary into a permanent structural position as a supplier of raw material.</em>`,
        limit: `The magnitude of Indian deindustrialization is genuinely contested, handloom weaving adapted and persisted, and an Indian-owned mill industry grew from the 1850s, so the claim to make is about restructuring and lost policy autonomy rather than about total destruction.`,
        comparison: `Against <em>the United States</em> in the same century: a former colony that used very high protective tariffs to build its own manufacturing behind them, which is exactly the option India did not have. That pairing isolates the variable, because the technology, the capital markets and the British competition were the same in both cases and the tariff power was not.`
      },
      terms: [
        ['Tariff asymmetry', 'High duties on Indian goods entering Britain against low duties on British goods entering India, unanswerable by a colony.'],
        ['Deindustrialization', 'The contraction of a manufacturing sector under import competition, clearest in Indian hand spinning.'],
        ['Handloom weaving', 'The sector that adapted by buying machine yarn and moving into specialized cloth, surviving in large numbers.'],
        ['Creditor', 'A person or bank that a debt is owed to; in Egypt from 1876, a commission acting for European creditors oversaw the debts.'],
        ['Drain theory', 'Naoroji\'s argument that those transfers constituted a systematic extraction, politically decisive for Indian nationalism.']
      ]
    },

    // ── 05 ────────────────────────────────────────────────────────────────────
    {
      id: 'palmoil',
      num: '05',
      accent: 'gold',
      name: 'Who Owned the Ships, and Why the College Board Says &ldquo;Some&rdquo;',
      navLabel: 'Palm oil and copper',
      dates: '1830s to 1904 &nbsp;·&nbsp; Liverpool, Opobo, and Chile&rsquo;s copper',
      thesis: `The palm oil trade shows a commodity organized so that the most profitable steps, the ships, the credit and the market, belonged to British firms, and what happened when an African ruler sold around them. Copper in Chile shows the limit: the Key Concept says &ldquo;some&rdquo; commodities, and not every trade worked this way.`,
      parts: [
        {
          heading: 'Palm oil: brokers inland, British ships and a British market',
          blocks: [
            { p: `Topic 6.4 told why palm oil came from the forest belt of West Africa and why British factories wanted it. The question here is who ran the trade. African producers made the oil, and African brokers, the merchants of the Niger Delta trading states, carried it down the rivers to the coast. European firms owned the ships, gave the brokers goods on credit to be repaid in oil, and sold the oil in Britain, above all in <b>Liverpool</b>. The brokers were rich and powerful; the ships, the credit and the market were British.` },
            { p: `When palm oil prices fell in the <span class="num">1880</span>s, British firms wanted to cut out the middlemen and buy straight from the producers. The most powerful broker in the way was <b>Jaja of Opobo</b>, who had been enslaved as a boy, rose to lead a trading house in Bonny, and in <span class="num">1869</span> founded his own trading state at Opobo. Jaja sold palm oil directly to British buyers and taxed British traders who came up his rivers. In <span class="num">1886</span> Britain gave the Royal Niger Company a charter to run the trade of the Niger River. In <span class="num">1887</span> a British vice-consul, Harry Johnston, invited Jaja to talks, seized him aboard a British ship, and had him sent into exile, in the end to the Caribbean.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not write that economic imperialism meant no force. In China, in Egypt in <span class="num">1882</span> and against Jaja in <span class="num">1887</span>, when trade or debt did not deliver the terms British merchants wanted, force followed. The distinction that matters is not whether guns were used but whether the place was governed from outside: China kept its emperor; Opobo was not a colony but a British protectorate on paper, under the treaty of protection Jaja signed in 1884, though he had struck out its free-trade clause; the British vice-consul, Harry Johnston, accused him of blocking British trade and had him deported.`
            } }
          ]
        },
        {
          heading: 'Copper in Chile: the word “some”',
          blocks: [
            { p: `The College Board&rsquo;s list of commodities includes copper extracted in Chile, and it is worth knowing why this chapter treats it as the qualification rather than a fifth case. For much of the nineteenth century Chile was a leading copper producer. Many of its mines and smelters were Chilean-owned, but British merchant houses, London money and the copper smelters of Swansea, in Wales, handled much of the ore it sold abroad, above all before the 1860s. The large American-owned mines, El Teniente from <span class="num">1904</span> and Chuquicamata from <span class="num">1912</span>, came after this unit&rsquo;s period ends.` },
            { p: `Historians debate how far British merchants and smelters controlled Chilean copper before <span class="num">1900</span>, and that debate is a good reason to be careful. That is exactly what the Key Concept&rsquo;s wording allows: trade in <em>some</em> commodities was organized to give merchants and companies based in Europe and the United States a distinct advantage. A strong answer says which ones, and shows how.` }
          ]
        }
      ],
      useThis: {
        tool: `Own the steps that pay. The mechanism is that whoever owns the ships, lends the credit and controls the market where a commodity is sold takes most of the profit, however many hands grew or gathered it, and a producer who tries to sell around that system challenges the people who control it.`,
        limit: `African brokers like Jaja grew rich and powerful inside this trade, so it was not simply done to West Africans; and how far every commodity worked this way is debated, as Chilean copper before 1900 shows.`,
        comparison: `Against the opium trade in section 02: there a British company controlled the growing of the commodity and private merchants carried it into a country that had banned it; here African brokers gathered it and British firms carried and sold it. In both, the profitable steps were British, and when a ruler (Lin Zexu, Jaja) acted against the trade, force followed.`
      },
      terms: [
        ['Commodity', 'A raw good bought and sold in bulk, like cotton, palm oil or copper.'],
        ['Broker', 'A middleman; in the Niger Delta, the African merchants who carried palm oil to the coast.'],
        ['Jaja of Opobo', 'A formerly enslaved broker-king who sold palm oil directly to British buyers, seized and exiled by the British in 1887.'],
        ['Royal Niger Company', 'The British company chartered in 1886 to run the trade of the Niger River.'],
        ['Some commodities', 'The Key Concept&rsquo;s own limit: the advantage was organized in some trades, not all.']
      ]
    }
  ],

  closing: {
    heading: 'Building an Answer That Scores',
    navLabel: 'Building a comparison',
    intro: `Each card is a full argument: the claim, the specific evidence, and the reason. The first card gives you a test you can apply to any case, and the last is the qualification the Key Concept&rsquo;s word &ldquo;some&rdquo; asks for.`,
    pairs: [
      {
        category: 'Method',
        title: 'Detect informal empire by asking which sovereign powers are missing',
        body: `Nothing on a map shows economic imperialism, so ask four questions. Who sets the tariff, which is both the protection of an infant industry and, before income taxes, a main source of state revenue. Who collects the customs and who has first claim on it. Whose courts try foreigners. And where do the railways go and who owns them. Gallagher and Robinson&rsquo;s formulation is the concept in one line: informal control where possible, formal control where necessary, because a colony must be administered at the imperial treasury&rsquo;s expense while a treaty port costs a consul. Note also that foreign investment alone is not domination, since the United States and the British dominions were huge importers of British capital, and Russia of French capital, which is why the test is about specific powers surrendered rather than about money crossing a border.`
      },
      {
        category: 'Mechanism',
        title: 'The tariff clause did more than the ceded island',
        body: `Britain paid for Chinese tea in silver until the East India Company took control of opium growing in Bengal, auctioned the opium at Calcutta and let private traders smuggle it, reversing the silver flow. Lin Zexu destroyed the confiscated opium at Canton in 1839; the Treaty of Nanjing in 1842 took an indemnity, Hong Kong, five ports and the Cohong monopoly. The clauses that lasted came in the 1843 supplementary treaty: a low fixed tariff China could not raise without consent, extraterritoriality, and most-favored-nation treatment, so every later concession to any power extended automatically to all. That is a ratchet with no reverse, and it left the Qing state unable to protect its producers or to raise the rate when it needed money. The duties still came in: the foreign-run Imperial Maritime Customs collected them for the Qing government, and they became so important and so steady that foreign loans were secured on them, above all after 1895.`
      },
      {
        category: 'Comparison',
        title: 'Two roads to one destination, and Argentina had no unequal treaty',
        body: `China lost specific sovereign powers by treaty at gunpoint. Argentina lost none: no conquest, no unequal treaty, no extraterritoriality, tariff autonomy intact, and by 1913 one of the highest per-capita incomes in the world. It still ended the period with foreign-owned railways running mainly to the export ports, above all Buenos Aires, on guaranteed returns, an economy organized around selling wool to France and Belgium and wheat and chilled beef above all to Britain, and debt so entangled with London that its 1890 to 1891 default nearly destroyed Baring Brothers and required a Bank of England rescue. The mechanism ran through a willing partner: the pampas landowning elite gained enormously from exactly this arrangement, and the tariffs the interior won for its sugar and wine did not change the shape of the export economy. Structure outlasts the decision that made it, because reversing it means defaulting and rebuilding fifty years of other people&rsquo;s infrastructure.`
      },
      {
        category: 'Mechanism',
        title: 'Egypt borrowed its way to an occupation',
        body: `Egypt grew cotton for European mills, and European firms ran the export houses and banks of Alexandria. Its ruler, Isma&rsquo;il, borrowed huge sums from European banks for railways and canals and to finish the Suez Canal, opened in 1869. In 1875 he sold the canal shares to Britain; in 1876 a commission acting for its European creditors began overseeing the debts; in 1882, after Ahmed Urabi&rsquo;s revolt, Britain invaded and occupied Egypt. Control through debt ended in an army, which is why economic imperialism cannot be written as &ldquo;no force,&rdquo; and Egypt, in Africa, is a case outside the College Board&rsquo;s &ldquo;primarily&rdquo; in Asia and Latin America.`
      },
      {
        category: 'Qualification',
        title: 'Some commodities, not all',
        body: `The palm oil trade was organized so that British firms owned the ships, the credit and the Liverpool market while African brokers gathered the oil; when prices fell in the 1880s and Jaja of Opobo sold directly to British buyers and taxed British traders, a British vice-consul seized him in 1887 and had him exiled. That is the pattern. Copper in Chile shows why care is needed: historians debate how far British merchants and smelters controlled it before 1900, and the big American-owned mines came only after 1904. The Key Concept says trade in &ldquo;some&rdquo; commodities gave Europe and the United States the advantage, and a strong answer names which, and how.`
      }
    ]
  }
};
