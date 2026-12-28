'use strict';

/**
 * Topic 7.4, Economy in the Interwar Period: the deep reading.
 *
 * Rewritten 2026-12-27 from docs/TOPIC-7-4-STORY-DRAFT.md, for the topic rebuild.
 * The older chapter told the Five-Year Plans as one of several answers to the
 * crash, left out Italy, Brazil and Mexico (three of the CED's own examples) and
 * spent its room on Germany, which is Topic 7.6's.
 *
 * What this chapter adds to the First & 10: the roads a crash travels, who was
 * left out of the New Deal, what Italy's charter really said, how to read a
 * speech made to win support, and the grain that ties the steel to the famine.
 * It asks every government the lesson's four questions. The famine is taught as
 * policy here; the debate over intent belongs to Topic 7.8. Every claim is a
 * row in docs/TOPIC-7-4-CLAIM-LEDGER.md.
 */

module.exports = {
  topicKey: 't7-4',
  slug: 'topic-7-4-interwar-economy',
  sourceFile: 'deep-reading-topic-7-4-interwar-economy.html',
  lessonFile: 'lesson-7-4-interwar-economy.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 7.4: Who Runs the Economy Now',
  eyebrow: 'Topic 7.4 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'Who Runs the Economy <em>Now</em>',
  deck: `A world war showed that governments could run an economy, and a world depression made many people demand that they do more. This chapter goes deeper into five governments that took charge. Ask each one the same four questions: what went wrong, what did it take charge of, who gained and who paid, and who could say no?`,
  meta: ['Four sections', 'The crash, the New Deal and Italy, Brazil and Mexico, the Soviet plans', 'Read alongside the First & 10'],
  footerNote: 'Topic 7.4 &nbsp;·&nbsp; Who Runs the Economy Now &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `Each section takes one part of the story further than the First & 10 could. You do not have to read all four. If you are comparing two governments for Checkpoint 2, read the sections about them.`,
    steps: [
      `<b>01 The rehearsal and the crash:</b> how a downturn became a world depression.`,
      `<b>02 The New Deal and the corporations:</b> the United States and Italy.`,
      `<b>03 Governments the crowds cheered:</b> Brazil and Mexico.`,
      `<b>04 The government that ran nearly everything:</b> the Soviet Union.`,
      `<b>Then the closing section</b>, which shows how to build a cause, a similarity, a difference and a reason.`
    ]
  },

  empires: [
    {
      id: 'break',
      num: '01',
      accent: 'gold',
      name: "The Rehearsal and the Crash",
      navLabel: "How it broke",
      dates: "1914 to 1933 &nbsp;·&nbsp; The war, the loans, the crash",
      thesis: `The war gave governments practice in running an economy. The Depression pushed many of them to try it again, or to go further than they had already gone. Not every policy came from both, so check the dates.`,
      parts: [
        {
          heading: "What the war left behind",
          blocks: [
            { p: `Before <span class="num">1914</span> most governments of rich countries left prices and jobs to <span class="kt">the market</span>, meaning the choices of buyers and sellers. The First World War changed that for four years. Governments ran railways, set prices and told factories what to make (Topic <span class="num">7.3</span>). In the United States the government ran the country's railroads from the end of <span class="num">1917</span> until March <span class="num">1920</span>, and a War Industries Board decided which factories got steel first.` },
            { p: `When the war ended, most of these controls came off within a few years. Most leaders wanted to go back to normal. But the experience stayed. Officials had learned how to collect the numbers, set a price and hire people by the thousand. In the 1930s, when the United States government built new agencies in a hurry, some of them were copied from the ones it had used in the war.` }
          ]
        },
        {
          heading: "Money that moved in a circle",
          blocks: [
            { p: `The peace had a weak spot, and it was money. Germany owed <span class="kt">reparations</span>, payments for war damage, mostly to France and Britain. France and Britain owed the United States for what they had borrowed during the war. Germany borrowed heavily from American banks in the years when it was paying.` },
            { p: `Follow one dollar. An American bank lends it to Germany. Germany pays it to France. France pays it back to the United States. As long as Americans kept lending, everyone could pay. In <span class="num">1928</span> the lending began to slow, because Americans could make more money buying stocks in New York.` }
          ]
        },
        {
          heading: "How a downturn became a depression",
          blocks: [
            { p: `The United States economy had already begun to shrink in August <span class="num">1929</span>. In October prices on the New York stock market fell hard. A downturn and a stock market crash do not have to ruin the world. This time the trouble grew and traveled along four roads at once.` },
            { p: `<b>Banks.</b> About <span class="num">9,000</span> American banks closed their doors between <span class="num">1930</span> and <span class="num">1933</span>. Some opened again. But while a bank was closed, families could not reach their savings, many lost part of them for good, and shops and farms lost the loans they lived on. <b>Loans abroad.</b> American lending to other countries dried up, and the circle broke. <b>Trade.</b> The United States raised its <span class="kt">tariffs</span>, taxes on goods from other countries, in <span class="num">1930</span>. Other countries raised theirs. Each one was protecting its own workers, and together they shrank the trade that all of them needed. By <span class="num">1933</span> the value of world trade had fallen by about two-thirds. <b>Prices.</b> Countries that lived by selling one crop or one metal abroad were hit very hard. Brazil already had far more coffee than it could sell, and the price was falling before the crash. The Depression made it worse. The coffee sold for about <span class="num">22</span> cents a pound in New York in <span class="num">1929</span>, and under <span class="num">9</span> cents in <span class="num">1931</span>.` },
            { p: `This was the <span class="kt">Great Depression</span>. In <span class="num">1933</span> about one American worker in four had no job. In early <span class="num">1932</span> about six million Germans were registered as out of work.` },
            { note: { kind: 'howknow', label: 'How we know: the countries that left gold first', html: `Many countries had tied their money to gold: a fixed amount of money could always be traded for a fixed weight of it. This was the gold standard. In a slump it was a trap. Countries that were losing gold often raised interest rates to protect their money. That made loans cost more, just when shops and farms needed them. How do historians know that this made the Depression worse? They compared countries. Britain gave up gold in <span class="num">1931</span>, the United States in <span class="num">1933</span> and France not until <span class="num">1936</span>. In general, the earlier a country left, the earlier its recovery began. One country's story could be luck. The same pattern across many countries is evidence.` } },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that the tariff of <span class="num">1930</span> caused the Great Depression. The slump had already begun in <span class="num">1929</span>. Most historians think that tariffs helped to shrink trade. They disagree about how much the American tariff of <span class="num">1930</span> deepened the slump, and some think its direct effect was small.` } }
          ]
        }
      ],
      useThis: {
        tool: `Two causes, not one. <em>The war showed that a government could run an economy, and the Depression made many people demand that it do more. The Key Concept names both, so an explanation that starts in <span class="num">1929</span> has lost half of the answer.</em>`,
        limit: `The war explains why governments knew how to act. It does not explain why they waited until the 1930s, because most of them gave the controls up in the 1920s. The Depression explains much of the timing, but not all of it. Governments in Brazil had bought up coffee to hold its price since <span class="num">1906</span>, Italy banned strikes in <span class="num">1926</span>, and the Soviet plan began in <span class="num">1928</span>. Name the cause that fits the policy you are writing about.`,
        comparison: `Compare the <em>mercantilist</em> governments of Unit <span class="num">4</span>, which also took charge of trade. They wanted to pull in gold and silver and keep them from rivals. Governments in the 1930s wanted jobs and steady prices at home.`
      },
      terms: [
        ["The market", "The choices of buyers and sellers, which set prices and jobs when a government leaves them alone."],
        ["Reparations", "Payments that Germany had to make for the damage of the First World War."],
        ["Tariff", "A tax on goods from another country, meant to protect sellers at home."],
        ["Gold standard", "A promise to trade a country's money for a fixed weight of gold. In a slump it often kept interest rates high when people needed cheaper loans."],
        ["Great Depression", "The worldwide economic collapse that began in 1929: failed banks, lost jobs, falling prices and shrinking trade."]
      ]
    },

    {
      id: 'newdeal',
      num: '02',
      accent: 'iron',
      name: "The New Deal and the Corporations",
      navLabel: "US and Italy",
      dates: "1922 to 1943 &nbsp;·&nbsp; The United States and Italy",
      thesis: `Roosevelt's America and Mussolini's Italy both set up new government bodies to manage the economy. On paper they can sound alike. The difference shows when you ask who could strike, who could go to court, and who could vote.`,
      parts: [
        {
          heading: "The United States: put people to work",
          blocks: [
            { p: `Franklin Roosevelt became president on <span class="num">4</span> March <span class="num">1933</span>. That day he told the country that putting people to work should be treated "as we would treat the emergency of a war." His program was called the <span class="kt">New Deal</span>. It did not follow one plan. It tried many things, kept some and dropped others.` },
            { p: `The government hired people. More than <span class="num">2.5</span> million young men joined the Civilian Conservation Corps, which planted about three billion trees. The Works Progress Administration gave jobs to about <span class="num">8.5</span> million people over eight years, and they built roads, schools and parks. The government raised farm prices by paying farmers to grow less. In <span class="num">1933</span> the cotton was already in the ground, so farmers were paid to plow up about <span class="num">10</span> million acres of it, and the government bought and killed about six million young pigs. The reason was the same as Brazil's: less to sell, so a higher price. Henry Wallace, who ran the program, defended it as an emergency step. But in a book the next year he wrote, "To have to destroy a growing crop is a shocking commentary on our civilization."` },
            { p: `In <span class="num">1935</span> two laws changed what Americans could expect from their government. The Wagner Act protected many workers' right to join a union and to strike. The <span class="kt">Social Security Act</span> set up pensions for old age.` }
          ]
        },
        {
          heading: "Who was left out",
          blocks: [
            { p: `The new pensions did not cover farm workers or people who worked in other people's homes. About two-thirds of Black workers had jobs of those two kinds, and so were shut out at first. The cotton payments went mainly to landowners. They were supposed to share the money with the <span class="kt">sharecroppers</span>, families who farmed someone else's land for part of the crop. Many did not, and many Black and white sharecropping families were pushed off the land.` },
            { p: `People could push back. The government prosecuted a poultry company in Brooklyn for breaking one of the new codes for industry. The company appealed, and in May <span class="num">1935</span> the Supreme Court struck down the codes. In January <span class="num">1936</span> it struck down the farm payments too, and the government had to write a new farm law. In November <span class="num">1936</span> voters judged the rest. Roosevelt won <span class="num">46</span> of the <span class="num">48</span> states. But the vote was not open to everyone: in much of the South, Black citizens were kept from voting by taxes, tests and threats.` },
            { p: `Did it work? It fed people, gave millions of them work and made banks safer. It did not end the Depression. About <span class="num">19</span> percent of workers were still without a regular job in <span class="num">1938</span>. (If you count the people on government work programs as employed, the figure is about <span class="num">12.5</span> percent.)` }
          ]
        },
        {
          heading: "Italy: one corporation for each industry",
          blocks: [
            { p: `Benito Mussolini's Fascists took power in <span class="num">1922</span>, seven years before the crash. <span class="kt">Fascism</span> put the nation and its leader above the rights of any person. By the end of <span class="num">1926</span> every other party was banned.` },
            { p: `The Fascists promised to end the fight between owners and workers. In <span class="num">1926</span> they banned strikes and independent unions. In place of the fight there would be <span class="kt">corporatism</span>: in each industry, owners and workers would sit in one body, called a corporation, with the state in charge. The word has nothing to do with a company such as a car maker. The government announced the idea in a Charter of Labor in <span class="num">1927</span>, and set up <span class="num">22</span> corporations in <span class="num">1934</span>.` },
            { p: `Read the charter closely and you can see who had less to fear. It called private business "the most effective" way to serve the nation, and said that the state would step in only when private business was "lacking or insufficient," or when "the political interests of the State" were at stake. Most owners had little to fear, and they went on running their companies. The government cut workers' pay in <span class="num">1927</span>, <span class="num">1930</span> and <span class="num">1934</span>. Prices were falling too, but workers had no union of their own to argue for them.` },
            { p: `The Depression did push the state further in. When Italy's biggest banks were close to failure, the government rescued them and created a state company, <span class="kt">IRI</span>, in January <span class="num">1933</span>. It took over the businesses that the banks had owned. By the late 1930s the state controlled about four-fifths of Italy's shipbuilding and nearly half of its steel. That was not the corporations' doing. It was a rescue.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that Mussolini "set up corporatism because of the Great Depression." The ban on strikes came in <span class="num">1926</span> and the charter in <span class="num">1927</span>. The Depression explains IRI. The other pieces answer an older trouble: strikes and factory takeovers in the years just after the war.` } }
          ]
        }
      ],
      useThis: {
        tool: `The same act can mean different things. <em>A government that sets pay and prices while courts, elections and unions survive can be stopped or changed when it hurts people. In Mussolini's Italy the courts still worked, but they could not stop him, voters could not replace him in a free election, and workers could not form their own unions.</em>`,
        limit: `Do not make the New Deal sound free of harm or force. It left many people out, and the people most often left out were also the ones kept from voting.`,
        comparison: `Compare <em>Britain's wartime government</em> in Topic <span class="num">7.3</span>. It also told factories what to make and limited strikes. It gave most of those powers back when the war ended.`
      },
      terms: [
        ["New Deal", "Franklin Roosevelt's program, from 1933, of government jobs, farm price supports, bank rules and pensions."],
        ["Social Security Act", "The 1935 law that set up old-age pensions in the United States. It left out farm and household workers at first."],
        ["Sharecropper", "A farmer who worked someone else's land and paid with part of the crop."],
        ["Fascism", "A form of government that puts the nation and its leader above the rights of any person and allows no other party."],
        ["Corporatism", "The Fascist plan to put the owners and workers of each industry in one body under the state."],
        ["IRI", "The state company Italy created in 1933 to take over the businesses that its biggest banks had owned."]
      ]
    },

    {
      id: 'crowds',
      num: '03',
      accent: 'rust',
      name: "Governments the Crowds Cheered",
      navLabel: "Brazil and Mexico",
      dates: "1930 to 1945 &nbsp;·&nbsp; Vargas and Cárdenas",
      thesis: `Getúlio Vargas and Lázaro Cárdenas were both popular, and both took charge of what their countries sold to the world. One of them made himself a dictator. The other went home when his term ended.`,
      parts: [
        {
          heading: "Brazil: burn it to save it",
          blocks: [
            { p: `In the late 1920s coffee earned Brazil about <span class="num">70</span> percent of the money it made from selling abroad. Governments in Brazil had been buying and storing extra coffee to keep the price up, off and on, since <span class="num">1906</span>. By <span class="num">1929</span> there was too much of it. In October, days before the crash in New York, the price began to collapse. In <span class="num">1930</span> Vargas took power in an armed revolt.` },
            { p: `His government had warehouses full of coffee that no one would buy. In June <span class="num">1931</span>, on the mudflats near the port of Santos, it began to burn it. By <span class="num">1944</span> about <span class="num">78</span> million sacks were gone, about as much as the whole world drank in three years. The idea was simple: less coffee for sale should mean a higher price. At first, most of the money to buy the coffee came from a new tax on coffee sold abroad. Later the government relied more on credit. Historians disagree about how much of that tax fell on the growers and how much on buyers abroad.` },
            { p: `Did it work? <em>Time</em> magazine wrote in <span class="num">1933</span> that the results "barely" let Brazil's leaders say that the price would have fallen further without it. The old price did not come back, and growers in Colombia and Central America sold more while Brazil burned. Historians of the economy still argue about a second effect: whether paying growers for coffee kept money moving inside Brazil and helped the country recover sooner.` }
          ]
        },
        {
          heading: "Vargas and the workers",
          blocks: [
            { p: `Brazil's city workers already had unions, and had held large strikes, which governments had usually met with police. Vargas offered them something different: labor laws, official unions and, on <span class="num">1</span> May <span class="num">1940</span>, a <span class="kt">minimum wage</span>. Many workers were grateful, and said so in huge rallies. But the unions needed the government's approval, and the government could remove their leaders. An assembly elected Vargas president in <span class="num">1934</span>. In November <span class="num">1937</span>, with an election less than two months away, he closed congress, banned political parties and ruled as a dictator until <span class="num">1945</span>. Strikes became illegal.` },
            { p: `Farm workers were left out of most of it. They were the people who picked the coffee.` }
          ]
        },
        {
          heading: "Mexico: an old promise",
          blocks: [
            { p: `Mexico's trouble was older than the Depression. A small number of owners held much of the best land, and foreign companies pumped almost all of the oil. The Constitution of <span class="num">1917</span>, written during the revolution (Topic <span class="num">7.1</span>), said that the nation could divide the great estates and that it owned what lay under the ground. For years not much of the promise was kept.` },
            { p: `Cárdenas, president from <span class="num">1934</span> to <span class="num">1940</span>, kept more of it than anyone before him. He gave out about <span class="num">44</span> million acres, far more than all the earlier presidents together. Most of it went to villages as <span class="kt">ejidos</span>, land that a community held together.` },
            { p: `The oil came to a head in <span class="num">1938</span>. Workers had gone on strike for better pay, a labor board had ordered a raise, and in early March the Supreme Court told the companies to obey. They refused. On the evening of <span class="num">18</span> March Cárdenas announced on the radio that the nation was taking over their property. This is <span class="kt">nationalization</span>. The largest company was British and Dutch, and American companies came second. Crowds filled the center of Mexico City to support him, and in April women lined up to give jewelry, and even chickens, to help pay the bill. The gifts showed support. They did not pay the debt. One American company settled on its own in <span class="num">1940</span>. Mexico paid the others about $<span class="num">29</span> million under an agreement of <span class="num">1942</span>, and the British one about $<span class="num">130</span> million under an agreement of <span class="num">1947</span>.` },
            { note: { kind: 'howknow', label: 'How we know: reading a speech made to win support', html: `In his radio address Cárdenas asked, "In how many of the villages bordering on the oil fields is there a hospital, or school or social center, or a sanitary water supply ...?" He wanted listeners to ask how much of the oil money had ever reached the villages near the wells. Is it evidence that no village had a hospital? No. It is a question in a speech meant to win support, on the night he needed it most. It is strong evidence of how he wanted Mexicans to see the companies. To find out about the villages themselves, a historian would look for records made by people who were not trying to win that argument: health reports, company accounts, letters from workers.` } }
          ]
        }
      ],
      useThis: {
        tool: `Popular is not the same as free. <em>A leader can give people something real, win their honest support, and still take away their power to say no. Ask for both halves: what did people gain, and what could they no longer do?</em>`,
        limit: `Mexico was not a model democracy. Cárdenas brought the workers' and farmers' groups into the ruling party, and that party won every presidential election until <span class="num">2000</span>. What sets him apart from Vargas is that he obeyed the rule that a president serves one term.`,
        comparison: `Compare the <em>export economies</em> of Topic <span class="num">6.4</span>, such as guano and rubber. Coffee and oil tied Brazil and Mexico to buyers far away in the same way. In the 1930s Brazil and Mexico tried to take some of that control back.`
      },
      terms: [
        ["Minimum wage", "The lowest pay an employer is allowed by law to give."],
        ["Ejido", "Land in Mexico held by a village community and not by a single owner."],
        ["Nationalization", "When a government takes over a business or resource and runs it for the nation."],
        ["Expropriation", "The legal act of taking private property for public use, normally with payment to the owner."]
      ]
    },

    {
      id: 'soviet',
      num: '04',
      accent: 'oxide',
      name: "The Government That Ran Nearly Everything",
      navLabel: "The Soviet plans",
      dates: "1928 to 1941 &nbsp;·&nbsp; Five-Year Plans, collectivization, famine",
      thesis: `The Soviet government did not just steer its economy. It ran nearly all of it. The first plan began a year before the crash, so it was not an answer to the Depression. It built an industrial country very fast, and it took the cost out of the lives of the people in the villages.`,
      parts: [
        {
          heading: "What the leaders were afraid of",
          blocks: [
            { p: `In <span class="num">1928</span> the Soviet Union was a poor country, and most of its people were farmers. It was the only large state with a Communist government, among richer countries that wanted Communism to fail. In the First World War Russia had been beaten by Germany, which had far better factories, and foreign troops had landed on Russian soil in the civil war that followed. In the winter of <span class="num">1927</span> to <span class="num">1928</span> the cities had run short of grain, because peasants would not sell at the low price the state offered.` },
            { p: `Joseph Stalin's answer was speed. In November <span class="num">1928</span> he told the Communist Party's leaders that the country had to catch up with the richest countries. "Either we do this," he said, "or we shall be forced to the wall." Some party leaders thought he was moving too fast and squeezing the peasants too hard. Within about two years they had lost the argument and their positions.` }
          ]
        },
        {
          heading: "The Five-Year Plans",
          blocks: [
            { p: `The first <span class="kt">Five-Year Plan</span> was counted from <span class="num">1</span> October <span class="num">1928</span> and approved in April <span class="num">1929</span>, both before the crash. In a <span class="kt">command economy</span> the government decides what is made, how much, and at what price. Planners in Moscow gave each industry a target, and almost everything went into heavy industry: steel, coal, electric power and machines. New cities grew up around new mills. At Magnitogorsk, beyond the Ural Mountains, an American named John Scott came to work as a welder in <span class="num">1932</span> and later wrote a book about the city. Early in <span class="num">1932</span>, he reported, nearly all the workers were living in tents or temporary barracks.` },
            { p: `The growth was real. By official figures, steel rose from about <span class="num">4</span> million tons in <span class="num">1928</span> to nearly <span class="num">18</span> million in <span class="num">1937</span>. Be careful with the official figures, because managers were afraid to report bad news, and many targets were missed. In <span class="num">1931</span>, with the capitalist world out of work, a Soviet trade office in New York said that more than <span class="num">100,000</span> people had applied to come. In January <span class="num">1933</span> Stalin boasted that unemployment had been abolished two years earlier. Some people did gain. The government sent tens of thousands of workers and Party members to college, and many of them became engineers and managers.` },
            { p: `Life in the cities was hard. Bread was rationed until <span class="num">1935</span>, housing was crowded, and workers' real pay, meaning what it could buy, fell. For a time the government even took away the shared day of rest. Workers were put on different shifts of a five-day week so that the machines never stopped, and a husband and wife could have different days off. A letter printed in the newspaper <i>Pravda</i> complained, "It is no holiday if you have to have it alone."` }
          ]
        },
        {
          heading: "What it cost the villages",
          blocks: [
            { p: `New cities needed food, and foreign machines had to be paid for with something the world would buy. The answer to both was grain. So the government changed who controlled the land. <span class="kt">Collectivization</span> forced peasants to give up their own fields and animals and join large farms controlled by the state. In <span class="num">1929</span> about <span class="num">4</span> percent of peasant households were on collective farms. By <span class="num">1936</span> it was more than <span class="num">90</span> percent. Most families were left a small plot and a few animals of their own.` },
            { p: `Peasants fought it. Many killed their animals so that they would not have to hand them over. Those who resisted, or who were simply called <span class="kt">kulaks</span>, supposedly rich peasants, were arrested. About <span class="num">1.8</span> million people were deported to empty, distant regions in <span class="num">1930</span> and <span class="num">1931</span>.` },
            { p: `Then the state took too much grain, and kept taking it. Groups of activists searched houses and poked the floors and walls with metal rods. A law of <span class="num">7</span> August <span class="num">1932</span> said that a person who took grain from a collective farm could be shot. In January <span class="num">1933</span> the government ordered that peasants be stopped from leaving Ukraine and the nearby Kuban region to look for food. Some grain was still sold abroad. In the early 1930s at least <span class="num">5</span> million people died of hunger and the diseases that came with it, worst of all in Ukraine, where about <span class="num">3.9</span> million died, and Kazakhstan, where about <span class="num">1.5</span> million died.` },
            { p: `Kazakhstan's famine had its own path. Most Kazakhs lived by moving with their herds across dry grassland. The state took animals and grain from them and forced them to settle on collective farms, where there was not enough feed for the animals. About nine in ten of the animals were lost. For a herding family, the herd was the food.` },
            { p: `The government's policies caused this famine. In Ukraine it is remembered as the <span class="kt">Holodomor</span>, "death by hunger." Whether it was also meant to destroy the Ukrainians as a people is a question for Topic <span class="num">7.8</span>. It is asked about the reason. It is not a question about whether these people died, or about who took the grain.` },
            { p: `The plans used prisoners too. More than <span class="num">100,000</span> of them dug a canal to the White Sea between <span class="num">1931</span> and <span class="num">1933</span>, mostly by hand. Thousands died there.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that the Five-Year Plans "worked" or "failed." Either word hides half of the story. They built heavy industry faster than most people thought possible, and they did it by taking food by force from people who then starved. Write both, and say who decided. The people who paid were never asked.` } }
          ]
        }
      ],
      useThis: {
        tool: `One policy paid for the other. <em>The factories and the famine belong in the same sentence. Follow the grain: who grew it, who took it, and what it was used for. Then say what was left for the people who grew it.</em>`,
        limit: `The famine was not the price of planning in general. Other governments planned parts of their economies without starving anyone. What made this one so deadly was a plan with no limit and a country where no one could safely object.`,
        comparison: `Compare <em>industrialization in Britain</em> (Unit <span class="num">5</span>). There it took several generations, and most of the money came from private owners. The Soviet government tried to do it in about ten years, and used force in place of time.`
      },
      terms: [
        ["Five-Year Plan", "The Soviet system of targets for the whole economy, set by the government. The first began on 1 October 1928."],
        ["Command economy", "An economy in which the government decides what is made, how much, and at what price."],
        ["Collectivization", "Forcing peasants to give up their own land and animals and join large farms controlled by the state."],
        ["Kulak", "The word the Soviet government used for a \"rich\" peasant. It was used against many people who were not rich."],
        ["Holodomor", "The Ukrainian name for the famine of 1932 and 1933, meaning death by hunger."]
      ]
    }
  ],

  closing: {
    heading: 'Building an Explanation',
    navLabel: 'Building an explanation',
    intro: `Four short cards on the parts of a good answer. Each one tells you what to look for and leaves the last step to you.`,
    pairs: [
      {
        category: "Cause",
        title: "Use both halves of the cause",
        body: `A weak explanation starts in <span class="num">1929</span>. A strong one has two parts, because the Key Concept names two: the First World War and the Great Depression. Section <span class="num">01</span> gives you evidence for each. For the war, look for what governments learned to do. For the Depression, look for what broke. Then write the sentence that joins them. Which one explains how governments could act, and which one explains when they did?`
      },
      {
        category: "Similarity",
        title: "A similarity has to be true of both sides",
        body: `"Both governments helped people" is too loose to test. Name one thing that both governments did, and a detail from each. Here is one from the First World War: Britain and the United States both put the government in charge of the railways. That is a similarity a reader can check. Now find one for your two governments in the 1930s.`
      },
      {
        category: "Difference",
        title: "Ask the same question of both governments",
        body: `A difference is only useful if you ask both governments the same question. "The United States had elections and the Soviet Union had steel" compares nothing. Pick one question from your chart, such as who could say no, and answer it for both. Use an event as evidence, such as a court ruling, a ban or an election, and give its date.`
      },
      {
        category: "Reason",
        title: "The part most answers leave out",
        body: `A comparison is not finished until it says why the two governments were different. Look at what each country was like before its government took charge. Did it have courts and elections that worked? What had gone wrong first? What did it sell to the rest of the world? Then test your reason: if it were taken away, would the difference still be there?`
      }
    ]
  }
};
