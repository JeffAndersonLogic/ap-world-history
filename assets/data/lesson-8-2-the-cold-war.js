(() => {
  const brandCss = '../assets/css/behistorical-brand-lock.css';
  if (!document.querySelector(`link[href="${brandCss}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = brandCss;
    document.head.appendChild(link);
  }
  const topLogo = document.querySelector('.brand-mini');
  if (topLogo) {
    topLogo.href = '../index.html';
    topLogo.setAttribute('aria-label', 'Return to BeHistorical landing page');
  }
  const heroLogoFrame = document.querySelector('.hero .logo-frame');
  if (heroLogoFrame && !heroLogoFrame.closest('a')) {
    const homeLink = document.createElement('a');
    homeLink.href = '../index.html';
    homeLink.className = 'logo-home-link';
    homeLink.setAttribute('aria-label', 'Return to BeHistorical landing page');
    homeLink.style.display = 'inline-block';
    heroLogoFrame.parentNode.insertBefore(homeLink, heroLogoFrame);
    homeLink.appendChild(heroLogoFrame);
  }
})();

window.BEHISTORICAL_LESSON = {
  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 8: Cold War and Decolonization",
    topic: "Topic 8.2",
    title: "The Cold War",
    subtitle: "Two powers had rival answers to one question: how should people live? Each told the world that there were two sides, and many new states answered that they would decide for themselves",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain how a shift in power after World War II, together with rival ideas about how people should live, caused the ideological struggle of the Cold War.",
      kc: "KC-6.2.IV.C.ii",
      theme: "Cultural Developments and Interactions"
    },
    {
      target: "I can explain how the struggle between capitalism and communism affected countries and people across the globe.",
      kc: "Unit 8: Learning Objective B",
      theme: "Cultural Developments and Interactions"
    },
    {
      target: "I can explain how groups and individuals, including the Non-Aligned Movement, opposed the existing order and promoted alternatives to it.",
      kc: "KC-6.2.V.B",
      theme: "Cultural Developments and Interactions"
    }
  ],
  successCriteria: [
    {
      criteria: "I can name one cause that comes from power and one that comes from ideas, give a detail for each, and explain how they worked together.",
      kc: "KC-6.2.IV.C.ii",
      theme: "Cultural Developments and Interactions"
    },
    {
      criteria: "I can explain one effect of the struggle on a particular country, region or group of people, with an example.",
      kc: "Unit 8: Learning Objective B",
      theme: "Cultural Developments and Interactions"
    },
    {
      criteria: "I can explain what Sukarno, Kwame Nkrumah or the Non-Aligned Movement opposed, and what they wanted instead.",
      kc: "KC-6.2.V.B",
      theme: "Cultural Developments and Interactions"
    },
    {
      criteria: "I can explain how a speaker's situation, audience, purpose or point of view shaped the words they chose.",
      kc: "Skill 2.B: Sourcing and Situation",
      theme: "Cultural Developments and Interactions"
    }
  ],
  collegeBoardKeyConcepts: [
    {
      code: "Thematic Focus, Cultural Developments and Interactions (CDI)",
      theme: "Cultural Developments and Interactions",
      text: "The development of ideas, beliefs, and religions illustrates how groups in society view themselves, and the interactions of societies and their beliefs often have political, social, and cultural implications.",
      illustrativeExamples: []
    },
    {
      code: "Unit 8: Learning Objective B",
      theme: "Learning Objective",
      text: "Explain the causes and effects of the ideological struggle of the Cold War.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.IV.C.ii",
      theme: "Cultural Developments and Interactions",
      text: "The global balance of economic and political power shifted during and after World War II and rapidly evolved into the Cold War. The democracy of the United States and the authoritarian communist Soviet Union emerged as superpowers, which led to ideological conflict and a power struggle between capitalism and communism across the globe.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.V.B",
      theme: "Cultural Developments and Interactions",
      text: "Groups and individuals, including the Non-Aligned Movement, opposed and promoted alternatives to the existing economic, political, and social orders.",
      illustrativeExamples: [
        "Sukarno in Indonesia",
        "Kwame Nkrumah in Ghana"
      ]
    }
  ],
  lecture: {
    title: "The Cold War: Two Answers, and a Third",
    intro: "Two countries had rival answers to one question: how should people live? Follow the argument from a kitchen in Moscow out into the world. Keep three boxes in your notes: what caused it, what it did and to whom, and who said no to both sides.",
    videos: [
      {
        title: "The Cold War, Explained (Heimler's History, Topic 8.2)",
        url: "https://youtu.be/YtQVkJ973NU",
        previewImage: "../assets/images/commons/kitchen-debate-5c4bba.jpg",
        prompt: "Write down one cause of the Cold War and one effect from the video. Beside each, write where you met it in today's lesson, or write \"new to me.\""
      }
    ],
    segments: [
      {
        title: "I. An Argument in a Kitchen",
        bullets: [
          "Moscow, **24 July 1959**. An American exhibition has a full-size model kitchen. In front of it Richard Nixon, vice president of the United States, argues with Nikita Khrushchev, leader of the Soviet Union.",
          "They are not really arguing about kitchens. Earlier that day, in front of a television camera, Khrushchev had said it plainly: \"You are an advocate of capitalism, I am an advocate of communism! So let's compete!\"",
          "An **ideology** is a set of ideas about how a society should work. The **Cold War** was the long struggle between these two countries and their ideas, from soon after 1945 until about 1990."
        ],
        image: {
          title: "Khrushchev and Nixon, 24 July 1959",
          caption: "Nikita Khrushchev, in the white hat, and Richard Nixon at the American exhibition in Moscow. They are at a microphone in front of a curtain, not in the model kitchen. Photograph by Thomas J. O'Halloran, Library of Congress. Public domain.",
          url: "../assets/images/commons/kitchen-debate-5c4bba.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Kitchen_debate.jpg"
        }
      },
      {
        title: "II. Two Big Ideas",
        bullets: [
          "**Capitalism and democracy** (the United States). Private people and companies own the farms, factories and shops, and they compete to sell. Voters choose between parties. The promise was **freedom**, and with it a better life.",
          "**Communism** (the Soviet Union). The state owned the factories, controlled the farms and planned what to make. The promise was **equality**: a job, a home, a school and a doctor for everybody.",
          "Each promise left something out. In many American states, laws kept Black Americans in separate schools and kept many of them from voting. The Soviet Union was **authoritarian**: one legal party, newspapers controlled by the state, and prison camps for critics.",
          "Both sides said that their way was right for everybody, in every country."
        ],
        image: {
          title: "The two leaders on Soviet television",
          caption: "Khrushchev, holding his hat, and Nixon, behind the microphone, in a picture taken from a Soviet television recording, July 1959. US National Archives. Public domain.",
          url: "../assets/images/commons/screenshot-of-richard-nixon-and-nikita-khrushchev-debating-on-soviet-t-7e2219.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Screenshot_of_Richard_Nixon_and_Nikita_Khrushchev_debating_on_Soviet_television.jpg"
        }
      },
      {
        title: "III. Why Allies Became Rivals",
        bullets: [
          "The United States had been at odds with Russia's communists since they took power in the revolution of **1917**. What was new after **1945** was the power. Two countries were now far stronger than the rest, with a broken Europe between them.",
          "Then came fear. Germany had invaded Russia in the First World War and the Soviet Union in the Second. Stalin wanted friendly governments next door, and between 1945 and 1948 communists took control of one Eastern European country after another, using unfair elections, arrests and pressure.",
          "In March **1946** Winston Churchill said that \"an **iron curtain** has descended across the Continent.\" Nine days later Stalin asked in a newspaper what was \"surprising\" about wanting loyal governments nearby. One man saw control. The other called it security.",
          "Each side saw its own moves as defense and the other side's as attack. Historians still argue about which side did more to turn allies into enemies."
        ],
        image: {
          title: "Joseph Stalin, about 1942",
          caption: "Joseph Stalin, leader of the Soviet Union until he died in 1953. A portrait from about 1942. The Library of Congress, which keeps it, is not sure of the year. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/jstalin-secretary-general-cccp-1942-4a754d.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:JStalin_Secretary_general_CCCP_1942.jpg"
        }
      },
      {
        title: "IV. 1947: Choose a Side",
        bullets: [
          "**12 March 1947.** President Harry Truman asked Congress for $400 million for Greece, whose government was fighting communist rebels, and Turkey, which was under Soviet pressure. He told Congress that \"nearly every nation must choose between alternative ways of life.\" The plan to keep communism from spreading came to be called **containment**.",
          "In June the United States offered Europe money to rebuild. The **Marshall Plan** gave about $13 billion over four years. It fed people and rebuilt factories, and it was meant to keep hungry countries from turning to communism. The Soviet Union refused to join and kept Eastern Europe out.",
          "In September Andrei Zhdanov, one of Stalin's closest helpers, told communist parties that the world had split into \"two major camps.\" He called his own side \"democratic.\"",
          "They disagreed about who was good. But both of them cut the world into two sides. Truman said that nearly every nation had to choose. Zhdanov said that countries as far away as Indonesia and India already leaned his way."
        ],
        image: {
          title: "A Marshall Plan poster, 1950",
          caption: "A windmill made of European flags, with the American flag as its tail. Poster by E. Spreckmeester, printed in 1950 for the American office that ran the plan. Public domain.",
          url: "../assets/images/commons/marshall-plan-poster-92b93d.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Marshall_Plan_poster.JPG"
        }
      },
      {
        title: "V. The Struggle Spreads",
        bullets: [
          "**It split countries.** Germany, beaten and divided among the winners, became two states in **1949**: a capitalist West and a communist East.",
          "**It turned help into a contest.** Loans, dams, factories and food were ways to win friends. Dozens of colonies were becoming independent, and each superpower wanted them on its side.",
          "**It turned culture into a weapon.** Radio stations sent news and music across the iron curtain. In the 1950s an American-backed group floated leaflets and books into Eastern Europe under balloons.",
          "It also filled the world with alliances and weapons, and it fed wars far from Washington and Moscow. That is **Topic 8.3**."
        ],
        image: {
          title: "A hotel going up in West Berlin",
          caption: "A building site in West Berlin. The board on the left says, in German, that Marshall Plan help is paying for work here. An East German news agency sent out this picture in February 1952. The photographer is not recorded. Bundesarchiv, Bild 183-13498-0010, CC BY-SA 3.0 de.",
          url: "../assets/images/commons/bundesarchiv-bild-183-13498-0010-berlin-marshallplan-bau-hotel-kempins-506201.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-13498-0010%2C_Berlin%2C_Marshallplan%2C_Bau_Hotel_Kempinski.jpg"
        }
      },
      {
        title: "VI. The People Nobody Asked",
        bullets: [
          "In **April 1955** leaders from **29 governments** of Asia and Africa met at **Bandung**, Indonesia. Neither superpower was invited. President **Sukarno** told them that \"our peoples have been the voiceless ones in the world.\"",
          "They did not all think alike. Several of the 29, such as Turkey and Pakistan, had security treaties with Western powers. China and North Vietnam had communist governments. Others wanted no part of either side.",
          "But together they declared that \"**colonialism** in all its manifestations is an evil,\" which means in every form it takes. They called for an end to racial discrimination. They promised to share experts and to trade more with one another."
        ],
        image: {
          title: "Sukarno opens the Bandung Conference, 1955",
          caption: "President Sukarno of Indonesia, at the tall lectern, opens the conference at Bandung on 18 April 1955. Kepustakaan Presiden (the presidential library of Indonesia). Public domain.",
          url: "../assets/images/commons/soekarno-at-kaa-1a8dc1.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Soekarno_at_KAA.jpg"
        }
      },
      {
        title: "VII. A Third Answer",
        bullets: [
          "At the United Nations in **1960** Sukarno answered a philosopher who had divided the world into two groups: \"I think you have forgotten something.\" Forgotten were \"more than 1,000 million people\" who followed neither side.",
          "In September **1961** leaders of 25 countries met at Belgrade and began what became the **Non-Aligned Movement**. Aligned means lined up with one side. Non-aligned did not mean silent: they wrote to both superpowers and asked them to talk.",
          "**Kwame Nkrumah** of Ghana spoke in Accra in April **1960**, soon after France tested a nuclear bomb in the Sahara. \"We face neither East nor West: we face forward,\" he said. In the years after that Ghana took help from both sides: American, British and World Bank loans for a dam, and Soviet engineers to plan a cotton mill.",
          "It was not simple. Some of these governments leaned toward one side, and saying no to both superpowers did not make a leader a democrat. In 1960 Sukarno shut down Indonesia's elected parliament.",
          "Each superpower wanted friends, and each wanted to be safe. **What did they build to get both?** That is Topic 8.3."
        ],
        image: {
          title: "Kwame Nkrumah and John F. Kennedy, 1961",
          caption: "President Kwame Nkrumah of Ghana, on the right, with President John F. Kennedy in Washington, 8 March 1961. Photograph by Abbie Rowe, White House. Public domain.",
          url: "../assets/images/commons/president-john-f-kennedy-meets-with-the-president-of-the-republic-of-g-2bbd33.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:President_John_F._Kennedy_Meets_with_the_President_of_the_Republic_of_Ghana%2C_Osagyefo_Dr._Kwame_Nkrumah_(JFKWHP-AR6409-A).jpg"
        }
      }
    ]
  },
  map: {
    title: "Map: Who Was in the Room at Bandung?",
    url: "../assets/images/instructional-maps/topic-8-2.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-8-2.svg",
    caption: "A BeHistorical instructional map: the two superpowers, the lands of the 29 governments that met at Bandung in April 1955, and the places in today's story. It is drawn with modern outlines, so its borders are not exactly those of 1955.",
    intro: "Three colors: the United States, the Soviet Union, and the countries whose governments met at Bandung in 1955 without either of them.",
    prompt: "Find the two superpowers, and then the green countries. On which two continents are most of the green areas? Now look at Africa. In 1955 most of it was still ruled from Europe. How does that help to explain why so little of Africa is green? Finish with a prediction: why might each superpower want the green countries on its side?",
    notes: [
      "**Tan** marks the United States and **orange** marks the Soviet Union. **Green** marks the countries that sent a government to Bandung in April 1955.",
      "Twenty-nine governments came. Vietnam sent two, one from the North and one from the South. Only the north of Yemen is green, because the south was under British rule. The Gold Coast was still a British colony, with its own elected government. It became Ghana in 1957.",
      "A country that is not green was not always a colony. Bandung did not invite everyone.",
      "Green does not mean neutral. Turkey, Iraq, Pakistan, Thailand, the Philippines and Japan had security treaties with Western powers, and China and North Vietnam had communist governments."
    ]
  },
  deepReading: {
    title: "Whose Democracy?",
    desc: "A longer companion to the First & 10. Listen in on the kitchen argument, follow the word \"democratic\" as each side claims it, look at one building site through two captions, follow a leaflet into a restaurant in Czechoslovakia, sit in the hall at Bandung, and hear what Sukarno told the United Nations. Optional, for students who want to know more.",
    url: "deep-reading-topic-8-2-the-cold-war.html"
  },
  first10: {
    title: "First & 10: An Argument in a Kitchen",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 8.2 lesson path."
  },
  images: [],
  evidenceLab: {
    title: "Evidence Lab: Build and Test a Claim",
    task: "Choose one card from a superpower and one from the people who would not take a side. Name a detail in each.",
    prompt: "My claim is... One card shows... The other card shows... What these cards cannot show is..."
  },
  primarySource: {
    title: "Primary Source: Sukarno at Bandung, 1955",
    intro: "President Sukarno opened the conference at Bandung, Indonesia, on 18 April 1955. In the hall were leaders from 29 governments of Asia and Africa. Indonesia had fought the Dutch for its independence until 1949. \"Paramount\" means more important than anything else. \"Detestation\" means strong hatred. \"Guises\" are disguises. Dots show where words are left out.",
    text: "For many generations our peoples have been the voiceless ones in the world. We have been the unregarded, the peoples for whom decisions were made by others whose interests were paramount, the peoples who lived in poverty and humiliation. Then our nations demanded, nay fought for independence, and achieved independence, and with that independence came responsibility. ...<br><br>We are united, for instance, by a common detestation of colonialism in whatever form it appears. We are united by a common detestation of racialism. And we are united by a common determination to preserve and stabilise peace in the world. ...<br><br>And, I beg of you do not think of colonialism only in the classic form which we of Indonesia, and our brothers in different parts of Asia and Africa, knew. Colonialism has also its modern dress, in the form of economic control, intellectual control, actual physical control by a small but alien community within a nation. It is a skilful and determined enemy, and it appears in many guises. ...<br><br>What can we do? We can do much! We can inject the voice of reason into world affairs.",
    attribution: "President Sukarno of Indonesia, speech at the opening of the Bandung Conference, 18 April 1955",
    sourceLinks: [
      {
        label: "The full speech at the World and Japan Database, in English",
        url: "https://worldjpn.net/documents/texts/docs/19550418.S1E.html"
      }
    ],
    questions: [
      "Sukarno says that \"decisions were made by others.\" Who were the \"others\"? Use what had happened to Indonesia to explain why he begins this way.",
      "Not everyone in the hall agreed about the United States and the Soviet Union. Look at the three things he says \"unite\" them. Why might he choose these three, and leave the Cold War quarrel out?",
      "He says that colonialism has a \"modern dress.\" What does he mean? How could that idea be used against a rich country that offers help?"
    ]
  }
};
