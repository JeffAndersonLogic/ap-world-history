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
    unit: "Unit 7: Global Conflict",
    topic: "Topic 7.8",
    title: "Mass Atrocities After 1900",
    subtitle: "Extremist groups took power and attacked whole groups of people they called enemies: why it happened to these people, why it happened then, and what survivors and the world did next",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain how the Nazis, an extremist group in power, set out to destroy the Jews of Europe in the Holocaust.",
      kc: "KC-6.2.III.C",
      theme: "Social Interactions and Organization"
    },
    {
      target: "I can explain the causes of another mass atrocity after 1900: why it happened to that group, and why it happened then.",
      kc: "KC-6.2.III.C",
      theme: "Social Interactions and Organization"
    },
    {
      target: "I can explain what followed from mass atrocities after 1900, and how one event is connected to another.",
      kc: "KC-6.2.III.C",
      theme: "Social Interactions and Organization"
    }
  ],
  successCriteria: [
    {
      criteria: "I can explain how the Nazis moved from lies and laws to mass murder, and what the war made possible.",
      kc: "KC-6.2.III.C",
      theme: "Social Interactions and Organization"
    },
    {
      criteria: "I can explain why one other group (the Armenians, the people of Ukraine, a group in Cambodia, or the Tutsi of Rwanda) was attacked at that time, and say one way the causes were different from the causes of the Holocaust.",
      kc: "KC-6.2.III.C",
      theme: "Social Interactions and Organization"
    },
    {
      criteria: "I can explain one consequence for people and one consequence for law, and connect two events with a reason after the word \"because.\"",
      kc: "KC-6.2.III.C",
      theme: "Social Interactions and Organization"
    }
  ],
  collegeBoardKeyConcepts: [
    {
      code: "Unit 7: Learning Objective H",
      theme: "Learning Objective",
      text: "Explain the various causes and consequences of mass atrocities in the period from 1900 to the present.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.III.C",
      theme: "Social Interactions and Organization",
      text: "The rise of extremist groups in power led to the attempted destruction of specific populations, notably the Nazi killing of the Jews in the Holocaust during World War II, and to other atrocities, acts of genocide, or ethnic violence.",
      illustrativeExamples: [
        "Armenians in the Ottoman Empire during and after World War I",
        "Cambodia during the late 1970s",
        "Tutsi in Rwanda in the 1990s",
        "Ukraine in the Soviet Union in the 1920s and 1930s"
      ]
    }
  ],
  lecture: {
    title: "Mass Atrocities After 1900: A Crime Without a Name",
    intro: "Ask two questions about every case: Why this group? Why then? The answers are not the same from case to case. Then follow one thread through all of it: a student's question becomes a word, the word becomes a law, and the law, much later, reaches a court. Take your time. This is hard to read.",
    videos: [
      {
        title: "Heimler's History, AP World Topic 7.8",
        url: "https://www.youtube.com/watch?v=-zGOqCqqX-w",
        previewImage: "../assets/images/commons/armenian-genocide-memorial-complex-landscape-in-the-morning-after-comm-5a75fe.jpg",
        prompt: "Choose one case in the video. Listen for one reason it happened to that group and one reason it happened at that time. If a number in the video is different from the number on this page, write down both. Counts of the dead are estimates, and historians do not all agree."
      }
    ],
    segments: [
      {
        title: "I. A Crime With No Name",
        bullets: [
          "During World War I the government of the Ottoman Empire deported and killed huge numbers of its own Armenian people. After the war **Talaat Pasha**, one of its top leaders, was sentenced to death by a court in his own country. He had already escaped to Germany.",
          "In **March 1921** an Armenian named Soghomon Tehlirian shot Talaat dead in Berlin. A jury let Tehlirian go.",
          "Britain also freed the Ottoman suspects it had been holding on the island of Malta. **Raphael Lemkin**, a Polish Jewish student who soon studied law, later remembered what he asked when he read that news: \"Why is a man punished when he kills another man, yet the killing of a million is a lesser crime than the killing of an individual?\" No law between countries had an answer.",
          "A **mass atrocity** is terrible violence, on purpose, against a very large number of people. In each case here, **extremists** held power: people who will use any means, violence included, to force their idea of how a country should be."
        ],
        image: {
          title: "Raphael Lemkin",
          caption: "Raphael Lemkin, who later made the word \"genocide.\" The photograph has no date. American Jewish Historical Society, at the Center for Jewish History, New York. No known copyright restrictions.",
          url: "../assets/images/commons/raphael-lemkin-photograph-6-ff1aaa.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Raphael_Lemkin,_Photograph_6.jpg"
        }
      },
      {
        title: "II. Before the Law: The Armenians, 1915",
        bullets: [
          "**Why this group?** About 1.5 million Armenians, most of them Christians, lived in the Ottoman Empire. The nationalists in control, often called the **Young Turks**, wanted a nation that was Turkish and Muslim.",
          "**Why then?** In **January 1915** Russia badly beat an Ottoman army near many Armenian towns. Most Armenian soldiers had been loyal. Some Armenians had joined the Russians. The leaders blamed Armenians as a people.",
          "In **April 1915** Armenian leaders were arrested in the capital. From May families were forced from their homes and marched toward the desert of Syria. Many were killed; many died of hunger, thirst and disease. At least **664,000** people died, and possibly as many as **1.2 million**.",
          "**What followed?** Britain, France and Russia promised to punish the leaders, but most got away. Survivors began again in other lands. Most historians call it a **genocide**. The government of Turkey says that it was not."
        ],
        image: {
          title: "An orphanage in Alexandropol",
          caption: "Children at an orphanage of Near East Relief, an American charity, in Alexandropol (now Gyumri, Armenia). They stand so that they spell out \"America we thank you.\" The year is not certain. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/armenian-orphans-of-the-near-east-relief-orphanage-in-alexandropol-now-30902e.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Armenian_orphans_of_the_Near_East_Relief_orphanage_in_Alexandropol_(now_Gyumri,_Armenia).jpg"
        }
      },
      {
        title: "II. Before the Law: Ukraine, 1932 and 1933",
        bullets: [
          "In Topic 7.4 Stalin's government took over the farms, and a famine killed at least 5 million people across the Soviet Union. About **3.5 to 3.9 million** of them died in **Ukraine**. Kazakhstan lost an even larger share of its people.",
          "Villages were told to hand over more grain than they could spare. A village that fell short could go on a **blacklist**, and no goods could reach it. In **January 1933** an order signed by Stalin stopped peasants from leaving Ukraine to look for food.",
          "**Why then?** Stalin wanted grain for the cities and the factories. He also feared peasants who fought back, and a Ukraine that might want to be its own nation. Police arrested thousands of Ukrainian writers, teachers and church leaders.",
          "Most historians agree that the government's own policies caused the famine. They disagree about its **intent**: to break the peasants, or to destroy Ukrainians as a people. Ukraine calls the famine the **Holodomor**, which means death by hunger.",
          "**What followed?** The Soviet government said that there was no famine, and for more than fifty years families spoke of it only in private. Nobody who gave the orders ever stood trial for it."
        ],
        image: {
          title: "A memorial in Kyiv",
          caption: "The memorial to the victims of the famine in Kyiv, Ukraine. A modern photograph, July 2012, by Andriy155. CC BY 3.0.",
          url: "../assets/images/commons/holodomor-genocide-memorial-kyiv-62adee.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Holodomor_Genocide_Memorial_Kyiv.JPG"
        }
      },
      {
        title: "III. The Holocaust: From Lies to Mass Murder",
        bullets: [
          "**Why this group?** In 1933 Jews were less than one percent of the people of Germany. **Antisemitism**, the hatred of Jews, was centuries old. The Nazis said Jews were a separate race and an enemy inside the nation, and blamed them for losing World War I. None of it was true.",
          "**Step by step.** 1933: Jews were pushed out of government jobs. **1935**: a law took away their citizenship. **November 1938**: more than 1,400 synagogues burned, and about 26,000 Jewish men were sent to camps. Most countries would not agree to take more refugees.",
          "**Why then?** War. Germany conquered Poland in 1939 and invaded the Soviet Union in 1941, and millions more Jews came under Nazi rule. Many were forced into a **ghetto**. Units shot Jews town by town. Then came camps built for killing. By 1945 the Nazis and those who helped them had murdered **six million Jews**, two out of every three in Europe. This is the **Holocaust**.",
          "They also murdered more than 3 million Soviet prisoners of war, at least 250,000 Roma and at least 250,000 people with disabilities. Jews **resisted**: about 700 young people fought in the Warsaw ghetto in 1943, and others buried an archive so that the truth would be found."
        ],
        image: {
          title: "The Great Synagogue of Warsaw",
          caption: "The Great Synagogue of Warsaw, Poland, before 1898. Before the war about three in ten people in the city were Jewish. German forces blew this building up on 16 May 1943. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/wielka-synagoga-w-warszawie-przed-1898-4f97be.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Wielka_Synagoga_w_Warszawie_przed_1898.jpg"
        }
      },
      {
        title: "IV. A Word and a Law",
        bullets: [
          "Lemkin escaped to the United States. The Nazis murdered 49 members of his family. In **1944** he joined a Greek word for a people, *genos*, to *-cide*, from Latin, which means killing: **genocide**, the attempt to destroy a group of people because of who they are.",
          "At **Nuremberg** in 1945 and 1946 the Allies put 22 Nazi leaders on trial. The judges said that crimes are \"committed by men, not by abstract entities.\" A leader could not hide behind his government. But genocide was still not a crime in law.",
          "On **9 December 1948** the United Nations passed the **Genocide Convention**, 56 votes to none. A convention is an agreement between countries. This one made two promises: to **prevent** genocide and to **punish** it.",
          "It protects national, ethnic, racial and religious groups. Political groups were left off the list. Someone must prove **intent**: that the leaders meant to destroy the group."
        ],
        image: {
          title: "On trial at Nuremberg",
          caption: "Nazi leaders in the dock at Nuremberg, Germany, 1945 or 1946. Photograph by Ray D'Addario, U.S. National Archives. Public domain.",
          url: "../assets/images/commons/nuremberg-trials-looking-down-on-defendants-dock-circa-1945-1946-nara-fffe03.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Nuremberg_Trials._Looking_down_on_defendants_dock,_circa_1945-1946._-_NARA_-_540127.jpg"
        }
      },
      {
        title: "V. After the Law: Cambodia, 1975 to 1979",
        bullets: [
          "On **17 April 1975** the **Khmer Rouge**, a Communist army, won a civil war and took the capital, Phnom Penh. That same day they began ordering its two million people out to the countryside.",
          "**Why these groups?** The Khmer Rouge wanted a nation of farmers with no money, no religion and no foreign ways, and they wanted it at once. City people, teachers, monks and old officials were treated as enemies. So were the Vietnamese, and the Cham, who are Muslims.",
          "**Why then?** They had just won, and nobody inside the country could stop them.",
          "Between **1.5 and 2 million** people died in less than four years. Many were killed; many others died of hunger, overwork and disease. Most were Khmer, the same people as their rulers. Vietnam's army drove the Khmer Rouge from the capital in January 1979."
        ],
        image: {
          title: "A school that became a prison",
          caption: "Buildings of a former high school in Phnom Penh. The Khmer Rouge made it a secret prison called S-21. Today it is the Tuol Sleng Genocide Museum. A modern photograph, 2009, by Adam Jones. CC BY-SA 3.0.",
          url: "../assets/images/commons/tuol-sleng-s21-phnom-penh-01-ae1288.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Tuol_Sleng_-_S21_-_Phnom_Penh_-_01.JPG"
        }
      },
      {
        title: "V. After the Law: Rwanda, 1994",
        bullets: [
          "Hutu and **Tutsi** spoke one language and lived as neighbors. It was not an ancient hatred. When Belgium ruled Rwanda it favored the Tutsi, and in the 1930s it put each person's group on an **identity card**.",
          "**Why then?** In 1990 an army of Tutsi exiles attacked, and a war began. In 1993 a peace deal said that power would be shared. **Hutu extremists** would not accept it.",
          "**Why this group?** Since the war began extremists had said that every Tutsi, even a neighbor, was secretly helping the invading army. It was a lie. In 1993 a private radio station began to repeat it.",
          "In **January 1994** the general of a small UN force warned that a mass killing was being planned. He was told that his orders did not let him act. In April the president's plane was shot down, and extremists took over the government.",
          "In about a hundred days soldiers, militias and many ordinary people murdered Tutsi, and Hutu who stood against the killing: at least **500,000** people, and many estimates are 800,000 or more. The UN voted to make its force smaller. The killing ended when the army led by Tutsi won the war. That army killed civilians too."
        ],
        image: {
          title: "Names at the memorial in Kigali",
          caption: "Part of a wall of names at the Kigali Genocide Memorial, Rwanda. A modern photograph, July 2007, by Fanny Schertzer. CC BY-SA 3.0.",
          url: "../assets/images/commons/kigali-memorial-centre-5-b318c2.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Kigali_Memorial_Centre_5.jpg"
        }
      },
      {
        title: "VI. What Followed",
        bullets: [
          "**For people:** whole communities were gone. After 1945 more than 250,000 Jewish survivors lived for a time in camps and cities for people who had lost their homes, and many went on to new countries. In Rwanda survivors and killers had to live near each other again.",
          "**For memory:** survivors built memorials, recorded what they had seen and taught their children the names.",
          "**For law:** in **1998** a UN court found Jean-Paul Akayesu, a Rwandan mayor, guilty of genocide. No international court had done that before. In Rwanda, village courts called **gacaca** heard more than a million cases. In **2018** a court in Cambodia found two old Khmer Rouge leaders guilty of genocide. Since 2002 there has been a permanent **International Criminal Court**. The United States, Russia and China have not joined it.",
          "The promise to prevent was broken. The promise to punish was partly kept, and late. You have now seen what caused the wars, and what caused the atrocities. **Which causes of global conflict mattered most?** That is Topic 7.9."
        ],
        image: {
          title: "A village court in Rwanda",
          caption: "A gacaca hearing in Rwanda, 29 July 2006. Photograph by Scott Chacon. CC BY 2.0.",
          url: "../assets/images/commons/gacaca-trial-58adc0.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Gacaca_trial.jpg"
        }
      }
    ]
  },
  map: {
    title: "Map: Before the Law and After It",
    url: "../assets/images/instructional-maps/topic-7-8.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-7-8.svg",
    caption: "A BeHistorical instructional map: the five cases in this lesson, before and after the Genocide Convention of December 1948, and four courts. Shaded regions are approximate, not borders. The Nazis murdered Jews from nearly all of occupied Europe.",
    intro: "Two colors divide the map at one date: December 1948, when the United Nations passed a law against genocide. The dots are courts where leaders were tried.",
    prompt: "First, look at the two colors. What does the second color tell you about what the law of 1948 did not do? Then look at the four dots, and use the map key to match three of the courts to a case. Which two cases have no court on this map? What might it mean for survivors when almost nobody is punished?",
    notes: [
      "**Green** marks cases before the Genocide Convention. **Purple** marks cases after it.",
      "**Nuremberg**: Nazi leaders on trial, 1945 to 1946. **Arusha**, in Tanzania: the UN court for Rwanda, which gave its first verdict in 1998. **Phnom Penh**: two old Khmer Rouge leaders found guilty of genocide in 2018. **The Hague**: the International Criminal Court, from 2002.",
      "The shaded part of Europe is where the largest number of Jews lived before the war. People were deported to their deaths from much farther away.",
      "After World War I courts in Constantinople, the Ottoman capital, did sentence several leaders for the killing of the Armenians. Most of them had already left the country."
    ]
  },
  deepReading: {
    title: "From a Question to a Courtroom",
    desc: "A longer companion to the First & 10. Read what an ambassador wrote home in 1915, what Stalin's order said and left out, how a law of 1935 became mass murder by 1941, how one man got the world to make a law, what the United Nations was told about Rwanda, and what the courts could and could not repair. Optional, for students who want to know more.",
    url: "deep-reading-topic-7-8-mass-atrocities.html"
  },
  first10: {
    title: "First & 10: A Crime Without a Name",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 7.8 lesson path. It is hard to read. Take your time."
  },
  images: [],
  evidenceLab: {
    title: "Evidence Lab: Build and Test a Claim",
    task: "Choose one card about why a mass atrocity happened and one card about what people or courts did about it. Name a detail in each.",
    prompt: "My claim is... One card shows... The other card shows... What these cards cannot show is..."
  },
  primarySource: {
    title: "Primary Source: The Genocide Convention, 1948",
    intro: "The United Nations passed this agreement on 9 December 1948, three years after the end of World War II. The countries that join it are called the \"Contracting Parties.\" Raphael Lemkin had worked for years to get it. These are four of its nineteen articles. \"Undertake\" means promise. \"Intent\" is what someone means to do. \"Ethnical\" means ethnic. \"Competent organs\" are the parts of the UN that have the power to act. \"Constitutionally responsible rulers\" are the leaders of a government.",
    text: "Article 1. The Contracting Parties confirm that genocide, whether committed in time of peace or in time of war, is a crime under international law which they undertake to prevent and to punish.<br><br>Article 2. In the present Convention, genocide means any of the following acts committed with intent to destroy, in whole or in part, a national, ethnical, racial or religious group, as such: (a) Killing members of the group; (b) Causing serious bodily or mental harm to members of the group; (c) Deliberately inflicting on the group conditions of life calculated to bring about its physical destruction in whole or in part; (d) Imposing measures intended to prevent births within the group; (e) Forcibly transferring children of the group to another group.<br><br>Article 4. Persons committing genocide or any of the other acts enumerated in Article 3 shall be punished, whether they are constitutionally responsible rulers, public officials or private individuals.<br><br>Article 8. Any Contracting Party may call upon the competent organs of the United Nations to take such action under the Charter of the United Nations as they consider appropriate for the prevention and suppression of acts of genocide ...",
    questions: [
      "Article 2 says that the acts must be done \"with intent to destroy\" a group. Why would the writers put intent in the law? How does that one word help explain why historians still argue about Ukraine?",
      "Article 4 says that rulers can be punished. Think back to Talaat Pasha in 1921. What problem does this article try to fix?",
      "Read Article 8 again. It says that a country \"may\" ask the United Nations to act. What does the word \"may\" leave open? Use what happened in Rwanda in 1994 to explain why that matters."
    ]
  }
};
