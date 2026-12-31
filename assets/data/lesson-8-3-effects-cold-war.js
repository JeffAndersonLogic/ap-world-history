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
    topic: "Topic 8.3",
    title: "Effects of the Cold War",
    subtitle: "The two superpowers reached for the same three tools: alliances, nuclear weapons and other people's wars. What happened when somebody said no?",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain how military alliances and nuclear weapons grew during the Cold War, and how each side's moves were connected to the other's.",
      kc: "KC-6.2.IV.D",
      theme: "Governance"
    },
    {
      target: "I can explain how wars in Korea, Angola and Nicaragua became proxy wars.",
      kc: "KC-6.2.IV.D",
      theme: "Governance"
    },
    {
      target: "I can compare the ways in which the United States and the Soviet Union sought to maintain influence during the Cold War.",
      kc: "Unit 8: Learning Objective C",
      theme: "Governance"
    }
  ],
  successCriteria: [
    {
      criteria: "I can explain how a move by one superpower was connected to a move by the other, with a specific detail for each.",
      kc: "Skill 5.B: Making Connections",
      theme: "Governance"
    },
    {
      criteria: "I can explain how an alliance helped a superpower to keep its influence.",
      kc: "KC-6.2.IV.D",
      theme: "Governance"
    },
    {
      criteria: "I can explain what local people were fighting about in one war, and what a superpower added to it.",
      kc: "KC-6.2.IV.D",
      theme: "Governance"
    },
    {
      criteria: "I can compare how the two superpowers kept their influence, with one likeness, one difference and a reason for the difference.",
      kc: "Unit 8: Learning Objective C",
      theme: "Governance"
    }
  ],
  collegeBoardKeyConcepts: [
    {
      code: "Thematic Focus, Governance (GOV)",
      theme: "Governance",
      text: "A variety of internal and external factors contribute to state formation, expansion, and decline. Governments maintain order through a variety of administrative institutions, policies, and procedures, and governments obtain, retain, and exercise power in different ways and for different purposes.",
      illustrativeExamples: []
    },
    {
      code: "Unit 8: Learning Objective C",
      theme: "Learning Objective",
      text: "Compare the ways in which the United States and the Soviet Union sought to maintain influence over the course of the Cold War.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.IV.D",
      theme: "Governance",
      text: "The Cold War produced new military alliances, including NATO and the Warsaw Pact, and led to nuclear proliferation and proxy wars between and within postcolonial states in Latin America, Africa, and Asia.",
      illustrativeExamples: [
        "Korean War",
        "Angolan Civil War",
        "Sandinista-Contras conflict in Nicaragua"
      ]
    }
  ],
  lecture: {
    title: "Effects of the Cold War: Three Tools and One Question",
    intro: "American and Soviet tanks once faced each other on a street in Berlin, and nobody fired. Follow the story out of that street. Make two columns in your notes, one for each superpower. For each tool, write what each side did, and what happened when somebody said no.",
    videos: [
      {
        title: "The Effects of the Cold War, Explained (Heimler's History, Topic 8.3)",
        url: "https://youtu.be/jKzb9vQeu2Y",
        previewImage: "../assets/images/commons/us-army-tanks-face-off-against-soviet-tanks-berlin-1961-dfaf97.jpg",
        prompt: "Write down one thing from the video that both superpowers did, and one thing that only one of them did. Beside each, write where you met it in today's lesson, or write \"new to me.\""
      }
    ],
    segments: [
      {
        title: "I. Two Rows of Tanks",
        bullets: [
          "Berlin, **27 October 1961**. At the crossing that Americans call Checkpoint Charlie, American tanks and ten Soviet tanks face each other, about a hundred yards apart.",
          "They stay for about sixteen hours. Then the Soviet tanks leave, and a little later the American tanks do too. Nobody has fired a shot.",
          "Behind each row stand a team of allies and thousands of nuclear weapons. One shot could start a war that nobody could win.",
          "The two superpowers never fought a full-scale war against each other, even though their forces sometimes clashed. They went on competing for **influence**: the power to shape what other countries do without ruling them."
        ],
        image: {
          title: "Checkpoint Charlie, October 1961",
          caption: "American tanks, nearer to the camera, face Soviet tanks at the far end of the street in Berlin. US Army photograph. Public domain.",
          url: "../assets/images/commons/us-army-tanks-face-off-against-soviet-tanks-berlin-1961-dfaf97.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:US_Army_tanks_face_off_against_Soviet_tanks%2C_Berlin_1961.jpg"
        }
      },
      {
        title: "II. Friends Who Promise to Fight",
        bullets: [
          "A **military alliance** is a group of countries that promise to help defend one another. **NATO** (1949) joined the United States, Canada and ten countries of Western Europe. The **Warsaw Pact** (1955) joined the Soviet Union and seven countries of Eastern Europe.",
          "In May 1955 West Germany joined NATO. Days later the Warsaw Pact was signed. The Soviet Union had been invaded by Germany fourteen years before, and it feared a new German army.",
          "**Hungary, 1956.** Hungarians rose up in October. On 31 October leaders in Moscow decided to crush the uprising. On 1 November Hungary's government said that it was leaving the Warsaw Pact. On 4 November Soviet tanks attacked Budapest. About 2,500 Hungarians were killed.",
          "**France, 1966.** President Charles de Gaulle took French forces out from under NATO's command and told foreign troops to leave. The Americans argued, and then they moved out. France stayed in the treaty."
        ],
        image: {
          title: "A Soviet tank in Budapest, 1956",
          caption: "People watch from the side of a square in Budapest, the capital of Hungary. A Soviet tank stands behind a broken barricade. Published by the CIA, the American spy agency. Public domain.",
          url: "../assets/images/commons/soviet-tank-in-budapest-1956-5e2e12.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Soviet_tank_in_Budapest_1956.jpg"
        }
      },
      {
        title: "III. Weapons Nobody Wants to Use",
        bullets: [
          "The United States built the first atomic bombs in **1945**. The Soviet Union tested its own in **1949**. In an **arms race**, each side builds more because the other side is building more.",
          "In 1962 the United States had about 25,000 nuclear weapons and the Soviet Union about 3,000. In 1986 the Soviet Union had about 40,000 and the United States about 23,000.",
          "**Deterrence** means trying to stop an attack by making the other side afraid of what you would do back: if you attack me, I can still destroy you.",
          "**Nuclear proliferation** is the spread of the bomb to more countries: Britain tested one in 1952, France in 1960 and China in 1964.",
          "**October 1962.** The United States had missiles in Turkey, next door to the Soviet Union. The Soviet Union secretly put missiles in Cuba, ninety miles from the United States. On 27 October President Kennedy offered in public not to invade Cuba if the missiles went, and promised in private that the ones in Turkey would go too. The next day the Soviet leader agreed to take his out."
        ],
        image: {
          title: "Cuba from above, October 1962",
          caption: "A Soviet missile site in Cuba, photographed by an American spy plane. CIA. Public domain.",
          url: "../assets/images/commons/u2-image-of-cuban-missile-crisis-3fae9b.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:U2_Image_of_Cuban_Missile_Crisis.jpg"
        }
      },
      {
        title: "IV. Korea: Two States, One War",
        bullets: [
          "In a **proxy war**, big powers back different sides in somebody else's war instead of fighting each other openly.",
          "Korea had been a colony of Japan. In 1945 two American officers picked a line, the 38th parallel: Soviet troops north of it, Americans south. By 1948 there were two governments, and each said that all of Korea was its own.",
          "Kim Il Sung, in the North, asked the Soviet leader, Joseph Stalin, to back an invasion. In 1950 Stalin said yes. The North invaded on **25 June 1950**.",
          "The United States led an army for the United Nations, in the open. The Soviet Union sent weapons and advisers, and hid the fact that its pilots were flying. Communist China sent hundreds of thousands of soldiers.",
          "The fighting stopped in July 1953, close to where it had started. About three million people had died, most of them Korean and more than half of them civilians."
        ],
        image: {
          title: "Haengju, Korea, June 1951",
          caption: "A Korean girl carries her brother on her back past a stalled American tank. Photograph by Major R. V. Spencer, US military. Public domain.",
          url: "../assets/images/commons/koreanwarrefugeewithbaby-cropped-5b9bca.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:KoreanWarRefugeeWithBaby_(cropped).jpg"
        }
      },
      {
        title: "V. Angola: Three Movements, Many Helpers",
        bullets: [
          "Angola was a colony of Portugal. In 1974 a new government in Portugal decided to let its colonies go. Three Angolan movements had fought the Portuguese. Now they fought one another, because each wanted to rule. Independence day was **11 November 1975**.",
          "The **MPLA** held the capital, Luanda. It had Soviet weapons and Cuban soldiers. The **FNLA** and **UNITA** had secret American money and weapons, and South Africa sent troops on their side.",
          "The helpers had minds of their own. Fidel Castro sent Cuba's soldiers without telling Moscow first.",
          "On independence day the MPLA declared its own government in Luanda. In December 1975 the American Senate voted against any more secret money. American help to UNITA began again in the 1980s, and the fighting went on, with breaks, until 2002, years after the Cold War ended. At least half a million people died in all."
        ],
        image: {
          title: "A Cuban tank in Angola",
          caption: "A Cuban tank on a city street in Angola. The photographer is not recorded. Its page at Wikimedia Commons gives the date 1976. The United States government printed it in 1982 in a booklet about Cuba's armed forces and the Soviet Union. Public domain.",
          url: "../assets/images/commons/cuban-pt-76-angola-eeacfc.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Cuban_PT-76_Angola.JPG"
        }
      },
      {
        title: "VI. Nicaragua: A Revolution and Its Enemies",
        bullets: [
          "The Somoza family had ruled Nicaragua for more than forty years, mostly with American support. In July **1979** a revolution led by the **Sandinistas** threw them out.",
          "The new government gave land to poor farmers and taught people to read. At times it shut down newspapers that opposed it, and it took weapons from Cuba and the Soviet Union.",
          "President Ronald Reagan feared a second Cuba. From 1981 the CIA paid, armed and trained rebels called the **Contras**, and in early 1984 it had mines laid in Nicaragua's harbors.",
          "In October 1984 Congress cut off the money. People in the White House secretly kept weapons going to the Contras anyway. In 1986 the World Court ruled that the United States had broken international law. The United States did not accept the ruling.",
          "The war killed about 30,000 people. In 1990 the Sandinistas lost an election and gave up power, and the Contras put down their guns."
        ],
        image: {
          title: "Contra fighters, 1987",
          caption: "Women and men who fought with the Contras, in southeastern Nicaragua, 1987. Photograph by Tiomono, Wikimedia Commons, CC BY-SA 3.0.",
          url: "../assets/images/commons/contra-commandas-1987-316cc9.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Contra_commandas_1987.jpg"
        }
      },
      {
        title: "VII. Who Could Say No?",
        bullets: [
          "Go back over your two columns. Which tools did both superpowers use? Did they use them in the same way?",
          "Now look only at the times when somebody said no: Hungary in 1956, France in 1966, the American Senate in 1975, Congress in 1984.",
          "Be careful. In **1954** the CIA helped to overthrow the elected president of **Guatemala**. A good comparison has to fit that too.",
          "And ask who paid. The two superpowers never fought a full war against each other. Koreans, Angolans and Nicaraguans had reasons of their own to fight, and weapons from far away helped to make their wars longer and deadlier.",
          "China sent an army into Korea and later built its own bomb. **How did communists come to rule the country with the most people on Earth?** That is Topic 8.4."
        ],
        image: {
          title: "Soviet tanks in Berlin, October 1961",
          caption: "Soviet tanks and their crews in Berlin during the same standoff, with a guard in front of them. CIA. Public domain.",
          url: "../assets/images/commons/soviet-tanks-in-berlin-1961-8c61a5.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Soviet_tanks_in_Berlin_1961.jpg"
        }
      }
    ]
  },
  map: {
    title: "Map: Two Alliances, and Three Wars Somewhere Else",
    url: "../assets/images/instructional-maps/topic-8-3.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-8-3.svg",
    caption: "A BeHistorical instructional map: the members of NATO and the Warsaw Pact in 1960, the three proxy wars in today's story, and two of the places where a superpower put missiles on a friend's land. It is drawn with modern outlines, so its borders are not exactly those of 1960.",
    intro: "Three colors: NATO in 1960, the Warsaw Pact in 1960, and three places where a proxy war was fought.",
    prompt: "Find the two alliances, and one place where their colors touch. Now find the three proxy wars. Is any of them inside an alliance? Use the map to suggest why the superpowers' rivalry turned into shooting in those places and not in Berlin. Then find Turkey and Cuba. What do you notice about where each one is?",
    notes: [
      "**Gold** marks the members of NATO in 1960 and **purple** marks the members of the Warsaw Pact in 1960. **Green** marks Korea, Angola and Nicaragua.",
      "Germany was two countries from 1949 to 1990. West Germany was in NATO and East Germany was in the Warsaw Pact. Berlin was inside East Germany.",
      "The three wars did not happen at the same time: Korea from 1950 to 1953, Angola from 1975 to 2002, and Nicaragua in the 1980s.",
      "These were not the only proxy wars of the Cold War. They are the three in today's story."
    ]
  },
  deepReading: {
    title: "Somebody Else's War",
    desc: "A longer companion to the First & 10. Stand with the crews at Checkpoint Charlie, read the last messages from Budapest, count missiles in two countries, follow Kim Il Sung to Moscow, and see what Angolans and Nicaraguans were fighting about. Optional, for students who want to know more.",
    url: "deep-reading-topic-8-3-effects-cold-war.html"
  },
  first10: {
    title: "First & 10: Two Rows of Tanks",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 8.3 lesson path."
  },
  images: [],
  evidenceLab: {
    title: "Evidence Lab: Build and Test a Claim",
    task: "Choose one card about each superpower. Name a detail in each.",
    prompt: "My claim is... One card shows... The other card shows... What these cards cannot show is..."
  },
  primarySource: {
    title: "Primary Source: Khrushchev to Kennedy, 1962",
    intro: "On 27 October 1962 Nikita Khrushchev, the leader of the Soviet Union, wrote to President John Kennedy. American spy planes had found Soviet missiles in Cuba, and American ships were stopping ships on the way there. Moscow Radio read the letter out, so the whole world could hear it. \"Adjoins\" means is right next door to. \"Sentries\" are guards. \"Accord\" means give. \"Analogous means\" are weapons of the same kind. Dots show where words are left out.",
    text: "You are disturbed over Cuba. You say that this disturbs you because it is 90 miles by sea from the coast of the United States of America. But Turkey adjoins us; our sentries patrol back and forth and see each other. Do you consider, then, that you have the right to demand security for your own country and the removal of the weapons you call offensive, but do not accord the same right to us? You have placed destructive missile weapons, which you call offensive, in Turkey, literally next to us. ...<br><br>I therefore make this proposal: We are willing to remove from Cuba the means which you regard as offensive. We are willing to carry this out and to make this pledge in the United Nations. Your representatives will make a declaration to the effect that the United States, for its part, considering the uneasiness and anxiety of the Soviet State, will remove its analogous means from Turkey.",
    attribution: "Nikita Khrushchev to John F. Kennedy, 27 October 1962. Translated from Russian. Foreign Relations of the United States, 1961-1963, vol. VI, doc. 66",
    sourceLinks: [
      {
        label: "The full letter at the US Office of the Historian",
        url: "https://history.state.gov/historicaldocuments/frus1961-63v06/d66"
      }
    ],
    questions: [
      "Khrushchev says \"which you call offensive\" and \"which you regard as offensive.\" Why might he keep adding those words? What does he want Kennedy to notice?",
      "The letter was read out on the radio for the world to hear. How might that have shaped what Khrushchev wrote? What does he not say about how the missiles got to Cuba?",
      "What does Khrushchev want for Turkey, and what does he offer in return? In the end Kennedy agreed about Turkey only in private. Why might he have wanted that part kept secret?"
    ]
  }
};
