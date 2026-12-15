(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;
  lesson.meta.canvasSubmissionNote = 'Organize your thinking here, submit your final work in Canvas.';
  lesson.meta.feedbackToolUrl = 'https://student.magicschool.ai/s/login?joinCode=czwb9Q';
  lesson.beInTheRoom = {
    url: '../beintheroom/unit-6/the-exclusion-hearing.html',
    desc: 'In May 1882 Congress passed the Chinese Exclusion Act. A laborer from Taishan has worked in California for eight years and sends money home to his wife and son. He has come to his district association for advice: should he stay, or go home? You are in the room when the association talks it over.'
  };
  lesson.classPresentation = {
    title: 'Class Slides: Both Ends of the Journey',
    desc: 'How migration between 1750 and 1900 changed both ends of the journey: mostly male migration and the women who took over at home in Sicily and Taishan, the enclaves migrants built from San Francisco to Singapore and Trinidad, and the prejudice and laws many receiving societies met them with, from burned churches to the Chinese Exclusion Act and the dictation test. Women took over at home. Migrants built home away from home. Many hosts built walls.',
    url: 'presentation-topic-6-7-student.html'
  };
  lesson.evidenceLab = {
    "title": "Evidence Lab: Build and Test a Claim",
    "task": "Choose at least two evidence cards. Decide which historical claim each card is most useful for, name one precise detail from each rather than summarizing it, explain the inference that carries the detail to the claim, and identify one limitation or missing piece of evidence. The caption identifies the object; it does not supply your conclusion.",
    "prompt": "Make a claim about how migration affected society between 1750 and 1900, at one or both ends of the journey. Use at least two cards. For each card, say what it shows about an enclave, about prejudice, or about a law. Then explain one thing a card cannot tell you about the people in it."
  };
  lesson.images = [
    {
      "title": "The Chinese Exclusion Act, first page",
      "label": "Law · Act of Congress, approved 6 May 1882 · National Archives",
      "url": "../assets/images/commons/chineseexclusionact-b655cf.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chineseexclusionact.JPG",
      "alt": "A handwritten page under a printed heading, \"Congress of the United States, At the First Session\". The title reads \"An Act To execute certain treaty stipulations relating to Chinese.\" The text begins \"Whereas, In the opinion of the Government of the United States the coming of Chinese laborers to this country endangers the good order of certain localities within the territory thereof\" and goes on to sections 1, 2 and the start of 3.",
      "caption": "The first page of the act as Congress passed it, kept by the National Archives. Its first section stops Chinese laborers from coming for ten years. Section 2 fines a ship's captain who brings one. Section 3 lets laborers who were already in the country stay.",
      "prompt": "Read the first lines after \"Whereas\". What reason does the law give for stopping Chinese laborers? What does it say is in danger? What does the law not say about who the laborers were or why they came?"
    },
    {
      "title": "A sop to Cerberus, Puck, 1882",
      "label": "Cartoon · by Bernhard Gillam, cover of Puck, New York, 17 May 1882",
      "url": "../assets/images/commons/a-sop-to-cerberus-gillam-chester-a-arthur-307f2e.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_sop_to_Cerberus_-_Gillam_-_Chester_A._Arthur.jpg",
      "alt": "A color magazine cover. President Chester Arthur, dressed in a Greek robe, holds out a flat cake labeled \"Bill excluding Chinese for 10 years\" to a three-headed dog labeled \"Western Vote\". The heads wear collars labeled \"Irish\", \"Demagogue\" and \"Hoodlum\". A basket behind him is labeled \"Sops for everybody\", and the Capitol glows in the distance under the date 1884.",
      "caption": "Puck was a humor magazine in New York. Eleven days after President Arthur signed the Exclusion Act, its cover showed him feeding the act to Cerberus, the three-headed dog of Greek myth, as a \"sop\" (a bribe to keep it quiet) to win western votes in the election of 1884.",
      "prompt": "What is the cartoonist saying about why the law passed? Look at the three heads: which group of immigrants does the cartoonist also mock? What does that tell you about prejudice in 1882, and about the magazine itself?"
    },
    {
      "title": "Hosay in Trinidad, late 1800s",
      "label": "Photograph · Trinidad, late 1800s; photographer and holder unknown",
      "url": "../assets/images/commons/muharram-in-trinidad-and-tobago-photographed-in-1885-90f1ae.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Muharram_in_Trinidad_and_Tobago_photographed_in_1885.jpg",
      "alt": "An old black-and-white photograph. Three tall, many-storied tower models, richly decorated, stand on wheeled carts in front of a field of sugar cane, with low wooded hills behind. A large crowd of men, many in turbans and some in brimmed hats, stands around them.",
      "caption": "The Muharram procession, which Indians in Trinidad called Hosay. The tall towers are models of the tomb of Husayn, the grandson of the Prophet Muhammad. A copy shared online dates it to March 1885, but it names no photographer or archive, and the procession is held in the month of Muharram, which fell in October that year, so its date is uncertain.",
      "prompt": "What does this photograph show Indian workers carried with them to Trinidad? Look at the crowd: who has come to watch? The photograph cannot tell you what the people in it believed or felt: what other evidence would you need?"
    },
    {
      "title": "A Holiday in Chinatown, 1880",
      "label": "Wood engraving · by Paul Frenzeny, Harper's Weekly, New York, 20 March 1880",
      "url": "../assets/images/commons/a-holiday-in-chinatown-san-francisco-p-frenzeny-harper-s-1880-03-20-52fa82.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_Holiday_in_Chinatown,_San_Francisco_%28P._Frenzeny,_Harper's,_1880-03-20%29.jpg",
      "alt": "A black-and-white engraving of a narrow street between wooden buildings with balconies. Chinese men on the balconies and on a rooftop platform hold long strings of firecrackers out over the street on poles, and the firecrackers burst in the air. Round lanterns hang from the balconies, women look out from one, and Chinese men and white visitors in hats crowd the street below.",
      "caption": "An engraving printed in Harper's Weekly, a national magazine published in New York, two years before the Exclusion Act. The artist shows a holiday in San Francisco's Chinatown.",
      "prompt": "What does the engraving show about the culture Chinese migrants carried to San Francisco? Find the white visitors in the crowd: who was this picture made for? How might a picture made for readers in New York differ from one made by someone who lived on this street?"
    },
    {
      "title": "A House committee on the Chinese, 1892",
      "label": "Government report · U.S. House, Select Committee on Immigration, 1892",
      "sourceText": [
        "“They, as a rule, have no families here; all are men, save a few women, usually prostitutes.”",
        "“They never assimilate with our people ...”"
      ],
      "alt": "Text plate. U.S. House, Select Committee on Immigration, 1892, on the Chinese: “They, as a rule, have no families here; all are men, save a few women, usually prostitutes.” And: “They never assimilate with our people.”",
      "caption": "From a report of a committee of the House of Representatives in 1892, the year Congress renewed the Exclusion Act. \"Assimilate\" means become part of a society, and \"save\" here means except.",
      "prompt": "What reasons does the committee give for keeping the Chinese out? The Page Act (1875) and the Exclusion Act (1882) had kept most Chinese women from coming. How does that change the way you read the first sentence?"
    },
    {
      "title": "Enclaves and walls of law, 1845 to 1901",
      "url": "../assets/images/instructional-maps/topic-6-7.svg",
      "sourceUrl": "../assets/images/instructional-maps/topic-6-7.svg",
      "caption": "BeHistorical reference map. Seven numbered blue arrows join a home society to an enclave; grey areas passed laws against Asian migrants, labeled with their years. Arrows are not routes, and places are approximate.",
      "prompt": "Pick one arrow: what did the migrants build at its end, and who did they leave behind at its start? Then read the grey areas: which wall of law came first, and which came last?",
      "alt": "BeHistorical reference map of the world. Seven numbered blue arrows: 1, Chinese to San Francisco; 2, Chinese to Singapore; 3, Indians to Trinidad, from 1845; 4, Indians to Natal, from 1860; 5, Irish to Boston and New York; 6, Italians to New York; 7, Italians to Buenos Aires. Dots mark Taishan and Sicily, labeled \"wives stayed\". Grey areas: the United States, 1875 and 1882; Canada, 1885; Natal, 1897; Australia (the colony of Victoria, 1855; the new nation, 1901)."
    }
  ];
})();
