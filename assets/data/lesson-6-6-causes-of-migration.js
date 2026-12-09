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
    topic: 'Topic 6.6',
    title: 'Causes of Migration',
    subtitle: 'Explain how environmental and economic factors contributed to varied patterns of migration from 1750 to 1900.',
    feedbackToolUrl: 'https://student.magicschool.ai/s/login?joinCode=czwb9Q',
    canvasSubmissionNote: 'Organize your thinking here, submit your final work in Canvas.'
  },
  learningTargets: [
    {
      target: 'I can explain how environmental and economic factors contributed to varied patterns of migration from 1750 to 1900.',
      kc: 'KC-5.4.I',
      theme: 'Humans and the Environment / Economic Systems'
    },
    {
      target: 'I can use specific evidence from Irish and Italian migration to the Americas and Chinese and Indian indentured labor to support a defensible historical claim.',
      kc: 'KC-5.4.I.B',
      theme: 'Humans and the Environment / Economic Systems'
    },
    {
      target: 'I can explain variation across regions instead of treating causes of migration as one uniform process.',
      kc: 'KC-5.4.II.B',
      theme: 'Humans and the Environment / Economic Systems'
    }
  ],
  successCriteria: [
    {
      criteria: 'I accurately explain the relationship among Irish and Italian migration to the Americas, Chinese and Indian indentured labor, Convict labor and the topic learning objective.',
      kc: 'KC-5.4.I'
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
      code: 'Unit 6: Learning Objective F',
      theme: 'Learning Objective',
      text: 'Explain how various environmental factors contributed to the development of varied patterns of migration from 1750 to 1900.',
      illustrativeExamples: []
    },
    {
      code: 'Unit 6: Learning Objective G',
      theme: 'Learning Objective',
      text: 'Explain how various economic factors contributed to the development of varied patterns of migration from 1750 to 1900.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.4.I',
      theme: 'Humans and the Environment / Economic Systems',
      text: 'Migration in many cases was influenced by changes in demographics in both industrialized and unindustrialized societies that presented challenges to existing patterns of living.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.4.I.B',
      theme: 'Humans and the Environment / Economic Systems',
      text: 'Because of the nature of new modes of transportation, both internal and external migrants increasingly relocated to cities. This pattern contributed to the significant global urbanization of the 19th century. The new methods of transportation also allowed for many migrants to return, periodically or permanently, to their home societies.',
      illustrativeExamples: [
        'Japanese agricultural workers in the Pacific',
        'Lebanese merchants in the Americas',
        'Italian industrial workers in Argentina'
      ]
    },
    {
      code: 'KC-5.4.II.A',
      theme: 'Humans and the Environment / Economic Systems',
      text: 'Many individuals chose freely to relocate, often in search of work.',
      illustrativeExamples: [
        'Irish to the United States',
        'British engineers and geologists to South Asia and Africa'
      ]
    },
    {
      code: 'KC-5.4.II.B',
      theme: 'Humans and the Environment / Economic Systems',
      text: 'The new global capitalist economy continued to rely on coerced and semicoerced labor migration, including enslavement Chinese and Indian indentured servitude, and convict labor.',
      illustrativeExamples: []
    }
  ],
  stableImages: {
    map: '../assets/images/module-art/unit-6/topic-6-6/map.svg',
    first10: '../assets/images/module-art/unit-6/topic-6-6/first10.svg',
    contentDelivery: '../assets/images/module-art/unit-6/topic-6-6/contentdelivery.svg',
    beSurreal: '../assets/images/module-art/unit-6/topic-6-6/besurreal.svg',
    skill: '../assets/images/module-art/unit-6/topic-6-6/skill.svg',
    checkpoint1: '../assets/images/module-art/unit-6/topic-6-6/checkpoint1.svg',
    evidence: '../assets/images/module-art/unit-6/topic-6-6/evidence.svg',
    source: '../assets/images/module-art/unit-6/topic-6-6/source.svg',
    beInTheRoom: '../assets/images/module-art/unit-6/topic-6-6/beintheroom.svg',
    checkpoint2: '../assets/images/module-art/unit-6/topic-6-6/checkpoint2.svg'
  },
  lecture: {
    title: 'Causes of Migration: Power, Process, and Consequence',
    intro: 'Explain how environmental and economic factors contributed to varied patterns of migration from 1750 to 1900. This lesson connects institutional change to lived experience and asks you to compare processes rather than memorize a list.',
    videos: [
      {
        title: 'CAUSES of MIGRATION from 1750-1900 [AP World History Review—Unit 6 Topic 6]',
        url: 'https://youtu.be/h8RGCtPvV7g',
        youtubeId: 'h8RGCtPvV7g',
        prompt: 'Use this clip to review why so many people moved between 1750 and 1900. As you watch, make two lists: people who chose to move, often to find work, and people who were forced or pushed to move, such as enslaved people, Chinese and Indian indentured servants, or convicts. Add one way steamships and railroads made moving easier.'
      }
    ],
    segments: [
      {
        title: 'The historical mechanism',
        bullets: [
          '**Start with the process:** Demographic changes challenged established living patterns.',
          '**Track power:** Ask who could make rules, mobilize labor, control land, or redirect trade, and how that power changed from 1750 to 1900.',
          '**Anchor the pattern:** Irish and Italian migration to the Americas and Chinese and Indian indentured labor show how a global development took different institutional forms.'
        ],
        image: {
          title: 'Register of indentured laborers aboard the Fatel Razack, 1845',
          caption: 'After abolition, plantations recruited indentured workers from India and China under contracts that limited pay, movement, and return.',
          url: '../assets/images/commons/futtle-rozack-29ccff.jpg',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Futtle_Rozack.jpg'
        }
      },
      {
        title: 'Comparison across regions',
        bullets: [
          '**Case one:** Irish and Italian migration to the Americas reveals the role of policy, bargaining, and coercion.',
          '**Case two:** Chinese and Indian indentured labor shows that similar pressures could produce a different balance of state, company, and community power.',
          '**Comparison rule:** A meaningful comparison identifies a shared process and then explains why its form or result differed.'
        ],
        image: {
          title: 'Regional comparison',
          caption: 'Compare Irish and Italian migration to the Americas with Chinese and Indian indentured labor.',
          url: '',
          sourceUrl: ''
        }
      },
      {
        title: 'From evidence to AP argument',
        bullets: [
          '**Use a third case:** Convict labor can confirm, complicate, or limit your emerging claim.',
          '**Name the mechanism:** Link evidence with because, therefore, while, or although; do not leave the relationship implied.',
          '**Qualify the result:** Japanese agricultural workers and Lebanese merchant networks reminds us that global patterns were uneven and changed over time.'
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
    title: 'Mapping Causes of Migration',
    url: '../assets/images/instructional-maps/topic-6-6.svg',
    sourceUrl: '../assets/images/instructional-maps/topic-6-6.svg',
    caption: 'Locate the regions connected to Irish and Italian migration to the Americas, Chinese and Indian indentured labor, Convict labor, Japanese agricultural workers and Lebanese merchant networks.',
    intro: 'Geography shaped access to resources, markets, transport routes, and state power. Use the map to connect location to historical process.',
    prompt: 'Which geographic relationship best helps explain causes of migration, and what evidence supports your answer?',
    key: [
      {
        label: 'Irish and Italian migration to the Americas',
        detail: 'Use Irish and Italian migration to the Americas to connect a specific place to the topic learning objective.'
      },
      {
        label: 'Chinese and Indian indentured labor',
        detail: 'Use Chinese and Indian indentured labor to connect a specific place to the topic learning objective.'
      },
      {
        label: 'Convict labor',
        detail: 'Use Convict labor to connect a specific place to the topic learning objective.'
      },
      {
        label: 'Japanese agricultural workers and Lebanese merchant networks',
        detail: 'Use Japanese agricultural workers and Lebanese merchant networks to connect a specific place to the topic learning objective.'
      }
    ]
  },
  deepReading: {
    title: 'Why People Could Go',
    desc: 'A textbook-depth companion on the four things that had to be true at once before a reason to leave became a journey, why the same steamships that carried migrants out carried the grain that ruined their farms, how land tenure and relief policy rather than a plant disease set the death toll in Ireland, the single clause that separates indenture from both slavery and free labor, and why the largest migrations of the age left almost no statistical trace. Optional, and useful when a checkpoint asks why migration patterns varied.',
    url: 'deep-reading-topic-6-6-causes-of-migration.html'
  },
  first10: {
    title: 'First & 10: Causes of Migration',
    embedUrl: 'first-and-10-topic-6-6-causes-of-migration-capture.html',
    note: 'Read the narrative, answer all three questions, build your feedback prompt, and return to the lesson path.'
  },
  evidenceLab: {
    title: 'Evidence Lab: Causes of Migration',
    intro: 'Select evidence for a defensible claim and explain its relevance.',
    task: 'Select one evidence card, explain what it reveals, and connect it to a defensible claim.',
    prompt: 'Which evidence most strongly supports a claim answering this objective: Explain how environmental and economic factors contributed to varied patterns of migration from 1750 to 1900.',
    items: [
      {
        title: 'Irish and Italian migration to the Americas',
        detail: 'Irish and Italian migration to the Americas helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.'
      },
      {
        title: 'Chinese and Indian indentured labor',
        detail: 'Chinese and Indian indentured labor helps explain how institutions and local choices shaped this global pattern. Use it to support a claim, then explain why the evidence proves the claim.'
      },
      {
        title: 'Convict labor',
        detail: 'Convict labor helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.'
      },
      {
        title: 'Japanese agricultural workers and Lebanese merchant networks',
        detail: 'Japanese agricultural workers and Lebanese merchant networks helps explain how institutions and local choices shaped this global pattern. Use it to support a claim, then explain why the evidence proves the claim.'
      }
    ]
  },
  primarySource: {
    title: 'Primary-Source Workshop: Causes of Migration',
    intro: 'The passages below are concise classroom adaptations based on period policies, contracts, speeches, and reports. Analyze perspective and historical situation before using them as evidence.',
    text: 'Adapted period claim: Supporters described causes of migration as necessary for order, prosperity, security, or progress.<br><br>Adapted critical response: People affected by the policy argued that its costs and claimed benefits were distributed unequally.<br><br>Historical context: Irish and Italian migration to the Americas and Chinese and Indian indentured labor provide concrete settings in which to test those competing claims.',
    questions: [
      'Who benefits from the first claim, and how does that shape its language?',
      'What historical evidence would corroborate or challenge the critical response?',
      'How can the sources support a qualified answer to the learning objective?'
    ],
    prompt: 'Write one paragraph that uses a source claim and one specific historical example to answer: Explain how environmental and economic factors contributed to varied patterns of migration from 1750 to 1900.'
  },
  beSurreal: {
    title: 'BeSurreal: The Causes of Migration Contradiction',
    desc: 'Use an imaginative analogy to expose a historical contradiction.',
    intro: 'Surreal thinking is useful when it clarifies causation rather than replacing evidence.',
    detail: 'Imagine a machine labeled “progress” whose gears are powered by the competing interests visible in Irish and Italian migration to the Americas and Chinese and Indian indentured labor.',
    text: 'Imagine a machine labeled “progress” whose gears are powered by the competing interests visible in Irish and Italian migration to the Americas and Chinese and Indian indentured labor.',
    prompt: 'Describe the machine, then explain in historically precise language what your analogy reveals about causes of migration.'
  },
  skillBuilder: {
    label: 'Comparison and causation practice',
    title: 'Building an AP claim about Causes of Migration',
    intro: 'Move from evidence to reasoning in three deliberate steps.',
    steps: [
      {
        label: 'Make a claim',
        text: 'Answer the objective directly: Explain how environmental and economic factors contributed to varied patterns of migration from 1750 to 1900.'
      },
      {
        label: 'Explain evidence',
        text: 'Use Irish and Italian migration to the Americas and Chinese and Indian indentured labor, explaining how each proves the claim.'
      },
      {
        label: 'Qualify',
        text: 'Use Convict labor or Japanese agricultural workers and Lebanese merchant networks to identify variation, limitation, or a competing effect.'
      }
    ],
    prompt: 'Write a defensible thesis that answers: Explain how environmental and economic factors contributed to varied patterns of migration from 1750 to 1900. Include a clear line of reasoning and a qualification.'
  },
  checkpoints: [
    {
      title: 'Checkpoint 1: Explain the Process',
      subtitle: 'Check core content and causal mechanism.',
      cardDesc: 'Use Irish and Italian migration to the Americas and Chinese and Indian indentured labor.',
      learningTargets: [
        'Explain the process behind causes of migration.'
      ],
      successCriteria: [
        'Use two accurate examples and connect each to the claim.'
      ],
      prompt: 'Explain how Irish and Italian migration to the Americas and Chinese and Indian indentured labor illustrate the learning objective.',
      responseType: 'Checkpoint 1',
      terms: [
        'Irish and Italian migration to the Americas',
        'Chinese and Indian indentured labor',
        'Convict labor',
        'Japanese agricultural workers and Lebanese merchant networks'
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
      prompt: 'Develop an argument in response to: Explain how environmental and economic factors contributed to varied patterns of migration from 1750 to 1900.',
      responseType: 'Checkpoint 2',
      terms: [
        'Irish and Italian migration to the Americas',
        'Chinese and Indian indentured labor',
        'Convict labor',
        'Japanese agricultural workers and Lebanese merchant networks'
      ],
      focus: [
        'Defensible thesis',
        'Two explained examples',
        'Meaningful qualification'
      ]
    }
  ],
  beInTheRoom: {
    url: '../beintheroom/unit-6/the-passage-contract.html',
    desc: 'A recruiter offers a five-year indenture contract on a Caribbean sugar estate. Decide whether the promised passage and wages justify the restrictions and uncertainty.'
  },
  images: [
    {
      title: 'Irish and Italian migration to the Americas',
      url: '',
      sourceUrl: '',
      caption: 'Irish and Italian migration to the Americas helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.',
      prompt: 'How does Irish and Italian migration to the Americas support or complicate a claim about causes of migration?'
    },
    {
      title: 'Chinese and Indian indentured labor',
      url: '../assets/images/commons/futtle-rozack-29ccff.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Futtle_Rozack.jpg',
      caption: 'Chinese and Indian indentured labor helps explain how institutions and local choices shaped this global pattern. Use it to support a claim, then explain why the evidence proves the claim.',
      prompt: 'How does Chinese and Indian indentured labor support or complicate a claim about causes of migration?'
    },
    {
      title: 'Convict labor',
      url: '',
      sourceUrl: '',
      caption: 'Convict labor helps explain how power and economic incentives turned a broad trend into a specific historical outcome. Use it to support a claim, then explain why the evidence proves the claim.',
      prompt: 'How does Convict labor support or complicate a claim about causes of migration?'
    }
  ]
};
