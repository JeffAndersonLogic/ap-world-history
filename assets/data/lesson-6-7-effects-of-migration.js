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
    topic: 'Topic 6.7',
    title: 'Effects of Migration',
    subtitle: 'Explain how and why new patterns of migration affected society from 1750 to 1900.',
    feedbackToolUrl: 'https://student.magicschool.ai/s/login?joinCode=czwb9Q',
    canvasSubmissionNote: 'Organize your thinking here, submit your final work in Canvas.'
  },
  learningTargets: [
    {
      target: 'I can explain how and why new patterns of migration affected society from 1750 to 1900.',
      kc: 'KC-5.4.III.A',
      theme: 'Social Interactions and Organization'
    },
    {
      target: 'I can use specific evidence from Chinese communities across the Pacific and Americas and Indian communities in Africa, the Caribbean, and Southeast Asia to support a defensible historical claim.',
      kc: 'KC-5.4.III.B',
      theme: 'Social Interactions and Organization'
    },
    {
      target: 'I can explain variation across regions instead of treating effects of migration as one uniform process.',
      kc: 'KC-5.4.III.C',
      theme: 'Social Interactions and Organization'
    }
  ],
  successCriteria: [
    {
      criteria: 'I accurately explain the relationship among Chinese communities across the Pacific and Americas, Indian communities in Africa, the Caribbean, and Southeast Asia, Irish and Italian migration and the topic learning objective.',
      kc: 'KC-5.4.III.A'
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
      code: 'Unit 6: Learning Objective H',
      theme: 'Learning Objective',
      text: 'Explain how and why new patterns of migration affected society from 1750 to 1900.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.4.III.A',
      theme: 'Social Interactions and Organization',
      text: 'Migrants tended to be male, leaving women to take on new roles in the home society that had been formerly occupied by men.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.4.III.B',
      theme: 'Social Interactions and Organization',
      text: 'Migrants often created ethnic enclaves in different parts of the world that helped transplant their culture into new environments.',
      illustrativeExamples: [
        'Chinese in Southeast Asia, the Caribbean, South America, and North America',
        'Indians in East and Southern Africa, the Caribbean, and Southeast Asia',
        'Irish in North America',
        'Italians in North and South America'
      ]
    },
    {
      code: 'KC-5.4.III.C',
      theme: 'Social Interactions and Organization',
      text: 'Receiving societies did not always embrace immigrants, as seen in the various degrees of ethnic and racial prejudice and the ways states attempted to regulate the increased flow of people across their borders.',
      illustrativeExamples: [
        'Chinese Exclusion Act',
        'White Australia policy'
      ]
    }
  ],
  stableImages: {
    map: '../assets/images/module-art/unit-6/topic-6-7/map.svg',
    first10: '../assets/images/module-art/unit-6/topic-6-7/first10.svg',
    contentDelivery: '../assets/images/module-art/unit-6/topic-6-7/contentdelivery.svg',
    beSurreal: '../assets/images/module-art/unit-6/topic-6-7/besurreal.svg',
    skill: '../assets/images/module-art/unit-6/topic-6-7/skill.svg',
    checkpoint1: '../assets/images/module-art/unit-6/topic-6-7/checkpoint1.svg',
    evidence: '../assets/images/module-art/unit-6/topic-6-7/evidence.svg',
    source: '../assets/images/module-art/unit-6/topic-6-7/source.svg',
    beInTheRoom: '../assets/images/module-art/unit-6/topic-6-7/beintheroom.svg',
    checkpoint2: '../assets/images/module-art/unit-6/topic-6-7/checkpoint2.svg'
  },
  lecture: {
    title: 'Effects of Migration: Power, Process, and Consequence',
    intro: 'Explain how and why new patterns of migration affected society from 1750 to 1900. This lesson connects institutional change to lived experience and asks you to compare processes rather than memorize a list.',
    videos: [
      {
        title: 'The EFFECTS of MIGRATION, Explained [AP World History Review—Unit 6 Topic 7]',
        url: 'https://youtu.be/lB1SOKmlIcA',
        youtubeId: 'lB1SOKmlIcA',
        prompt: 'Use this clip to review what migration changed, both in the places migrants went and in the homes they left. As you watch, write down one change back home (such as women taking on work men had done), one change in the new place (such as an ethnic enclave), and one way a receiving country tried to keep migrants out.'
      }
    ],
    segments: [
      {
        title: 'The historical mechanism',
        bullets: [
          '**Start with the process:** Because many migrants were male, women often took on new roles in home societies.',
          '**Track power:** Ask who could make rules, mobilize labor, control land, or redirect trade, and how that power changed from 1750 to 1900.',
          '**Anchor the pattern:** Chinese communities across the Pacific and Americas and Indian communities in Africa, the Caribbean, and Southeast Asia show how a global development took different institutional forms.'
        ],
        image: {
          title: "Chinatown, San Francisco, Harper's Weekly, 1880",
          caption: "An illustration from Harper's Weekly, March 1880. Migration produced lasting diaspora communities, and a backlash: the United States barred Chinese labor migration in 1882.",
          url: '../assets/images/commons/a-holiday-in-chinatown-san-francisco-p-frenzeny-harper-s-1880-03-20-52fa82.jpg',
          sourceUrl: "https://commons.wikimedia.org/wiki/File:A_Holiday_in_Chinatown,_San_Francisco_%28P._Frenzeny,_Harper's,_1880-03-20%29.jpg"
        }
      },
      {
        title: 'Comparison across regions',
        bullets: [
          '**Case one:** Chinese communities across the Pacific and Americas reveals the role of policy, bargaining, and coercion.',
          '**Case two:** Indian communities in Africa, the Caribbean, and Southeast Asia shows that similar pressures could produce a different balance of state, company, and community power.',
          '**Comparison rule:** A meaningful comparison identifies a shared process and then explains why its form or result differed.'
        ],
        image: {
          title: 'Regional comparison',
          caption: 'Compare Chinese communities across the Pacific and Americas with Indian communities in Africa, the Caribbean, and Southeast Asia.',
          url: '',
          sourceUrl: ''
        }
      },
      {
        title: 'From evidence to AP argument',
        bullets: [
          '**Use a third case:** Irish and Italian migration can confirm, complicate, or limit your emerging claim.',
          '**Name the mechanism:** Link evidence with because, therefore, while, or although; do not leave the relationship implied.',
          '**Qualify the result:** The Chinese Exclusion Act and White Australia policy reminds us that global patterns were uneven and changed over time.'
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
    title: 'Mapping Effects of Migration',
    url: '../assets/images/instructional-maps/topic-6-7.svg',
    sourceUrl: '../assets/images/instructional-maps/topic-6-7.svg',
    caption: 'Locate the regions connected to Chinese communities across the Pacific and Americas, Indian communities in Africa, the Caribbean, and Southeast Asia, Irish and Italian migration, The Chinese Exclusion Act and White Australia policy.',
    intro: 'Geography shaped access to resources, markets, transport routes, and state power. Use the map to connect location to historical process.',
    prompt: 'Which geographic relationship best helps explain effects of migration, and what evidence supports your answer?',
    key: [
      {
        label: 'Chinese communities across the Pacific and Americas',
        detail: 'Use Chinese communities across the Pacific and Americas to connect a specific place to the topic learning objective.'
      },
      {
        label: 'Indian communities in Africa, the Caribbean, and Southeast Asia',
        detail: 'Use Indian communities in Africa, the Caribbean, and Southeast Asia to connect a specific place to the topic learning objective.'
      },
      {
        label: 'Irish and Italian migration',
        detail: 'Use Irish and Italian migration to connect a specific place to the topic learning objective.'
      },
      {
        label: 'The Chinese Exclusion Act and White Australia policy',
        detail: 'Use The Chinese Exclusion Act and White Australia policy to connect a specific place to the topic learning objective.'
      }
    ]
  },
  deepReading: {
    title: 'Two Societies, Both Changed',
    desc: 'A textbook-depth companion on what a male-selective migration did to the villages it emptied, why an ethnic enclave is a set of institutions rather than a neighborhood and why exclusion builds one as surely as preference does, how the dictation test let three countries exclude by race with no racial word in the statute, and how labor recruitment composed plural societies whose administrative categories became their political ones. Optional, and useful when a checkpoint asks how migration affected society at both ends.',
    url: 'deep-reading-topic-6-7-effects-of-migration.html'
  },
  first10: {
    title: 'First & 10: Effects of Migration',
    embedUrl: 'first-and-10-topic-6-7-effects-of-migration-capture.html',
    note: 'Read the narrative, answer all three questions, build your feedback prompt, and return to the lesson path.'
  },
  evidenceLab: {
    title: 'Evidence Lab: Effects of Migration',
    intro: 'Select evidence for a defensible claim and explain its relevance.',
    task: 'Select one evidence card, explain what it reveals, and connect it to a defensible claim.',
    prompt: 'Which evidence most strongly supports a claim answering this objective: Explain how and why new patterns of migration affected society from 1750 to 1900.',
    items: [
      {
        title: 'Chinese communities across the Pacific and Americas',
        detail: 'Chinese communities across the Pacific and Americas helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.'
      },
      {
        title: 'Indian communities in Africa, the Caribbean, and Southeast Asia',
        detail: 'Indian communities in Africa, the Caribbean, and Southeast Asia helps explain how institutions and local choices shaped this global pattern. Use it to support a claim, then explain why the evidence proves the claim.'
      },
      {
        title: 'Irish and Italian migration',
        detail: 'Irish and Italian migration helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.'
      },
      {
        title: 'The Chinese Exclusion Act and White Australia policy',
        detail: 'The Chinese Exclusion Act and White Australia policy helps explain how institutions and local choices shaped this global pattern. Use it to support a claim, then explain why the evidence proves the claim.'
      }
    ]
  },
  primarySource: {
    title: 'Primary-Source Workshop: Effects of Migration',
    intro: 'The passages below are concise classroom adaptations based on period policies, contracts, speeches, and reports. Analyze perspective and historical situation before using them as evidence.',
    text: 'Adapted period claim: Supporters described effects of migration as necessary for order, prosperity, security, or progress.<br><br>Adapted critical response: People affected by the policy argued that its costs and claimed benefits were distributed unequally.<br><br>Historical context: Chinese communities across the Pacific and Americas and Indian communities in Africa, the Caribbean, and Southeast Asia provide concrete settings in which to test those competing claims.',
    questions: [
      'Who benefits from the first claim, and how does that shape its language?',
      'What historical evidence would corroborate or challenge the critical response?',
      'How can the sources support a qualified answer to the learning objective?'
    ],
    prompt: 'Write one paragraph that uses a source claim and one specific historical example to answer: Explain how and why new patterns of migration affected society from 1750 to 1900.'
  },
  beSurreal: {
    title: 'BeSurreal: The Effects of Migration Contradiction',
    desc: 'Use an imaginative analogy to expose a historical contradiction.',
    intro: 'Surreal thinking is useful when it clarifies causation rather than replacing evidence.',
    detail: 'Imagine a machine labeled “progress” whose gears are powered by the competing interests visible in Chinese communities across the Pacific and Americas and Indian communities in Africa, the Caribbean, and Southeast Asia.',
    text: 'Imagine a machine labeled “progress” whose gears are powered by the competing interests visible in Chinese communities across the Pacific and Americas and Indian communities in Africa, the Caribbean, and Southeast Asia.',
    prompt: 'Describe the machine, then explain in historically precise language what your analogy reveals about effects of migration.'
  },
  skillBuilder: {
    label: 'Comparison and causation practice',
    title: 'Building an AP claim about Effects of Migration',
    intro: 'Move from evidence to reasoning in three deliberate steps.',
    steps: [
      {
        label: 'Make a claim',
        text: 'Answer the objective directly: Explain how and why new patterns of migration affected society from 1750 to 1900.'
      },
      {
        label: 'Explain evidence',
        text: 'Use Chinese communities across the Pacific and Americas and Indian communities in Africa, the Caribbean, and Southeast Asia, explaining how each proves the claim.'
      },
      {
        label: 'Qualify',
        text: 'Use Irish and Italian migration or The Chinese Exclusion Act and White Australia policy to identify variation, limitation, or a competing effect.'
      }
    ],
    prompt: 'Write a defensible thesis that answers: Explain how and why new patterns of migration affected society from 1750 to 1900. Include a clear line of reasoning and a qualification.'
  },
  checkpoints: [
    {
      title: 'Checkpoint 1: Explain the Process',
      subtitle: 'Check core content and causal mechanism.',
      cardDesc: 'Use Chinese communities across the Pacific and Americas and Indian communities in Africa, the Caribbean, and Southeast Asia.',
      learningTargets: [
        'Explain the process behind effects of migration.'
      ],
      successCriteria: [
        'Use two accurate examples and connect each to the claim.'
      ],
      prompt: 'Explain how Chinese communities across the Pacific and Americas and Indian communities in Africa, the Caribbean, and Southeast Asia illustrate the learning objective.',
      responseType: 'Checkpoint 1',
      terms: [
        'Chinese communities across the Pacific and Americas',
        'Indian communities in Africa, the Caribbean, and Southeast Asia',
        'Irish and Italian migration',
        'The Chinese Exclusion Act and White Australia policy'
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
      prompt: 'Develop an argument in response to: Explain how and why new patterns of migration affected society from 1750 to 1900.',
      responseType: 'Checkpoint 2',
      terms: [
        'Chinese communities across the Pacific and Americas',
        'Indian communities in Africa, the Caribbean, and Southeast Asia',
        'Irish and Italian migration',
        'The Chinese Exclusion Act and White Australia policy'
      ],
      focus: [
        'Defensible thesis',
        'Two explained examples',
        'Meaningful qualification'
      ]
    }
  ],
  beInTheRoom: {
    url: '../beintheroom/unit-6/the-exclusion-hearing.html',
    desc: 'Congress is considering a federal ban on Chinese labor migration. Prepare a recommendation amid labor conflict, racial violence, treaty obligations, and established communities.'
  },
  images: [
    {
      title: 'Chinese communities across the Pacific and Americas',
      url: '../assets/images/commons/a-holiday-in-chinatown-san-francisco-p-frenzeny-harper-s-1880-03-20-52fa82.jpg',
      sourceUrl: "https://commons.wikimedia.org/wiki/File:A_Holiday_in_Chinatown,_San_Francisco_%28P._Frenzeny,_Harper's,_1880-03-20%29.jpg",
      caption: 'Chinese communities across the Pacific and Americas helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.',
      prompt: 'How does Chinese communities across the Pacific and Americas support or complicate a claim about effects of migration?'
    },
    {
      title: 'Indian communities in Africa, the Caribbean, and Southeast Asia',
      url: '',
      sourceUrl: '',
      caption: 'Indian communities in Africa, the Caribbean, and Southeast Asia helps explain how institutions and local choices shaped this global pattern. Use it to support a claim, then explain why the evidence proves the claim.',
      prompt: 'How does Indian communities in Africa, the Caribbean, and Southeast Asia support or complicate a claim about effects of migration?'
    },
    {
      title: 'Irish and Italian migration',
      url: '',
      sourceUrl: '',
      caption: 'Irish and Italian migration helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.',
      prompt: 'How does Irish and Italian migration support or complicate a claim about effects of migration?'
    }
  ]
};
