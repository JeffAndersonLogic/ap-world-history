'use strict';

/**
 * Topic 8.1, Setting the Stage for the Cold War and Decolonization: the deep reading.
 *
 * Rewritten 2026-12-29 from docs/TOPIC-8-1-STORY-DRAFT.md, for the topic rebuild. The
 * older chapter told most of Topics 8.2, 8.3, 8.5 and 8.6 (rival systems, alliances,
 * partition, non-alignment) and called the loss of empire an effect of money alone.
 * The CED's job here is context: hopes for self-government (KC-6.2.II) and a shift in
 * the balance of power (KC-6.2.IV.C.i). This chapter follows one sentence of the
 * Atlantic Charter through both.
 *
 * What it adds to the First & 10: what the list of 1919 asked for, how readers in
 * Africa answered Churchill, Britain's account book, a factory that moved, where the
 * word superpower came from, what Manchester asked for, and what the notes of
 * February 1947 say.
 */

module.exports = {
  topicKey: 't8-1',
  slug: 'topic-8-1-cold-war-stage',
  sourceFile: 'deep-reading-topic-8-1-cold-war-stage.html',
  lessonFile: 'lesson-8-1-cold-war-stage.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 8.1: Who Was the Sentence For?',
  eyebrow: 'Topic 8.1 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'Who Was the Sentence <em>For?</em>',
  deck: `In August <span class="num">1941</span> two leaders on a warship agreed on a sentence about "the right of all peoples to choose the form of government under which they will live." This chapter follows that sentence around the world, and follows the money and the power that decided what it would mean.`,
  meta: ['Six sections', 'Hanoi, London, Lagos, the Urals, Manchester, Washington', 'Read alongside the First & 10'],
  footerNote: 'Topic 8.1 &nbsp;·&nbsp; Who Was the Sentence For? &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `Each section takes one part of the story further than the First & <span class="num">10</span> could. You do not have to read all six. Keep asking two questions as you go: Who is getting stronger here? Who thinks the promise is for them?`,
    steps: [
      `<b>01 The list and the declaration:</b> the same man writes twice, in <span class="num">1919</span> and in <span class="num">1945</span>.`,
      `<b>02 One sentence, many readers:</b> the Atlantic Charter, and the argument over whom it covered.`,
      `<b>03 Britain's account book:</b> what it cost to win.`,
      `<b>04 Two winners, two wars:</b> the United States and the Soviet Union.`,
      `<b>05 A hall in Manchester:</b> what people in the colonies asked for in October <span class="num">1945</span>.`,
      `<b>06 Two notes on a Friday:</b> Washington, February <span class="num">1947</span>.`,
      `<b>Then the closing section</b>, which shows how to turn a list of facts into context.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'list',
      num: '01',
      accent: 'gold',
      name: 'The List and the Declaration',
      navLabel: 'The list',
      dates: '1919 and 1945 &nbsp;·&nbsp; Paris and Hanoi',
      thesis: `In <span class="num">1919</span> he asked. In <span class="num">1945</span> he announced. The distance between those two verbs is a large part of this topic.`,
      parts: [
        {
          heading: 'Eight requests',
          blocks: [
            { p: `In June <span class="num">1919</span> the winners of the First World War were in Paris, deciding what the peace would look like. A list arrived, dated <span class="num">18</span> June. It was signed Nguyen Ai Quoc, a name that means something like "Nguyen who loves his country." The man who sent it came from Vietnam, which France ruled as part of French Indochina. He had worked on it with other Vietnamese living in Paris. Later he would be known as Ho Chi Minh.` },
            { p: `The list is surprisingly polite. The writers say that they are waiting for the world to recognize "the sacred right of all peoples to decide their own destiny." That idea is called <span class="kt">self-determination</span>. While they wait, they offer eight "humble claims." The list asks for freedom for political prisoners. It asks for the same protection in court that Europeans had. It asks for freedom of the press and of speech, for schools, and for government by laws and not by orders. It asks for an elected Vietnamese delegation that could tell the French parliament what people there needed.` },
            { p: `Look at what is not there. The list does not ask for independence. It asks France to live up to its own ideas. The conference never officially answered it.` }
          ]
        },
        {
          heading: 'What the years between did',
          blocks: [
            { p: `He was not alone in being let down. After the war Britain and France took over lands that had belonged to the defeated empires, and called them <span class="kt">mandates</span> (Topic <span class="num">7.5</span>). In India, in Egypt, in China and in Korea people protested in <span class="num">1919</span>. The hope for self-government did not end when the conference did. It had to find new ways to work: strikes, boycotts, parties, newspapers and, for some people, revolution. Nguyen Ai Quoc became a Communist in <span class="num">1920</span>.` },
            { p: `In March <span class="num">1945</span> Japan, which had kept soldiers in Vietnam for years but left the French officials in place, pushed the French out. In August Japan itself surrendered. On <span class="num">19</span> August Ho Chi Minh's movement, the Viet Minh, took control in Hanoi. The Japanese soldiers still there did not stop it, and Allied soldiers had not yet arrived in force.` }
          ]
        },
        {
          heading: 'A declaration that quotes',
          blocks: [
            { p: `On <span class="num">2</span> September he read a <span class="kt">declaration of independence</span> to a huge crowd. It opens with words from the American declaration of <span class="num">1776</span> and then from the French Declaration of the Rights of Man, first written in <span class="num">1789</span>. "Those are undeniable truths," it says. "Nevertheless, for more than eighty years, the French imperialists, abusing the standard of Liberty, Equality, and Fraternity, have violated our Fatherland and oppressed our fellow-citizens."` },
            { p: `The move is the same as in <span class="num">1919</span>: he takes his rulers' own words and holds them up. The ending is different. "... we break off all relations of a colonial character with France ..." There is nothing in that sentence for a conference to answer.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that the Second World War gave people in the colonies the idea of freedom. The list of <span class="num">1919</span> shows that the idea was already there. The war changed how strong the empires were and how long people were ready to wait.` } }
          ]
        }
      ],
      useThis: {
        tool: `One person, two documents. The list of <span class="num">1919</span> and the declaration of <span class="num">1945</span> come from the same man, <span class="num">26</span> years apart. Lay them side by side. What is in both? What is only in the second? One pair can give you a continuity and a change.`,
        limit: `One man's path does not stand for everyone. Many people in the colonies never became Communists, and many wanted equal rights inside an empire before they wanted to leave it.`,
        comparison: `Compare the Indian National Congress, which also moved from asking for a larger share in government to demanding full independence (Topic <span class="num">7.5</span>), by a different road.`
      },
      terms: [
        ['Self-determination', 'The idea that a people should choose its own government.'],
        ['Mandate', 'A land taken from a defeated empire after World War I and ruled by a winner, in the name of the League of Nations.'],
        ['Declaration of independence', 'A public statement that a country no longer accepts a ruler from outside.']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'sentence',
      num: '02',
      accent: 'rust',
      name: 'One Sentence, Many Readers',
      navLabel: 'The Charter',
      dates: '1941 to 1945 &nbsp;·&nbsp; Newfoundland, London, Lagos, Bloemfontein',
      thesis: `A promise belongs to the people who hear it as much as to the people who make it.`,
      parts: [
        {
          heading: 'A promise in wartime',
          blocks: [
            { p: `In August <span class="num">1941</span> Britain had been at war for almost two years, and the United States was still at peace. Franklin Roosevelt and Winston Churchill met on warships off Newfoundland. What they agreed became known as the <span class="kt">Atlantic Charter</span>. It was not a treaty. It was a list of "common principles," and it helped to answer a simple question: what would all this fighting be for?` },
            { p: `The third point says that the two countries "respect the right of all peoples to choose the form of government under which they will live; and they wish to see sovereign rights and self government restored to those who have been forcibly deprived of them." Two words pull against each other. "All" opens the promise to everyone. "Restored" points at countries that had just lost their freedom, such as Poland, Norway and France.` }
          ]
        },
        {
          heading: 'Two leaders, two readings',
          blocks: [
            { p: `People asked at once whether "all peoples" meant the British Empire. On <span class="num">9</span> September Churchill answered in Parliament. "At the Atlantic meeting, we had in mind, primarily, the restoration of the sovereignty, self-government and national life of the States and nations of Europe now under the Nazi yoke ..." Self-government in the British Empire, he said, was "quite a separate problem."` },
            { p: `The next year he was even plainer: "I have not become the King's First Minister in order to preside over the liquidation of the British Empire." <span class="kt">Liquidation</span> is a word from business. It means closing something down and selling what is left.` },
            { p: `The other leader who had agreed on the Charter did not read it that way. On <span class="num">23</span> February <span class="num">1942</span> Roosevelt told Americans on the radio that it applied "not only to the parts of the world that border the Atlantic but to the whole world." Two men had put their names to one sentence, and they did not agree about whom it covered.` }
          ]
        },
        {
          heading: 'Africa answers',
          blocks: [
            { p: `In <span class="num">1943</span> the Nigerian newspaper editor Nnamdi Azikiwe went to London with a group of West African journalists. He brought a paper with a pointed title: "The Atlantic Charter and British West Africa." It treated the promise as real and worked out a timetable. British West Africa should be governing itself within about fifteen years. The government gave no immediate answer.` },
            { p: `In December of the same year the African National Congress in South Africa adopted a longer document, <em>Africans' Claims</em>. It took the Charter point by point. "We believe that the acid test of this third article of the charter is its application to the African continent," it says. An <span class="kt">acid test</span> is a test that shows whether something is real, as acid was once used to tell gold from cheaper metal.` },
            { p: `Then the sentence came back in a new place. In February <span class="num">1945</span> Churchill, Roosevelt and Joseph Stalin met at Yalta. They promised that the peoples of freed Europe would choose their own governments, and they said where the idea came from: "This is a principle of the Atlantic Charter." You will meet that promise again. In much of Eastern Europe it was not kept.` }
          ]
        }
      ],
      useThis: {
        tool: `Audience. Compare how Churchill read the sentence with how Roosevelt read it, and then with how the ANC did. Say whom each one thought it covered. The gap between those answers is your evidence.`,
        limit: `Azikiwe and the ANC were educated leaders who wrote in English. Their documents show what organized groups were saying in <span class="num">1943</span>. They do not show what most farmers or workers thought about the Charter, or whether they had heard of it.`,
        comparison: `Compare the Fourteen Points of <span class="num">1918</span>. Woodrow Wilson also spoke of the rights of peoples, and people far outside Europe also decided that he must mean them.`
      },
      terms: [
        ['Atlantic Charter', 'A list of eight goals for the world after the war, agreed by Roosevelt and Churchill in August 1941.'],
        ['Liquidation', 'Closing something down and selling off what is left.'],
        ['Acid test', 'A test that shows whether something is real.']
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'accounts',
      num: '03',
      accent: 'gold',
      name: "Britain's Account Book",
      navLabel: 'The money',
      dates: '1939 to 1947 &nbsp;·&nbsp; London, Delhi, Washington',
      thesis: `Britain won the war and could no longer pay for the kind of power it had before it.`,
      parts: [
        {
          heading: 'The empire at war',
          blocks: [
            { p: `In September <span class="num">1939</span> Britain declared war for India without asking Indian leaders. About <span class="num">2.5</span> million men served in the Indian Army before the war ended. All of them had volunteered, some out of belief and many because the army paid. They fought in North Africa, in Italy and in Burma.` },
            { p: `In February <span class="num">1942</span> a large British, Indian and Australian force surrendered to a smaller Japanese one at Singapore. Britain had told people for years that Singapore was a fortress. Tens of thousands of soldiers became prisoners. For people who had been taught that European power could not be broken, it was hard to forget.` }
          ]
        },
        {
          heading: 'Who owed whom',
          blocks: [
            { p: `Now open the account book. Through <span class="kt">Lend-Lease</span> the United States had sent its allies food, trucks and weapons without asking for payment during the war. In August <span class="num">1945</span>, days after Japan gave up, it stopped. The economist John Maynard Keynes had been warning for months of a "financial Dunkirk." At Dunkirk, in <span class="num">1940</span>, the British army had only just escaped.` },
            { p: `Keynes went to Washington to ask for a gift, or at least a loan with no interest. He came back with a loan of <span class="num">$3.75</span> billion, to be paid back over fifty years, with interest. Britain made the last payment in December <span class="num">2006</span>.` },
            { p: `The other line in the book is stranger. During the war Britain had bought huge amounts of goods and services in India and promised to pay later. By the end it owed India more than a billion pounds. The ruler was in debt to the ruled.` }
          ]
        },
        {
          heading: 'Bread and coal',
          blocks: [
            { p: `In July <span class="num">1946</span> the government began to <span class="kt">ration</span> bread, which it had not done at any time during the war. In February <span class="num">1947</span>, in a bitter winter, it ran short of coal and cut off electricity to factories across much of England. At the same time it was paying for soldiers and officials in Germany, Greece, Palestine, India and many other places.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that the empires ended because the war had made them poor. Being short of money made it harder to stay. It did not make anyone leave by itself. France was poorer than Britain in <span class="num">1945</span>, and it fought to keep Vietnam. People in the colonies who organized, struck and refused made staying cost more.` } }
          ]
        }
      ],
      useThis: {
        tool: `Winning is not the same as gaining. Pair Britain's place at the table in <span class="num">1945</span> with one line from its account book, and explain how the second limits the first.`,
        limit: `Britain was still a rich country compared with most of the world, and still a strong one. "Weaker" means weaker than it had been, and weaker than the two superpowers.`,
        comparison: `Compare the Ottoman Empire after the First World War (Topic <span class="num">7.1</span>). It lost its lands because it was beaten. Britain began to leave lands that it had just helped to defend.`
      },
      terms: [
        ['Lend-Lease', 'The American program that supplied allies with goods and weapons during the war.'],
        ['Ration', 'To limit how much of something each person may buy.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'winners',
      num: '04',
      accent: 'rust',
      name: 'Two Winners, Two Wars',
      navLabel: 'Two winners',
      dates: '1941 to 1949 &nbsp;·&nbsp; The United States and the Soviet Union',
      thesis: `Both came out as superpowers. One had grown rich. The other had been torn apart and had built an enormous army and arms industry anyway.`,
      parts: [
        {
          heading: 'The war that built an economy',
          blocks: [
            { p: `The United States lost more than <span class="num">400,000</span> people in the war. Its mainland cities escaped the heavy bombing that ruined cities across Europe and Asia, and its factories ran day and night. By the estimate of the economic historian Mark Harrison, its economy was about <span class="num">70</span> percent larger in <span class="num">1945</span> than in <span class="num">1939</span>. In <span class="num">1945</span> it was bigger than those of Britain, France, Italy, Austria, Germany, Japan and the Soviet Union added together.` },
            { p: `War money also bought science. In <span class="num">1940</span> Britain, short of factories, gave the Americans the secret of a new part that made <span class="kt">radar</span> smaller and sharper. American companies could make it in huge numbers. Penicillin, which British scientists had turned into a medicine, went the same way. American production in <span class="num">1945</span> was more than <span class="num">300</span> times what it had been in <span class="num">1943</span>. The American army paid for an early electronic computer, ENIAC, which was finished at the end of <span class="num">1945</span>. And scientists from the United States, Britain and Canada, with refugees from Germany, Italy, Hungary and other parts of Europe, built the atomic bomb.` },
            { p: `Notice how often an idea began in one place and was turned into power in another. That is part of what an economic lead means.` }
          ]
        },
        {
          heading: 'The factory that moved',
          blocks: [
            { p: `The Soviet war was different in every way. Germany invaded in June <span class="num">1941</span>. About <span class="num">27</span> million Soviet people died, soldiers and civilians. As the German army came closer, the government had whole factories taken apart, put on trains and sent east. By the end of <span class="num">1941</span> more than <span class="num">1,500</span> factories, most of them large, had been moved.` },
            { p: `One of them made tanks in Kharkov, in Ukraine. In September <span class="num">1941</span> it was ordered to move to Nizhny Tagil, in the Ural Mountains. By the end of December it was turning out tanks again. After the war many of the new factories stayed in the east. Harrison's figures say that the Soviet economy as a whole was no bigger in <span class="num">1945</span> than in <span class="num">1939</span>. What had grown was the part that made weapons.` },
            { p: `In <span class="num">1949</span>, four years after the American bombs fell on Hiroshima and Nagasaki, the Soviet Union tested an atomic bomb of its own. Its program had begun during the war.` }
          ]
        },
        {
          heading: 'A new word',
          blocks: [
            { p: `In <span class="num">1944</span> an American scholar, William T. R. Fox, published a book called <em>The Super-Powers</em>. He needed a word for countries that were a step above the old great powers, and he counted three: the United States, the Soviet Union and Britain. The word <span class="kt">superpower</span> stayed. Within a few years Britain had dropped off the list.` },
            { p: `That is a good way to see a shift in the <span class="kt">balance of power</span>. A country does not have to lose a war to fall behind. It is enough for others to rise a great deal faster.` }
          ]
        }
      ],
      useThis: {
        tool: `Pair one gain with what it let a country do. "The Soviet Union moved factories east" is a fact. It becomes an explanation when you add what the move let the country do next. Try to finish that sentence, and then do the same with another gain.`,
        limit: `Size of the economy does not explain the Soviet Union. If you use only Harrison's totals you will not be able to say why it was a superpower. Add the army, the arms industry and where its soldiers stood in <span class="num">1945</span>.`,
        comparison: `Compare Japan and Germany, which were great powers in <span class="num">1939</span>. In <span class="num">1945</span> both were occupied, and neither had an army of its own.`
      },
      terms: [
        ['Radar', 'A way of finding ships and planes by bouncing radio waves off them.'],
        ['Superpower', 'A country far stronger than the ordinary great powers.'],
        ['Balance of power', 'The way strength is shared out among countries.']
      ]
    },

    // ── 05 ────────────────────────────────────────────────────────────────────
    {
      id: 'manchester',
      num: '05',
      accent: 'gold',
      name: 'A Hall in Manchester',
      navLabel: 'Manchester',
      dates: '15 to 21 October 1945 &nbsp;·&nbsp; Manchester, England',
      thesis: `Six weeks after the war ended, people from across the British Empire met inside Britain and told it that they were done waiting.`,
      parts: [
        {
          heading: 'Who came',
          blocks: [
            { p: `The meeting was called the Fifth Pan-African Congress. <span class="kt">Pan-African</span> means joining together people of African descent everywhere. Earlier congresses had met since <span class="num">1919</span>, mostly small ones in European capitals and in New York. The American scholar W. E. B. Du Bois had led them. He was there in Manchester too, <span class="num">77</span> years old.` },
            { p: `This time more of the people in the hall came from the colonies themselves, and many spoke for workers. Trade unions had sent delegates. Two of the people in the hall would later lead their countries to independence: Kwame Nkrumah, from the Gold Coast (now Ghana), and Jomo Kenyatta, from Kenya. You will meet Nkrumah again in Topic <span class="num">8.5</span>.` }
          ]
        },
        {
          heading: 'What they said',
          blocks: [
            { p: `Two short statements came out of the meeting. One speaks to the rulers. "We are determined to be free," it says. "We want education. We want the right to earn a decent living ..." It says that the delegates believe in peace. It also says that if the Western world still means to rule by force, Africans "as a last resort, may have to appeal to force in the effort to achieve Freedom, even if force destroys them and the world."` },
            { p: `The other speaks to people in the colonies. "We affirm the right of all Colonial peoples to control their own destiny," it says. It tells workers that their weapons are "the Strike and the Boycott." A <span class="kt">boycott</span> is refusing to buy from someone or work with them until they change. This is <span class="kt">anti-imperialist</span> writing: it does not ask for a kinder empire. It asks for none.` }
          ]
        },
        {
          heading: 'What came next, and what did not',
          blocks: [
            { p: `No colony became free because of a meeting. In Africa, change came slowly: in <span class="num">1950</span> only Ethiopia, Liberia, Egypt and South Africa were independent, and in South Africa a white minority ruled.` },
            { p: `Asia moved first. The Philippines became independent of the United States in <span class="num">1946</span>. India and Pakistan followed in <span class="num">1947</span>, and Burma and Ceylon in <span class="num">1948</span>. Indonesia had declared its independence in <span class="num">1945</span>. The Dutch fought for four years to come back, and gave up in <span class="num">1949</span>. In Vietnam the French were still fighting. The breaking up of empires into independent states is called <span class="kt">decolonization</span>, and Topics <span class="num">8.5</span> and <span class="num">8.6</span> tell how it happened.` },
            { note: { kind: 'howknow', label: 'How we know: a record made by the organizers', html: `Most of what we have from Manchester was collected by George Padmore, one of its organizers, who published it in <span class="num">1947</span>. That makes it an excellent source for what the organizers wanted the world to hear. It is a weaker source for how many people came, or for who disagreed. Other accounts give much smaller numbers than Padmore does.` } }
          ]
        }
      ],
      useThis: {
        tool: `Change in tone. Put "the following humble claims" (<span class="num">1919</span>) beside "We are determined to be free" (<span class="num">1945</span>). What does each one tell you about who has the power to decide? Two short quotations can carry a paragraph on change over time.`,
        limit: `A statement shows what people demanded, not what they had the power to get. Use it with something that happened, such as a new state or a strike.`,
        comparison: `Compare the Indian National Congress of <span class="num">1885</span> to <span class="num">1945</span>: another organization that began with educated leaders and grew stronger when workers and farmers joined it.`
      },
      terms: [
        ['Pan-African', 'Joining together people of African descent everywhere.'],
        ['Anti-imperialist', 'Against the rule of one people over another.'],
        ['Boycott', 'Refusing to buy from or work with someone until they change.'],
        ['Decolonization', 'The breaking up of empires into independent states.']
      ]
    },

    // ── 06 ────────────────────────────────────────────────────────────────────
    {
      id: 'notes',
      num: '06',
      accent: 'rust',
      name: 'Two Notes on a Friday',
      navLabel: 'Two notes',
      dates: '20 February to 12 March 1947 &nbsp;·&nbsp; London and Washington',
      thesis: `In about three weeks Britain named a date for leaving India, told Washington that it could no longer pay for Greece or lend more to Turkey, and heard an American president ask Congress to take on the job.`,
      parts: [
        {
          heading: 'Thursday: India',
          blocks: [
            { p: `On Thursday <span class="num">20</span> February <span class="num">1947</span> the British government made a statement in Parliament. It had the "definite intention" of handing over power "into responsible Indian hands by a date not later than June, <span class="num">1948</span>." The Labour Party had promised to move India toward self-government when it won the election of <span class="num">1945</span>. Now there was a date. In fact power was handed over sooner, in August <span class="num">1947</span>, to two new states.` }
          ]
        },
        {
          heading: 'Friday: Greece and Turkey',
          blocks: [
            { p: `On Friday <span class="num">21</span> February a British diplomat in Washington, Herbert Sichel, brought two typed notes to the State Department. The formal copies would go to the Secretary of State on Monday. One was about Greece and one was about Turkey.` },
            { p: `The first sentence of the Greek note says that Greece and Turkey "should not be allowed to fall under Soviet influence." Then come the numbers. Britain had given or promised <span class="num">£40</span> million up to <span class="num">31</span> March <span class="num">1947</span>. After that, "in view of their own situation," the British found it "impossible to grant further financial assistance to Greece." The note trusts that the United States "may find it possible" to help. The second note says that Britain could offer Turkey no further credits, and asks how Turkey's army might be paid for. Britain still offered Greece some equipment and Turkey some advisers. What it could no longer do was pay.` },
            { p: `Read the first note again as a historian. It is a note about Greece. It is also a note about Britain, which had been the leading power in the eastern Mediterranean for generations and was now asking someone else to do the job.` }
          ]
        },
        {
          heading: 'Three weeks later',
          blocks: [
            { p: `On <span class="num">12</span> March President Truman asked Congress for the money. The aid became law in May. He explained that Britain was "reducing or liquidating its commitments in several parts of the world, including Greece." There is Churchill's word again. What else Truman said that day, and what the Soviet Union answered, belongs to Topics <span class="num">8.2</span> and <span class="num">8.3</span>.` },
            { p: `The two superpowers had not been close friends before the war. The United States did not even recognize the Soviet government until <span class="num">1933</span>. They became partners because they had the same enemy. By <span class="num">1947</span> the enemy was gone, the old great powers were weak, and in many parts of the world it was not clear who would be in charge. If the two of them disagreed, how far could the quarrel spread?` },
            { note: { kind: 'howknow', label: 'How we know: a note written to get something', html: `The British wanted the Americans to say yes. So the note puts the Soviet Union in its first sentence and Britain's own troubles near the end. The State Department's own historians now write that Stalin had deliberately kept from helping the Greek Communists. The note is strong evidence of what Britain wanted Washington to believe, and weaker evidence of what the Soviet Union was really doing in Greece.` } }
          ]
        }
      ],
      useThis: {
        tool: `One week as a hinge. Two decisions, a day apart, show one power stepping back in two places. Then a speech shows another power offering to step in.`,
        limit: `A neat date can hide a slow change. Britain had been losing ground for years before that Friday, and it kept a large empire for years after it.`,
        comparison: `Compare <span class="num">1898</span>, when the United States took the Philippines and Puerto Rico from Spain. That was also a moment when a rising power moved into the space an older one was leaving, though in <span class="num">1898</span> it did so by war.`
      },
      terms: [
        ['Yalta Conference', 'The meeting of Churchill, Roosevelt and Stalin in February 1945 that planned for the end of the war.'],
        ['Cold War', 'The long struggle between the United States and the Soviet Union that began soon after 1945.']
      ]
    }
  ],

  closing: {
    heading: 'Turning a List Into Context',
    navLabel: 'Building context',
    intro: `Four short cards on the parts of a good piece of context. Each one tells you what to look for and leaves the last step to you.`,
    pairs: [
      {
        category: 'Before',
        title: 'What was already going on?',
        body: `Look for something that had started well before the event and was still moving: a hope, an argument, a habit of rule. Give it a date. "People wanted freedom" floats. "In <span class="num">1919</span> a Vietnamese group sent the peace conference eight requests" stands on the ground.`
      },
      {
        category: 'Change',
        title: 'What had just changed?',
        body: `Look for what was true in <span class="num">1945</span> that had not been true in <span class="num">1939</span>. Ask who had more power, who had less, and how you can tell. A number from this chapter can help, if you say whose estimate it is.`
      },
      {
        category: 'Connection',
        title: 'So what?',
        body: `This is the step that most answers leave out. Do not stop when you have named two things that were also happening. Finish the sentence: "This mattered because ..." If you could swap your event for a different one and the sentence would still work, it is not yet context for your event.`
      },
      {
        category: 'Limit',
        title: 'What does the context not explain?',
        body: `Context makes some things possible or likely. It does not decide them. Leaders still made choices, and so did crowds. A strong answer can say what the bigger picture explains and what it leaves open.`
      }
    ]
  }
};
