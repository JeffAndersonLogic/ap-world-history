(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;
  lesson.meta.canvasSubmissionNote = 'Organize your thinking here, submit your final work in Canvas.';
  lesson.meta.feedbackToolUrl = 'https://student.magicschool.ai/s/login?joinCode=czwb9Q';
  lesson.beInTheRoom = {
    url: '../beintheroom/unit-6/the-passage-contract.html',
    desc: 'A recruiter has brought a young man from a village in south India to the registering officer of his district. Before he can be registered and sent on to the depot at Madras to sail for a sugar plantation in Fiji, in the Pacific, the officer must read him the terms and witness his signature. You are in the room when it happens.'
  };
  lesson.classPresentation = {
    title: 'Class Slides: A Reason to Leave, a Way to Go',
    desc: 'Why more people moved between 1750 and 1900 than ever before: too many people for too little land and the Irish potato blight, steamships and railways that carried migrants to cities and back home, the many who chose to go for work, and the many who did not: enslaved, indentured and convict workers. Many chose. Many did not.',
    url: 'presentation-topic-6-6-student.html'
  };
  lesson.evidenceLab = {
    "title": "Evidence Lab: Build and Test a Claim",
    "task": "Choose at least two evidence cards. Decide which historical claim each card is most useful for, name one precise detail from each rather than summarizing it, explain the inference that carries the detail to the claim, and identify one limitation or missing piece of evidence. The caption identifies the object; it does not supply your conclusion.",
    "prompt": "Make a claim about why people migrated between 1750 and 1900, and who decided whether they went. Use at least two cards. For each card, say what it shows about a push, a pull, or who decided. Then explain one thing a card cannot tell you about the people in it."
  };
  lesson.images = [
    {
      "title": "An indenture agreement: the way home",
      "label": "Agreement · Form of Agreement for Intending Emigrants to Fiji, in force in Madras in 1912, clauses 9 and 10",
      "sourceText": [
        "“9. Conditions as to return passage. - Emigrants may return to India at their own expense after completing five years' industrial residence in the Colony.”",
        "“10. After ten years' continuous residence every emigrant who was above the age of twelve years on introduction into the Colony and who during that period has completed an industrial residence of five years, shall be entitled to a free return passage if he claims it within two years after the completion of the ten years' continuous residence ...”"
      ],
      "alt": "Text plate. Form of Agreement for Intending Emigrants, in force in Madras in 1912, clause 9: “Conditions as to return passage. Emigrants may return to India at their own expense after completing five years' industrial residence in the Colony.” Clause 10: “After ten years' continuous residence every emigrant who was above the age of twelve years on introduction into the Colony and who during that period has completed an industrial residence of five years, shall be entitled to a free return passage if he claims it within two years after the completion of the ten years' continuous residence.”",
      "caption": "The terms a recruiter in India offered to people who might sign up to work in Fiji, printed in K. L. Gillion's history of Indians in Fiji (1958). \"Industrial residence\" means time worked under the contract; \"the Colony\" is Fiji.",
      "prompt": "When could a worker go home for free, and when only by paying the fare? How many years would a worker have to stay to get a free passage? Does this agreement tell you how many workers actually went home?"
    },
    {
      "title": "Register of the Fatel Razack, 1845",
      "label": "Ship's register · the Fatel Razack, Trinidad, May 1845",
      "url": "../assets/images/commons/futtle-rozack-29ccff.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Futtle_Rozack.jpg",
      "alt": "A handwritten page from a register, headed with the ship's name and dated May 1845. Columns list a number, a name, a father's name, sex, age and remarks for each person.",
      "caption": "A page from the register of the Indian indentured workers who arrived in Trinidad on the Fatel Razack in May 1845, the first ship to bring them there. The page lists each person in columns: a number, a name, a father's name, sex, age and remarks. This copy is too small to read the names.",
      "prompt": "The caption lists what the clerk wrote down about each person. Why would the colony keep a record like this? What would you want to know about these people that the register does not tell you?"
    },
    {
      "title": "Indian workers in Trinidad",
      "label": "Photograph · by Félix Morin, Trinidad, late 1800s",
      "url": "../assets/images/commons/felix-morin-coolies-trinidad-3099109878-cc6a73.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Felix_Morin_-_Coolies,Trinidad_3099109878.jpg",
      "alt": "An old black-and-white photograph of about forty men, women and children, some standing and some sitting on the ground, in front of a rock face and trees. Many of the men wear turbans; many of the women wear long cloths over their heads.",
      "caption": "Photograph by Félix Morin, a photographer working in Trinidad in the late 1800s. He titled it with \"coolies\", the word Europeans then used for Asian contract workers; it is an insult today.",
      "prompt": "Who is in this photograph: men only, or families? What does that suggest about whether these workers planned to stay? The photographer chose where they stood and what to call them: what can a posed photograph not tell you about their lives?"
    },
    {
      "title": "The census of Ireland, 1841 and 1851",
      "label": "Census · official population of Ireland, 1841 and 1851",
      "sourceText": [
        "Population of Ireland, census of 1841: 8,175,124",
        "Population of Ireland, census of 1851: 6,552,385"
      ],
      "alt": "Text plate. Population of Ireland, census of 1841: 8,175,124. Population of Ireland, census of 1851: 6,552,385.",
      "caption": "Ireland's official census counted everyone in the country every ten years. The potato blight struck in 1845 and came back year after year until about 1852.",
      "prompt": "How many fewer people lived in Ireland in 1851 than in 1841? The census counts people; it does not say why they are gone. What two things happened to the missing people, and what other evidence would you need to know how many of each?"
    },
    {
      "title": "Who moved, and who decided? 1750 to 1900",
      "url": "../assets/images/instructional-maps/topic-6-6.svg",
      "sourceUrl": "../assets/images/instructional-maps/topic-6-6.svg",
      "caption": "BeHistorical reference map. Ten numbered arrows join the places people left to the places they went; the color says who decided. Arrows are not routes, and places are approximate.",
      "prompt": "Use the colors: which migrations did people choose, which were by contract, and which were forced? Find one arrow whose migrants often came home.",
      "alt": "BeHistorical reference map of the world. Ten numbered arrows: 1, Irish to the United States; 2, Italians to Argentina; 3, Lebanese to the Americas (all blue: chose); 4, convicts from Britain to Australia (slate: sentenced); 5, Japanese to Hawaii; 6, Indians to Mauritius; 7, Indians to the Caribbean; 8, Chinese to Cuba; 9, Chinese to Peru (all bronze: a contract); 10, enslaved Africans to Brazil (plum). Dots mark New York, Buenos Aires, Hawaii, Peru, Mauritius, Macao, Calcutta and Sydney."
    }
  ];
})();
