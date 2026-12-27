'use strict';

/**
 * Topic 6.8, Causation in the Imperial Age: the deep reading.
 *
 * Rewritten 2026-12-16 in the 6.8 build, from the story in
 * docs/TOPIC-6-8-STORY-DRAFT.md ("Which Change Mattered Most?"), which was
 * built from the CED (scripts/lib/ced-source/unit-6.js, p. 124). The chapter it
 * replaces argued about the causes of imperialism (Hobson and Lenin, causes
 * sorted into necessary, permissive and accelerating). Causes belong to Topics
 * 6.1 and 6.5; learning objective I asks for the relative significance of the
 * effects. This chapter keeps to the effects and goes deeper than the First &
 * 10 on each:
 *
 *   1. KC-5.2, new rulers: how few ruled how many, and why "how deep" was
 *      deepest where conquest came.
 *   2. KC-5.1, a world economy built around the factories: reach without a
 *      flag, who set the terms, "for some", and booms that ended.
 *   3. KC-5.3, pushback: what each response built, kept, changed or broke.
 *   4. KC-5.4, people on the move: the scale, the choice and the lack of it,
 *      and both ends.
 *   5. Weighing: the yardsticks, how the effects were tied together, and why a
 *      claim that answers the evidence against it is stronger (6.D).
 *
 * The chapter awards no winner. The closing section gives the case for each
 * effect, for and against, and leaves the claim to the student (review pass 1
 * found finished frame answers there). Every date, number and name here is a row in
 * docs/TOPIC-6-8-CLAIM-LEDGER.md; every case was taught in Topics 6.1 to 6.7.
 */

module.exports = {
  topicKey: 't6-8',
  slug: 'topic-6-8-causation-in-the-imperial-age',
  sourceFile: 'deep-reading-topic-6-8-causation-in-the-imperial-age.html',
  lessonFile: 'lesson-6-8-causation-in-the-imperial-age.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 6.8: Weighing the Effects of Empire',
  eyebrow: 'Topic 6.8 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'Weighing the Effects of <em>Empire</em>',
  deck: `Topics 6.1 to 6.7 gave you the evidence: new rulers, a world economy built around the factories, people who pushed back, and people on the move. This topic asks a different kind of question. Not what imperialism changed, but which of those changes mattered most. That is a judgment, and a judgment needs a measure. This chapter takes each effect in turn, measures it with three yardsticks, shows how the effects were tied together, and then shows how to build an argument that holds up when the evidence argues back.`,
  meta: ['Five sections', 'New rulers, the world economy, pushback, people on the move, and weighing them', 'Read alongside the First & 10'],
  footerNote: 'Topic 6.8 &nbsp;·&nbsp; Weighing the Effects of Empire &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `The First &amp; 10 gave you the four effects and the three yardsticks: how many people or places did it reach, how long did it last, how deep did it go. Each section here takes one effect and measures it more carefully, including the evidence that cuts against it. Section 05 puts them together, and the closing section gives the case for each effect. If you learn one move from this chapter, learn the last one: a claim gets stronger when it answers the evidence against it.`,
    steps: [
      `<b>01 New rulers:</b> how few ruled how many, and where rule went deepest.`,
      `<b>02 A world economy:</b> reach without a flag, who set the terms, and who gained.`,
      `<b>03 Pushback:</b> what each response built, kept, changed or broke.`,
      `<b>04 People on the move:</b> how many, how freely, and what changed at both ends.`,
      `<b>05 Weighing them:</b> the yardsticks side by side, the chain that tied the effects together, and the claim that argues back.`,
      `<b>Then the closing section</b>: the case for each effect, for and against, for you to build your own claim.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'rulers',
      num: '01',
      accent: 'gold',
      name: 'A Ruler You Never Chose',
      navLabel: 'New rulers',
      dates: 'c. 1757 to 1914 &nbsp;·&nbsp; India, Africa, Southeast Asia, the Pacific',
      thesis: `The College Board says industrial states "expanded existing overseas empires and established new colonies." By 1914 the result was a world in which hundreds of millions of people lived under rulers they had not chosen, who made their laws, set their taxes and drew their borders. Measured by how deep it went, it has a strong claim to come first where conquest came.`,
      parts: [
        {
          heading: 'How few ruled how many',
          blocks: [
            { p: `<b>India</b> shows the arithmetic. Around <span class="num">1900</span>, about a thousand British men held the top posts of the Indian Civil Service. With Indian clerks below them and an army made up mostly of Indian soldiers, they ruled about <span class="num">230 million</span> people directly. That is <span class="kt">direct rule</span>: the colonial government itself made the laws and collected the taxes. Indian princes, under British oversight, ruled about <span class="num">60 million</span> more. A handful of outsiders could rule a subcontinent because most of the people who carried out the rule were local.` },
            { p: `<b>Africa</b> shows the speed. In <span class="num">1870</span> European states held mostly trading posts on Africa's coasts, apart from French Algeria and Britain's Cape Colony and Natal in the south. At the Berlin Conference of <span class="num">1884</span> and <span class="num">1885</span>, European powers set rules for claiming African land, and no African state was invited. By <span class="num">1914</span> only Ethiopia and Liberia were independent. In the same years Japan took Taiwan (<span class="num">1895</span>) and the United States took the Philippines (<span class="num">1898</span>): the new rulers were not only European.` }
          ]
        },
        {
          heading: 'Deepest where conquest came, and not everywhere',
          blocks: [
            { p: `"How deep" asks two things: how much an effect changed people's everyday lives, and who got to make the decisions. On the second, new rulers score highest of any effect, because the decisions moved to people who had not been chosen and did not answer to the people they ruled. On the first, the answer depended on how the rule arrived. In King Leopold's Congo Free State, agents forced villages to bring in wild rubber, with beatings, hostage-taking and killing. Reports of the abuses brought an international outcry, and in <span class="num">1908</span> Belgium took the colony over from the king.` },
            { p: `The limit matters as much as the reach. China, the country with the most people in the world, kept its emperor, though it lost Hong Kong to Britain and, in <span class="num">1895</span>, Taiwan to Japan. Argentina had won its independence earlier in the century, in <span class="num">1816</span>, as much of Latin America did in the 1810s and 1820s. New rulers reached hundreds of millions of people, but not the whole world, and that gap is where the next effect comes in.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not write that Europeans ruled "most of the world" or "all of Africa." By <span class="num">1914</span> two African states were independent, the most populous country on earth kept its own government, and most of the Americas were independent nations. A precise claim (hundreds of millions of people, from India to almost all of Africa) is stronger than a sweeping one, and easier to defend.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Rule is measured by who decides. <em>Because new rulers decided the laws, the taxes and the borders for hundreds of millions of people who were not asked, as at the Berlin Conference, imperial rule changed who held power more deeply than any other effect, and most deeply where it came by conquest, as in the Congo.</em>`,
        limit: `New rulers did not reach everyone: China kept its emperor and Argentina had been independent since 1816, so by how many places it reached, this effect ranks below the world economy.`,
        comparison: `Against <em>Topic 6.2</em>: there you learned how states expanded. Here the question is what their expansion did, and how much: the same facts, weighed instead of told.`
      },
      terms: [
        ['Direct rule', 'Rule in which the colonial government itself made the laws and collected the taxes.'],
        ['Indirect rule', 'Rule through local princes or chiefs who kept their titles under colonial oversight.'],
        ['Berlin Conference', 'The meeting of 1884 and 1885 where European powers set rules for claiming Africa; no African state was invited.'],
        ['Congo Free State', 'The colony King Leopold II held personally until Belgium took it over in 1908.']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'economy',
      num: '02',
      accent: 'iron',
      name: 'Reach Without a Flag',
      navLabel: 'A world economy',
      dates: 'c. 1790 to 1914 &nbsp;·&nbsp; India, China, Egypt, West Africa, the Congo, Argentina, Peru',
      thesis: `Factories needed raw materials and industrial cities needed food, so region after region became an export economy: a place that grew, gathered or dug a few products to sell abroad. This effect reached farther than any flag, because it did not need a colony to work. It also came with terms, and whoever set the terms kept the advantage.`,
      parts: [
        {
          heading: 'Raw goods out, finished goods back',
          blocks: [
            { p: `The numbers show the scale. Britain's imports of West African palm oil rose from under <span class="num">200</span> tons a year in the late <span class="num">1790s</span> to more than <span class="num">30,000</span> tons a year by the early <span class="num">1850s</span>. Rubber exports from the Congo were worth about <span class="num">£6,000</span> in <span class="num">1886</span> and over <span class="num">£1,100,000</span> in <span class="num">1900</span>. Egypt grew cotton, Peru dug guano, South Africa mined diamonds, and Argentina shipped beef. The profits bought finished goods made in the industrial countries.` },
            { p: `<b>Who set the terms.</b> India, once the world's great maker of cotton cloth, sent raw cotton to Britain and bought back British factory cloth. China kept its emperor, but the treaties that ended the Opium Wars fixed its import taxes low, and China could not raise them on its own. British money built Argentina's docks and, by the early <span class="num">1900s</span>, owned most of its railways. Egypt borrowed heavily from European lenders, could not pay, and in <span class="num">1882</span> was occupied by Britain. In each case the most profitable steps, making the goods, shipping them and lending the money, stayed in Europe and the United States.` }
          ]
        },
        {
          heading: 'For some, and not forever',
          blocks: [
            { p: `The College Board's sentence says industrial capitalism raised standards of living "for some." In the industrial countries the gains were real: palm oil made soap and candles, and cotton cloth got cheap, because factories kept improving how they made things, which made goods easier to find, cheaper and more varied. The people who grew and gathered the raw goods mostly did not set the price, and in the Congo the rubber was taken by force. A judgment about this effect that leaves out "for some" has dropped half the sentence.` },
            { p: `<b>How long?</b> The pattern lasted, but single booms did not. The richest guano islands off Peru were dug out by the <span class="num">1870s</span>. Rubber seeds taken from Brazil grew into plantations in Asia, and by the <span class="num">1910s</span> those plantations had ended the Amazon's wild-rubber boom. An export economy built on one product could collapse when the product ran out or someone else grew it cheaper.` },
            { note: {
              kind: 'howknow',
              label: 'How we know: a period voice weighed it',
              html: `People living under these terms weighed them too. Dadabhai Naoroji, an Indian economist and later a leader of the Indian National Congress, argued in <span class="num">1871</span> that British rule drew wealth out of India: India paid for its own government and army and sent money to Britain each year without return. His argument is the Primary Source in Module 08. Read it as a judgment from one side, made with numbers, which is exactly what this topic asks you to do.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Reach is not the same as rule. <em>Because factories needed raw materials and buyers everywhere, the world economy reached even lands that kept their own governments, like China and Argentina, and changed what people grew, made and bought, so by how many places it reached, it ranks above every other effect.</em>`,
        limit: `Reaching a place is not ruling it, and nobody counted how many people the world economy reached. Where the economy came without conquest, people kept more of their own decisions; and the gains went "for some", not to everyone.`,
        comparison: `Against <em>Topic 6.5</em>: there you learned the motives and methods of economic imperialism. Here you weigh what it did: wide reach, unequal gains, and booms that ended.`
      },
      terms: [
        ['Export economy', 'A place that grew, gathered or dug a few products to sell abroad.'],
        ['Standard of living', 'The comfort people could afford: food, clothing, housing and goods.'],
        ['Tariff', 'A tax on imported goods; after the Opium Wars, China could not set its own.'],
        ['For some', 'The College Board\'s limit on KC-5.1: gains in living standards did not reach everyone.']
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'pushback',
      num: '03',
      accent: 'rust',
      name: 'What Pushback Built',
      navLabel: 'Pushback',
      dates: '1804 to 1898 &nbsp;·&nbsp; Ethiopia, Hausaland, southern Africa, the Cherokee Nation, Sudan, India',
      thesis: `The College Board's Key Concept on "revolution and rebellion" begins with the revolutions of Unit 5, such as Haiti's, and in Unit 6 it also covers the movements and rebellions against empire. Pushback was an effect of imperialism with results of its own. The question to ask of each response is not only whether it won, but what it built, kept, changed or broke.`,
      parts: [
        {
          heading: 'Kept, built, broke',
          blocks: [
            { p: `<b>Kept.</b> At Adwa on <span class="num">1 March 1896</span>, the army of Emperor Menelik II defeated an Italian army, and Ethiopia stayed independent. In <span class="num">1914</span> it was one of only two independent states in Africa. Italy occupied it from <span class="num">1936</span> to <span class="num">1941</span>, and it was independent again after.` },
            { p: `<b>Built.</b> Some people built states at the edges of the empires, though not all of them in answer to empire. The Sokoto Caliphate in West Africa, founded after a jihad against the Hausa kings that began in <span class="num">1804</span>, and the Zulu Kingdom in southern Africa grew mostly from causes of their own, before European rule reached them. The Cherokee Nation wrote its constitution in <span class="num">1827</span> under pressure from settlers. The Mahdist state in Sudan rose against Egyptian rule and lasted from <span class="num">1885</span> to <span class="num">1898</span>, when a British and Egyptian army destroyed it at Omdurman.` },
            { p: `<b>Broke.</b> Some movements followed religious hope and broke the people who tried them. In the Xhosa Cattle-Killing of <span class="num">1856</span> and <span class="num">1857</span>, many Xhosa killed their cattle and destroyed their crops, believing a prophecy that the dead would return and the British would be swept away. Tens of thousands died of famine, and Xhosa independence was broken.` }
          ]
        },
        {
          heading: 'Changed, and asked',
          blocks: [
            { p: `<b>Changed.</b> The rising of <span class="num">1857</span> in India failed, and it still changed who governed India: in <span class="num">1858</span> the British Parliament ended the East India Company's rule and took India under the Crown. Resistance that lost still moved power.` },
            { p: `<b>Asked.</b> In December <span class="num">1885</span>, <span class="num">72</span> delegates met in Bombay as the Indian National Congress. They did not fight. They asked, in meetings and petitions, who had the right to govern India and on whose behalf. In the next century the Congress led India's movement for independence, which came in <span class="num">1947</span>.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not describe colonized people as passive, and do not judge pushback only by who won the battle. Most armed resistance was defeated, which is why pushback scores low on "how many." But its results lasted: Ethiopia's independence, and the question the Congress asked, outlived the empires they faced.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Ask what a response built. <em>Because the question the Indian National Congress asked in 1885 grew into the movement that won independence in 1947, and Ethiopia's victory at Adwa kept it independent when almost all of Africa was taken, pushback scores high on "how long" even though most armed resistance was defeated.</em>`,
        limit: `Pushback reached fewer people than new rulers or the world economy, and some of it, like the Xhosa Cattle-Killing, broke the people who tried it.`,
        comparison: `Against <em>Topic 6.3</em>: there you sorted the responses into kinds. Here you weigh them: a state kept, a state built, a question asked, each measured by how long it lasted.`
      },
      terms: [
        ['Resistance', 'Every way people pushed back against outside rule, from war to new states to new questions.'],
        ['Adwa', 'The battle of 1 March 1896 at which Ethiopia defeated Italy and kept its independence.'],
        ['Mahdist state', 'The state in Sudan from 1885 to 1898, destroyed at Omdurman.'],
        ['Indian National Congress', 'The organization founded in Bombay in December 1885 that later led India to independence.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'move',
      num: '04',
      accent: 'oxide',
      name: 'People on the Move',
      navLabel: 'People on the move',
      dates: '1834 to 1914 &nbsp;·&nbsp; from Europe, India and China to the Americas, the Indian Ocean and beyond',
      thesis: `Steamships, railways and a world economy that wanted workers moved more people, farther, than ever before. The College Board says migration "changed dramatically" because of transoceanic empires and a global capitalist economy, so this effect is also evidence that the others were tied together.`,
      parts: [
        {
          heading: 'How many, and how freely',
          blocks: [
            { p: `A historian who added up long-distance migrations from <span class="num">1846</span> to <span class="num">1940</span> found three great streams of roughly fifty million journeys each: Europeans to the Americas; Indians and southern Chinese to Southeast Asia, the shores of the Indian Ocean and the South Pacific; and northern Chinese, Russians, Koreans and Japanese to Manchuria, Siberia and Central Asia. Read those numbers carefully. They run to <span class="num">1940</span>, the two Asian streams grew most after <span class="num">1900</span>, and some people made the trip more than once, so they count journeys, not people. By <span class="num">1900</span> the total was tens of millions of journeys.` },
            { p: `Many migrants chose to go. Many did not choose freely. More than a million Indians went overseas between <span class="num">1834</span> and <span class="num">1917</span> under <span class="kt">indenture</span>, a contract that bound a worker to one employer for a set number of years in return for the voyage, many of them to sugar colonies that had used enslaved workers before slavery ended.` }
          ]
        },
        {
          heading: 'Both ends of the journey',
          blocks: [
            { p: `Migration changed two places at once (Topic 6.7). At home in Sicily and Taishan, wives took on roles that men had held: big decisions, houses, dealing with officials. Where migrants arrived, they built <span class="kt">ethnic enclaves</span> that carried their language, faith and food into a new place, from San Francisco's Chinatown to Singapore's river and Trinidad's Hosay. And many receiving societies built walls of law, from the Chinese Exclusion Act in the United States (<span class="num">1882</span>) to Australia's dictation test (<span class="num">1901</span>).` },
            { p: `<b>How deep and how long.</b> A migration changed families at both ends, which is a deep change for the people it reached. And it lasted: San Francisco's Chinatown is still there, and so are the Indian communities of Trinidad, Mauritius and South Africa. By "how many", though, be careful. Fewer people moved than lived under new rulers, but the two numbers are different kinds: the figure for British India comes from a count of the people alive around <span class="num">1900</span>, and the migration figures add up journeys over many years, some of them by the same person twice. Nobody counted the families and villages that migration touched.` }
          ]
        }
      ],
      useThis: {
        tool: `Migration was an effect and a link. <em>Because plantations and mines in the world economy needed workers, and indenture replaced enslaved labor in many sugar colonies, more than a million Indians went overseas under contract, so migration shows how the economic effect helped set off a human one.</em>`,
        limit: `Migration came to tens of millions of journeys by 1900, not a count of people, and its biggest numbers came after 1900.`,
        comparison: `Against <em>Topics 6.6 and 6.7</em>: there you learned why people moved and what their moving changed. Here you weigh it: a deep change for fewer people, and one that lasted.`
      },
      terms: [
        ['Indenture', 'A contract that bound a worker to one employer for a set number of years in return for the voyage.'],
        ['Ethnic enclave', 'A neighborhood where migrants from one homeland live together and keep their language, faith and food.'],
        ['Journeys, not people', 'Migration counts that include people who made the trip more than once.']
      ]
    },

    // ── 05 ────────────────────────────────────────────────────────────────────
    {
      id: 'weigh',
      num: '05',
      accent: 'gold',
      name: 'Weighing Them',
      navLabel: 'Weighing them',
      dates: '1750 to 1900 &nbsp;·&nbsp; the whole unit',
      thesis: `The objective's key word is "relative": which effects mattered more, which less, and by what measure. The answer changes with the yardstick, the effects were tied together, and a claim becomes strong only when it answers the evidence that argues back.`,
      parts: [
        {
          heading: 'The ranking changes with the yardstick',
          blocks: [
            { p: `Put the four effects on the three yardsticks. By <b>how many places</b>, the world economy comes first: it reached lands that kept their own governments. Which effect reached the most <b>people</b> is an open question, because nobody counted the people the world economy reached. By <b>how deep</b>, new rulers come first where conquest came: people lost the right to make their own laws. By <b>how long</b>, it is close: the pattern of trade, Ethiopia's independence, the Congress's question and the enclaves all outlasted <span class="num">1900</span>.` },
            { p: `That is not a weakness in the method. It is the reason the College Board asks for <span class="kt">relative significance</span> rather than a list: two careful historians can rank the same effects differently and both be doing good history, as long as each names the yardstick and brings the evidence.` }
          ]
        },
        {
          heading: 'Tied together, and argued back',
          blocks: [
            { p: `<b>The chain.</b> The effects did not happen separately. Factories wanted raw materials and buyers. States and companies took land and set terms to get them. People pushed back, and empires changed how they ruled in answer, as Britain did in India in <span class="num">1858</span>, when the Crown took over from the East India Company. And plantations and mines that needed workers pulled millions of migrants, many of them indentured after slavery ended. So the world economy <b>helped set off</b> the other effects. That is a reason to rank it high, but it is an argument you make, not a fact you look up: other causes mattered too, including the ideas you met in Topic 6.1 and the rivalry between states.` },
            { p: `<b>The claim that argues back.</b> Start with a claim: the world economy mattered most, because it reached the most places. <span class="kt">Corroborate</span> it with evidence from other places: China and Argentina, which kept their own governments and were reached anyway. <span class="kt">Qualify</span> it with the evidence that argues back: in the Congo and India, where the economy came with conquest, new rulers went deeper. Then <span class="kt">modify</span> it to fit all of it: keep the yardstick, and build the limit into the claim, so that it says the economy reached the most places but that where it came with conquest, new rulers went deeper. The new claim is longer and stronger, because someone who brings up the Congo cannot knock it down.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not answer with a list ("imperialism caused new rulers, trade, resistance and migration") and stop. That names four effects and weighs none. And do not hunt for the one right answer: the College Board rewards a ranking that names its yardstick, brings evidence, and answers the evidence against it.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Name the yardstick, then argue back. <em>Because the same four effects rank differently by how many, how long and how deep, a strong answer names the yardstick it uses, gives evidence for its ranking, and then qualifies the claim with the evidence that argues back.</em>`,
        limit: `The yardsticks are a judgment, not a measurement. Two students can put different scores in the same box and both be right, if they can defend them.`,
        comparison: `Against <em>Topic 5.10</em>, the summary of Unit 5: there you weighed the effects of industrialization the same way. The method carries from unit to unit; only the evidence changes.`
      },
      terms: [
        ['Relative significance', 'How much an effect mattered compared with the others, not only what it changed.'],
        ['Yardstick', 'A measure used to compare things fairly, such as how many people or places an effect reached.'],
        ['Corroborate', 'Find other evidence that agrees with a claim, from other places.'],
        ['Qualify', 'Find the evidence that argues back, and limit the claim to fit it.'],
        ['Modify', 'Rewrite a claim so it fits all the evidence.']
      ]
    }
  ],

  closing: {
    heading: 'The Case for Each Effect',
    navLabel: 'The case for each',
    intro: `Each card is a case file, not an answer: the yardstick that favors one effect, the evidence for it, and the evidence that argues back. Building the claim is your job. Pick a card, write the College Board-style sentence in your own words, then answer the evidence against it.`,
    pairs: [
      {
        category: 'Argumentation (6.D)',
        title: 'The case for new rulers: how deep',
        body: `<b>For:</b> rule took away the right to decide. Around <span class="num">1900</span> about a thousand British men at the top of the civil service ruled about <span class="num">230 million</span> Indians directly, at the Berlin Conference no African state was asked, and in the Congo rule meant forced labor. <b>Against:</b> China and Argentina kept their own governments, and the world economy reached them anyway.`
      },
      {
        category: 'Argumentation (6.D)',
        title: 'The case for the world economy: how many places',
        body: `<b>For:</b> it reached lands that kept their own governments. China could not set its own tariffs after the Opium Wars, British money owned most of Argentina's railways by the early <span class="num">1900s</span>, and plantations that needed workers pulled more than a million Indians overseas under indenture. <b>Against:</b> in the Congo it came with conquest, and new rulers went deeper.`
      },
      {
        category: 'Argumentation (6.D)',
        title: 'The case for people on the move: how deep and how long',
        body: `<b>For:</b> it changed both ends of the journey. Wives in Sicily and Taishan took on roles men had held, enclaves carried language and faith to new cities, and San Francisco's Chinatown is still there. <b>Against:</b> tens of millions of journeys by <span class="num">1900</span> means fewer people moved than lived under new rulers.`
      },
      {
        category: 'Argumentation (6.D)',
        title: 'The case for pushback: how long',
        body: `<b>For:</b> its results outlasted the empires. Ethiopia's victory at Adwa in <span class="num">1896</span> kept it independent when almost all of Africa was taken, and the question <span class="num">72</span> delegates asked in Bombay in <span class="num">1885</span> grew into the movement that won India's independence in <span class="num">1947</span>. <b>Against:</b> most armed resistance was defeated.`
      }
    ]
  }
};
