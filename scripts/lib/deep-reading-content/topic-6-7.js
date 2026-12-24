'use strict';

/**
 * Topic 6.7, Effects of Migration: the deep reading.
 *
 * Rewritten 2026-12-15 in the 6.7 build, from the story in
 * docs/TOPIC-6-7-STORY-DRAFT.md ("Both Ends of the Journey"), which was built
 * from the CED (scripts/lib/ced-source/unit-6.js, p. 123). The chapter it
 * replaces ran past 1900 into the plural societies of the twentieth century and
 * leaned on examples the course never shows; this one keeps to the CED's three
 * Key Concepts and the period, and goes deeper than the First & 10 on each:
 *
 *   1. KC-5.4.III.A, the home end: who left (mostly men, with the Irish as the
 *      exception that keeps "tended to" honest), and what the wives in Sutera
 *      and Taishan took on, with what did not change beside it.
 *   2. KC-5.4.III.B, the enclave as the answer to a newcomer's needs, and
 *      culture carried and changed on the way (Hosay).
 *   3. KC-5.4.III.C, prejudice in degrees, religious and racial.
 *   4. KC-5.4.III.C, the walls of law, the dictation test as a law written to
 *      be failed, and the 5.B connection that ties the two ends together.
 *
 * Every date, number and name here is a row in docs/TOPIC-6-7-CLAIM-LEDGER.md.
 * Why migrants left (6.6) is a bridge only.
 */

module.exports = {
  topicKey: 't6-7',
  slug: 'topic-6-7-effects-of-migration',
  sourceFile: 'deep-reading-topic-6-7-effects-of-migration.html',
  lessonFile: 'lesson-6-7-effects-of-migration.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 6.7: Two Societies, Both Changed',
  eyebrow: 'Topic 6.7 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'Two Societies, Both <em>Changed</em>',
  deck: `Topic 6.6 asked why millions of people left home. This chapter asks what their leaving did. A migration changes two places at once. The place the migrant reaches gets new neighbors, new temples and stores, and, often, new laws written to keep the next migrants out. The place the migrant leaves gets letters, money, and a village where women are now doing work and making decisions that men had held. The course names the home end first, so this chapter starts there.`,
  meta: ['Four sections', 'Who left, the enclave, prejudice in degrees, and the walls of law', 'Read alongside the First & 10'],
  footerNote: 'Topic 6.7 &nbsp;·&nbsp; Two Societies, Both Changed &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `The First &amp; 10 gave you the story. Each section here takes one part of it and asks how and why, because the learning objective asks you to explain how and why migration affected society, not only to list what happened. Section 04 ends with the connection that ties the two ends of the journey together; if you learn one argument from this chapter, learn that one.`,
    steps: [
      `<b>01 The home end:</b> who left, who stayed, and what the women who stayed took on.`,
      `<b>02 The enclave:</b> what a newcomer needed, who supplied it, and how culture traveled and changed.`,
      `<b>03 Prejudice in degrees:</b> from insults to killings, and why it was racial as well as religious.`,
      `<b>04 Walls of law:</b> the laws that taxed, tested or shut out whole peoples, and how they tied the two ends together.`,
      `<b>Then the closing section</b>, which turns all of it into arguments you can write.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'home',
      num: '01',
      accent: 'gold',
      name: 'The Village the Men Left',
      navLabel: 'The home end',
      dates: 'c. 1850 to 1920 &nbsp;·&nbsp; Sicily, Taishan, and the exception of Ireland',
      thesis: `Most of the people who crossed oceans for work were young men, and many meant to come home. So the first effect of migration fell on the place they left: someone still had to pay the debts and the rent, deal with officials and raise the children, and in many villages that someone was a woman.`,
      parts: [
        {
          heading: 'Who left, and the exception that keeps the rule honest',
          blocks: [
            { p: `The numbers are lopsided. The census of <span class="num">1890</span> counted more than twenty-five Chinese men in the United States for every Chinese woman. Indian indentured workers were mostly men too: the colonial government ordered recruiters to send forty women for every hundred men, a rule that tells you how few women had been going without it. More than a million Sicilians left their island between <span class="num">1880</span> and <span class="num">1914</span>, most of them men.` },
            { p: `Why men? Employers wanted workers, not families, and recruiters went looking for young men who could do heavy work. Many families also chose to send a son or a husband for a few years while everyone else stayed home, because the plan was to come back with money for a house and maybe some land. That plan is the reason the home village mattered so much. A man who meant to return kept his family where it was.` },
            { p: `The College Board's sentence says migrants <b>tended</b> to be male, and the word is chosen carefully. Irish women left Ireland in about the same numbers as Irish men, and many of them went alone, to work as servants in the houses of American cities. A pattern with an exception is still a pattern; an answer that says "all migrants were men" is wrong, and an answer that names the Irish exception shows you know the pattern well enough to see its edges.` }
          ]
        },
        {
          heading: 'Who took over, and what did not change',
          blocks: [
            { p: `<b>Sicily.</b> A historian who studied one Sicilian town, Sutera, found that the wives of men in America had always handled the family's everyday money. With their husbands away, they also made the big decisions on their own, such as buying or building a house, and went to the town officials themselves: things husbands had done, or had decided together with their wives. Sicily's emigration peaked just after 1900, so most of this evidence comes from 1900 to 1920. Most of Sutera's migrants came home again. Some stopped writing or sending money, and a few never came back at all: when one husband's money stopped coming, his wife asked the town's mayor to have the Italian consulate find him.` },
            { p: `<b>Taishan.</b> In the villages of Taishan, in southern China, many families lived on money from abroad. Men went to California, which people there called Gold Mountain, and a man might come home for a visit every few years and then leave again. His wife, a <span class="kt">Gold Mountain wife</span>, raised the children without him, often for decades, and some wives ran the whole household. American law, the Page Act of <span class="num">1875</span> and then the Exclusion Act of <span class="num">1882</span>, kept most of these wives from joining their husbands, so the arrangement that was meant to last a few years could last a lifetime.` },
            { p: `Now the honest part. The women took on <b>new roles</b>, but the money still came from the men abroad, and in Taishan most of them still lived inside their husbands' families, often under the eye of a mother-in-law. So the change was real and it was limited: the roles were new, and what the family lived on was not. That is exactly what the College Board's sentence claims, roles "formerly occupied by men", and no more.` },
            { note: {
              kind: 'howknow',
              label: 'How we know: the letters carried the money',
              html: `The home end of this story survives because money and news traveled together. Chinese migrants sent money home with a letter, a combined letter and remittance called a <em>qiaopi</em>, carried by private couriers and remittance shops from overseas ports to particular villages in Guangdong and Fujian. Families kept them because they were records of money as well as news, and so many survive that UNESCO added them to its Memory of the World register in <span class="num">2013</span>. Two cautions. Letters over-represent the men who had money to send, because a man with nothing to send wrote less often. And many villagers could not read, so letters were often written and read aloud by someone else, which means a family's private business passed through another person's hands and was worded for that. Historians read them beside land records and other village documents, not on their own.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `The person on the spot makes the decision. <em>Because big purchases had been decided by husband and wife together, the husband had dealt with officials, and a letter took weeks to cross the ocean, decisions that could not wait (paying debts, buying or building a house, going to the mayor) fell to the wives who stayed, so mostly male migration moved real responsibility to women without changing the laws about who owned what.</em>`,
        limit: `The change stayed inside the husband's family: wives in Taishan often lived under their in-laws' oversight, the money came from the men, and a husband who came home could take his old place back. And the Irish show the pattern was a tendency, not a rule.`,
        comparison: `Against <em>total war</em> in Unit 7: when millions of men left for the front between <span class="num">1914</span> and <span class="num">1918</span>, women in many countries took over farms, factories and offices that men had run. A different cause, the same pattern: when men leave, women take on the roles they held.`
      },
      terms: [
        ['Tended to be male', 'The College Board\'s wording: most long-distance labor migrants were men, with exceptions such as the Irish.'],
        ['Remittances', 'Money migrants sent home, which in many villages became the family\'s main income.'],
        ['Gold Mountain wife', 'A woman in a Taishan village whose husband worked in California, raising the children without him for years or decades.'],
        ['Qiaopi', 'A letter and a remittance sent together from an overseas Chinese migrant to a family in China.'],
        ['Return migration', 'Going home again, which many migrants planned and the steamship made easier.']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'enclave',
      num: '02',
      accent: 'iron',
      name: 'A Home Away From Home',
      navLabel: 'The enclave',
      dates: 'c. 1840 to 1900 &nbsp;·&nbsp; San Francisco, Singapore, Trinidad and Natal, Boston and Buenos Aires',
      thesis: `An <span class="kt">ethnic enclave</span> is more than a neighborhood where people from one place happen to live. It is the answer to a newcomer's needs: a bed, a job, a loan, a language, a place to worship and someone to settle a quarrel. Because migrants built it to meet those needs, it also carried their culture into a new place.`,
      parts: [
        {
          heading: 'What a newcomer needed, and who supplied it',
          blocks: [
            { p: `Picture a young man stepping off a ship in a city where he cannot read the signs. He needs somewhere to sleep tonight and work by the end of the week. He may need a loan, a letter written home, help with the police or a court, and, if he dies far from home, someone to bury him. A bank would not lend to him and a court might not listen to him. The fastest place to find all of that was a neighborhood of people from home.` },
            { p: `<b>San Francisco.</b> Chinese migrants from the same districts of Guangdong formed <b>district associations</b>, which joined together as the <b>Chinese Six Companies</b>. The associations housed newcomers, lent money, helped with legal trouble and settled disputes, and the Six Companies spoke for the Chinese to the city and the country. In <span class="num">1892</span>, when Congress renewed exclusion and ordered every Chinese laborer to register, the Six Companies told Chinese residents not to register and raised money for lawyers to challenge the law in court; the Supreme Court upheld the law in <span class="num">1893</span>.` },
            { p: `<b>Singapore.</b> A British port that drew so many Chinese migrants that by <span class="num">1871</span> most of its people were Chinese. Clan and dialect associations, organized by surname or by the dialect a person spoke, did the same work there, and temples such as Thian Hock Keng served as meeting places as well as places of worship.` },
            { p: `<b>Boston, New York and Buenos Aires.</b> For Irish Catholics in American cities, the parish was the enclave's center: a church, a school, and help in hard times. Italians in Buenos Aires built mutual aid societies, in which members paid in a little each month and drew help, such as a doctor's care, when they were sick; Unione e Benevolenza, founded in <span class="num">1858</span>, was among the first.` }
          ]
        },
        {
          heading: 'Culture carried, and changed on the way',
          blocks: [
            { p: `The College Board says enclaves helped <b>transplant</b> culture, and a transplanted plant does not grow exactly as it did at home. Temples, Cantonese opera theaters, stores and Chinese-language newspapers made San Francisco's Chinatown a place of Chinese life, not only Chinese work. Italians in New York carried their saints' festivals into the street.` },
            { p: `<b>Hosay</b> shows the change most clearly. Indian indentured workers reached Trinidad from <span class="num">1845</span> and Natal from <span class="num">1860</span>, and they brought their languages, religions and festivals with them. Shia Muslims in India mourned the death of Husayn, the Prophet Muhammad's grandson, at Karbala in <span class="num">680</span> with a procession during the month of Muharram. In Trinidad that procession, called Hosay, became a yearly festival that Hindus as well as Muslims took part in, and some Afro-Trinidadians too. A religious practice carried across an ocean became something new: a festival of a whole community of migrants.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not describe an enclave as a place where migrants refused to fit in, or as only a slum. Most enclaves were both crowded and alive: their people worked for and sold to the wider city, sent children to its schools where they were allowed to, and built their own institutions where they were shut out. An enclave tells you what a newcomer needed and what the host society would not give, so the harsher the welcome, the more the enclave had to supply.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `An enclave meets needs the host society will not meet. <em>Because a newcomer needed housing, work, loans, legal help and a place to worship, and was often shut out of banks and unions and could not always count on fair treatment from police and courts, migrants built associations, parishes, temples and mutual aid societies to supply them, and in doing so carried their language, faith and festivals into a new place.</em>`,
        limit: `Enclave associations also had power over their own members, including over debts owed inside the community, so they were not simply kind; and an enclave changed the culture it carried, as Hosay shows.`,
        comparison: `Against <em>two enclaves at once</em>: an Irish parish in Boston and a district association in San Francisco look nothing alike, a church and a Chinese benevolent society, but they did the same jobs: help in hard times, a place to meet, and a voice for the community. Different institutions, the same needs.`
      },
      terms: [
        ['Ethnic enclave', 'A neighborhood of migrants from one place, with institutions that met newcomers\' needs and carried their culture.'],
        ['District association', 'A San Francisco association of Chinese migrants from the same home districts, which housed, lent and helped.'],
        ['Chinese Six Companies', 'The joined district associations that spoke for San Francisco\'s Chinese to the city and the nation.'],
        ['Mutual aid society', 'A club whose members paid in regularly and drew help, such as medical care, when they were sick.'],
        ['Hosay', 'The Muharram procession carried from India to Trinidad, which became a festival shared across faiths.']
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'prejudice',
      num: '03',
      accent: 'rust',
      name: 'Prejudice Came in Degrees',
      navLabel: 'Prejudice in degrees',
      dates: '1844 to 1891 &nbsp;·&nbsp; Philadelphia, San Francisco, Rock Springs, San Fernando, New Orleans',
      thesis: `Receiving societies wanted migrants' labor, and many did not want the migrants. The College Board's phrase is "various degrees" of prejudice, which means the welcome was not equally bad for everyone: it ran from insults and closed doors, through riots and killings, to laws that named a whole people.`,
      parts: [
        {
          heading: 'From insults to killings',
          blocks: [
            { p: `<b>Philadelphia, 1844.</b> Anti-Catholic mobs burned two Catholic churches, St. Michael's and St. Augustine's, and people were killed in the street fighting. The target was Irish Catholics, and the prejudice was religious: many Protestant Americans believed Catholics owed their loyalty to the pope.` },
            { p: `<b>San Francisco, 1877.</b> A party led by Denis Kearney, himself an immigrant from Ireland, made "The Chinese must go!" its slogan. The charge was that Chinese workers took jobs and drove down wages. That an Irish immigrant could lead it shows how prejudice could change targets: a group that had been the outsiders a generation earlier could now draw the line against someone else.` },
            { p: `<b>Rock Springs, Wyoming, 1885.</b> White miners attacked the Chinese miners in the town and killed at least twenty-eight of them. No one was convicted. <b>New Orleans, 1891.</b> A mob killed eleven Italian men who had been held in jail after the murder of the city's police chief.` },
            { p: `<b>San Fernando, Trinidad, 1884.</b> The colonial government banned the Hosay processions from entering the town. When the processions came on, police fired: at least nine people were killed (one historian counts 22) and about a hundred were wounded. The festival that had brought Indians of different faiths together was treated by the government as a threat.` }
          ]
        },
        {
          heading: 'Racial as well as religious',
          blocks: [
            { p: `The cases in this section are not all the same kind of prejudice, and the difference matters. Irish Catholics faced religious prejudice, and it could be violent; but an Irish immigrant who lived in the United States long enough could become a citizen and vote, and in time Irish Americans won control of city governments. Under the Naturalization Act of <span class="num">1870</span>, citizenship by naturalization was open to white people and to people of African descent. The Chinese Exclusion Act of <span class="num">1882</span> then said that no court could make a Chinese immigrant a citizen.` },
            { p: `That is what "degrees" means in practice. A group the law allowed to become citizens could fight prejudice at the ballot box. A group the law barred from citizenship could not vote against the people passing laws about them. The worst degree of prejudice was the one written into law, which is the next section.` }
          ]
        }
      ],
      useThis: {
        tool: `Prejudice is measured by what it could do. <em>Because a group that could vote could fight back at the ballot box, while a law could shut a people out of citizenship for generations, the degrees of prejudice ran from words, to violence, to statutes, and the Chinese, who met all three, could not become citizens to vote against them.</em>`,
        limit: `Prejudice was not the whole welcome: employers recruited migrants because they wanted their labor, many migrants built lasting lives, and the same city could hold a mob and a thriving enclave.`,
        comparison: `Against <em>the Irish and the Chinese</em> in one country: both met mobs, and both were blamed for low wages, but the Irish could naturalize and the Chinese could not. That one difference turns a comparison of two groups into an explanation of why prejudice against one lasted longer in law.`
      },
      terms: [
        ['Prejudice', 'A judgment about a whole people made before knowing any one of them.'],
        ['Nativism', 'Hostility toward immigrants by people who see themselves as the native-born owners of a country.'],
        ['"The Chinese must go!"', 'The slogan of Denis Kearney\'s Workingmen\'s Party in San Francisco from 1877.'],
        ['Rock Springs', 'The Wyoming mining town where white miners killed at least 28 Chinese miners in 1885.'],
        ['Naturalization', 'Becoming a citizen of a country you were not born in, open to Europeans and closed to the Chinese.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'walls',
      num: '04',
      accent: 'oxide',
      name: 'Walls of Law',
      navLabel: 'Walls of law',
      dates: '1855 to 1901 &nbsp;·&nbsp; Victoria, the United States, Canada, Natal, Australia',
      thesis: `States began to decide who could cross their borders, and many of the best-known walls were built against Asian migrants, one law at a time: a tax, a ban, a test. The College Board's second example, the White Australia policy, rested on a test written so that the people it was aimed at would fail.`,
      parts: [
        {
          heading: 'Brick by brick',
          blocks: [
            { p: `<b>1855, Victoria (Australia):</b> a tax of ten pounds on each Chinese man who came, and a limit on how many Chinese passengers a ship could carry. <b>1875, the United States:</b> the <b>Page Act</b> barred women brought in for prostitution and had American consuls in Asia check women before they sailed, and officials screened Chinese women so hard, before they sailed and again when they landed, that few Chinese women came after 1875.` },
            { p: `<b>1882, the United States:</b> the <span class="kt">Chinese Exclusion Act</span> stopped Chinese laborers from entering for ten years and said no court could make a Chinese immigrant a citizen. It did not stop every Chinese person: Chinese people who were not laborers, such as merchants, could still come with papers proving it. Congress renewed it in <span class="num">1892</span>, made it permanent in <span class="num">1902</span>, and did not repeal it until <span class="num">1943</span>.` },
            { p: `<b>1885, Canada:</b> a head tax of fifty dollars on most Chinese immigrants (merchants, students and a few others were exempt), raised later. Canada chose a price instead of a ban; the price did the work of a ban for many families.` }
          ]
        },
        {
          heading: 'A test written to be failed',
          blocks: [
            { p: `Inside the British Empire, a law that openly barred Indians caused trouble, because Indians were British subjects too, and the government in London did not want to say in so many words that some subjects were unwelcome. In <span class="num">1897</span> the colony of <b>Natal</b> found a way around it. Its new law kept out anyone who could not write out an application in a European language. The law never named Indians; officials knew whom it would stop. The same Natal that had brought in Indian indentured workers since <span class="num">1860</span> now wrote a law to keep out Indians who came on their own.` },
            { p: `Other colonies copied the idea, and in <span class="num">1901</span> the new nation of Australia built it into the <b>Immigration Restriction Act</b>: an officer could make any arrival write out a passage of fifty words, read aloud, in any European language the officer chose. This <span class="kt">dictation test</span> was the legal core of the <span class="kt">White Australia policy</span>. Between <span class="num">1902</span> and <span class="num">1909</span>, only fifty-two of the 1,359 people who were given the test passed it. The officer could choose a language the person did not know, so the test did not measure a person; it gave the officer a reason to say no.` },
            { p: `That is the pattern to remember: a rule that sounds the same for everyone, applied by an official who decides whom to apply it to, can shut out a whole people without ever naming them.` }
          ]
        },
        {
          heading: 'How the two ends were tied together',
          blocks: [
            { p: `Now put the two halves of this chapter side by side. The laws that kept Chinese wives out of the United States kept them in Taishan, raising children without their husbands for decades, and kept Chinatown mostly men, who leaned even harder on the district associations. Then the circle closed. In <span class="num">1892</span>, the year Congress renewed exclusion, a House committee wrote that the Chinese "as a rule, have no families here", and used it as a reason to keep them out. A law split families; the split families became the argument for the next law.` },
            { p: `That is the connection the course's skill 5.B asks you to make: one development, exclusion, relates to another, the new roles of women at home, because it kept the wives in Taishan longer, so roles meant to last a few years lasted for decades, and the community of men it left in Chinatown was then used as an argument for more exclusion.` }
          ]
        }
      ],
      useThis: {
        tool: `A neutral-sounding rule plus an official's choice. <em>Because an openly racial ban caused trouble inside an empire of many peoples, Natal and then Australia wrote tests in a European language that never named anyone and let the officer choose the language, so the law shut out Asian migrants while its words said nothing about race.</em>`,
        limit: `The walls restricted movement; they did not end it. Merchants, students and travelers could still enter the United States, Chinese residents fought the laws in court, and Natal kept bringing in indentured workers while it shut out Indians who came on their own.`,
        comparison: `Against <em>Topic 6.6</em>: Natal recruited Indian indentured workers from <span class="num">1860</span> to work its sugar fields, then in <span class="num">1897</span> wrote a law to keep out Indians who came on their own. The same colony that went looking for Indian labor did not want Indian neighbors.`
      },
      terms: [
        ['Page Act', 'The 1875 US law used to keep out most Chinese women, years before the Exclusion Act.'],
        ['Chinese Exclusion Act', 'The 1882 US law that stopped Chinese laborers from entering and barred Chinese immigrants from citizenship.'],
        ['Head tax', 'A fee charged for each immigrant, such as Canada\'s on Chinese arrivals from 1885.'],
        ['Dictation test', 'The test in the 1901 Australian law: fifty words in any European language the officer chose.'],
        ['White Australia policy', 'The set of laws and practices, built on the dictation test, meant to keep Australia white.']
      ]
    }
  ],

  closing: {
    heading: 'Building an Answer That Scores',
    navLabel: 'Building an argument',
    intro: `Each card is a full argument: the claim, the specific evidence, and the reason that connects them. The four go beyond what the checkpoints ask: what an exception proves about a pattern, a culture that changed when it was carried, a law that was copied, and a second connection between developments, so you can see the moves and then make your own.`,
    pairs: [
      {
        category: 'Comparison',
        title: 'The Irish exception shows the pattern was a tendency',
        body: `Most migrants were men, because employers wanted workers rather than families and many families sent a husband or a son abroad for a few years: in <span class="num">1890</span> there were more than twenty-five Chinese men in the United States for every Chinese woman. Irish emigration did not fit. Irish women left in about the same numbers as Irish men, many of them single and traveling alone, and found work as servants in American cities. So the College Board's word "tended" matters: male migration was a pattern, not a rule, and where women had work to go to abroad, as Irish servants did, they went too.`
      },
      {
        category: 'Causation',
        title: 'A culture carried to a new place did not stay the same',
        body: `Indian workers carried the Muharram procession, which mourns Husayn, the grandson of the Prophet Muhammad, from India to Trinidad, where it was called Hosay. In Trinidad it became a yearly festival that Indians of different faiths, and some Afro-Trinidadians, took part in, so a Shia mourning procession became something a wider community shared. Colonial officials worried about crowds that mixed people this way, and in <span class="num">1884</span> the government banned the processions from entering San Fernando; when they came on, police fired, and at least nine people were killed (one historian counts <span class="num">22</span>). An enclave transplants its culture, and the transplant can grow differently in new ground.`
      },
      {
        category: 'Comparison',
        title: 'A wall of law built in one place was copied in another',
        body: `In <span class="num">1897</span> Natal passed a law that kept out anyone who could not write an application in a European language. The law never named Indians, but officials knew whom it would stop. Western Australia copied the idea the same year, and in <span class="num">1901</span> the new nation of Australia built it into a dictation test: between <span class="num">1902</span> and <span class="num">1909</span> only <span class="num">52</span> of the <span class="num">1,359</span> people who took it passed. Because a language test let a government keep people out without naming them, lawmakers in other British colonies borrowed it, so a wall built in one place was rebuilt in another.`
      },
      {
        category: 'Connection (5.B)',
        title: 'Natal brought in Indian workers, then wrote a law against Indians',
        body: `From <span class="num">1860</span> Natal brought in Indian indentured workers for its sugar plantations, and more than <span class="num">150,000</span> had come by <span class="num">1911</span>. Many stayed when their contracts ended, and other Indians came on their own as traders, so Natal gained a growing Indian community. In <span class="num">1897</span> Natal passed its language test, which kept out Indians who came on their own, while Natal kept bringing in indentured workers. The demand for workers built the community, and the receiving society then wrote a law to stop it from growing except on the terms it chose.`
      }
    ]
  }
};
