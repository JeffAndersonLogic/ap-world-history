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
    topic: 'Topic 6.3',
    title: 'Indigenous Responses to State Expansion',
    subtitle: 'Explain how and why internal and external factors influenced state building from 1750 to 1900.',
    feedbackToolUrl: 'https://student.magicschool.ai/s/login?joinCode=czwb9Q',
    canvasSubmissionNote: 'Organize your thinking here, submit your final work in Canvas.'
  },
  learningTargets: [
    {
      target: 'I can explain how and why internal and external factors influenced state building from 1750 to 1900.',
      kc: 'KC-5.3.III.D',
      theme: 'Governance'
    },
    {
      target: 'I can use specific evidence from Yaa Asantewaa and the War of the Golden Stool and The Indian Rebellion of 1857 to support a defensible historical claim.',
      kc: 'KC-5.2.II.C',
      theme: 'Governance'
    },
    {
      target: 'I can explain variation across regions instead of treating indigenous responses to state expansion as one uniform process.',
      kc: 'KC-5.3.III.E',
      theme: 'Governance'
    }
  ],
  successCriteria: [
    {
      criteria: 'I accurately explain the relationship among Yaa Asantewaa and the War of the Golden Stool, The Indian Rebellion of 1857, Samory Touré in West Africa and the topic learning objective.',
      kc: 'KC-5.3.III.D'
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
      code: 'Unit 6: Learning Objective C',
      theme: 'Learning Objective',
      text: 'Explain how and why internal and external factors have influenced the process of state building from 1750 to 1900.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.3.III.D',
      theme: 'Governance',
      text: 'Increasing questions about political authority and growing nationalism contributed to anticolonial movements.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.2.II.C',
      theme: 'Governance',
      text: 'Anti-imperial resistance took various forms, including direct resistance within empires and the creation of new states on the peripheries.',
      illustrativeExamples: [
        'Túpac Amaru II’s rebellion in Peru',
        'Samory Touré’s military battles in West Africa',
        'Yaa Asantewaa War in West Africa',
        '1857 rebellion in India',
        'Establishment of independent states in the Balkans',
        'Sokoto Caliphate in modern-day Nigeria',
        'Cherokee Nation',
        'Zulu Kingdom'
      ]
    },
    {
      code: 'KC-5.3.III.E',
      theme: 'Governance',
      text: 'Increasing discontent with imperial rule led to rebellions, some of which were influenced by religious ideas.',
      illustrativeExamples: [
        'Ghost Dance in the U.S.',
        'Xhosa Cattle-Killing Movement in Southern Africa',
        'Mahdist wars in Sudan'
      ]
    }
  ],
  stableImages: {
    map: '../assets/images/module-art/unit-6/topic-6-3/map.svg',
    first10: '../assets/images/module-art/unit-6/topic-6-3/first10.svg',
    contentDelivery: '../assets/images/module-art/unit-6/topic-6-3/contentdelivery.svg',
    beSurreal: '../assets/images/module-art/unit-6/topic-6-3/besurreal.svg',
    skill: '../assets/images/module-art/unit-6/topic-6-3/skill.svg',
    checkpoint1: '../assets/images/module-art/unit-6/topic-6-3/checkpoint1.svg',
    evidence: '../assets/images/module-art/unit-6/topic-6-3/evidence.svg',
    source: '../assets/images/module-art/unit-6/topic-6-3/source.svg',
    beInTheRoom: '../assets/images/module-art/unit-6/topic-6-3/beintheroom.svg',
    checkpoint2: '../assets/images/module-art/unit-6/topic-6-3/checkpoint2.svg'
  },
  lecture: {
    title: 'Indigenous Responses to State Expansion: Power, Process, and Consequence',
    intro: 'Explain how and why internal and external factors influenced state building from 1750 to 1900. This lesson connects institutional change to lived experience and asks you to compare processes rather than memorize a list.',
    videos: [
      {
        title: 'How Indigenous People RESISTED Imperial Expansion [AP World History Review—Unit 6 Topic 3]',
        url: 'https://youtu.be/aokdUTbEWnQ',
        youtubeId: 'aokdUTbEWnQ',
        prompt: 'Use this clip to review how people fought back against empires. As you watch, write down two different kinds of resistance, such as an armed rebellion, a rebellion shaped by religious ideas, or a new state built on the edge of an empire. For each one, write one reason it started.'
      }
    ],
    segments: [
      {
        title: 'The historical mechanism',
        bullets: [
          '**Start with the process:** Nationalism and challenges to imperial authority contributed to anticolonial movements.',
          '**Track power:** Ask who could make rules, mobilize labor, control land, or redirect trade, and how that power changed from 1750 to 1900.',
          '**Anchor the pattern:** Yaa Asantewaa and the War of the Golden Stool and The Indian Rebellion of 1857 show how a global development took different institutional forms.'
        ],
        image: {
          title: 'Indigenous Responses to State Expansion',
          caption: 'The mechanism behind Topic 6.3, drawn as BeHistorical topic artwork.',
          url: '',
          sourceUrl: ''
        }
      },
      {
        title: 'Comparison across regions',
        bullets: [
          '**Case one:** Yaa Asantewaa and the War of the Golden Stool reveals the role of policy, bargaining, and coercion.',
          '**Case two:** The Indian Rebellion of 1857 shows that similar pressures could produce a different balance of state, company, and community power.',
          '**Comparison rule:** A meaningful comparison identifies a shared process and then explains why its form or result differed.'
        ],
        image: {
          title: 'Regional comparison',
          caption: 'Compare Yaa Asantewaa and the War of the Golden Stool with The Indian Rebellion of 1857.',
          url: '',
          sourceUrl: ''
        }
      },
      {
        title: 'From evidence to AP argument',
        bullets: [
          '**Use a third case:** Samory Touré in West Africa can confirm, complicate, or limit your emerging claim.',
          '**Name the mechanism:** Link evidence with because, therefore, while, or although; do not leave the relationship implied.',
          '**Qualify the result:** The Mahdist state and the Xhosa Cattle-Killing movement reminds us that global patterns were uneven and changed over time.'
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
    title: 'Mapping Indigenous Responses to State Expansion',
    url: '../assets/images/instructional-maps/topic-6-3.svg',
    sourceUrl: '../assets/images/instructional-maps/topic-6-3.svg',
    caption: 'Locate the regions connected to Yaa Asantewaa and the War of the Golden Stool, The Indian Rebellion of 1857, Samory Touré in West Africa, The Mahdist state and the Xhosa Cattle-Killing movement.',
    intro: 'Geography shaped access to resources, markets, transport routes, and state power. Use the map to connect location to historical process.',
    prompt: 'Which geographic relationship best helps explain indigenous responses to state expansion, and what evidence supports your answer?',
    key: [
      {
        label: 'Yaa Asantewaa and the War of the Golden Stool',
        detail: 'Use Yaa Asantewaa and the War of the Golden Stool to connect a specific place to the topic learning objective.'
      },
      {
        label: 'The Indian Rebellion of 1857',
        detail: 'Use The Indian Rebellion of 1857 to connect a specific place to the topic learning objective.'
      },
      {
        label: 'Samory Touré in West Africa',
        detail: 'Use Samory Touré in West Africa to connect a specific place to the topic learning objective.'
      },
      {
        label: 'The Mahdist state and the Xhosa Cattle-Killing movement',
        detail: 'Use The Mahdist state and the Xhosa Cattle-Killing movement to connect a specific place to the topic learning objective.'
      }
    ]
  },
  deepReading: {
    title: 'Five Kinds of No',
    desc: 'A textbook-depth companion on the five distinct strategies the word resistance covers and what decided which one a people could use, why the greased cartridge is the trigger of 1857 and not its cause, how a rebellion that failed rebuilt the state that defeated it, what the Golden Stool and Samory Toure&rsquo;s gunsmiths had in common, why one prophetic movement destroyed a nation and another founded a state, and what Adwa explains about every defeat elsewhere. Optional, and useful when a checkpoint asks for a meaningful regional difference.',
    url: 'deep-reading-topic-6-3-indigenous-responses-to-state-expansion.html'
  },
  first10: {
    title: 'First & 10: Indigenous Responses to State Expansion',
    embedUrl: 'first-and-10-topic-6-3-indigenous-responses-to-state-expansion-capture.html',
    note: 'Read the narrative, answer all three questions, build your feedback prompt, and return to the lesson path.'
  },
  evidenceLab: {
    title: 'Evidence Lab: Indigenous Responses to State Expansion',
    intro: 'Select evidence for a defensible claim and explain its relevance.',
    task: 'Select one evidence card, explain what it reveals, and connect it to a defensible claim.',
    prompt: 'Which evidence most strongly supports a claim answering this objective: Explain how and why internal and external factors influenced state building from 1750 to 1900.',
    items: [
      {
        title: 'Yaa Asantewaa and the War of the Golden Stool',
        detail: 'Yaa Asantewaa and the War of the Golden Stool helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.'
      },
      {
        title: 'The Indian Rebellion of 1857',
        detail: 'The Indian Rebellion of 1857 helps explain how institutions and local choices shaped this global pattern. Use it to support a claim, then explain why the evidence proves the claim.'
      },
      {
        title: 'Samory Touré in West Africa',
        detail: 'Samory Touré in West Africa helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.'
      },
      {
        title: 'The Mahdist state and the Xhosa Cattle-Killing movement',
        detail: 'The Mahdist state and the Xhosa Cattle-Killing movement helps explain how institutions and local choices shaped this global pattern. Use it to support a claim, then explain why the evidence proves the claim.'
      }
    ]
  },
  primarySource: {
    title: 'Primary-Source Workshop: Indigenous Responses to State Expansion',
    intro: 'The passages below are concise classroom adaptations based on period policies, contracts, speeches, and reports. Analyze perspective and historical situation before using them as evidence.',
    text: 'Adapted period claim: Supporters described indigenous responses to state expansion as necessary for order, prosperity, security, or progress.<br><br>Adapted critical response: People affected by the policy argued that its costs and claimed benefits were distributed unequally.<br><br>Historical context: Yaa Asantewaa and the War of the Golden Stool and The Indian Rebellion of 1857 provide concrete settings in which to test those competing claims.',
    questions: [
      'Who benefits from the first claim, and how does that shape its language?',
      'What historical evidence would corroborate or challenge the critical response?',
      'How can the sources support a qualified answer to the learning objective?'
    ],
    prompt: 'Write one paragraph that uses a source claim and one specific historical example to answer: Explain how and why internal and external factors influenced state building from 1750 to 1900.'
  },
  beSurreal: {
    title: 'BeSurreal: The Indigenous Responses to State Expansion Contradiction',
    desc: 'Use an imaginative analogy to expose a historical contradiction.',
    intro: 'Surreal thinking is useful when it clarifies causation rather than replacing evidence.',
    detail: 'Imagine a machine labeled “progress” whose gears are powered by the competing interests visible in Yaa Asantewaa and the War of the Golden Stool and The Indian Rebellion of 1857.',
    text: 'Imagine a machine labeled “progress” whose gears are powered by the competing interests visible in Yaa Asantewaa and the War of the Golden Stool and The Indian Rebellion of 1857.',
    prompt: 'Describe the machine, then explain in historically precise language what your analogy reveals about indigenous responses to state expansion.'
  },
  skillBuilder: {
    label: 'Comparison and causation practice',
    title: 'Building an AP claim about Indigenous Responses to State Expansion',
    intro: 'Move from evidence to reasoning in three deliberate steps.',
    steps: [
      {
        label: 'Make a claim',
        text: 'Answer the objective directly: Explain how and why internal and external factors influenced state building from 1750 to 1900.'
      },
      {
        label: 'Explain evidence',
        text: 'Use Yaa Asantewaa and the War of the Golden Stool and The Indian Rebellion of 1857, explaining how each proves the claim.'
      },
      {
        label: 'Qualify',
        text: 'Use Samory Touré in West Africa or The Mahdist state and the Xhosa Cattle-Killing movement to identify variation, limitation, or a competing effect.'
      }
    ],
    prompt: 'Write a defensible thesis that answers: Explain how and why internal and external factors influenced state building from 1750 to 1900. Include a clear line of reasoning and a qualification.'
  },
  checkpoints: [
    {
      title: 'Checkpoint 1: Explain the Process',
      subtitle: 'Check core content and causal mechanism.',
      cardDesc: 'Use Yaa Asantewaa and the War of the Golden Stool and The Indian Rebellion of 1857.',
      learningTargets: [
        'Explain the process behind indigenous responses to state expansion.'
      ],
      successCriteria: [
        'Use two accurate examples and connect each to the claim.'
      ],
      prompt: 'Explain how Yaa Asantewaa and the War of the Golden Stool and The Indian Rebellion of 1857 illustrate the learning objective.',
      responseType: 'Checkpoint 1',
      terms: [
        'Yaa Asantewaa and the War of the Golden Stool',
        'The Indian Rebellion of 1857',
        'Samory Touré in West Africa',
        'The Mahdist state and the Xhosa Cattle-Killing movement'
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
      prompt: 'Develop an argument in response to: Explain how and why internal and external factors influenced state building from 1750 to 1900.',
      responseType: 'Checkpoint 2',
      terms: [
        'Yaa Asantewaa and the War of the Golden Stool',
        'The Indian Rebellion of 1857',
        'Samory Touré in West Africa',
        'The Mahdist state and the Xhosa Cattle-Killing movement'
      ],
      focus: [
        'Defensible thesis',
        'Two explained examples',
        'Meaningful qualification'
      ]
    }
  ],
  beInTheRoom: {
    url: '../beintheroom/unit-6/the-golden-stool-council.html',
    desc: 'A British governor demands the Golden Stool, a sacred symbol of Asante sovereignty. The council must decide how to answer while weighing military risk and political legitimacy.'
  },
  images: [
    {
      title: 'Yaa Asantewaa and the War of the Golden Stool',
      url: '',
      sourceUrl: '',
      caption: 'Yaa Asantewaa and the War of the Golden Stool helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.',
      prompt: 'How does Yaa Asantewaa and the War of the Golden Stool support or complicate a claim about indigenous responses to state expansion?'
    },
    {
      title: 'The Indian Rebellion of 1857',
      url: '',
      sourceUrl: '',
      caption: 'The Indian Rebellion of 1857 helps explain how institutions and local choices shaped this global pattern. Use it to support a claim, then explain why the evidence proves the claim.',
      prompt: 'How does The Indian Rebellion of 1857 support or complicate a claim about indigenous responses to state expansion?'
    },
    {
      title: 'Samory Touré in West Africa',
      url: '',
      sourceUrl: '',
      caption: 'Samory Touré in West Africa helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.',
      prompt: 'How does Samory Touré in West Africa support or complicate a claim about indigenous responses to state expansion?'
    }
  ]
};
