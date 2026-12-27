(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  // Combined lesson: Topics 6.6 and 6.7, with 6.8 (docs/claude/combined-lessons.md).
  // Modules reuse the verified wording and pictures of the original pages where
  // they fit; both checkpoints and the Skill Builder prompt are new.
  // Story: docs/TOPIC-6-67-STORY-DRAFT.md.

  lesson.first10 = {
    ...lesson.first10,
    title: "First & 10: People on the Move, and What Mattered Most",
    embedUrl: "first-and-10-topic-6-67-people-on-the-move-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the lesson path."
  };

  lesson.map = {
    ...lesson.map,
    key: [
      {
        label: "Blue arrows: the migrants chose",
        detail: "Irish to New York (1), Italians to Buenos Aires (2), and Chinese to San Francisco (3), many of them on borrowed money."
      },
      {
        label: "Bronze arrows: a contract",
        detail: "Indians to Trinidad from 1845, usually for five years (4), and Chinese to Cuba from 1847, for eight years, many tricked or kidnapped (5)."
      },
      {
        label: "Plum arrows: forced",
        detail: "Enslaved Africans to Brazil after 1807 (6), and convicts from Britain to Australia, 1788 to 1868 (7)."
      },
      {
        label: "Grey areas: a wall of law",
        detail: "The United States, the Page Act 1875 and the Chinese Exclusion Act 1882; Canada, a $50 head tax, 1885; Natal, a language test, 1897; Australia, a tax in the colony of Victoria, 1855, and the dictation test, 1901."
      },
      {
        label: "Taishan and Sicily",
        detail: "Two places many men left. Most wives stayed, and did more on their own."
      }
    ]
  };

  lesson.stableImages = {
    map: "../assets/images/instructional-maps/topic-6-67.svg",
    first10: "../assets/images/module-art/unit-6/topic-6-67/first10.svg",
    contentDelivery: "../assets/images/commons/a-holiday-in-chinatown-san-francisco-p-frenzeny-harper-s-1880-03-20-52fa82.jpg",
    beSurreal: "../assets/images/module-art/unit-6/topic-6-67/besurreal.svg",
    skill: "../assets/images/module-art/unit-6/topic-6-67/skill.svg",
    checkpoint1: "../assets/images/module-art/unit-6/topic-6-67/checkpoint1.svg",
    evidence: "../assets/images/commons/muharram-in-trinidad-and-tobago-photographed-in-1885-90f1ae.jpg",
    source: "../assets/images/module-art/unit-6/topic-6-67/source.svg",
    beInTheRoom: "../assets/images/module-art/unit-6/topic-6-67/beintheroom.svg",
    checkpoint2: "../assets/images/module-art/unit-6/topic-6-67/checkpoint2.svg"
  };

  lesson.classPresentation = {
    title: "Class Slides: People on the Move, and What Mattered Most",
    desc: "Why millions of people moved between 1750 and 1900, who chose and who did not, what changed in the places they left and the places they reached, and how to judge how much it mattered.",
    url: 'presentation-topic-6-67-student.html'
  };

  lesson.beInTheRoom = {
    url: "../beintheroom/unit-6/the-exclusion-hearing.html",
    topicKey: "6.7",
    desc: "In May 1882 Congress passed the Chinese Exclusion Act. A laborer from Taishan has worked in California for eight years and sends money home to his wife and son. He has come to his district association for advice: should he stay, or go home? You are in the room when the association talks it over."
  };

  lesson.skillBuilder = {
    label: "Making Connections practice",
    title: "Connect a Law to a Village",
    intro: "This skill is making connections: explaining how one historical development relates to another. A strong connection names both developments and says how one changed the other, with a fact that shows it. Watch the move on an example from everyday life, then use it to connect a law made in Washington to a village in southern China.",
    steps: [
      {
        label: "Name the first development",
        text: "Say what it was, where and when. Example: a new highway is built past a small town, and drivers stop going down its main street."
      },
      {
        label: "Name the second development",
        text: "Say what it was. Example: stores on the main street close, and the town's young people move to the city for work."
      },
      {
        label: "Say how one relates to the other",
        text: "Explain how the first changed the second, and give a fact that shows it. Example: \"Because drivers took the highway instead of the main street, the stores lost their customers and closed, so young people had fewer jobs in town.\""
      },
      {
        label: "Write it in one sentence",
        text: "Use this frame: \"[First development] relates to [second development] because [how one changed the other], as [a fact] shows.\""
      }
    ],
    prompt: "Now connect two developments from the First & 10: the American laws of 1875 and 1882 (Section 5), and the Gold Mountain wives of Taishan (Section 4). First, describe the first development: what did the two laws do, and when? Second, describe the second development: who were the Gold Mountain wives, and what did they do? Third, explain how one relates to the other. Fourth, write one sentence with the frame. Then add one limit: name something other than these laws that could also keep a wife in the village.",
    criteria: [
      "I described what the laws of 1875 and 1882 did.",
      "I described who the Gold Mountain wives were and what they did.",
      "I explained how one development relates to the other, with a fact.",
      "I wrote one sentence with the frame, and named one other thing that could keep a wife in the village."
    ]
  };

  lesson.checkpoints = [
    {
      title: "Checkpoint 1: Why They Went, What Changed",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "What pushed people to leave, what steam and rails changed, who decided, and what migration did to the places at both ends.",
      learningTargets: [
        lesson.learningTargets[0].target,
        lesson.learningTargets[1].target
      ],
      successCriteria: [
        lesson.successCriteria[0].criteria,
        lesson.successCriteria[1].criteria
      ],
      prompt: "(1) Explain what pushed people out of Ireland and out of ONE other place. Then explain how steamships and railways changed where migrants went AND whether they came back. (2) Name ONE group that chose to go and the work they went for. Then explain what an indentured worker agreed to and ONE way that worker was not fully free, and name ONE other group that was forced to move. (3) Explain who usually left and who usually stayed. Then give ONE new role a woman took on in Sicily or Taishan, and ONE thing that did not change. (4) Choose ONE ethnic enclave: what need did it meet, and what culture did it carry? Then give ONE example of prejudice against migrants and ONE law, and say what the law did.",
      responseType: "Checkpoint 1",
      skill: "Causation",
      terms: [
        "land",
        "potato blight",
        "Ireland",
        "taxes",
        "steamship",
        "railway",
        "cities",
        "return",
        "indentured",
        "contract",
        "fined",
        "jailed",
        "enslaved",
        "convicts",
        "men",
        "wives",
        "remittances",
        "officials",
        "decisions",
        "enclave",
        "association",
        "Hosay",
        "prejudice",
        "Exclusion Act",
        "head tax"
      ],
      focus: [
        "Two pushes, and how steam and rails changed where people went and their return.",
        "Who chose, how an indentured worker was not fully free, and who was forced.",
        "One new role at home, and one thing that did not change.",
        "One enclave, one example of prejudice, and what one law did."
      ]
    },
    {
      title: "Checkpoint 2: How Much Did It Matter?",
      subtitle: "Checks Learning Target 3 and Success Criterion 3, and Unit 6 Learning Objective I: the relative significance of the effects of imperialism from 1750 to 1900.",
      cardDesc: "Rank migration against one other effect of imperialism with a yardstick, then rewrite your claim to answer the evidence against it.",
      learningTargets: [
        lesson.learningTargets[2].target
      ],
      successCriteria: [
        lesson.successCriteria[2].criteria
      ],
      prompt: "How much did migration matter, compared with the other effects of imperialism between 1750 and 1900? Choose ONE other effect to set beside it: new rulers, the world economy, or pushback. (1) Make a claim. Say which of the two mattered more, and name your yardstick: how many, how long, or how deep. You may use this frame: \"While imperialism had many effects, including ___, the most significant was ___ because ___.\" (2) Explain why ONE group moved and ONE change their move caused in the place they left or the place they reached, and measure that change with your yardstick. (3) Give ONE specific piece of evidence for the other effect, measured with the same yardstick. (4) Give ONE piece of evidence that argues against your claim, and rewrite the claim so it fits all your evidence.",
      responseType: "Checkpoint 2",
      skill: "Causation",
      terms: [
        "because",
        "most significant",
        "yardstick",
        "how many",
        "how long",
        "how deep",
        "millions",
        "decisions",
        "families",
        "wives",
        "enclave",
        "law",
        "new rulers",
        "India",
        "Congo",
        "Africa",
        "world economy",
        "China",
        "tariffs",
        "pushback",
        "Adwa",
        "1857",
        "Congress",
        "although"
      ],
      focus: [
        "A claim that ranks the two effects and names a yardstick.",
        "Why one group moved and one change it caused, measured.",
        "One piece of evidence for the other effect, on the same yardstick.",
        "Evidence that argues back, and a claim rewritten to fit it."
      ]
    }
  ];

  lesson.evidenceLab = {
    title: "Evidence Lab: Moving, Meeting, Measuring",
    task: "Choose at least two evidence cards. Say what kind of source each one is and who made it, name one precise detail from each rather than summarizing it, explain what that detail shows about why people moved, what changed, or how much it mattered, and name one thing each source cannot tell you. The caption identifies the source; it does not supply your conclusion.",
    prompt: "Make a claim about what migration changed, or about how much it mattered compared with another effect of imperialism. Support it with one card about people on the move (the census, the agreement, the Hosay photograph or the Exclusion Act) and one card about another effect (the proclamation or the Congo rubber card), or with two cards about people on the move. Then name one thing your cards leave out."
  };

  lesson.images = [
    {
      title: "The census of Ireland, 1841 and 1851",
      label: "Census · official population of Ireland, 1841 and 1851",
      sourceText: [
        "Population of Ireland, census of 1841: 8,175,124",
        "Population of Ireland, census of 1851: 6,552,385"
      ],
      alt: "Text plate. Population of Ireland, census of 1841: 8,175,124. Population of Ireland, census of 1851: 6,552,385.",
      caption: "Ireland's official census counted everyone in the country every ten years. The potato blight struck in 1845 and came back in most of the years until about 1852.",
      prompt: "How many fewer people lived in Ireland in 1851 than in 1841? The census counts people; it does not say why they are gone. What two things happened to the missing people, and what other evidence would you need to know how many of each?"
    },
    {
      title: "An indenture agreement: the way home",
      label: "Agreement · Form of Agreement for Intending Emigrants to Fiji, in force in Madras in 1912, clauses 9 and 10",
      sourceText: [
        "“9. ... Emigrants may return to India at their own expense after completing five years' industrial residence in the Colony.”",
        "“10. After ten years' continuous residence every emigrant ... who during that period has completed an industrial residence of five years, shall be entitled to a free return passage ...”"
      ],
      alt: "Text plate. Form of Agreement for Intending Emigrants, in force in Madras in 1912, clause 9: “... Emigrants may return to India at their own expense after completing five years' industrial residence in the Colony.” Clause 10: “After ten years' continuous residence every emigrant ... who during that period has completed an industrial residence of five years, shall be entitled to a free return passage ...”",
      caption: "The terms a recruiter in India offered to people who might sign up to work in Fiji, printed in K. L. Gillion's history of Indians in Fiji (1958). \"Industrial residence\" means time worked under the contract; \"the Colony\" is Fiji.",
      prompt: "When could a worker go home for free, and when only by paying the fare? How many years would a worker have to stay to get a free passage? Does this agreement tell you how many workers actually went home?"
    },
    {
      title: "Hosay in Trinidad, late 1800s",
      label: "Photograph · Trinidad, late 1800s; photographer and holder unknown",
      url: "../assets/images/commons/muharram-in-trinidad-and-tobago-photographed-in-1885-90f1ae.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Muharram_in_Trinidad_and_Tobago_photographed_in_1885.jpg",
      alt: "An old black-and-white photograph. Three tall, many-storied tower models, richly decorated, stand on wheeled carts in front of a field of sugar cane, with low wooded hills behind. A large crowd of people, many in turbans, some in brimmed hats and some with veiled heads, stands around them.",
      caption: "The Muharram procession, which Indians in Trinidad called Hosay. The tall towers are models of the tomb of Husayn, the grandson of the Prophet Muhammad. A copy shared online dates it to March 1885, but it names no photographer or archive, and the procession is held in the month of Muharram, which fell in October that year, so its date is uncertain.",
      prompt: "What does this photograph show Indian workers carried with them to Trinidad? Look at the crowd: who has come to watch? The photograph cannot tell you what the people in it believed or felt: what other evidence would you need?"
    },
    {
      title: "The Chinese Exclusion Act, first page",
      label: "Law · Act of Congress, approved 6 May 1882 · National Archives",
      url: "../assets/images/commons/chineseexclusionact-b655cf.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Chineseexclusionact.JPG",
      alt: "A handwritten page under a printed heading, “Congress of the United States, At the First Session”. The title reads “An Act To execute certain treaty stipulations relating to Chinese.” The text begins “Whereas, In the opinion of the Government of the United States the coming of Chinese laborers to this country endangers the good order of certain localities within the territory thereof” and goes on to sections 1, 2 and the start of 3.",
      caption: "The first page of the act as Congress passed it, kept by the National Archives. Its first section stops Chinese laborers from coming for ten years. Section 2 fines a ship's captain who brings one. Section 3 lets laborers who were already in the country stay. The writing is cursive. It begins: “Whereas, In the opinion of the Government of the United States the coming of Chinese laborers to this country endangers the good order of certain localities within the territory thereof...”",
      prompt: "Read the first lines after \"Whereas\". What reason does the law give for stopping Chinese laborers? What does it say is in danger? What reasons might a Chinese worker have had for coming that this page never mentions?"
    },
    {
      title: "A new ruler for India",
      label: "Proclamation · Queen Victoria, read across India, 1 November 1858",
      sourceText: [
        "“We have resolved ... to take upon Ourselves the Government of the territories in India, heretofore administered ... by the Honourable East India Company ...”",
        "To the Native Princes: “... all treaties and engagements made with them by or under the authority of the ... Company are by Us accepted, and will be scrupulously maintained ...”"
      ],
      alt: "Text plate. Queen Victoria's proclamation, 1 November 1858: “We have resolved ... to take upon Ourselves the Government of the territories in India, heretofore administered ... by the Honourable East India Company.” And, to the Native Princes of India: “all treaties and engagements made with them by or under the authority of the ... Company are by Us accepted, and will be scrupulously maintained.”",
      caption: "Issued in the Queen's name after Parliament ended the East India Company's rule in India in 1858.",
      prompt: "Which effect does this document show: new rulers, the world economy, pushback, or people on the move? It came in 1858, while the rising that began in 1857 was still being put down: how could a rising that failed still cause this? Measure it with one yardstick: how many people or places did the change reach, how long did it last, or how deep did it go?"
    },
    {
      title: "Congo rubber in the 1911 Britannica",
      label: "Encyclopedia · “Congo Free State,” Encyclopaedia Britannica, 11th edition (1910 to 1911)",
      sourceText: [
        "“The principal industry is the collection of caoutchouc ... from the rubber vines, which exist in seemingly inexhaustible quantities. The value of the rubber exported, which in 1886 was only £6000, had risen in 1900 to £1,158,000.”",
        "“... in 1891 ... a secret decree ... reserving to the state the monopoly of ivory and rubber in the ‘vacant lands’ ...”"
      ],
      alt: "Text plate. “Congo Free State,” Encyclopaedia Britannica, 11th edition, 1910 to 1911: “The principal industry is the collection of caoutchouc ... from the rubber vines, which exist in seemingly inexhaustible quantities. The value of the rubber exported, which in 1886 was only £6000, had risen in 1900 to £1,158,000.” And: “... in 1891 ... a secret decree ... reserving to the state the monopoly of ivory and rubber in the ‘vacant lands’ ...”",
      caption: "Caoutchouc (say “COW-chook”) is raw rubber. The Congo Free State was ruled by King Leopold II of Belgium as his own state until 1908. A monopoly means only the state could take and sell the rubber there. It called land “vacant” if it said no one lived on it or farmed it.",
      prompt: "By about how many times did the value of Congo rubber exports grow between 1886 and 1900? Which two effects of imperialism does this card show at once? The encyclopedia gives a value in pounds: what does that number measure, and what does it leave out about the people who gathered the rubber?"
    }
  ];

})();
