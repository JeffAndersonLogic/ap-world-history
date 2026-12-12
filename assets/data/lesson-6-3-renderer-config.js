(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;
  lesson.meta.canvasSubmissionNote = 'Organize your thinking here, submit your final work in Canvas.';
  lesson.meta.feedbackToolUrl = 'https://student.magicschool.ai/s/login?joinCode=czwb9Q';
  lesson.beInTheRoom = {
    url: '../beintheroom/unit-6/the-golden-stool-council.html',
    desc: 'On 28 March 1900, at a meeting in Kumasi, the British governor of the Gold Coast demanded that the Asante hand over the Golden Stool. Since 1896 the Asante king, Prempeh I, has been in exile, and British soldiers hold a fort in Kumasi. You sit with the Asante leaders who must decide how to answer.'
  };
  lesson.classPresentation = {
    title: 'Class Slides: Pushed from Outside, Shaped from Inside',
    desc: 'How people answered expanding empires between 1750 and 1900 (fighting inside an empire, fighting a conquest, building new states, following religious hope, and asking who had the right to rule), explained with three questions: what pushed from outside, what people had inside, and what it built or broke.',
    url: 'presentation-topic-6-3-student.html'
  };
  lesson.evidenceLab = {
    "title": "Evidence Lab: Build and Test a Claim",
    "task": "Choose at least two evidence cards. Decide which historical claim each card is most useful for, name one precise detail from each rather than summarizing it, explain the inference that carries the detail to the claim, and identify one limitation or missing piece of evidence. The caption identifies the object; it does not supply your conclusion.",
    "prompt": "Make a causal claim about how people answered expanding empires between 1750 and 1900. Use at least two cards. For each card, name one thing that pushed from outside and one thing the people had inside. Then explain how the source's purpose or audience limits what it can prove."
  };
  lesson.images = [
    {
      "title": "The Cherokee Constitution",
      "label": "Constitution · Cherokee Nation, New Echota, July 1827 (printed in the Cherokee Phoenix, 21 February to 6 March 1828)",
      "sourceText": [
        "“WE THE REPRESENTATIVES of the people of the CHEROKEE NATION in Convention assembled, in order to establish justice, ensure tranquility, promote our common welfare ...”",
        "Art. I: the Nation's boundaries “shall forever hereafter remain unalterably the same.” Sec. 2: the lands “are, and shall remain the common property of the Nation.”"
      ],
      "alt": "Text plate. Cherokee Constitution, New Echota, July 1827, as printed in the Cherokee Phoenix from 21 February 1828. Preamble: “WE THE REPRESENTATIVES of the people of the CHEROKEE NATION in Convention assembled, in order to establish justice, ensure tranquility, promote our common welfare.” Article I: the Nation's boundaries “shall forever hereafter remain unalterably the same.” Section 2: the lands “are, and shall remain the common property of the Nation.”",
      "caption": "Written by delegates from the districts of the Cherokee Nation while Georgia was pressing to take Cherokee land. The Nation's newspaper printed it in English and Cherokee.",
      "prompt": "Which famous document does the opening sound like? Who might the writers have wanted to read it besides the Cherokee themselves? Which part of the story does this card show: fighting, building a state, or religious hope?"
    },
    {
      "title": "Wovoka's message",
      "label": "Religious message · Wovoka, Nevada, August 1891, written down by Arapaho delegate Casper Edson; James Mooney's standard-English version, 1896",
      "sourceText": [
        "“You must not hurt anybody or do harm to anyone. You must not fight. Do right always.”",
        "“Do not tell the white people about this. Jesus is now upon the earth.”"
      ],
      "alt": "Text plate. Wovoka's message, August 1891, written down in broken English by the Arapaho delegate Casper Edson; these lines are from James Mooney's standard-English version, 1896: “You must not hurt anybody or do harm to anyone. You must not fight. Do right always.” And: “Do not tell the white people about this. Jesus is now upon the earth.”",
      "caption": "Mooney printed the letter as written, in broken English, and these lines come from his own translation of it. He says the message was meant for the Cheyenne and Arapaho, not for white readers.",
      "prompt": "What does the message tell believers to do, and not to do? The message was meant only for believers: does that make it more or less trustworthy as evidence of what Wovoka taught? Why?"
    },
    {
      "title": "Why the letter was handed over",
      "label": "Researcher's account · James Mooney, Bureau of Ethnology, The Ghost-Dance Religion (1896), page 780",
      "sourceText": [
        "The delegates were “anxious to have the whites know that it was all good and contained nothing bad or hostile.”",
        "The letter was “not intended to be seen by a white man. The daughter of Black Short Nose had attempted to erase this clause ...”"
      ],
      "alt": "Text plate. James Mooney, The Ghost-Dance Religion (1896), page 780: the Cheyenne and Arapaho delegates were “anxious to have the whites know that it was all good and contained nothing bad or hostile.” The letter was “not intended to be seen by a white man. The daughter of Black Short Nose had attempted to erase this clause.”",
      "caption": "Mooney worked for the United States government. A Cheyenne delegate, Black Short Nose, gave him the letter after Wounded Knee, so that, in Mooney's words, “I might take it back to show to Washington.”",
      "prompt": "Who handed over the letter, to whom, and why? Someone tried to erase one line first: which line, and why might they have wanted it gone? How does this change what the Wovoka card can prove?"
    },
    {
      "title": "Counting the dead at Wounded Knee",
      "label": "Researcher's account · James Mooney, The Ghost-Dance Religion (1896), page 871",
      "sourceText": [
        "“The Adjutant-General ... states that 128 Indians were killed and 33 wounded. Commissioner Morgan, in his official report, makes the number killed 146.” “Both these estimates are evidently too low.”",
        "Higher counts: “General Miles, in his final report, states that about 200 men, women, and children were killed.” General Colby gives “a total of about 220.” “Agent Royer telegraphed immediately after the fight that about 300 Indians had been killed.”",
        "“The whole number killed on the field, or who later died from wounds and exposure, was probably very nearly 300.”"
      ],
      "alt": "Text plate. James Mooney, The Ghost-Dance Religion (1896), page 871: “The Adjutant-General ... states that 128 Indians were killed and 33 wounded. Commissioner Morgan, in his official report, makes the number killed 146.” Mooney writes of these two official counts: “Both these estimates are evidently too low.” Then the higher counts: General Miles, about 200; General Colby, about 220; and “Agent Royer telegraphed immediately after the fight that about 300 Indians had been killed.” And: “The whole number killed on the field, or who later died from wounds and exposure, was probably very nearly 300.”",
      "caption": "Mooney compared the counts of December 1890: two official ones, then higher counts from two generals and from Royer, the U.S. government's agent at Pine Ridge.",
      "prompt": "Why might the Army's count be lower than the others? Mooney also worked for the government: what does it tell you that he called the two official counts too low? Why does the course say \"about 250 to 300\" instead of one number?"
    },
    {
      "title": "The first Indian National Congress",
      "label": "Resolutions · Indian National Congress, Bombay, December 1885 (printed 1909)",
      "sourceText": [
        "Res. I: an inquiry into the Indian Administration by a Royal Commission, “the people of India being adequately represented thereon ...”",
        "Res. III: “the reform and expansion of the Supreme and existing Local Legislative Councils, by the admission of a considerable proportion of elected members ...”"
      ],
      "alt": "Text plate. Resolutions of the first Indian National Congress, Bombay, December 1885. Resolution I asks for an inquiry into the Indian Administration by a Royal Commission, “the people of India being adequately represented thereon.” Resolution III asks for “the reform and expansion of the Supreme and existing Local Legislative Councils, by the admission of a considerable proportion of elected members.”",
      "caption": "Seventy-two delegates from across British India met in Bombay. The resolutions were addressed to the British government.",
      "prompt": "What do the delegates ask for, and what do they not ask for? Who was the audience, and how might that shape the polite wording? How is this answer to empire different from a rebellion like 1857?"
    }
  ];
})();
