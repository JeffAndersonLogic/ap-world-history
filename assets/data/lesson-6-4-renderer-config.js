(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;
  lesson.meta.canvasSubmissionNote = 'Organize your thinking here, submit your final work in Canvas.';
  lesson.meta.feedbackToolUrl = 'https://student.magicschool.ai/s/login?joinCode=czwb9Q';
  lesson.beInTheRoom = {
    url: '../beintheroom/unit-6/the-rubber-quota.html',
    desc: 'The state post downriver has sent word: your village must bring in more rubber next month. The rubber comes from wild vines in the forest, and the vines near the village are gone. You sit with the people who must decide what to do.'
  };
  lesson.classPresentation = {
    title: 'Class Slides: Raw Goods Out, Finished Goods Back',
    desc: 'How the land, water and climate of places around the world decided what they sold to factories and growing cities between 1750 and 1900 (Egyptian cotton, West African palm oil, Amazon and Congo rubber, Peruvian guano, South African diamonds and meat from the pampas), what the profits bought, and what was old and what was new.',
    url: 'presentation-topic-6-4-student.html'
  };
  lesson.evidenceLab = {
    "title": "Evidence Lab: Build and Test a Claim",
    "task": "Choose at least two evidence cards. Decide which historical claim each card is most useful for, name one precise detail from each rather than summarizing it, explain the inference that carries the detail to the claim, and identify one limitation or missing piece of evidence. The caption identifies the object; it does not supply your conclusion.",
    "prompt": "Make a claim about how the environment shaped what places sold to the industrial world between 1750 and 1900. Use at least two cards. For each card, name what the land gave and who wanted it. Then explain how one writer's point of view or purpose shapes what the card can show."
  };
  lesson.images = [
    {
      "title": "President Fillmore on Peruvian guano",
      "label": "Speech · First Annual Message of President Millard Fillmore to Congress, 2 December 1850",
      "sourceText": [
        "“Peruvian guano has become so desirable an article to the agricultural interest of the United States that it is the duty of the Government to employ all the means properly in its power for the purpose of causing that article to be imported into the country at a reasonable price.”",
        "“Nothing will be omitted on my part toward accomplishing this desirable end.”"
      ],
      "alt": "Text plate. President Millard Fillmore, First Annual Message to Congress, 2 December 1850: “Peruvian guano has become so desirable an article to the agricultural interest of the United States that it is the duty of the Government to employ all the means properly in its power for the purpose of causing that article to be imported into the country at a reasonable price.” And: “Nothing will be omitted on my part toward accomplishing this desirable end.”",
      "caption": "The president's yearly message to Congress. Guano is dried seabird droppings, dug on islands off Peru's rainless coast and sold as fertilizer. Peru's government controlled its sale.",
      "prompt": "Who does Fillmore say wants guano? What does he want the government to do about it? What does this card show about how far away the demand for an export could come from?"
    },
    {
      "title": "Mary Kingsley on palm oil and wild rubber",
      "label": "Book · Mary Kingsley, Travels in West Africa (abridged edition, 1897), chapter “Trade and Labour in West Africa”",
      "sourceText": [
        "“Take rubber, for example, one of the main exports. Owing to the wasteful methods employed in its collection it gets stamped out of districts. ... owing to his cutting down the vine, he clears it off, and every year he has to go further and further afield for a load.”",
        "“The Oil Rivers, which send out the greatest quantity of trade on the West Coast possessions, subsist entirely on palm oil for it. Were anything to happen to the oil palms in the way of blight, or were a cheap substitute to be found for palm oil at home, the population of the Oil Rivers, even at its present density, would starve.”"
      ],
      "alt": "Text plate. Mary Kingsley, Travels in West Africa, abridged edition, 1897, chapter Trade and Labour in West Africa: “Take rubber, for example, one of the main exports. Owing to the wasteful methods employed in its collection it gets stamped out of districts. ... owing to his cutting down the vine, he clears it off, and every year he has to go further and further afield for a load.” And: “The Oil Rivers, which send out the greatest quantity of trade on the West Coast possessions, subsist entirely on palm oil for it. Were anything to happen to the oil palms in the way of blight, or were a cheap substitute to be found for palm oil at home, the population of the Oil Rivers, even at its present density, would starve.”",
      "caption": "A British traveler who went to West Africa in 1893 and 1894 to 1895 and traded along the way. The Oil Rivers are the rivers of the Niger Delta. She argued for trade, and her chapter drew criticism from missionary societies.",
      "prompt": "What does Kingsley say happens to wild rubber when it is collected? What does she say would happen to the Oil Rivers without palm oil? Kingsley argued for traders. How might that shape what she chose to stress?"
    },
    {
      "title": "Congo rubber in the 1911 Britannica",
      "label": "Encyclopedia · “Congo Free State,” Encyclopaedia Britannica, 11th edition (1910 to 1911)",
      "sourceText": [
        "“The principal industry is the collection of caoutchouc ... from the rubber vines, which exist in seemingly inexhaustible quantities. The value of the rubber exported, which in 1886 was only £6000, had risen in 1900 to £1,158,000.”",
        "“... in 1891 ... a secret decree was issued (Sept. 21) reserving to the state the monopoly of ivory and rubber in the ‘vacant lands’ ...”"
      ],
      "alt": "Text plate. “Congo Free State,” Encyclopaedia Britannica, 11th edition, 1910 to 1911: “The principal industry is the collection of caoutchouc ... from the rubber vines, which exist in seemingly inexhaustible quantities. The value of the rubber exported, which in 1886 was only £6000, had risen in 1900 to £1,158,000.” And: “in 1891 ... a secret decree was issued (Sept. 21) reserving to the state the monopoly of ivory and rubber in the ‘vacant lands.’”",
      "caption": "Caoutchouc (say “COW-chook”) is raw rubber. The Congo Free State was ruled by King Leopold II of Belgium as his own state until 1908. A monopoly means only the state could take and sell the rubber.",
      "prompt": "By about how many times did the value of Congo rubber exports grow between 1886 and 1900? Where did the rubber come from? What does the word “inexhaustible” suggest the writer believed, and what does Kingsley's card say about that belief?"
    },
    {
      "title": "A rubber plantation today",
      "url": "../assets/images/commons/rubber-tapping-98c7aa.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rubber_tapping.jpg",
      "caption": "A modern photograph, not from the period. Rubber trees planted in rows on a plantation, each cut in a slanting line so the milky sap (latex) runs into a cup; the plastic rain guards are modern. Plantations like this grew from the seeds Henry Wickham carried from Brazil in 1876.",
      "prompt": "How are these trees different from the wild rubber of the Amazon and the Congo in the reading? Why could plantations in rows like these end a boom that depended on wild trees?"
    },
    {
      "title": "Six export economies, 1750 to 1900",
      "url": "../assets/images/instructional-maps/topic-6-4.svg",
      "sourceUrl": "../assets/images/instructional-maps/topic-6-4.svg",
      "caption": "BeHistorical reference map. Shaded regions mark the six export economies in this topic, labeled with what each sold; the key says what each place's land gave. Places are approximate.",
      "prompt": "Which of these exports were grown, which were taken from what was already there, and which were food for cities? The arrows show only two exports going to Britain: who else wanted these goods?"
    }
  ];
})();
