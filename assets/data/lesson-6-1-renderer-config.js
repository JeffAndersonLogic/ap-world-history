(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;
  lesson.meta.canvasSubmissionNote = 'Organize your thinking here, submit your final work in Canvas.';
  lesson.meta.feedbackToolUrl = 'https://student.magicschool.ai/s/login?joinCode=czwb9Q';
  lesson.beInTheRoom = {
    url: '../beintheroom/unit-6/the-madagascar-vote.html',
    desc: 'On 28 July 1885 Jules Ferry urged France\'s Chamber of Deputies to vote the government\'s request for more money for its war in Madagascar, with reasons about French factories, France\'s rank among the great powers, and a “duty to civilize.” You are a deputy, and you must decide how to vote. Nobody from Madagascar sits in the Chamber. France has been at war there since 1883.'
  };
  lesson.classPresentation = {
    title: 'Class Slides: Selling Empire at Home',
    desc: 'Four ideas that justified empire (Social Darwinism, nationalism, the civilizing mission and religious conversion): what each claimed, who it persuaded, and how they helped empire happen.',
    url: 'presentation-topic-6-1-student.html'
  };
  lesson.evidenceLab = {
    "title": "Evidence Lab: Build and Test a Claim",
    "task": "Choose at least two evidence cards. Decide which historical claim each card is most useful for, name one precise detail from each rather than summarizing it, explain the inference that carries the detail to the claim, and identify one limitation or missing piece of evidence. The caption identifies the object; it does not supply your conclusion.",
    "prompt": "Build a claim about how ideas helped empire happen between 1750 and 1900. Use at least two cards that show different ideologies, say who each argument was meant to persuade, and name one thing the arguments leave out."
  };
  lesson.images = [
    {
      "title": "The Rhodes Colossus (Punch, 1892)",
      "url": "../assets/images/commons/punch-rhodes-colossus-8330fa.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Punch_Rhodes_Colossus.png",
      "alt": "A black-and-white cartoon. A giant man in boots, with a rifle slung across him, stands with one foot at the southern tip of Africa and the other at the north. His arms are stretched wide. One hand holds up his helmet, and both hold a telegraph wire that runs down to his feet. The map of Africa beneath him is dark and shows no people.",
      "caption": "A cartoon by Edward Linley Sambourne in the British magazine Punch, December 1892. Cecil Rhodes stands astride Africa from Cape Town in the south to Cairo in the north, holding a telegraph wire.",
      "prompt": "NOTICE how big the cartoonist drew Rhodes and how Africa looks beneath him. INFER which of the four ideas this picture could stir in a British reader: pride in the nation, a belief in racial superiority, or both. What does the cartoon leave out about the people who lived on the land under his feet?"
    },
    {
      "title": "A soap advertisement, 1899",
      "url": "../assets/images/commons/the-first-step-toward-lightening-the-white-man-s-burden-in-through-tea-33acae.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_first_step_toward_lightening_the_White_man's_burden_in_through_teacing_the_virtues_of_cleanliness_LCCN2002715038.jpg",
      "alt": "A page from The Cosmopolitan. In an oval picture, a white-haired officer in a white uniform washes his hands at a basin in a ship's cabin. Around it are ships and crates of Pears' soap. At lower right a standing figure in a long coat and hat holds something out to a dark-skinned person, nearly unclothed, who crouches on the ground. The words read: The first step towards lightening The White Man's Burden is through teaching the virtues of cleanliness. Pears' Soap is a potent factor in brightening the dark corners of the earth as civilization advances, while amongst the cultured of all nations it holds the highest place. It is the ideal toilet soap.",
      "caption": "An advertisement for Pears' Soap in the advertising pages of the American magazine Cosmopolitan, 1899, the year of Kipling's poem. It shows a naval officer washing his hands (Library of Congress).",
      "prompt": "NOTICE the words under the picture, the phrase they borrow from Kipling, and the small scene in the lower right corner. INFER which of the four ideas a soap company expected its readers to recognize. What does an advertisement like this suggest about how far that idea had spread by 1899?"
    },
    {
      "title": "Ferry urges the vote",
      "label": "Speech · Jules Ferry, Chamber of Deputies, Paris, 28 July 1885 (translated from French)",
      "sourceText": [
        "“The superior races have a right because they have a duty. They have the duty to civilize the inferior races.”",
        "A nation that stays at home would “descend from the first rank to the third or the fourth.”"
      ],
      "caption": "Jules Ferry, a former prime minister of France, urging the Chamber of Deputies to vote more money for France's war in Madagascar, which had begun in 1883.",
      "prompt": "Which of the four ideologies does each quotation belong to? Ferry needed the deputies' votes: why might a speaker put two different kinds of reasons in one speech?"
    },
    {
      "title": "Bülow on China",
      "label": "Speech · Bernhard von Bülow, German parliament (Reichstag), Berlin, 6 December 1897 (translated from German)",
      "sourceText": [
        "“We must demand that German missionaries, merchants, goods, as well as the German flag and German vessels be treated with the same respect in China that other powers enjoy.”",
        "“In short, we do not want to put anyone in our shadow, but we also demand our place in the sun.”"
      ],
      "caption": "Germany's foreign secretary speaking about German claims in China. The printed record notes that members called out “Bravo!”",
      "prompt": "Find two different ideologies in the first sentence. How does the second sentence turn empire into a question of national pride? Who in that room was it meant to persuade?"
    },
    {
      "title": "Rhodes on race",
      "label": "Private writing · Cecil Rhodes, “Confession of Faith,” Oxford, 1877",
      "sourceText": [
        "“I contend that we are the finest race in the world and that the more of the world we inhabit the better it is for the human race.”",
        "“I contend that every acre added to our territory means in the future birth to some more of the English race who otherwise would not be brought into existence.”"
      ],
      "caption": "Rhodes wrote this in 1877, at age 23, as a private statement of his ideas. Years later he sent a copy to the journalist W. T. Stead, who printed a version of it after Rhodes died in 1902.",
      "prompt": "This writing ranks peoples. Which ideology rests on a ranking of races like this, and could another ideology use it too? Rhodes did not write it for a public audience: what can a private writing tell you that a speech cannot?"
    },
    {
      "title": "Livingstone at Cambridge",
      "label": "Lecture · David Livingstone, Cambridge University, 4 December 1857",
      "sourceText": [
        "“I know that in a few years I shall be cut off in that country, which is now open; do not let it be shut again!”",
        "“I go back to Africa to try to make an open path for commerce and Christianity; do you carry out the work which I have begun.”"
      ],
      "caption": "The missionary explorer ending a lecture to an audience at Cambridge, in the words printed in Dr. Livingstone's Cambridge Lectures (1858).",
      "prompt": "Which two goals does Livingstone join in one sentence? How could a missionary's faith become an argument that other people used for empire?"
    }
  ];
})();
