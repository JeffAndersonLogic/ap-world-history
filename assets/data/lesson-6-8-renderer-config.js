(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;
  lesson.meta.canvasSubmissionNote = 'Organize your thinking here, submit your final work in Canvas.';
  lesson.meta.feedbackToolUrl = 'https://student.magicschool.ai/s/login?joinCode=czwb9Q';
  lesson.classPresentation = {
    title: 'Class Slides: Which Change Mattered Most?',
    desc: 'The capstone of Unit 6: four effects of imperialism (new rulers, a world economy built around the factories, pushback, and people on the move) weighed with three yardsticks, how many people each reached, how long it lasted and how deep it went, then one claim tested in the open: corroborate, qualify, modify. Weigh it, don\'t list it.',
    url: 'presentation-topic-6-8-student.html'
  };
  lesson.evidenceLab = {
    "title": "Evidence Lab: Build and Test a Claim",
    "task": "Choose at least two evidence cards. Decide which historical claim each card is most useful for, name one precise detail from each rather than summarizing it, explain the inference that carries the detail to the claim, and identify one limitation or missing piece of evidence. The caption identifies the object; it does not supply your conclusion.",
    "prompt": "Make a claim about which effect of imperialism mattered most between 1750 and 1900. Use at least two cards that show different effects. For each card, name the effect it shows, one precise detail, and the yardstick it helps you measure (how many people, how long, how deep). Then name one thing your cards cannot tell you."
  };
  lesson.images = [
    {
      "title": "The Berlin Conference, 1884",
      "url": "../assets/images/commons/kongokonferenz-e96b3e.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kongokonferenz.jpg",
      "caption": "A wood engraving of the Berlin Conference after a drawing by the German artist Adalbert von Roessler, published in the magazine Über Land und Meer in 1884 or 1885. The delegates' names are printed under the picture.",
      "prompt": "Which effect of imperialism does this picture show being decided? Look at who sits at the table and what hangs on the wall: who is missing? Which yardstick does this card help you measure, how many, how long or how deep, and what can a picture of a meeting not tell you?"
    },
    {
      "title": "A new ruler for India",
      "label": "Proclamation · Queen Victoria, read across India, 1 November 1858",
      "sourceText": [
        "“We have resolved ... to take upon Ourselves the Government of the territories in India, heretofore administered ... by the Honourable East India Company ...”",
        "To the Native Princes: “... all treaties and engagements made with them by or under the authority of the ... Company are by Us accepted, and will be scrupulously maintained ...”"
      ],
      "alt": "Text plate. Queen Victoria's proclamation, 1 November 1858: “We have resolved ... to take upon Ourselves the Government of the territories in India, heretofore administered ... by the Honourable East India Company.” And, to the Native Princes of India: “all treaties and engagements made with them by or under the authority of the ... Company are by Us accepted, and will be scrupulously maintained.”",
      "caption": "Issued in the Queen's name after Parliament ended the East India Company's rule in India in 1858.",
      "prompt": "Which effect does this document show: new rulers, the world economy, pushback, or people on the move? It came in 1858, while the rising that began in 1857 was still being put down: how could a rising that failed still cause this? Measure it with one yardstick: how many people did the change reach, how long did it last, or how deep did it go?"
    },
    {
      "title": "Congo rubber in the 1911 Britannica",
      "label": "Encyclopedia · “Congo Free State,” Encyclopaedia Britannica, 11th edition (1910 to 1911)",
      "sourceText": [
        "“The principal industry is the collection of caoutchouc ... from the rubber vines, which exist in seemingly inexhaustible quantities. The value of the rubber exported, which in 1886 was only £6000, had risen in 1900 to £1,158,000.”",
        "“... in 1891 ... a secret decree was issued (Sept. 21) reserving to the state the monopoly of ivory and rubber in the ‘vacant lands’ ...”"
      ],
      "alt": "Text plate. “Congo Free State,” Encyclopaedia Britannica, 11th edition, 1910 to 1911: “The principal industry is the collection of caoutchouc ... from the rubber vines, which exist in seemingly inexhaustible quantities. The value of the rubber exported, which in 1886 was only £6000, had risen in 1900 to £1,158,000.” And: “in 1891 ... a secret decree was issued (Sept. 21) reserving to the state the monopoly of ivory and rubber in the ‘vacant lands’ ...”",
      "caption": "Caoutchouc (say “COW-chook”) is raw rubber. The Congo Free State was ruled by King Leopold II of Belgium as his own state until 1908. A monopoly means only the state could take and sell the rubber.",
      "prompt": "By about how many times did the value of Congo rubber exports grow between 1886 and 1900? Which two effects of imperialism does this card show at once? The encyclopedia gives a value in pounds: what does that number measure, and what does it leave out about the people who gathered the rubber?"
    },
    {
      "title": "Dock 1 of the Madero port, Buenos Aires",
      "label": "Photograph · about 1900, photographer unknown",
      "url": "../assets/images/commons/puerto-madero-silos-1900-fec157.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Puerto_madero_silos_1900.jpg",
      "alt": "An old photograph of a dock. A long row of brick warehouses runs along the quay, with hydraulic cranes in front of them and horse-drawn carts below; a painted sign on one building reads DIQUE-1 SECCION-4.",
      "caption": "Brick warehouses and hydraulic cranes along Dock 1 of the docks built from 1887 to 1897 (the sign reads \"DIQUE-1 SECCION-4\", Dock 1, Section 4). The file is named \"silos\", but it shows warehouses.",
      "prompt": "Argentina had been independent since 1816. Which effect of imperialism does this dock show reaching it anyway? Look at the cranes, the warehouses and the carts: what were they built to move? Which yardstick does this card help you measure, and what can a photograph not tell you about who earned the most from the dock?"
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
      "prompt": "Which effect does this document show? What do the delegates ask for, and what do they not ask for? Measure this effect by how long: the Congress first met in 1885, and in the next century it led India's movement for independence. Does that make this card stronger evidence than its polite wording suggests?"
    },
    {
      "title": "Indian workers in Trinidad",
      "label": "Photograph · by Félix Morin, Trinidad, late 1800s",
      "url": "../assets/images/commons/felix-morin-coolies-trinidad-3099109878-cc6a73.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Felix_Morin_-_Coolies,Trinidad_3099109878.jpg",
      "alt": "An old black-and-white photograph of about forty men, women and children, some standing and some sitting on the ground, in front of a rock face and trees. Many of the men wear turbans; many of the women wear long cloths over their heads.",
      "caption": "Photograph by Félix Morin, a photographer working in Trinidad in the late 1800s. He titled it with \"coolies\", the word Europeans then used for Asian contract workers; it is an insult today.",
      "prompt": "Which effect of imperialism does this photograph show? Who is in it: men only, or families? Which yardstick does one photograph of one group help you measure, and which yardstick can it not measure at all?"
    }
  ];
})();
