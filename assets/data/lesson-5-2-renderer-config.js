(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 5: Learning Objective C",
      "theme": "Learning Objective",
      "text": "Explain causes and effects of the various revolutions in the period from 1750 to 1900.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.3.II.ii",
      "theme": "Governance",
      "text": "People around the world developed a new sense of commonality based on language, religion, social customs, and territory. This was sometimes harnessed by governments to foster a sense of unity.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.3",
      "theme": "Governance",
      "text": "The 18th century marked the beginning of an intense period of revolution and rebellion against existing governments, leading to the establishment of new nation-states around the world.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.3.IV.A.i",
      "theme": "Governance",
      "text": "Discontent with monarchist and imperial rule encouraged the development of systems of government and various ideologies, including democracy and 19th-century liberalism.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.3.III.B",
      "theme": "Governance",
      "text": "Colonial subjects in the Americas led a series of rebellions inspired by democratic ideals. The American Revolution, and its successful establishment of a republic, the United States of America, was a model and inspiration for a number of the revolutions that followed. The American Revolution, the Haitian Revolution, and the Latin American independence movements facilitated the emergence of independent states in the Americas.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.3.I.B",
      "theme": "Governance",
      "text": "The ideas of Enlightenment philosophers, as reflected in revolutionary documents—including the American Declaration of Independence during the American Revolution, the French “Declaration of the Rights of Man and of the Citizen” during the French Revolution, and Bolívar’s “Letter from Jamaica” on the eve of the Latin American revolutions—influenced resistance to existing political authority, often in pursuit of independence and democratic ideals.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.3.II.iii",
      "theme": "Governance",
      "text": "Newly imagined national communities often linked this new national identity with borders of the state, and in some cases, nationalists challenged boundaries or sought unification of fragmented regions.",
      "illustrativeExamples": [
        "Propaganda Movement in the Philippines",
        "Maori nationalism and the New Zealand wars in New Zealand",
        "Puerto Rico—writings of Lola Rodríguez de Tió",
        "German and Italian unifications",
        "Balkan nationalisms",
        "Ottomanism"
      ]
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: How Revolutions Made Nations',
    embedUrl: 'first-and-10-topic-5-2-nationalism-and-revolutions-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10 story, answer the three questions, then return to the 5.2 lesson path.'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: "The four revolutions", detail: "The United States (1775 to 1783), France (1789 to 1799), Haiti (1791 to 1804), and Spanish America (1810 to 1826). In each, a grievance, the words of a document, and a chance to act came together." },
      { label: "The numbered arrows", detail: "Each arrow runs from one revolution to another, and its label names what traveled between them. Arrow 1 runs from the United States to France, arrow 2 from France to Haiti, and arrow 3 from Haiti to Spanish America. One link is not drawn: Napoleon's invasion of Spain in 1808 left Spanish America with no king to obey." },
      { label: "New nations in Europe", detail: "Nationalism joined Italy (1861, with Venetia added in 1866 and Rome in 1870) and Germany (1871) together, and pulled the Balkans away from the Ottoman Empire: Greece was declared independent in 1830, and Serbia, Montenegro, and Romania in 1878." },
      { label: "Reading the map", detail: "The shaded areas mark regions, not exact borders. Read the dates from earliest to latest to see the chain of revolutions, then the new nations that followed." }
    ]
  };

  lesson.stableImages = {
    map:             '../assets/images/instructional-maps/topic-5-2.svg',
    first10:         '../assets/images/topics/5-2/storming-of-the-bastille-thevenin-1790.jpg',
    contentDelivery: '../assets/images/topics/5-2/declaration-of-independence-durand-1823.jpg',
    beSurreal:       '',
    skill:           '../assets/images/topics/5-2/declaration-of-independence-durand-1823.jpg',
    checkpoint1:     '../assets/images/topics/5-2/no-stamp-act-teapot-1766-75.jpg',
    evidence:        '../assets/images/topics/5-2/toussaint-louverture-on-horseback-1802.jpg',
    source:          '',
    beInTheRoom:     '',
    checkpoint2:     '../assets/images/topics/5-2/hall-of-mirrors-leclerc-1684.jpg'
  };

  lesson.classPresentation = {
    title: 'Class Slides: How Revolutions Made Nations',
    desc: "Follow the story: the grievance, the words, and the chance behind the American, French, Haitian, and Spanish American revolutions, how each one helped another start or win, what they created, and how the nation joined Italy and Germany together and broke the Balkans away from the Ottoman Empire.",
    url: 'presentation-topic-5-2-student.html'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-5/the-saint-domingue-constitution.html',
    desc: "Port-Républicain (Port-au-Prince), Saint-Domingue, spring 1801. The revolution has ended slavery in the colony, and France still claims it. A council must write a constitution that protects that freedom, keeps people fed and the colony defended, and decides how far to stand against France."
  };

  lesson.skillBuilder = {
    label: "Claims and evidence practice",
    title: "Compare Two Sources",
    intro: "The revolutions of 1750 to 1900 produced famous documents, and each one makes an argument. To compare two sources, say each one's argument in your own words, say one way they agree and one way they differ, and then explain the difference: what was each document answering? Watch the move on two declarations, then try it yourself.",
    steps: [
      { label: "Read the two sources", text: "Source A, the Declaration of the Rights of Man and of the Citizen, France, August 1789, Article 1: \"Men are born and remain free and equal in rights.\" Source B, Toussaint Louverture's proclamation to the people of Saint-Domingue, August 1793: \"I want Liberty and Equality to reign in Saint Domingue.\"" },
      { label: "Say each argument", text: "Source A argues that every man is born free and equal in rights. Source B argues that liberty and equality must rule in Saint-Domingue, a colony where most people were enslaved." },
      { label: "Say how they agree and differ", text: "They agree that liberty and equality belong to people by right. They differ in who claims them: the French Assembly wrote the words for France, while Toussaint claimed them for enslaved people in a French colony, and called them to fight for them." },
      { label: "Explain the difference", text: "The difference comes from each grievance. The Assembly was answering privilege in France. Toussaint was answering slavery in Saint-Domingue, which the Assembly's declaration had left in place. Use this frame: \"Both [Source A] and [Source B] argue that [what they share], but [how they differ], because [what caused each one].\"" }
    ],
    prompt: "Now do it yourself. Choose ONE pair. Pair 1: the Declaration of Independence (1776), governments get \"their just powers from the consent of the governed,\" and Simón Bolívar's Letter from Jamaica (1815), \"institutions which are wholly representative are not suited to our character, customs, and present knowledge.\" Pair 2: the Declaration of Independence (1776), governments get \"their just powers from the consent of the governed,\" and the Declaration of the Rights of Man and of the Citizen (1789), \"The principle of all sovereignty resides essentially in the nation.\" (Sovereignty means the highest power in a state.) Write three sentences: say each source's argument in your own words, say one way they agree and one way they differ, and explain what caused the difference. Then write a thesis of one or two sentences that answers: What caused the revolutions of 1750 to 1900? Make a claim someone could argue with, and give two reasons. Open the Writing Move box above if you need the steps.",
    // The exam-writing spine (Jeff, 2026-11-22): second thesis rep, box folded.
    // The model is on a Unit 3 question, so it does not answer this one.
    writingMove: {
      id: 'thesis',
      example: {
        question: 'Explain how rulers of land-based empires made their power look legitimate from 1450 to 1750.',
        weak: 'Rulers made their power look legitimate in different ways.',
        strong: 'Rulers of land-based empires made their power look legitimate through religion, as when Louis XIV claimed to rule by divine right, and through monumental buildings, such as the Taj Mahal and the palace at Versailles, that made a ruler\'s power impossible to miss.',
        why: 'The weaker one names no way at all. The stronger one answers with two reasons, religion and monumental buildings, and gives an example of each, so the line of reasoning is clear before the first paragraph begins.'
      }
    },
    criteria: [
      "I said each source's argument in my own words.",
      "I named one way the two sources agree.",
      "I named one way they differ.",
      "I explained what caused the difference, using what I know about each revolution.",
      "My thesis answers the question with a claim someone could argue with, and gives two reasons."
    ]
  };

  lesson.checkpoints = [
    {
      title: "Checkpoint 1: What Caused a Revolution, and What It Created",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "One revolution's grievance, words, and chance, what it created, and how it was linked to another revolution.",
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: "Answer in four steps. (1) Choose ONE revolution: the American, the French, the Haitian, or the Spanish American. Name its grievance: what were people angry about? (2) Name its words: a document that named the grievance or rallied people to the cause, and one idea in it. (3) Name its chance: what made the moment possible? (4) Explain what the revolution created, and one way it helped another revolution start or win, or was helped by one.",
      responseType: "Checkpoint 1",
      terms: ["grievance", "words", "chance", "revolution", "Stamp Act", "taxation", "representation", "Declaration of Independence", "consent", "Estates-General", "bankrupt", "Bastille", "Rights of Man", "sovereignty", "nation", "Saint-Domingue", "free people of color", "Toussaint Louverture", "Haiti", "creoles", "peninsulares", "Napoleon", "Bolívar", "Letter from Jamaica", "Pétion", "republic", "independent"],
      focus: ["Name the grievance, the words, and the chance, with a detail for each.", "Explain what the revolution created.", "Explain one link to another revolution."]
    },
    {
      title: "Checkpoint 2: How Nationalism Joined and Broke States",
      subtitle: "Checks Learning Target 3, Success Criterion 3, and Unit 5 Learning Objective C.",
      cardDesc: "One new idea about government, what a nation is, how governments used shared loyalty, one country nationalism joined together, and one people it pulled away from an empire.",
      learningTargets: [lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[2].criteria],
      prompt: "Begin with one sentence: name one new idea about government that came out of the revolutions, liberalism or democracy, and say what it means. Then explain how nationalism caused changes to states between 1789 and 1900. (1) Explain what a nation is: what do the people in it share? (2) Choose one government that used shared loyalty, for example revolutionary France in 1793 or the Ottoman Empire, and explain what it did and why. (3) Choose ONE country that nationalism joined together, for example Italy or Germany, and explain how and when it was united. (4) Choose ONE people that nationalism pulled away from an empire, for example Greece from the Ottoman Empire in 1830, or Serbia, Montenegro, or Romania in 1878, and explain how and when it became independent. (5) Explain why the same cause, nationalism, could have both effects.",
      responseType: "Checkpoint 2",
      skill: "Causation",
      terms: ["liberalism", "democracy", "constitution", "vote", "nation", "nationalism", "language", "religion", "customs", "homeland", "unity", "government", "Ottomanism", "Ottoman Empire", "citizen", "unification", "Italy", "Cavour", "Garibaldi", "1861", "Germany", "Bismarck", "Prussia", "1871", "Balkans", "Greece", "1830", "Serbia", "1878", "independent", "cause", "effect"],
      focus: ["Explain liberalism or democracy as a new idea about government.", "Explain what a nation shares, and one way a government used shared loyalty.", "Explain one state nationalism joined together, with a date.", "Explain one people nationalism pulled away from an empire, with a date.", "Explain why one cause had both effects."]
    }
  ];

  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  lesson.evidenceLab = {
    title: 'Evidence Lab: Causes and Effects of the Revolutions',
    task: "Choose at least two evidence cards. For each, say what kind of source it is and who made it, name one precise detail rather than summarizing it, explain what that detail shows about a cause or an effect of the revolutions, and name one thing the source cannot tell you. The caption identifies the source; it does not supply your conclusion.",
    prompt: "Make a claim about one cause or one effect of the revolutions of 1750 to 1900. Support it with evidence from at least two cards."
  };

  lesson.images = [
    {
      title: "\"No Stamp Act\" Teapot, 1766 to 1775",
      alt: "A cream-colored pottery teapot with a twisted handle and spout; on its side, inside a wreath of red and black painted leaves, the words No Stamp Act",
      url: "../assets/images/topics/5-2/no-stamp-act-teapot-1766-75.jpg",
      sourceUrl: "https://www.metmuseum.org/art/collection/search/8332",
      caption: "A pottery teapot made in England between 1766 and 1775 for sale in the American colonies, painted \"No Stamp Act.\" Parliament passed the Stamp Act in 1765 to tax the colonies and repealed it in 1766. Metropolitan Museum of Art.",
      prompt: "NOTICE the words and where they are painted. INFER what the teapot shows about how ordinary colonists felt about British taxes, and why English potters would make it. What can a teapot not tell you about why the colonists went to war ten years later?"
    },
    {
      title: "The Declaration of Independence, 1776",
      label: "Primary-source excerpt · Declaration of Independence, 4 July 1776",
      sourceText: ["“Governments are instituted among Men, deriving their just powers from the consent of the governed, …”", "“… whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it”"],
      caption: "Adopted by the Continental Congress of the thirteen colonies. Text from the National Archives transcription; the middle of the sentence is cut.",
      prompt: "What argument does this make about where a government's power comes from? How does it turn a grievance into a reason for independence? What does it leave out about who counted as \"the governed\" in 1776?"
    },
    {
      title: "The Storming of the Bastille, 1789",
      alt: "Black-and-white etching of a fight at the gate of a stone fortress: a crowd of men, some in uniform, push forward with muskets and pikes through smoke, a cannon tipped over on the left, wounded men on the ground, and a man raising a flag on a pole",
      url: "../assets/images/topics/5-2/storming-of-the-bastille-thevenin-1790.jpg",
      sourceUrl: "https://www.clevelandart.org/art/2015.21",
      caption: "An etching by the French artist Charles Thévenin, made in 1790, a year after the crowd of Paris took the Bastille, a royal fortress and prison, on 14 July 1789. Cleveland Museum of Art.",
      prompt: "NOTICE who is fighting and how the artist shows them. INFER how the artist, a year later, wanted people to remember the day. What can a picture made to celebrate an event not tell you about why the crowd was there?"
    },
    {
      title: "Toussaint Louverture's Proclamation, 1793",
      label: "Primary-source excerpt · Toussaint Louverture, Camp Turel, Saint-Domingue, 29 August 1793",
      sourceText: ["“Brothers and Friends, I am Toussaint Louverture; perhaps my name has made itself known to you. I have undertaken vengeance.”", "“I want Liberty and Equality to reign in Saint Domingue. I am working to make that happen. Unite yourselves to us, brothers, and fight with us for the same cause.”"],
      caption: "A short public call to the enslaved people of Saint-Domingue, two years into their revolution, in Madison Smartt Bell's English translation (2007). Toussaint was then fighting on Spain's side against France.",
      prompt: "Which words does Toussaint share with the French declaration of 1789? INFER why he used them. What can this proclamation not tell you about what the people who heard it wanted?"
    },
    {
      title: "Toussaint Louverture on Horseback, a French Print of 1802",
      alt: "A hand-colored print of a Black general in a blue coat with gold braid, a red sash and a plumed hat, raising a curved sword as his horse rears; a lighthouse and the sea behind him; below, the words Toussaint Louverture, Chef des Noirs Insurgés de Saint Domingue",
      url: "../assets/images/topics/5-2/toussaint-louverture-on-horseback-1802.jpg",
      sourceUrl: "https://www.metmuseum.org/art/collection/search/852913",
      caption: "A hand-colored etching made in France in 1802, the year Napoleon's army landed in Saint-Domingue. The caption calls him \"chief of the Black insurgents of Saint-Domingue.\" A French printmaker's idea of him, not a portrait from life. Metropolitan Museum of Art.",
      prompt: "NOTICE how the print shows Toussaint, and the word the caption uses for him. INFER what a French buyer in 1802 was meant to think of him. What can a French print not tell you about how Haitians saw their own revolution?"
    },
    {
      title: "Bismarck on \"Iron and Blood,\" 1862",
      label: "Primary-source excerpt · Otto von Bismarck to the Prussian parliament's budget committee, 30 September 1862, as summarized in reported speech, not his exact words",
      sourceText: ["“it is not by speeches and majority resolutions that the great questions of the time are decided”", "“—that was the big mistake of 1848 and 1849—but by iron and blood.”"],
      caption: "Bismarck had just become Prussia's chief minister. Nine years later Prussia's wars had united Germany. Translation from German History in Documents and Images.",
      prompt: "What does Bismarck say will decide the great questions of the time? What was \"the big mistake of 1848 and 1849\"? Use the caption to connect his words to Germany. This is a summary of what he said, not his exact words. What can it not tell you for certain?"
    }
  ];

})();
