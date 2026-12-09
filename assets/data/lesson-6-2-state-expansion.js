(() => {
  const brandCss = '../assets/css/behistorical-brand-lock.css';
  if (!document.querySelector(`link[href="${brandCss}"]`)) {
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = brandCss; document.head.appendChild(link);
  }
})();

window.BEHISTORICAL_LESSON = {
  meta: {
    course: 'AP WORLD HISTORY',
    unit: 'Unit 6: Consequences of Industrialization',
    topic: 'Topic 6.2',
    title: 'State Expansion',
    subtitle: 'Compare processes by which state power shifted in various parts of the world from 1750 to 1900.',
    feedbackToolUrl: 'https://student.magicschool.ai/s/login?joinCode=czwb9Q',
    canvasSubmissionNote: 'Organize your thinking here, submit your final work in Canvas.'
  },
  learningTargets: [
    {
      target: 'I can compare processes by which state power shifted in various parts of the world from 1750 to 1900.',
      kc: 'KC-5.2.I.A',
      theme: 'Governance'
    },
    {
      target: 'I can use specific evidence from King Leopold II and the Belgian Congo and British and French rule in West Africa to support a defensible historical claim.',
      kc: 'KC-5.2.I.B',
      theme: 'Governance'
    },
    {
      target: 'I can explain variation across regions instead of treating state expansion as one uniform process.',
      kc: 'KC-5.2.II.B',
      theme: 'Governance'
    }
  ],
  successCriteria: [
    {
      criteria: 'I accurately explain the relationship among King Leopold II and the Belgian Congo, British and French rule in West Africa, Japanese expansion into East Asia and the topic learning objective.',
      kc: 'KC-5.2.I.A'
    },
    {
      criteria: 'I distinguish description from analysis by explaining how or why each piece of evidence supports my claim.',
      kc: 'AP Historical Reasoning'
    },
    {
      criteria: 'I qualify my argument with a meaningful regional difference, limitation, or counterexample.',
      kc: 'AP Argumentation'
    }
  ],
  collegeBoardKeyConcepts: [
    {
      code: 'Unit 6: Learning Objective B',
      theme: 'Learning Objective',
      text: 'Compare processes by which state power shifted in various parts of the world from 1750 to 1900.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.2.I.A',
      theme: 'Governance',
      text: 'Some states with existing colonies strengthened their control over those colonies and in some cases assumed direct control over colonies previously held by non-state entities.',
      illustrativeExamples: [
        'Shift from the private ownership of the Congo by King Leopold II to the Belgium government',
        'Shift from the Dutch East India Company to Dutch government control in Indonesia and Southeast Asia'
      ]
    },
    {
      code: 'KC-5.2.I.B',
      theme: 'Governance',
      text: 'European states as well as the United States and Japan acquired territories throughout Asia and the Pacific, while Spanish and Portuguese influence declined.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.2.I.C',
      theme: 'Governance',
      text: 'Many European states used both warfare and diplomacy to expand their empires in Africa.',
      illustrativeExamples: [
        'Britain in West Africa',
        'Belgium in the Congo',
        'French in West Africa'
      ]
    },
    {
      code: 'KC-5.2.I.D',
      theme: 'Governance',
      text: 'Europeans established settler colonies in some parts of their empires.',
      illustrativeExamples: [
        'New Zealand'
      ]
    },
    {
      code: 'KC-5.2.II.B',
      theme: 'Governance',
      text: 'The United States, Russia, and Japan expanded their land holdings by conquering and settling neighboring territories.',
      illustrativeExamples: []
    }
  ],
  stableImages: {
    map: '../assets/images/module-art/unit-6/topic-6-2/map.svg',
    first10: '../assets/images/module-art/unit-6/topic-6-2/first10.svg',
    contentDelivery: '../assets/images/module-art/unit-6/topic-6-2/contentdelivery.svg',
    beSurreal: '../assets/images/module-art/unit-6/topic-6-2/besurreal.svg',
    skill: '../assets/images/module-art/unit-6/topic-6-2/skill.svg',
    checkpoint1: '../assets/images/module-art/unit-6/topic-6-2/checkpoint1.svg',
    evidence: '../assets/images/module-art/unit-6/topic-6-2/evidence.svg',
    source: '../assets/images/module-art/unit-6/topic-6-2/source.svg',
    beInTheRoom: '../assets/images/module-art/unit-6/topic-6-2/beintheroom.svg',
    checkpoint2: '../assets/images/module-art/unit-6/topic-6-2/checkpoint2.svg'
  },
  lecture: {
    title: 'State Expansion: Power, Process, and Consequence',
    intro: 'Compare processes by which state power shifted in various parts of the world from 1750 to 1900. This lesson connects institutional change to lived experience and asks you to compare processes rather than memorize a list.',
    videos: [
      {
        title: 'How IMPERIAL States EXPANDED, 1750-1900 [AP World History Review—Unit 6 Topic 2]',
        url: 'https://youtu.be/r06Dub-CmD8',
        youtubeId: 'r06Dub-CmD8',
        prompt: 'Use this clip to compare how empires grew between 1750 and 1900. As you watch, write down two different ways a state took control of new land: taking over a colony a company had run, using war and treaties in Africa, sending settlers, or a land empire such as Russia, Japan or the United States conquering its neighbors. Then name one way your two examples were alike and one way they were different.'
      }
    ],
    segments: [
      {
        title: 'The historical mechanism',
        bullets: [
          '**Start with the process:** States strengthened existing colonies and established direct control over territories previously held by non-state entities.',
          '**Track power:** Ask who could make rules, mobilize labor, control land, or redirect trade, and how that power changed from 1750 to 1900.',
          '**Anchor the pattern:** King Leopold II and the Belgian Congo and British and French rule in West Africa show how a global development took different institutional forms.'
        ],
        image: {
          title: 'Africa after the partition, 1910',
          caption: 'Twenty-five years after the Berlin Conference, almost the whole continent is drawn into European colonies. Compare the pace of this with expansion elsewhere.',
          url: '../assets/images/commons/map-of-colonial-africa-in-1913-c75bfc.png',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Map_of_Colonial_Africa_in_1913.png'
        }
      },
      {
        title: 'Comparison across regions',
        bullets: [
          '**Case one:** King Leopold II and the Belgian Congo reveals the role of policy, bargaining, and coercion.',
          '**Case two:** British and French rule in West Africa shows that similar pressures could produce a different balance of state, company, and community power.',
          '**Comparison rule:** A meaningful comparison identifies a shared process and then explains why its form or result differed.'
        ],
        image: {
          title: 'Regional comparison',
          caption: 'Compare King Leopold II and the Belgian Congo with British and French rule in West Africa.',
          url: '',
          sourceUrl: ''
        }
      },
      {
        title: 'From evidence to AP argument',
        bullets: [
          '**Use a third case:** Japanese expansion into East Asia can confirm, complicate, or limit your emerging claim.',
          '**Name the mechanism:** Link evidence with because, therefore, while, or although; do not leave the relationship implied.',
          '**Qualify the result:** Russian and United States continental expansion reminds us that global patterns were uneven and changed over time.'
        ],
        image: {
          title: 'Argumentation',
          caption: 'Evidence becomes analysis when its relationship to a claim is explained.',
          url: '',
          sourceUrl: ''
        }
      }
    ]
  },
  map: {
    title: 'Mapping State Expansion',
    url: '../assets/images/instructional-maps/topic-6-2.svg',
    sourceUrl: '../assets/images/instructional-maps/topic-6-2.svg',
    caption: 'Locate the regions connected to King Leopold II and the Belgian Congo, British and French rule in West Africa, Japanese expansion into East Asia, Russian and United States continental expansion.',
    intro: 'Geography shaped access to resources, markets, transport routes, and state power. Use the map to connect location to historical process.',
    prompt: 'Which geographic relationship best helps explain state expansion, and what evidence supports your answer?',
    key: [
      {
        label: 'King Leopold II and the Belgian Congo',
        detail: 'Use King Leopold II and the Belgian Congo to connect a specific place to the topic learning objective.'
      },
      {
        label: 'British and French rule in West Africa',
        detail: 'Use British and French rule in West Africa to connect a specific place to the topic learning objective.'
      },
      {
        label: 'Japanese expansion into East Asia',
        detail: 'Use Japanese expansion into East Asia to connect a specific place to the topic learning objective.'
      },
      {
        label: 'Russian and United States continental expansion',
        detail: 'Use Russian and United States continental expansion to connect a specific place to the topic learning objective.'
      }
    ]
  },
  deepReading: {
    title: 'What Conquest Started to Cost',
    desc: 'A textbook-depth companion on what the Berlin Conference actually decided and why a rule about effective occupation started a race, how quinine, steamers, breech-loaders and locally raised taxes collapsed the price of conquest, why the Congo Free State differed in kind rather than degree from a normal colony, how direct rule, indirect rule and settler colonization were chosen by cost, and why Japan, Russia and the United States built empires with the same package. Optional, and useful when a checkpoint asks you to compare processes rather than list annexations.',
    url: 'deep-reading-topic-6-2-state-expansion.html'
  },
  first10: {
    title: 'First & 10: State Expansion',
    embedUrl: 'first-and-10-topic-6-2-state-expansion-capture.html',
    note: 'Read the narrative, answer all three questions, build your feedback prompt, and return to the lesson path.'
  },
  evidenceLab: {
    title: 'Evidence Lab: State Expansion',
    intro: 'Select evidence for a defensible claim and explain its relevance.',
    task: 'Select one evidence card, explain what it reveals, and connect it to a defensible claim.',
    prompt: 'Which evidence most strongly supports a claim answering this objective: Compare processes by which state power shifted in various parts of the world from 1750 to 1900.',
    items: [
      {
        title: 'King Leopold II and the Belgian Congo',
        detail: 'King Leopold II and the Belgian Congo helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.'
      },
      {
        title: 'British and French rule in West Africa',
        detail: 'British and French rule in West Africa helps explain how institutions and local choices shaped this global pattern. Use it to support a claim, then explain why the evidence proves the claim.'
      },
      {
        title: 'Japanese expansion into East Asia',
        detail: 'Japanese expansion into East Asia helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.'
      },
      {
        title: 'Russian and United States continental expansion',
        detail: 'Russian and United States continental expansion helps explain how institutions and local choices shaped this global pattern. Use it to support a claim, then explain why the evidence proves the claim.'
      }
    ]
  },
  primarySource: {
    title: 'Primary-Source Workshop: State Expansion',
    intro: 'The passages below are concise classroom adaptations based on period policies, contracts, speeches, and reports. Analyze perspective and historical situation before using them as evidence.',
    text: 'Adapted period claim: Supporters described state expansion as necessary for order, prosperity, security, or progress.<br><br>Adapted critical response: People affected by the policy argued that its costs and claimed benefits were distributed unequally.<br><br>Historical context: King Leopold II and the Belgian Congo and British and French rule in West Africa provide concrete settings in which to test those competing claims.',
    questions: [
      'Who benefits from the first claim, and how does that shape its language?',
      'What historical evidence would corroborate or challenge the critical response?',
      'How can the sources support a qualified answer to the learning objective?'
    ],
    prompt: 'Write one paragraph that uses a source claim and one specific historical example to answer: Compare processes by which state power shifted in various parts of the world from 1750 to 1900.'
  },
  beSurreal: {
    title: 'BeSurreal: The State Expansion Contradiction',
    desc: 'Use an imaginative analogy to expose a historical contradiction.',
    intro: 'Surreal thinking is useful when it clarifies causation rather than replacing evidence.',
    detail: 'Imagine a machine labeled “progress” whose gears are powered by the competing interests visible in King Leopold II and the Belgian Congo and British and French rule in West Africa.',
    text: 'Imagine a machine labeled “progress” whose gears are powered by the competing interests visible in King Leopold II and the Belgian Congo and British and French rule in West Africa.',
    prompt: 'Describe the machine, then explain in historically precise language what your analogy reveals about state expansion.'
  },
  skillBuilder: {
    label: 'Comparison and causation practice',
    title: 'Building an AP claim about State Expansion',
    intro: 'Move from evidence to reasoning in three deliberate steps.',
    steps: [
      {
        label: 'Make a claim',
        text: 'Answer the objective directly: Compare processes by which state power shifted in various parts of the world from 1750 to 1900.'
      },
      {
        label: 'Explain evidence',
        text: 'Use King Leopold II and the Belgian Congo and British and French rule in West Africa, explaining how each proves the claim.'
      },
      {
        label: 'Qualify',
        text: 'Use Japanese expansion into East Asia or Russian and United States continental expansion to identify variation, limitation, or a competing effect.'
      }
    ],
    prompt: 'Write a defensible thesis that answers: Compare processes by which state power shifted in various parts of the world from 1750 to 1900. Include a clear line of reasoning and a qualification.'
  },
  checkpoints: [
    {
      title: 'Checkpoint 1: Explain the Process',
      subtitle: 'Check core content and causal mechanism.',
      cardDesc: 'Use King Leopold II and the Belgian Congo and British and French rule in West Africa.',
      learningTargets: [
        'Explain the process behind state expansion.'
      ],
      successCriteria: [
        'Use two accurate examples and connect each to the claim.'
      ],
      prompt: 'Explain how King Leopold II and the Belgian Congo and British and French rule in West Africa illustrate the learning objective.',
      responseType: 'Checkpoint 1',
      terms: [
        'King Leopold II and the Belgian Congo',
        'British and French rule in West Africa',
        'Japanese expansion into East Asia',
        'Russian and United States continental expansion'
      ],
      focus: [
        'Answer the objective',
        'Use specific evidence',
        'Explain the relationship'
      ]
    },
    {
      title: 'Checkpoint 2: Defend the Argument',
      subtitle: 'Check comparison, qualification, and significance.',
      cardDesc: 'Turn the full lesson into an AP-ready argument.',
      learningTargets: [
        'Defend a claim with evidence and reasoning.'
      ],
      successCriteria: [
        'State criteria, weigh evidence, and qualify the conclusion.'
      ],
      prompt: 'Develop an argument in response to: Compare processes by which state power shifted in various parts of the world from 1750 to 1900.',
      responseType: 'Checkpoint 2',
      terms: [
        'King Leopold II and the Belgian Congo',
        'British and French rule in West Africa',
        'Japanese expansion into East Asia',
        'Russian and United States continental expansion'
      ],
      focus: [
        'Defensible thesis',
        'Two explained examples',
        'Meaningful qualification'
      ]
    }
  ],
  beInTheRoom: {
    url: '../beintheroom/unit-6/the-flag-over-the-congo.html',
    desc: 'Leopold II’s private Congo regime has become an international scandal. Advise how sovereignty should change, and what meaningful control would require.'
  },
  images: [
    {
      title: 'King Leopold II and the Belgian Congo',
      url: '',
      sourceUrl: '',
      caption: 'King Leopold II and the Belgian Congo helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.',
      prompt: 'How does King Leopold II and the Belgian Congo support or complicate a claim about state expansion?'
    },
    {
      title: 'British and French rule in West Africa',
      url: '',
      sourceUrl: '',
      caption: 'British and French rule in West Africa helps explain how institutions and local choices shaped this global pattern. Use it to support a claim, then explain why the evidence proves the claim.',
      prompt: 'How does British and French rule in West Africa support or complicate a claim about state expansion?'
    },
    {
      title: 'Japanese expansion into East Asia',
      url: '',
      sourceUrl: '',
      caption: 'Japanese expansion into East Asia helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.',
      prompt: 'How does Japanese expansion into East Asia support or complicate a claim about state expansion?'
    }
  ]
};
