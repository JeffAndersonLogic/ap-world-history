(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;
  lesson.meta.canvasSubmissionNote = 'Organize your thinking here, submit your final work in Canvas.';
  lesson.meta.feedbackToolUrl = 'https://student.magicschool.ai/s/login?joinCode=czwb9Q';
  lesson.beInTheRoom = {
    url: '../beintheroom/unit-6/the-customs-house-loan.html',
    desc: 'Buenos Aires needs a real port. Congress must choose between two plans: the merchant Eduardo Madero\'s, drawn by a British engineer with the money raised in London, and the Argentine engineer Luis Huergo\'s. You sit with the people who must decide.'
  };
  lesson.classPresentation = {
    title: 'Class Slides: Who Set the Terms?',
    desc: 'How industrial states and their companies came to control the trade of places they did not rule between 1750 and 1900: the opium trade and the Opium Wars in China, British money and the Buenos Aires docks, debt and occupation in Egypt, and the palm oil trade and Jaja of Opobo. Whoever set the terms kept the advantage.',
    url: 'presentation-topic-6-5-student.html'
  };
  lesson.evidenceLab = {
    "title": "Evidence Lab: Build and Test a Claim",
    "task": "Choose at least two evidence cards. Decide which historical claim each card is most useful for, name one precise detail from each rather than summarizing it, explain the inference that carries the detail to the claim, and identify one limitation or missing piece of evidence. The caption identifies the object; it does not supply your conclusion.",
    "prompt": "Make a claim about who set the terms of trade in places that industrial countries and their companies did not rule. Use at least two cards from different places. For each card, name the push (what the industrial country or its businesses wanted) and the tool (how they got it). Then explain how one card's point of view shapes what it can show."
  };
  lesson.images = [
    {
      "title": "The Treaty of Nanjing",
      "label": "Treaty · Britain and China, signed 29 August 1842, Articles 2 and 10 (the treaty's English text)",
      "sourceText": [
        "“His Majesty the Emperor of China agrees, that British Subjects, with their families and establishments, shall be allowed to reside, for the purpose of carrying on their mercantile pursuits, without molestation or restraint, at the cities and towns of Canton, Amoy, Foochowfoo, Ningpo, and Shanghai ...”",
        "“His Majesty the Emperor of China agrees to establish at all the Ports which are ... to be thrown open for the resort of British Merchants, a fair and regular Tariff of Export and Import Customs and other Dues ...”"
      ],
      "alt": "Text plate. Treaty of Nanjing, 29 August 1842, Article 2: “His Majesty the Emperor of China agrees, that British Subjects, with their families and establishments, shall be allowed to reside, for the purpose of carrying on their mercantile pursuits, without molestation or restraint, at the cities and towns of Canton, Amoy, Foochowfoo, Ningpo, and Shanghai.” Article 10: “His Majesty the Emperor of China agrees to establish at all the Ports which are ... to be thrown open for the resort of British Merchants, a fair and regular Tariff of Export and Import Customs and other Dues.”",
      "caption": "Signed aboard a British warship at Nanjing after China lost the first Opium War. \"Mercantile pursuits\" means trading; a tariff is a tax on goods coming in or going out.",
      "prompt": "What does China agree to in these two articles? Who gains from each? China signed this after losing a war. Does \"agrees\" mean China wanted this? Who decided what was \"fair\"?"
    },
    {
      "title": "The opium trade in the 1911 Britannica",
      "label": "Encyclopedia · “Opium,” Encyclopaedia Britannica, 11th edition (1910 to 1911)",
      "sourceText": [
        "“... in 1776 the annual export reached 1000 chests, and 5054 chests in 1790. Although the importation was forbidden by the Chinese imperial authorities in 1796 ... the trade continued and had increased during 1820–1830 to 16,877 chests per annum.”",
        "“... 20,201 chests of opium ... valued at £2,000,000, were destroyed by the Chinese commissioner Lin ... The importation of opium continued and was legalized in 1858.”"
      ],
      "alt": "Text plate. “Opium,” Encyclopaedia Britannica, 11th edition, 1910 to 1911: “In 1776 the annual export reached 1000 chests, and 5054 chests in 1790. Although the importation was forbidden by the Chinese imperial authorities in 1796 ... the trade continued and had increased during 1820 to 1830 to 16,877 chests per annum.” And: “20,201 chests of opium ... valued at £2,000,000, were destroyed by the Chinese commissioner Lin ... The importation of opium continued and was legalized in 1858.”",
      "caption": "A British encyclopedia, written about seventy years after the first Opium War. \"The annual export\" means opium sent each year from Company-ruled India to China; \"per annum\" means each year. Commissioner Lin is Lin Zexu. Old counts differ: modern historians put the 1790 figure at about 4,000 chests.",
      "prompt": "How did the opium trade change between 1776 and the 1820s? What did China's government do about it in 1796, and did it work? What happened to the opium trade after the wars, by 1858?"
    },
    {
      "title": "The Buenos Aires docks in the 1911 Britannica",
      "label": "Encyclopedia · “Buenos Aires (city),” Encyclopaedia Britannica, 11th edition (1910 to 1911)",
      "sourceText": [
        "“Previously to the construction of the new port, ocean-going vessels of over 15 ft. draught were compelled to anchor in the outer roads some 12 m. from the city ...”",
        "“... in 1887 work was begun on plans executed by Sir John Hawkshaw for a series of four docks and two basins in front of the city ... The total cost of the new port works up to 1908 was about £8,000,000 sterling ($40,000,000 gold).”"
      ],
      "alt": "Text plate. “Buenos Aires (city),” Encyclopaedia Britannica, 11th edition, 1910 to 1911: “Previously to the construction of the new port, ocean-going vessels of over 15 ft. draught were compelled to anchor in the outer roads some 12 m. from the city.” And: “In 1887 work was begun on plans executed by Sir John Hawkshaw for a series of four docks and two basins in front of the city. The total cost of the new port works up to 1908 was about £8,000,000 sterling ($40,000,000 gold).”",
      "caption": "A British encyclopedia. \"15 ft. draught\" means ships that sat more than 15 feet deep in the water; \"12 m.\" is twelve miles; \"£8,000,000 sterling\" is eight million British pounds, and \"$40,000,000 gold\" is the same cost in Argentine gold pesos. Sir John Hawkshaw was a British engineer.",
      "prompt": "What problem did big ships have at Buenos Aires before the new port? Who drew the plans for the docks, and where was he from? The article does not say who paid for the port: what other evidence would you need to find out?"
    },
    {
      "title": "The Nemesis in Anson's Bay, 1841",
      "label": "Print · painted and engraved by Edward Duncan, published in London, 30 May 1843 · National Maritime Museum, Greenwich",
      "url": "../assets/images/commons/the-hon-e-i-co-iron-steam-ship-nemesis-with-boats-of-sulphur-calliope-30f381.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_Hon._E.I._Co._Iron_Steam_Ship_Nemesis,_..._with_boats_of_Sulphur,_Calliope,_Larne_and_Starling,_destroying_the_Chinese_War_Junks,_in_Anson's_Bay,_Jany_7th_1841_PAH8893.jpg",
      "alt": "A print of a battle at sea. Wooden Chinese war junks fill the scene; one in the center blows apart in flames, and small boats full of sailors row among them. Off to the right lies a dark steamship with a smoking funnel.",
      "caption": "Its title calls it the East India Company's iron steamship Nemesis, with boats from four British warships, destroying Chinese war junks on 7 January 1841, in the first Opium War. The print was dedicated to the Company's chairman and directors.",
      "prompt": "What does the artist show the Nemesis doing? Who owned the ship, and who was the print made for? How might that shape the way the battle is shown?"
    },
    {
      "title": "Dock 1 of the Madero port, Buenos Aires",
      "label": "Photograph · about 1900, photographer unknown",
      "url": "../assets/images/commons/puerto-madero-silos-1900-fec157.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Puerto_madero_silos_1900.jpg",
      "alt": "An old photograph of a dock. A long row of brick warehouses runs along the quay, with hydraulic cranes in front of them and horse-drawn carts below; a painted sign on one building reads DIQUE-1 SECCION-4.",
      "caption": "Brick warehouses and hydraulic cranes along Dock 1 of the docks built from 1887 to 1897 (the sign reads \"DIQUE-1 SECCION-4\", Dock 1, Section 4). The file is named \"silos\", but it shows warehouses.",
      "prompt": "What was this dock built to do? Look at the cranes, the warehouses and the carts. What can this photograph not tell you about who paid for the dock or who earned the most from it?"
    },
    {
      "title": "Who set the terms? 1750 to 1900",
      "url": "../assets/images/instructional-maps/topic-6-5.svg",
      "sourceUrl": "../assets/images/instructional-maps/topic-6-5.svg",
      "caption": "BeHistorical reference map. Shaded regions mark China, Argentina, Egypt, India and the Niger Delta; the key says what happened in each. Four numbered arrows show opium, British money, cotton and palm oil. Places are approximate.",
      "prompt": "Use the key: which of these places kept their own governments, which were ruled by Britain, and which came under British protection or occupation? Follow the arrows: where did the money come from, and where did the goods go?",
      "alt": "BeHistorical reference map of the world, 1750 to 1900. Shaded regions are labeled CHINA, ARGENTINA, EGYPT, INDIA and NIGER DELTA. Dots mark Calcutta, Canton and Hong Kong (one dot, labeled with both), Buenos Aires and Opobo. Four numbered arrows: 1, opium from India to China; 2, British money from Britain to Argentina; 3, cotton from Egypt to Britain; 4, palm oil from the Niger Delta to Britain."
    }
  ];
})();
