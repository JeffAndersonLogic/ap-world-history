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
    topic: "Topic 8.5",
    title: "Decolonization After 1900",
    subtitle: "On one Sunday in 1958 a people in West Africa voted itself free. On the same day the same empire was fighting a war to keep another people from leaving. Why?",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain what nationalist leaders and parties in Asia and Africa asked for, from self-rule inside an empire to full independence.",
      kc: "KC-6.2.II.A",
      theme: "Governance"
    },
    {
      target: "I can compare how colonies became independent, some through talks and others through armed struggle.",
      kc: "KC-6.2.I.C",
      theme: "Governance"
    },
    {
      target: "I can explain how regional, religious and ethnic movements challenged colonial rule and the borders that empires had drawn.",
      kc: "KC-6.2.II.B",
      theme: "Governance"
    }
  ],
  successCriteria: [
    {
      criteria: "I can explain what two nationalist leaders or parties asked for, and how far each one wanted to go.",
      kc: "KC-6.2.II.A",
      theme: "Governance"
    },
    {
      criteria: "I can explain what one regional, religious or ethnic movement wanted, and connect it to a border or a union that an empire had made.",
      kc: "KC-6.2.II.B",
      theme: "Governance"
    },
    {
      criteria: "I can compare how one colony left by talks and one by war, with something alike and something different.",
      kc: "KC-6.2.I.C",
      theme: "Governance"
    },
    {
      criteria: "I can give a reason that helps to explain why the two colonies took different roads.",
      kc: "Unit 8: Learning Objective F",
      theme: "Governance"
    }
  ],
  collegeBoardKeyConcepts: [
    {
      code: "Thematic Focus, Governance (GOV)",
      theme: "Governance",
      text: "Governance",
      illustrativeExamples: []
    },
    {
      code: "Unit 8: Learning Objective F",
      theme: "Learning Objective",
      text: "Compare the processes by which various peoples pursued independence after 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.II.A",
      theme: "Governance",
      text: "Nationalist leaders and parties in Asia and Africa sought varying degrees of autonomy within or independence from imperial rule.",
      illustrativeExamples: [
        "Nationalist leaders and parties: Indian National Congress",
        "Nationalist leaders and parties: Ho Chi Minh in French Indochina (Vietnam)",
        "Nationalist leaders and parties: Kwame Nkrumah in British Gold Coast (Ghana)",
        "Nationalist leaders and parties: Gamal Abdel Nasser in Egypt"
      ]
    },
    {
      code: "KC-6.2.I.C",
      theme: "Governance",
      text: "After the end of World War II, some colonies negotiated their independence, while others achieved independence through armed struggle.",
      illustrativeExamples: [
        "Negotiated independence: India from the British Empire",
        "Negotiated independence: The Gold Coast from the British Empire",
        "Negotiated independence: French West Africa",
        "Independence through armed struggle: Algeria from the French empire",
        "Independence through armed struggle: Angola from the Portuguese empire",
        "Independence through armed struggle: Vietnam from the French empire"
      ]
    },
    {
      code: "KC-6.2.II.B",
      theme: "Governance",
      text: "Regional, religious, and ethnic movements challenged colonial rule and inherited imperial boundaries. Some of these movements advocated for autonomy.",
      illustrativeExamples: [
        "Regional, religious, and ethnic movements: Muslim League in British India",
        "Regional, religious, and ethnic movements: Québécois separatist movement in Canada",
        "Regional, religious, and ethnic movements: Biafra secessionist movement in Nigeria"
      ]
    }
  ],
  lecture: {
    title: "Decolonization After 1900: Who Gets Asked?",
    intro: "Follow a slip of paper with a question on it. Set up a page with three columns: what people asked for, what the empire answered, and how it ended. Give three rows to colonies that left by talks and three to colonies that left by war. Keep a strip at the bottom for three movements that wanted something else.",
    videos: [
      {
        title: "Decolonization After 1900 (Heimler's History, Topic 8.5)",
        url: "https://youtu.be/YrhcC7GSdDU",
        previewImage: "../assets/images/commons/lord-mountbatten-swears-in-jawaharlal-nehru-as-the-first-prime-ministe-2938fb.jpg",
        prompt: "Write down one colony that the video says left by talks and one that it says left by war. For each, write one thing people did to push the empire. Put a star beside anything that is not in today's lesson."
      }
    ],
    segments: [
      {
        title: "I. The Gift of a Yes",
        bullets: [
          "**28 September 1958.** Voters in Guinea, a French colony in West Africa, choose between two slips of paper. Yes accepts a new French constitution and **autonomy**: run many of your own affairs and stay tied to France. No means independence at once.",
          "Charles de Gaulle, the leader of France, had said so in Guinea a month earlier. France would not stop a colony that voted No, but there would be \"consequences.\"",
          "Guinea's leader, Ahmed Sékou Touré, gives the slip he did not use to a reporter: \"I make you a gift of my Yes.\" About 95 in 100 voters choose No.",
          "On the same Sunday France has hundreds of thousands of soldiers in **Algeria**, in a war to stop it from leaving."
        ],
        image: {
          title: "The other side of that Sunday",
          caption: "A Yes slip from the vote of 28 September 1958. It asks the question in French, in Arabic and in a Berber language, which suggests that it was printed for Algeria. Algerians voted that day too, but for them a No was not a way out. CC BY-SA 4.0.",
          url: "../assets/images/commons/1958-09-28-bulletin-referendum-fc13d9.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:1958-09-28-Bulletin_Referendum.jpg"
        }
      },
      {
        title: "II. What Did They Ask For?",
        bullets: [
          "A **nationalist** believes that their people should govern themselves. Nationalists did not all ask for the same thing.",
          "**A share.** The **Indian National Congress**, founded in 1885, first asked for more Indians in the government of India.",
          "**Autonomy.** By the 1920s many in the Congress wanted what Canada had. **Ho Chi Minh** declared Vietnam independent in 1945. In March 1946, with French troops arriving, he accepted less: \"a free state\" inside the French Union.",
          "**Independence.** The Congress called for complete independence in December 1929. In 1949 **Kwame Nkrumah** started a party in the Gold Coast with the slogan \"Self-Government Now.\"",
          "**Independence that is real.** Egypt was free on paper from 1922, but British soldiers stayed. **Gamal Abdel Nasser** and other officers removed the king in 1952. The last British soldiers left in June 1956, and a month later Nasser took over the company that ran the Suez Canal."
        ],
        image: {
          title: "Ho Chi Minh in France, 1946",
          caption: "Ho Chi Minh shakes hands with Marius Moutet, the French minister in charge of the colonies, after signing a limited agreement in September 1946. Three months later the fighting in the south became a war across the whole country. Public domain.",
          url: "../assets/images/commons/vietnam-france-modus-vivendi-1a36f7.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Vietnam_France_modus_vivendi.JPG"
        }
      },
      {
        title: "III. The Road of Talks",
        bullets: [
          "**India.** For about thirty years the Congress organized boycotts, marches and strikes, and tens of thousands went to jail. After the war Britain was deep in debt. British ministers, the Congress and the Muslim League talked, and British rule ended in **August 1947**.",
          "**The Gold Coast.** In 1948 police in Accra shot three ex-soldiers who were taking a letter to the governor. In 1950 Nkrumah was jailed after his party called strikes. In 1951 he won an election from his cell, and the governor let him out to help govern. On **6 March 1957** the Gold Coast became Ghana.",
          "**French West Africa.** Eight colonies voted on the same day in 1958. Guinea chose No and lost French aid. The other seven chose Yes and autonomy. By the end of **1960** all of them were independent, by agreement.",
          "Talks were not a gift. People had to push to get them."
        ],
        image: {
          title: "At the crossroads in Accra",
          caption: "A modern photograph of the monument in Accra to the three ex-soldiers who were shot on 28 February 1948: Sergeant Adjetey, Corporal Attipoe and Private Odartey Lamptey. Photograph by Obruni, Public domain.",
          url: "../assets/images/commons/accra-riots-1-faf75b.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Accra_Riots_1.jpg"
        }
      },
      {
        title: "IV. The Road of War",
        bullets: [
          "**Vietnam.** Fighting began in the south in September 1945. The agreement of 1946 broke down over what \"free\" meant and over the south. In November French ships shelled the port of Haiphong, and the war spread across the country. In May **1954** Vietnamese forces captured the French base at **Dien Bien Phu**, and France agreed to leave.",
          "**Algeria.** On 1 November 1954 the **National Liberation Front (FLN)** attacked police and army posts. Its leaflet offered France talks as well. The French prime minister answered that Algeria was part of France.",
          "The war in Algeria lasted more than seven years. The FLN bombed cafés and killed civilians. The French army used torture and moved about two million villagers into camps. Estimates of the Algerian dead run from about 250,000 to 1.5 million. Algerians voted for independence in July **1962**.",
          "**Angola.** In 1960 Angolan nationalists asked Portugal for talks. The ruling party's newspaper made fun of them: Angola was a province, so there was nothing to talk about. War began in 1961. In April **1974** officers in Lisbon, tired of the wars in Africa, overthrew their own dictatorship. Cease-fires followed, then an agreement in January 1975. Angola became independent that November."
        ],
        image: {
          title: "The Geneva Conference, 1954",
          caption: "Delegates meet in Geneva, Switzerland, to talk about Vietnam, Laos and Cambodia. France agreed to leave. The war had spread when talks broke down, and it ended with talks. US Army photograph. Public domain.",
          url: "../assets/images/commons/1954-geneva-conference-b58d28.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:1954_Geneva_Conference.jpg"
        }
      },
      {
        title: "V. Why Two Roads?",
        bullets: [
          "Start with what was alike. Look back at your page. On both roads, who asked? Who was arrested? How did it end?",
          "Now three things that help to explain why an empire said no. **Who lived there:** about a million Europeans lived in Algeria, one person in ten.",
          "**What the empire called the place:** France said that Algeria was part of France. Portugal called Angola a province.",
          "**What was happening at home:** Portugal was a dictatorship, so nobody could vote the war away.",
          "Then test those reasons on Vietnam, which had few French settlers. What was going on in France in 1946?"
        ],
        image: {
          title: "Algiers, January 1960",
          caption: "A barricade built by European settlers in Algiers. They were protesting against their own government, because de Gaulle had said that Algerians should decide their future. Photograph credited to Michel Marcheux, digitized by Christophe Marcheux, CC BY-SA 3.0.",
          url: "../assets/images/commons/semaine-des-barricades-alger-1960-haute-qualite-1f5664.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Semaine_des_barricades_Alger_1960_Haute_Qualit%C3%A9.jpg"
        }
      },
      {
        title: "VI. Whose Country Is It?",
        bullets: [
          "Empires had drawn borders around many different peoples. Some of those peoples wanted another border, or more say inside it.",
          "**A religious movement.** The **Muslim League** said that it spoke for the Muslims of British India, about a quarter of the people. In 1940 it called for \"independent states\" where most people were Muslim. In 1946 it accepted, for a few weeks, a plan for self-rule inside one India.",
          "**An ethnic and regional movement.** Britain had joined many peoples into one colony, Nigeria. After thousands of **Igbo** people were killed in 1966, the southeast declared itself a country, **Biafra**, in 1967. Nigeria fought to stop it. Between 500,000 and 3 million people died, most of them from hunger, by most estimates.",
          "**A movement with a ballot.** Britain took Québec from France in 1763. In 1867 it became a province of a new country, Canada, under a British law. Many **Québécois** wanted a **sovereign** Québec, one that ruled itself, and still shared a currency with Canada. In **1980** voters were asked to let their government bargain for that (about 60 in 100 said No). They voted again in **1995**, when the question asked if Québec should \"become sovereign\" (No won by about one vote in a hundred)."
        ],
        image: {
          title: "Lahore, March 1940",
          caption: "Leaders of the Muslim League at the meeting that called for \"independent states.\" The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/all-india-muslim-league-working-committee-lahore-1940-fa76d8.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:All_India_Muslim_League_Working_Committee_Lahore_1940.jpg"
        }
      },
      {
        title: "VII. Put It Together",
        bullets: [
          "Retell your page: they asked, the empire answered, and it ended with talks or with war.",
          "Pick one row from each road. What was alike in how the two peoples went about it? What was different?",
          "Then the strip at the bottom. How was the question that those three movements asked different from the one that Nkrumah asked?",
          "The flags changed. Most of the borders did not. **What did the new countries do with what the empires had left them?** That is Topic 8.6."
        ],
        image: {
          title: "Still asking, 2017",
          caption: "Men who were wounded fighting for Biafra meet to talk about a new movement for independence, almost fifty years after the war. Photograph by Chika Oduah, Voice of America. Public domain.",
          url: "../assets/images/commons/disabled-biafran-war-veterans-f55e04.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Disabled_Biafran_war_veterans.jpg"
        }
      }
    ]
  },
  map: {
    title: "Map: Two Roads Out of Empire",
    url: "../assets/images/instructional-maps/topic-8-5.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-8-5.svg",
    caption: "A BeHistorical instructional map: six places that became independent between 1947 and 1975, and three places where a movement wanted something else. It is drawn with modern outlines, so its borders are not exactly those of the time.",
    intro: "Two colors for two roads. Three dots for three movements.",
    prompt: "Find French West Africa (Guinea was one of its eight colonies) and then Algeria. They are neighbors, and France ruled both. Which road did each one take? Next, find the three dots. Which dot lies inside a shaded place? What does the color of that place tell you? Then name one thing about these roads that a map cannot show you.",
    notes: [
      "**Gold** marks places that left their empire by talks. **Purple** marks places that left after a war for independence.",
      "French West Africa was eight colonies. Guinea became independent in 1958 and the other seven in 1960.",
      "The dots mark Lahore, where the Muslim League called for \"independent states\" in 1940; Biafra, in southeastern Nigeria; and Québec, in Canada.",
      "Nigeria also became independent by talks, in 1960. It is not shaded, because today's story about it is the war over Biafra.",
      "Many more colonies became independent in these years. These are the ones in today's story."
    ]
  },
  deepReading: {
    title: "Six Ballots",
    desc: "A longer companion to the First & 10. Follow six votes from the end of empire: one that a crowd pushed for, one that was promised and never held, one won from a prison cell, one that was rigged, one whose winners could not agree on what it meant, and one held by a people who had not been asked. Optional, for students who want to know more.",
    url: "deep-reading-topic-8-5-decolonization.html"
  },
  first10: {
    title: "First & 10: Who Gets Asked?",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 8.5 lesson path."
  },
  images: [],
  evidenceLab: {
    title: "Evidence Lab: Build and Test a Claim",
    task: "Choose two cards from two different places. Name a detail in each.",
    prompt: "My claim is... One card shows... The other card shows... What these cards cannot show is..."
  },
  primarySource: {
    title: "Primary Source: To the Algerian People, 1954",
    intro: "On 1 November 1954 a new group, the National Liberation Front, attacked police and army posts across Algeria. The same day it gave out this leaflet. \"Proclamation\" means a public announcement. \"Sovereign\" means ruling itself. \"Subjugate\" means to bring under control by force. \"Animated by good faith\" means being honest. \"The right to dispose of themselves\" means the right to decide their own future. Dots show where words are left out.",
    text: "... colonialism, our only blind and obstinate enemy, which has always refused to grant the least freedom by peaceful means. ...<br><br>Goal: NATIONAL INDEPENDENCE by: The restoration of the sovereign, democratic and social Algerian state, within the framework of Islamic principles. The respect of all fundamental liberties without distinction of race or religion ...<br><br>... in order to prove our real desire for peace, to limit the number of human lives lost and the amount of blood spilled, we propose to French authorities an honorable platform of discussion, if these latter are animated by good faith and recognize once and for all in the people they subjugate the right to dispose of themselves ...<br><br>French cultural and economic interests, honestly acquired, will be respected, as will persons and families. All Frenchmen wishing to remain in Algeria will have the choice between their nationality of origin ... or they will opt for Algerian nationality ...",
    attribution: "Proclamation of the National Liberation Front, 1 November 1954. Translated from French by Mitch Abidor for the Marxists Internet Archive",
    sourceLinks: [
      {
        label: "The full text at the Marxists Internet Archive",
        url: "https://www.marxists.org/history/algeria/1954/proclamation.htm"
      }
    ],
    questions: [
      "The leaflet speaks to more than one group of people. Find a part that is meant for the Europeans who lived in Algeria. What does it promise them? Why would the FLN want them to read it?",
      "The writers say that colonialism \"has always refused to grant the least freedom by peaceful means.\" Why would they want readers to know that on the first day of a war?",
      "The French prime minister answered that Algeria was part of France. Read the offer of talks again. Which part of it could a government that believed this not accept? Explain why."
    ]
  }
};
