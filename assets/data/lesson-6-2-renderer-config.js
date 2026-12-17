(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;
  lesson.meta.canvasSubmissionNote = 'Organize your thinking here, submit your final work in Canvas.';
  lesson.meta.feedbackToolUrl = 'https://student.magicschool.ai/s/login?joinCode=czwb9Q';
  lesson.beInTheRoom = {
    url: '../beintheroom/unit-6/the-congo-annexation-vote.html',
    desc: 'Since 1885 the Congo Free State has belonged to King Leopold II himself, not to Belgium. Reports of forced labor and killing to collect rubber have shamed the country. In August 1908 the Belgian Chamber of Representatives votes on a treaty to take the Congo from the king and make it a Belgian colony. You are a member of the Chamber, and you must decide how to vote. Nobody from the Congo sits in the Chamber.'
  };
  lesson.classPresentation = {
    title: 'Class Slides: Five Roads to Empire',
    desc: 'Five ways states took and held land between 1750 and 1900 (taking over from a company or a king, new powers in Asia and the Pacific, war and diplomacy in Africa, settler colonies, and growing next door), compared with three questions.',
    url: 'presentation-topic-6-2-student.html'
  };
  lesson.evidenceLab = {
    "title": "Evidence Lab: Build and Test a Claim",
    "task": "Choose at least two evidence cards. Decide which historical claim each card is most useful for, name one precise detail from each rather than summarizing it, explain the inference that carries the detail to the claim, and identify one limitation or missing piece of evidence. The caption identifies the object; it does not supply your conclusion.",
    "prompt": "Make a claim comparing two processes by which state power shifted between 1750 and 1900. Use at least two cards from different roads. For each card, say who held power before and how it changed hands. Then explain one way the two processes were alike and one way they were different, and name one thing your cards cannot tell you."
  };
  lesson.images = [
    {
      "title": "The Berlin Conference, 1884",
      "url": "../assets/images/commons/kongokonferenz-e96b3e.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kongokonferenz.jpg",
      "caption": "A wood engraving of the Berlin Conference after a drawing by the German artist Adalbert von Roessler, published in the magazine Über Land und Meer in 1884 or 1885. The delegates' names are printed under the picture.",
      "prompt": "NOTICE what hangs on the wall and who sits at the table. INFER what this picture shows about who made decisions about Africa in 1884. What can a picture of the conference not tell you about how the claims became borders?"
    },
    {
      "title": "The rules for claiming the coast",
      "label": "Treaty · General Act of the Berlin Conference, 26 February 1885, Articles 34 and 35",
      "sourceText": [
        "Art. 34: a Power taking “possession of a tract of land on the coasts of the African Continent” must send “a notification thereof, addressed to the other Signatory Powers ...”",
        "Art. 35: the Powers must establish “authority in the regions occupied ... sufficient to protect existing rights ...”"
      ],
      "alt": "Text plate. Article 34 of the General Act of the Berlin Conference, 26 February 1885: a Power taking “possession of a tract of land on the coasts of the African Continent” must send “a notification thereof, addressed to the other Signatory Powers.” Article 35: the Powers must establish “authority in the regions occupied ... sufficient to protect existing rights.”",
      "caption": "Two of the rules the powers agreed at Berlin. They apply to new claims on the coast.",
      "prompt": "Who must a power tell when it takes new land, and who is not on that list? What does Article 35 say a power must set up in the places it occupies? Which tool, diplomacy or war, does this document show, and which tool would a power need to obey Article 35?"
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
      "prompt": "Who ruled India before, and who rules it now? What does the second quotation say the Queen will keep? Which road to empire does this document show?"
    },
    {
      "title": "The Treaty of Waitangi",
      "label": "Treaty · British Crown and Māori chiefs, Waitangi, New Zealand, 6 February 1840 (English text)",
      "sourceText": [
        "Art. 1: the chiefs “cede to Her Majesty the Queen of England absolutely and without reservation all the rights and powers of Sovereignty” over their territories.",
        "Art. 2: the Queen “confirms and guarantees to the Chiefs and Tribes of New Zealand ... the full exclusive and undisturbed possession of their Lands ...”"
      ],
      "alt": "Text plate. Treaty of Waitangi, English text, 6 February 1840. Article 1: the chiefs “cede to Her Majesty the Queen of England absolutely and without reservation all the rights and powers of Sovereignty” over their territories. Article 2: the Queen “confirms and guarantees to the Chiefs and Tribes of New Zealand ... the full exclusive and undisturbed possession of their Lands.”",
      "caption": "The English text. Most chiefs signed a text in the Māori language, which used a word closer to \"governorship\" and promised the chiefs full authority over their lands. Settlers outnumbered Māori by 1858.",
      "prompt": "What does Article 1 give the Queen, and what does Article 2 promise the chiefs? Read the caption: why might the two texts lead to conflict once settlers wanted land? How is this road different from the one the India card shows?"
    },
    {
      "title": "Taiwan changes hands",
      "label": "Treaty · Treaty of Shimonoseki, Japan and Qing China, 17 April 1895, Article 2",
      "sourceText": [
        "“China cedes to Japan in perpetuity and full sovereignty the following territories, together with all fortifications, arsenals, and public property thereon: ...”",
        "“(b) The island of Formosa, together with all islands appertaining or belonging to the said island of Formosa.”"
      ],
      "alt": "Text plate. Treaty of Shimonoseki, 17 April 1895, Article 2: “China cedes to Japan in perpetuity and full sovereignty the following territories, together with all fortifications, arsenals, and public property thereon: (b) The island of Formosa, together with all islands appertaining or belonging to the said island of Formosa.”",
      "caption": "The peace treaty that ended the war between Japan and Qing China, 1894 to 1895. Formosa is Taiwan.",
      "prompt": "Who gives up the island, and who gets it? How did power change hands here: by a law, by a treaty after a war, or by settlement? What does this card show about who could build an empire by 1895?"
    },
    {
      "title": "The Philippines changes hands",
      "label": "Treaty · Treaty of Paris, the United States and Spain, 10 December 1898, Article III",
      "sourceText": [
        "“Spain cedes to the United States the archipelago known as the Philippine Islands ...”",
        "“The United States will pay to Spain the sum of twenty million dollars ($20,000,000) within three months after the exchange of the ratifications of the present treaty.”"
      ],
      "alt": "Text plate. Treaty of Paris, 10 December 1898, Article III: “Spain cedes to the United States the archipelago known as the Philippine Islands.” And: “The United States will pay to Spain the sum of twenty million dollars ($20,000,000) within three months after the exchange of the ratifications of the present treaty.”",
      "caption": "The peace treaty that ended the Spanish-American War of 1898.",
      "prompt": "Who gives up the islands, who gets them, and what is paid? Compare this card with the Taiwan card: what is alike about how power changed hands? Who are the parties to each treaty, and is anyone from the islands themselves a party?"
    }
  ];
})();
