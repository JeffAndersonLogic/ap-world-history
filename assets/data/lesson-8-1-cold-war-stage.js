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
    topic: "Topic 8.1",
    title: "Setting the Stage for the Cold War and Decolonization",
    subtitle: "The Second World War moved the power: old empires came out weaker, two allies came out stronger than anyone else, and people in the colonies would not wait again",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain how hopes for self-government, mostly let down after World War I, grew stronger after World War II and helped break up empires.",
      kc: "KC-6.2.II",
      theme: "Governance"
    },
    {
      target: "I can explain how economic and technological gains during World War II shifted the global balance of power.",
      kc: "KC-6.2.IV.C.i",
      theme: "Governance"
    },
    {
      target: "I can explain the historical context of the Cold War: what was already going on, what the war changed, and why it mattered.",
      kc: "Unit 8: Learning Objective A",
      theme: "Governance"
    }
  ],
  successCriteria: [
    {
      criteria: "I can name one thing that stayed the same and one thing that changed in the way colonized people pushed for self-government between 1919 and 1950, with an example of each.",
      kc: "KC-6.2.II",
      theme: "Governance"
    },
    {
      criteria: "I can explain how one economic gain and one technological gain made a victorious nation more powerful.",
      kc: "KC-6.2.IV.C.i",
      theme: "Governance"
    },
    {
      criteria: "I can explain how one older power lost ground, and why that matters to a balance of power.",
      kc: "KC-6.2.IV.C.i",
      theme: "Governance"
    },
    {
      criteria: "I can connect a development from the bigger picture to the beginning of the Cold War, and say why it mattered.",
      kc: "Unit 8: Learning Objective A",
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
      code: "Unit 8: Learning Objective A",
      theme: "Learning Objective",
      text: "Explain the historical context of the Cold War after 1945.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.II",
      theme: "Governance",
      text: "Hopes for greater self-government were largely unfulfilled following World War I; however, in the years following World War II, increasing anti-imperialist sentiment contributed to the dissolution of empires and the restructuring of states.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.IV.C.i",
      theme: "Governance",
      text: "Technological and economic gains experienced during World War II by the victorious nations shifted the global balance of power.",
      illustrativeExamples: []
    }
  ],
  lecture: {
    title: "Setting the Stage: The War Moved the Power",
    intro: "Zoom out. Ask three questions about the world of 1945. What was already going on? What did the war change? What did that make possible? Follow one sentence as you go: \"the right of all peoples to choose the form of government under which they will live.\" Each time you meet it, ask who it is for.",
    videos: [
      {
        title: "Context for the Cold War and Decolonization (Heimler's History, Topic 8.1)",
        url: "https://youtu.be/4UjI9r_l6tc",
        previewImage: "../assets/images/commons/yalta-conference-churchill-roosevelt-stalin-b-w-ac0276.jpg",
        prompt: "Write down two things that the video says about the world after 1945. After each one, write where you met it in today's lesson, or write \"new to me.\""
      }
    ],
    segments: [
      {
        title: "I. One Day, Two Ceremonies",
        bullets: [
          "On **2 September 1945** Japan signed its surrender on an American battleship in Tokyo Bay. The Second World War was over.",
          "The same day, in Hanoi, **Ho Chi Minh** declared that Vietnam, which France had ruled for decades, was independent. He began with \"All men are created equal,\" from the American Declaration of Independence.",
          "One ceremony showed who was now strong. The other showed who was done waiting.",
          "The **Cold War** was the long struggle between the United States and the Soviet Union that began soon afterward. Its **context** is the bigger picture around it: what was going on, and how that shaped it."
        ],
        image: {
          title: "Hanoi, 2 September 1945",
          caption: "The platform in Ba Dinh Square, Hanoi, on the day Vietnam's independence was declared, 2 September 1945. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/ba-dinh-square-september-2nd-1945-b9b523.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Ba_Dinh_Square_September_2nd%2C_1945.jpg"
        }
      },
      {
        title: "II. A Promise With Small Print",
        bullets: [
          "After the First World War most hopes for **self-government**, people running their own affairs, were let down. In **1919** the same Ho Chi Minh, under an earlier name, sent the peace conference a list of eight requests. The list asked for rights, not for independence. The conference did nothing about it. That March Koreans had declared independence from Japan, and Japan crushed the protests.",
          "In **August 1941** Franklin Roosevelt and Winston Churchill agreed on the **Atlantic Charter**. It spoke of \"the right of all peoples to choose the form of government under which they will live.\"",
          "Churchill told Parliament that the leaders had been thinking mainly of Europe \"now under the Nazi yoke.\" Self-government in the British Empire was \"quite a separate problem.\" Roosevelt said in 1942 that the Charter applied \"to the whole world.\"",
          "People in the colonies read it as written. In **1943** the Nigerian editor **Nnamdi Azikiwe** took a paper to London called \"The Atlantic Charter and British West Africa.\" The African National Congress in South Africa said that the \"acid test\" of the promise was whether it applied to Africa."
        ],
        image: {
          title: "Roosevelt and Churchill, August 1941",
          caption: "Franklin Roosevelt and Winston Churchill on the deck of the British battleship Prince of Wales, off Newfoundland, 10 August 1941. Photograph by Lt L. C. Priest, Royal Navy. Public domain.",
          url: "../assets/images/commons/president-roosevelt-and-winston-churchill-seated-on-the-quarterdeck-of-1789e5.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:President_Roosevelt_and_Winston_Churchill_seated_on_the_quarterdeck_of_HMS_PRINCE_OF_WALES_for_a_Sunday_service_during_the_Atlantic_Conference%2C_10_August_1941._A4815.jpg"
        }
      },
      {
        title: "III. The Old Empires Come Out Weaker",
        bullets: [
          "Three things had held the empires up, and the war shook each one. The first was **the idea that they could not be beaten**. In **February 1942** Japan captured Singapore, Britain's great base in Southeast Asia, and tens of thousands of prisoners. Japan pushed the Dutch out of Indonesia too. Its own rule was harsh, but millions had now seen European rulers beaten.",
          "The second was **soldiers**. About **2.5 million** men served in the Indian Army, the largest volunteer army of the war. Many Indians asked why they should fight for the freedom of others and not have it themselves. Britain could no longer be sure of them.",
          "The third was **money**. In August 1945 the United States stopped **Lend-Lease**, the supplies it had been sending its allies. Britain borrowed **$3.75 billion** from the Americans and owed India more than a billion pounds. In 1946 it began to ration bread.",
          "Britain was on the winning side. Winning was not the same as gaining."
        ],
        image: {
          title: "The surrender of Singapore, 1942",
          caption: "British officers walk to the surrender of Singapore, 15 February 1942. One carries a white flag and one the Union flag. A Japanese officer walks with them. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/surrender-singapore-c860ab.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Surrender_Singapore.jpg"
        }
      },
      {
        title: "IV. Two Allies Come Out on Top",
        bullets: [
          "**Economic gains.** American cities on the mainland escaped the heavy bombing that ruined cities across Europe and Asia. By one historian's estimate the American economy grew by about **70 percent** from 1939 to 1945.",
          "**Technological gains.** The war paid for better radar, huge amounts of penicillin, early computers and the **atomic bomb**. In August 1945 only the United States had it.",
          "**The Soviet Union** paid a terrible price: about **27 million** dead, and thousands of towns and villages in ruins. But it had moved more than **1,500 factories**, most of them large, to the east and built a giant arms industry. It had more than 11 million people in uniform. In 1949 it tested its own atomic bomb, from a program it had begun during the war.",
          "Before the war there were several great powers. Now two **superpowers** stood far above the rest. That is a shift in the **balance of power**, the way strength is shared out among countries."
        ],
        image: {
          title: "Building bombers in California",
          caption: "A worker rivets parts for a B-17 bomber at the Douglas Aircraft plant in Long Beach, California, October 1942. Photograph by Alfred T. Palmer, Library of Congress. Public domain.",
          url: "../assets/images/commons/a-girl-riveting-machine-operator-at-the-douglas-aircraft-company-plant-b84843.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:A_girl_riveting_machine_operator_at_the_Douglas_Aircraft_Company_plant_joins_sections_of_wing_ribs_to_reinforce_the_inner_wing_assemblies_of_B-17F_heavy_bombers%2C_Long_Beach%2C_Calif._Better_LCCN2017878904.jpg"
        }
      },
      {
        title: "V. The Empires Try to Come Back",
        bullets: [
          "In 1945 about **750 million** people, almost a third of the world, lived under colonial rule. The empires did not plan to let them all go. The Dutch sent soldiers back to Indonesia. The French went back to Vietnam and were at war there by the end of 1946.",
          "In **October 1945** delegates from Africa and the Caribbean met in Manchester, England, at the Fifth **Pan-African** Congress. \"We are determined to be free,\" they wrote.",
          "This **anti-imperialist** feeling helped to break up empires. In India people organized, went on strike and refused orders. That made British rule harder to keep up, and Britain's debts added to the pressure to leave. Between **1946 and 1948** the Philippines, India, Pakistan, Burma and Ceylon became independent. Indonesia declared independence in **1945** and fought for four years before the Dutch gave way in **1949**. This is **decolonization**.",
          "It had only begun. In 1950 most of Africa was still ruled from Europe."
        ],
        image: {
          title: "Indian soldiers in Burma, 1944",
          caption: "Soldiers of the Indian Army in Burma, 1944. Men like these went home to a country that was still a colony. British official photograph. Public domain.",
          url: "../assets/images/commons/indian-troops-in-burma-1944-160f31.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:INDIAN_TROOPS_IN_BURMA%2C_1944.jpg"
        }
      },
      {
        title: "VI. Two Days in February",
        bullets: [
          "On **20 February 1947** the British government told Parliament that it would hand over power in India by June 1948 at the latest.",
          "The **next day** a British diplomat in Washington handed over two notes. Britain had been paying to support the government of Greece and helping to arm Turkey, partly to keep out Soviet influence. It could give Greece no more money and Turkey no new loans. Would the United States take over?",
          "On **12 March** President Harry Truman asked Congress for the money, and in May Congress agreed. One power was stepping back, and another was stepping in.",
          "The two superpowers had been partners because they shared an enemy. The United States had not even recognized the Soviet government until **1933**. At **Yalta** in February 1945 they promised freed Europe \"the right of all people to choose the form of government under which they will live.\" It was the Charter's promise again, in nearly the same words. In much of Eastern Europe, where the Soviet army stood, the promise was not kept."
        ],
        image: {
          title: "East meets West, April 1945",
          caption: "An American officer, William Robertson, and a Soviet officer, Alexander Silvashko, near Torgau, Germany. The photograph was posed soon after their armies met on 25 April 1945. Photograph by William E. Poulson, US Army. Public domain.",
          url: "../assets/images/commons/elbeday1945-nara-ww2-121-531bc7.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:ElbeDay1945_(NARA_ww2-121).jpg"
        }
      },
      {
        title: "VII. Zoom Out",
        bullets: [
          "**What kept going:** the hope for self-government, the empires' wish to stay, and the distrust between the two allies.",
          "**What changed:** who had the power, and what people in the colonies were now able to win.",
          "**From list to context:** a list says what else was happening. Context says how it shaped the event.",
          "Two strong allies were left, and they did not trust each other. New states were appearing, with their own decisions to make. **What did they disagree about?** That is Topic 8.2."
        ],
        image: {
          title: "Yalta, February 1945",
          caption: "Winston Churchill, Franklin Roosevelt and Joseph Stalin at Yalta, February 1945. US government photograph. Public domain.",
          url: "../assets/images/commons/yalta-conference-churchill-roosevelt-stalin-b-w-ac0276.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Yalta_Conference_(Churchill%2C_Roosevelt%2C_Stalin)_(B%26W).jpg"
        }
      }
    ]
  },
  map: {
    title: "Map: Who Had Left an Empire by 1950?",
    url: "../assets/images/instructional-maps/topic-8-1.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-8-1.svg",
    caption: "A BeHistorical instructional map: the two superpowers, six new states of 1946 to 1949, and the part of the world where colonial rule went on. It is drawn with modern outlines, so its borders are not exactly those of 1950.",
    intro: "Three colors: the two countries that came out of the war far stronger than the rest, six new states of 1946 to 1949, and the continent that was still mostly ruled from Europe in 1950.",
    prompt: "Find the six new states of 1946 to 1949. Which part of the world are they in? Then look at Africa. What does the map show changing, and what does it show staying the same? Finish with a prediction: why might both superpowers pay attention to the new states?",
    notes: [
      "**Tan** marks the two superpowers. **Green** marks six new states of 1946 to 1949. Pakistan was in two parts, with India between them. Indonesia declared its independence in 1945, and the Dutch accepted it in 1949. **Purple** marks the parts of Africa that were still colonies or under outside control in 1950.",
      "The independent states of Africa in 1950 are left unshaded: Ethiopia, Liberia, Egypt and South Africa. In South Africa a white minority ruled.",
      "Hanoi is marked because Vietnam declared its independence in 1945, but in 1950 France was still fighting to keep it.",
      "Not every colony or new state is shaded: Transjordan, for example, left British control in 1946. Britain, France, the Netherlands, Belgium, Portugal and Spain all still held colonies in 1950."
    ]
  },
  deepReading: {
    title: "Who Was the Sentence For?",
    desc: "A longer companion to the First & 10. Read the list that was ignored in 1919 and the declaration of 1945, follow one sentence from a warship to Africa, open Britain's account book, see what two winners gained and lost, sit in on a meeting in Manchester, and read the notes that arrived in Washington on a Friday. Optional, for students who want to know more.",
    url: "deep-reading-topic-8-1-cold-war-stage.html"
  },
  first10: {
    title: "First & 10: One Day, Two Ceremonies",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 8.1 lesson path."
  },
  images: [],
  evidenceLab: {
    title: "Evidence Lab: Build and Test a Claim",
    task: "Choose one card that shows a country or group getting stronger and one that shows an empire getting weaker. Name a detail in each.",
    prompt: "My claim is... One card shows... The other card shows... What these cards cannot show is..."
  },
  primarySource: {
    title: "Primary Source: The Atlantic Charter, 1941",
    intro: "Franklin Roosevelt and Winston Churchill met on warships off Newfoundland in August 1941. The United States was not yet in the war. They agreed on eight points about the world they wanted afterward. These are the first four. \"Aggrandizement\" means getting bigger or more powerful. \"Sovereign rights\" are a country's rights to rule itself. \"Endeavor\" means try. \"Vanquished\" means beaten.",
    text: "The President of the United States of America and the Prime Minister, Mr. Churchill, representing His Majesty's Government in the United Kingdom, being met together, deem it right to make known certain common principles in the national policies of their respective countries on which they base their hopes for a better future for the world.<br><br>First, their countries seek no aggrandizement, territorial or other;<br><br>Second, they desire to see no territorial changes that do not accord with the freely expressed wishes of the peoples concerned;<br><br>Third, they respect the right of all peoples to choose the form of government under which they will live; and they wish to see sovereign rights and self government restored to those who have been forcibly deprived of them;<br><br>Fourth, they will endeavor, with due respect for their existing obligations, to further the enjoyment by all States, great or small, victor or vanquished, of access, on equal terms, to the trade and to the raw materials of the world which are needed for their economic prosperity;",
    attribution: "The Atlantic Charter, 14 August 1941",
    sourceLinks: [
      {
        label: "The full text at the Avalon Project, Yale Law School",
        url: "https://avalon.law.yale.edu/wwii/atlantic.asp"
      }
    ],
    questions: [
      "Read the third point. Find the word \"restored.\" You can only restore something that was there before. How could a British leader use that word to say the promise was for Europe? How could someone in India or Nigeria answer him?",
      "The Charter was written in the middle of a war. Why might two leaders make a promise about freedom at that moment? Who did they want to hear it?",
      "How did the First World War and the peace of 1919 shape the way people in the colonies read this document?"
    ]
  }
};
