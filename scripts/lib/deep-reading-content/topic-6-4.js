'use strict';

/**
 * Topic 6.4, Global Economic Development: the deep reading.
 *
 * Revised in the 2026-12-13 build to follow the CED (scripts/lib/ced-source/
 * unit-6.js, p. 119) and docs/TOPIC-6-4-STORY-DRAFT.md. The chapter it
 * replaced argued a thesis of its own ("who owned the land"), gave a whole
 * section to Egypt's debt, the debt commission and the 1882 occupation (all
 * Topic 6.5's), reached past 1900 for the Putumayo, said one variable
 * "explains everything", and left out the learning objective's actual
 * question: how environmental factors shaped the global economy.
 *
 * The frame is the story's three questions for every export economy: what
 * did the land give, who wanted it and why, and what came back. The reasoning
 * move is the CED's, Continuity and Change, so the chapter ends on what was
 * old and what was new. Its strongest material (why wild rubber pushed toward
 * force, the palm oil brokers, the boom that ended in a seed) is kept and
 * corrected. Every date, number and quotation is a row in
 * docs/TOPIC-6-4-CLAIM-LEDGER.md.
 */

module.exports = {
  topicKey: 't6-4',
  slug: 'topic-6-4-global-economic-development',
  sourceFile: 'deep-reading-topic-6-4-global-economic-development.html',
  lessonFile: 'lesson-6-4-global-economic-development.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 6.4: What the Land Could Give',
  eyebrow: 'Topic 6.4 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'What the Land Could <em>Give</em>',
  deck: `Factories in Britain needed things Britain could not grow or dig, and its growing cities needed more food than its farms could raise. Between <span class="num">1750</span> and <span class="num">1900</span> whole regions of the world came to specialize in supplying them. Which region supplied what was decided by its land, its water and its climate. How much the world wanted was decided by the factories and the cities. This chapter follows six of those export economies with three questions: what did the land give, who wanted it and why, and what came back?`,
  meta: ['Six sections', 'Two kinds of demand, six export economies, then old and new', 'Read alongside the First & 10'],
  footerNote: 'Topic 6.4 &nbsp;·&nbsp; What the Land Could Give &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `Section 01 sets up the two kinds of demand, and every section after it asks the same three questions of a different place. The College Board asks how <b>environmental factors</b> contributed to the global economy, so each section names what the land, water or climate gave. Section 06 asks what was old and what was new, which is the reasoning this topic is built on.`,
    steps: [
      `<b>01 Two kinds of demand:</b> factories that needed raw materials, and cities that needed food.`,
      `<b>02 What the land could grow:</b> cotton on the Nile, and the palm oil brokers of West Africa.`,
      `<b>03 Rubber:</b> a resource nobody planted, and why that pushed toward force.`,
      `<b>04 A rainless coast and volcanic rock:</b> guano in Peru and diamonds in South Africa.`,
      `<b>05 Food for the cities:</b> the pampas, and the ship that kept meat cold.`,
      `<b>06 Old and new:</b> an old pattern at a new scale, and why booms ended.`,
      `<b>Then the closing section</b>, which turns all of it into sentences you can write.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'demand',
      num: '01',
      accent: 'gold',
      name: 'Hungry Factories, Hungry Cities',
      navLabel: 'Two kinds of demand',
      dates: '1750 to 1900 &nbsp;·&nbsp; The frame for everything that follows',
      thesis: `The College Board's Key Concept names two kinds of demand. Factories needed <span class="kt">raw materials</span>, and the growing cities needed food. Together they led to the growth of <span class="kt">export economies</span>: regions that specialized in taking natural resources from the land, or in growing food and industrial crops, for sale abroad.`,
      parts: [
        {
          heading: 'Two kinds of demand',
          blocks: [
            { p: `<b>Factories.</b> Britain's mills spun cotton, but no cotton grew in Britain. Soap and candle makers needed oils, and machines needed grease. After <span class="num">1839</span>, when Charles Goodyear found a way to make rubber tough and stretchy, factories wanted rubber too. None of these could be grown or dug in Britain in the amounts the factories wanted.` },
            { p: `<b>Cities.</b> The census of <span class="num">1851</span> found that more than half the people of England and Wales lived in towns. Townspeople buy their food rather than grow it, so the cities needed more food, and the farms that fed them needed fertilizer to grow more.` },
            { p: `<b>Export economies.</b> Around the world, whole regions came to specialize in one or two of these goods, grown or dug for sale abroad. The Key Concept sorts them into three kinds: natural resources taken from the land (rubber, guano, diamonds), industrial crops (cotton, palm oil), and food (meat). Its last sentence says what happened to the money: <b>the profits from these raw materials were used to purchase finished goods.</b>` }
          ]
        },
        {
          heading: 'Three questions for every place',
          blocks: [
            { p: `<b>What did the land give?</b> This is the learning objective's environmental factor: water and sun, a forest, a rainless coast, volcanic rock, grassland. It decided what a place <em>could</em> sell.` },
            { p: `<b>Who wanted it, and why?</b> This is the Key Concept's demand. It decided how much the world wanted, and it could rise or fall for reasons a long way from the place itself.` },
            { p: `<b>What came back?</b> This is the Key Concept's last sentence: finished goods, such as cloth, tools, guns and rails, bought with the profits.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not write that the land alone made a place an exporter. The Nile had watered Egypt and the pampas had fed cattle for centuries before either became an export economy of this kind. Land, water and climate decided <b>what</b> a place could sell; demand from factories and cities far away decided <b>whether, and how much</b>, the world would buy. A strong answer names both.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Environment plus demand. <em>The land, water or climate of a place decided what it could sell, and the needs of factories and growing cities far away decided how much of it the world wanted, so an export economy grew where the two met.</em>`,
        limit: `It does not say who ran the trade or who kept the profits. Those differed from place to place, as the next sections show: African brokers on the Niger Delta, Peru's government on the guano islands, a king's state in the Congo, a company at Kimberley.`,
        comparison: `Against the <em>Atlantic economy</em> of Unit 4: raw goods flowed from the Americas to Europe then too. What changed after 1750 was what the goods were for, as Section 06 shows.`
      },
      terms: [
        ['Raw materials', 'Goods taken from the land or grown, before a factory turns them into something else.'],
        ['Export economy', 'A region that specialized in one or two goods, grown or dug for sale abroad.'],
        ['Industrial crop', 'A crop grown for factories rather than to eat, such as cotton or palm oil.'],
        ['Finished goods', 'Things a factory has made, such as cloth, tools, guns and rails.']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'grow',
      num: '02',
      accent: 'iron',
      name: 'What the Land Could Grow: Cotton and Palm Oil',
      navLabel: 'Cotton and palm oil',
      dates: '1807 to 1890s &nbsp;·&nbsp; The Nile, the forest belt, the Oil Rivers',
      thesis: `Two industrial crops, two environments, and two different answers to who ran the trade. Egypt's cotton grew because of the Nile's water and a long hot season, and a ruler made farmers grow it. West Africa's palm oil came from palms of the coastal forest, and for decades African brokers ran the trade from the forest to the coast.`,
      parts: [
        {
          heading: 'Egypt: water, sun, and a war on another continent',
          blocks: [
            { p: `The Nile gave water to a desert country, and the sun gave a long hot growing season. From the <span class="num">1820</span>s Egypt's ruler, <b>Muhammad Ali</b>, had farmers grow a long-fibered cotton for export, sold through his government, and British spinners prized it for fine thread. Cotton is thirsty in summer, when the Nile runs low, so canals were dug to water the fields all year instead of only after the yearly flood.` },
            { p: `Then demand jumped for a reason that had nothing to do with Egypt. Before <span class="num">1861</span> most of Britain's cotton came from the United States South. From <span class="num">1861</span> to <span class="num">1865</span> the American Civil War cut that supply off. British mills turned to Egypt, prices soared, and Egyptian farmers planted far more cotton. When the war ended, American cotton came back and prices fell.` },
            { p: `That is the whole lesson of Egyptian cotton in one line: <b>the Nile made the cotton possible, and a war on another continent made it boom, for a while.</b> What Egypt's government did with the money, and how its borrowing led to British control, is Topic 6.5's story.` }
          ]
        },
        {
          heading: 'West Africa: the forest belt and the brokers',
          blocks: [
            { p: `Oil palms grew in the forest belt of West Africa near the coast. Palm oil, pressed from their fruit, made soap and candles in Britain and greased machines. After Britain ended its own slave trade in <span class="num">1807</span>, British merchants on the coast turned to palm oil, and the trade grew fast: from a few hundred tons a year in the <span class="num">1790</span>s to more than <span class="num">30,000</span> tons a year by the early <span class="num">1850</span>s. The rivers of the Niger Delta became known as the <b>Oil Rivers</b>.` },
            { p: `African producers made the oil, and African <b>brokers</b>, the middlemen of the delta's trading states, carried it down the rivers to the European ships and controlled much of the trade. European traders gave brokers goods on credit, called "trust": cloth, salt, cooking pots and guns, to be paid back later in palm oil. Brokerage was where most of the trade's wealth and power were made, and Europeans had to deal with the brokers to get any oil at all.` },
            { note: {
              kind: 'howknow',
              label: 'How we know: a trader\'s friend wrote it down',
              html: `Mary Kingsley, a British writer, traveled in West Africa in <span class="num">1893</span> and in <span class="num">1894</span> and <span class="num">1895</span>, trading along the way. In <i>Travels in West Africa</i> (<span class="num">1897</span>) she wrote that "The Oil Rivers ... subsist entirely on palm oil for it," and that if a blight struck the palms or a cheap substitute were found, their people "would starve." She was arguing that trade, more than missionaries or government, was good for West Africa, and her book drew criticism from missionary societies. So she had a reason to stress how much the delta depended on trade. That point of view is why she noticed the dependence, and it is also why she says little about what the trade cost the people who did the work.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `The environment chose the crop; distant demand set its price. <em>Egypt's cotton and West Africa's palm oil each grew where the land suited them, and each grew into an export economy because factories in Britain wanted it.</em>`,
        limit: `It does not mean the people of these places had no say. Muhammad Ali's government decided what Egyptian farmers grew, and African brokers decided a great deal about how the palm oil trade ran.`,
        comparison: `Against <em>Congo rubber</em> in Section 03: also a forest product, also wanted by British factories, but run by a European king's state that forced villages to gather it. The same kind of environment did not decide who ran the trade.`
      },
      terms: [
        ['Long-staple cotton', 'Cotton with long fibers, which spin into fine, strong thread.'],
        ['Palm oil', 'Oil pressed from the fruit of the oil palm, used for soap, candles and machine grease.'],
        ['Broker', 'A middleman who buys from producers and sells to traders, keeping part of the price.'],
        ['Trust', 'Goods given to a broker on credit, to be paid back later in palm oil.']
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'rubber',
      num: '03',
      accent: 'rust',
      name: 'Rubber: A Resource Nobody Planted',
      navLabel: 'Rubber',
      dates: '1839 to 1900 &nbsp;·&nbsp; The Amazon and the Congo basin',
      thesis: `Rubber in this period was not planted. It was taken from trees and vines that grew wild in the rainforests of the Amazon and the Congo basin. You cannot plant more wild rubber when demand rises, so getting more meant sending people farther into the forest, and in the Congo, King Leopold II's state forced them to go.`,
      parts: [
        {
          heading: 'Why the demand grew',
          blocks: [
            { p: `Raw rubber turned sticky in heat and stiff in cold. Charles Goodyear's process of <span class="num">1839</span>, heating rubber with sulfur, made it tough and stretchy, and factories began to use it widely. Then the air-filled tire arrived: John Boyd Dunlop's bicycle tire of <span class="num">1888</span>, and after it car tires. Each new use made the world want more.` }
          ]
        },
        {
          heading: 'Two rainforests, one problem',
          blocks: [
            { p: `<b>The Amazon.</b> Rubber trees grew wild, scattered among other trees across the rainforest. Tappers walked long trails from tree to tree to collect the sap. More rubber meant more trails and more days of walking.` },
            { p: `<b>The Congo basin.</b> Rubber came from wild vines in the forest. The Congo Free State was King Leopold II's own state, not yet a Belgian colony (that came in <span class="num">1908</span>). A secret decree of <span class="num">1891</span> claimed for the state the rubber and ivory of the "vacant lands." State agents and the companies working with them set quotas, and armed men in the villages beat people, took hostages and killed those who brought in too little.` },
            { p: `The mechanism is in the plant. Collectors often cut the vines down to drain them, so the nearby supply ran out and they had to go farther each year. Mary Kingsley saw the same thing in West Africa: the collector "clears it off, and every year he has to go further and further afield for a load." A wild supply cannot be grown faster on demand. When a state wanted more rubber anyway, the only thing left to push harder was people.` },
            { note: {
              kind: 'howknow',
              label: 'How we know: the numbers came from the state itself',
              html: `The <i>Encyclopaedia Britannica</i> of <span class="num">1910</span> to <span class="num">1911</span> gives the value of Congo rubber exports as "only £6000" in <span class="num">1886</span>, risen to "£1,158,000" by <span class="num">1900</span>. Those figures come from the Congo state's own returns, so they show how fast the trade grew, as the state counted it. They do not count what it cost the people forced to gather it. For that, historians use other sources: reports from missionaries who lived in the Congo, and the British consul Roger Casement's report of <span class="num">1904</span>.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `A wild resource cannot be grown on demand. <em>Because wild rubber could not be planted, a rise in demand could only be met by more people working farther into the forest, which is why the Congo state turned to force.</em>`,
        limit: `Wild rubber did not force anyone by itself. Force came from a state that wanted more rubber and was willing to use soldiers to get it; where gatherers could refuse or move away, they could bargain.`,
        comparison: `Against <em>palm oil</em> in Section 02: both forest products sold to British factories, but palm oil came from palms people already gathered and tended near their villages, and African brokers ran the trade, while Congo rubber was run by a foreign state that claimed the forest for itself.`
      },
      terms: [
        ['Rubber', 'A stretchy material made from the sap of certain trees and vines.'],
        ['Vulcanization', 'Goodyear\'s process of heating rubber with sulfur so it stays tough and stretchy.'],
        ['Congo Free State', 'King Leopold II\'s own state in the Congo basin, 1885 to 1908, before it became a Belgian colony.'],
        ['Quota', 'A fixed amount people were ordered to bring in.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'held',
      num: '04',
      accent: 'oxide',
      name: 'A Rainless Coast and Volcanic Rock',
      navLabel: 'Guano and diamonds',
      dates: '1840s to 1888 &nbsp;·&nbsp; The Chincha Islands and Kimberley',
      thesis: `Some places sold what nature had piled up or buried long before anyone wanted it. Peru's rainless coast held centuries of dried seabird droppings, sold as fertilizer to the farms that fed industrial cities. South Africa's volcanic rock held diamonds, sold to the wealthy of Europe and America. In both, the environment decided where the treasure was, and someone else decided who dug it and who kept the money.`,
      parts: [
        {
          heading: 'Peru: a coast where it almost never rains',
          blocks: [
            { p: `On Peru's coast it almost never rains. Millions of seabirds nested on offshore islands such as the <b>Chincha Islands</b>, and over centuries their droppings, <b>guano</b>, piled up and dried. Rain would have washed the nitrogen out; the climate kept it. Guano was a powerful <span class="kt">fertilizer</span>.` },
            { p: `From the <span class="num">1840</span>s Peru dug guano and sold it to farmers in Britain and the United States, whose fields fed growing cities. That ties guano to the Key Concept's second kind of demand: food for the cities. Peru's government owned the guano and sold it through contracts with merchant houses, and historians estimate it took about two-thirds of the profits. Chile's dry coast held guano and nitrates too.` },
            { p: `American farmers wanted it badly enough that a president said so. In his message to Congress of <span class="num">2</span> December <span class="num">1850</span>, President Millard Fillmore said that "Peruvian guano has become so desirable an article to the agricultural interest of the United States that it is the duty of the Government to employ all the means properly in its power for the purpose of causing that article to be imported into the country at a reasonable price." He was speaking for American farmers, and his purpose was a lower price, so his message shows how strong the demand was. It says nothing about why Peru set the price it did, or who did the digging.` }
          ]
        },
        {
          heading: 'South Africa: diamonds in volcanic rock',
          blocks: [
            { p: `At Kimberley the diamonds lay in pipes of old volcanic rock; geologists now call that rock kimberlite, after the town. After a diamond was found near the Orange River in <span class="num">1867</span>, miners rushed to Kimberley in <span class="num">1871</span> and dug an enormous open pit, the "Big Hole."` },
            { p: `Mining companies bought up the small claims. From <span class="num">1885</span> they housed their African workers in closed, fenced and guarded compounds, to control the workers and to stop diamond theft. By <span class="num">1888</span> one company, Cecil Rhodes's De Beers, controlled the Kimberley mines. <b>Geology decided where the diamonds were. A company decided who dug them, how, and for how much.</b>` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not lump every export into "factory demand." Diamonds were neither a factory input nor food: the buyers were the wealthy of Europe and America. Guano fed the farms that fed the cities. Being exact about <b>who wanted each export, and why</b>, is what turns a list of goods into an explanation.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Climate and geology chose the place. <em>Guano could pile up only where it almost never rains, and diamonds lay only where volcanic pipes had brought them up, so the environment decided where these export economies could exist at all.</em>`,
        limit: `The environment did not decide who profited. In Peru the government took most of the profits; at Kimberley a company owned the mines and controlled its workers.`,
        comparison: `Against <em>Egyptian cotton</em> in Section 02: cotton could be planted again every year, but guano took centuries to pile up and could be dug out, which is why Section 06 asks what happened when a boom ended.`
      },
      terms: [
        ['Guano', 'Dried seabird droppings, rich in nitrogen, sold as fertilizer.'],
        ['Fertilizer', 'Something added to soil to help crops grow.'],
        ['Kimberlite', 'The volcanic rock in which the Kimberley diamonds were found.'],
        ['Compound', 'A fenced, guarded place where mining companies housed their African workers.']
      ]
    },

    // ── 05 ────────────────────────────────────────────────────────────────────
    {
      id: 'meat',
      num: '05',
      accent: 'gold',
      name: 'Food for the Cities: The Pampas and the Cold Ship',
      navLabel: 'Meat',
      dates: '1780s to 1880s &nbsp;·&nbsp; Argentina and Uruguay',
      thesis: `The pampas of Argentina and Uruguay are flat grasslands where cattle can graze all year. That had been true for centuries. What changed was how meat could travel: first boiled down into extract, then frozen on ships, until beef and mutton from the pampas reached the tables of Britain's cities.`,
      parts: [
        {
          heading: 'From hides to the cold ship',
          blocks: [
            { p: `<b>At first.</b> The cattle were worth their hides, and their beef was salted and dried. Much of that salted beef was shipped to feed enslaved workers in Brazil and Cuba.` },
            { p: `<b>Meat extract.</b> In the <span class="num">1860</span>s, at Fray Bentos in Uruguay, a company boiled beef down into meat extract, a thick paste that kept for a long time without spoiling, and sold it in Europe.` },
            { p: `<b>The refrigerated ship.</b> In <span class="num">1876</span> and <span class="num">1877</span> a French ship with freezing machines, <i>Le Frigorifique</i>, carried meat between Argentina and France, and from <span class="num">1877</span> ships carried frozen meat across the Atlantic. From the <span class="num">1880</span>s freezing plants near Buenos Aires sent frozen mutton and beef to Britain's cities.` }
          ]
        },
        {
          heading: 'Continuity and change inside one export',
          blocks: [
            { p: `The grass stayed the same: that is the continuity, and it is the environmental factor. The cattle still went to distant markets: that continued too. What changed was who ate the meat (city workers in Britain, not enslaved workers in the Americas), what form it took, and how far and fast it could travel. The refrigerated ship turned a grassland into a food supplier for industrial cities.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not write that the pampas became important only in the <span class="num">1870</span>s. Cattle from the pampas had been sold abroad, as hides and salted beef, long before. What the cold ship changed was the <b>market</b>: fresh-frozen meat could now reach the industrial cities of Britain.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Old land, new technology, new market. <em>The grassland of the pampas had always fed cattle; refrigerated ships let its meat reach the growing cities of Britain, which turned Argentina and Uruguay into food suppliers for the industrial world.</em>`,
        limit: `Technology alone did not do it. The cities had to want the meat, which is the Key Concept's food half, and Argentina and Uruguay were independent countries, not colonies.`,
        comparison: `Against <em>guano</em> in Section 04: both fed industrial cities, guano by fertilizing the farms and meat by going straight to the table.`
      },
      terms: [
        ['Pampas', 'The flat grasslands of Argentina and Uruguay.'],
        ['Meat extract', 'Beef boiled down into a paste that kept for months.'],
        ['Refrigerated ship', 'A ship with freezing machines that kept meat frozen across an ocean.']
      ]
    },

    // ── 06 ────────────────────────────────────────────────────────────────────
    {
      id: 'oldnew',
      num: '06',
      accent: 'rust',
      name: 'An Old Pattern at a New Scale',
      navLabel: 'Old and new',
      dates: '1750 to 1900 &nbsp;·&nbsp; What kept going, what changed, why booms ended',
      thesis: `Raw goods flowing to Europe and finished goods flowing back was not new: silver and sugar had flowed from the Americas to Europe since the <span class="num">1500</span>s. What was new after <span class="num">1750</span> was what the goods were for, how much moved and how fast, and how many places were drawn in.`,
      parts: [
        {
          heading: 'Kept going, and changed',
          blocks: [
            { p: `<b>Kept going.</b> Raw goods went out to the industrial world, and finished goods came back. The profits from cotton, palm oil, rubber, guano, diamonds and meat bought cloth, tools, guns, rails and locomotives from the industrial countries, as the Key Concept says.` },
            { p: `<b>Changed: what for.</b> The goods now fed factories and the cities that worked in them.` },
            { p: `<b>Changed: how much and how fast.</b> Steamships, railways and refrigerated ships moved far more, far faster.` },
            { p: `<b>Changed: where.</b> Places from rainforests to desert islands were drawn in, and many of them, such as Argentina and Peru, were not colonies at all.` }
          ]
        },
        {
          heading: 'A place that sold one thing depended on it',
          blocks: [
            { p: `A place that sold mostly one thing rose and fell with it. Egypt's cotton prices fell when the American Civil War ended in <span class="num">1865</span>. Peru's best guano islands were dug out: exports fell from about <span class="num">575,000</span> tons in <span class="num">1869</span> to under <span class="num">350,000</span> in <span class="num">1873</span>. And in <span class="num">1876</span> Henry Wickham carried about <span class="num">70,000</span> rubber seeds from Brazil to London; from them, planters grew rubber trees in rows in British colonies in Asia, and by the <span class="num">1910</span>s that planted rubber had ended the Amazon's boom.` },
            { p: `Selling raw goods and buying finished ones sounds like a fair trade. Topic 6.5 asks the next question: <b>who set the terms?</b>` }
          ]
        }
      ],
      useThis: {
        tool: `An old pattern at a new scale. <em>Raw goods out and finished goods back continued from Unit 4, but industrial demand changed what the goods were for, how much moved and how fast, and which places were drawn in.</em>`,
        limit: `"New scale" is not the same as "better for everyone." A place that sold one export depended on a price set far away, and on a supply that could run out or be copied.`,
        comparison: `Against <em>Unit 4's</em> silver and sugar: the same direction of flow, but those goods mostly paid for trade and fed luxury tastes, while these fed machines and city workers.`
      },
      terms: [
        ['Continuity', 'Something that kept going across a turning point.'],
        ['Change', 'Something that was different after the turning point.'],
        ['Boom', 'A time when a good sells fast and high, which can end when demand falls or the supply runs out.']
      ]
    }
  ],

  closing: {
    heading: 'Building an Answer That Scores',
    navLabel: 'Building an answer',
    intro: `Each card is a full argument: the claim, the specific evidence, and the reason. The first answers the learning objective; the second is the continuity and change this topic is built on; the third and fourth are the comparison and the sourcing move.`,
    pairs: [
      {
        category: 'Causation',
        title: 'The land decided what; the demand decided how much',
        body: `Environmental factors decided what places could sell to the industrial world. The Nile's water and a long hot season let Egypt grow long-fibered cotton for British mills from the 1820s. A coast where it almost never rains let seabird guano pile up and dry on Peru's islands, and from the 1840s farmers in Britain and the United States bought it as fertilizer. But the land alone did not make an export economy: demand did. When the American Civil War cut off Southern cotton from 1861 to 1865, British mills turned to Egypt and its farmers planted far more cotton, and when the war ended the price fell.`
      },
      {
        category: 'Continuity and Change',
        title: 'Raw goods out, finished goods back, at a new scale',
        body: `Raw goods had flowed to Europe since the 1500s, when silver and sugar came from the Americas, and that continued: after 1750 cotton, palm oil, rubber, guano, diamonds and meat went out, and the profits bought finished goods such as cloth, tools and rails. What changed was the purpose, the scale and the places. The goods now fed factories and growing cities; steamships, railways and refrigerated ships moved far more, far faster; and places from the Amazon to Peru's desert islands were drawn in, many of them, like Argentina and Peru, not colonies at all.`
      },
      {
        category: 'Comparison',
        title: 'Two forest products, two ways of running the trade',
        body: `Palm oil and Congo rubber both came from West and Central African forests and both went to British factories. On the Niger Delta, African producers made the oil and African brokers carried it to the coast and controlled much of the trade, so Europeans had to deal with them. In the Congo, King Leopold II's state claimed the forest's rubber by a secret decree of 1891 and forced villages to meet quotas. The kind of environment was similar; who ran the trade was not, which shows the environment decided what a place sold but not who controlled it.`
      },
      {
        category: 'Sourcing',
        title: 'What Fillmore\'s message can and cannot show',
        body: `In 1850 President Millard Fillmore told Congress that Peruvian guano had become "so desirable an article to the agricultural interest of the United States" that the government should get it "at a reasonable price." His point of view is a president speaking for American farmers, his audience is Congress and, through it, Peru's government, and his purpose is cheaper guano. That makes the message strong evidence of how much industrial countries wanted what Peru's dry coast held. The same purpose is why it says nothing about Peru's reasons for its price or about who dug the guano.`
      }
    ]
  }
};
