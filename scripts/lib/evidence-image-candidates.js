'use strict';
// Staged, UNVERIFIED image candidates for Module 07 evidence pools.
//
// **Nothing in this file is loaded by any page, and nothing here is true until
// scripts/source-evidence-images.js says so.** It is a list of pictures that
// ought to exist on Wikimedia Commons for a topic that is thin on objects, each
// with a filename written from memory and a search query to fall back on when
// that filename is wrong.
//
// It exists because of the failure this repo has already shipped twice. A
// Commons filename typed from memory looks exactly like a correct one: every
// structural check passes, validate.js confirms the name is well formed, and the
// student gets local fallback artwork and no evidence at all. Topic 1.5 was
// graded A on 2026-09-05 with two dead Commons links in its pool. An authentic
// image that 404s is worse than a text card, because the card at least says
// something.
//
// So the pipeline splits the question in two, the same way the authenticity
// report and the authored-pool check split theirs:
//
//   the machine decides   does this file exist, and does that URL return image
//                         bytes to a browser. Only a network can answer that,
//                         and a candidate that cannot be fetched never reaches a
//                         lesson page.
//   a person decides      does the picture show what the caption claims. A file
//                         that resolves is not the same thing as the right
//                         picture, and a wrong picture under a confident caption
//                         is the defect the Image Contract calls out: prefer an
//                         empty url to a picture that does not match its caption.
//
// That is why `search` is here beside `file`. A dead guess is not a dead end,
// it is a query, and the tool prints the files Commons actually has so a person
// can look at them and paste the right name back in here.
//
// AFTER A CANDIDATE LANDS, DELETE IT. This file is a staging area, not a
// record of what the course uses. A landed candidate left here is a second copy
// of a card whose first copy is the renderer config, and the two can then
// disagree with nothing to report it.
//
// Fields:
//   topic      the topic key, '5.3'.
//   replaces   the exact `title` of the card in that topic's pool to swap out,
//              or null to append. Appending is refused when the pool already
//              holds six cards, which is the contract's ceiling.
//   file       the proposed Commons filename, as it appears after File:.
//   search     what to ask Commons when `file` turns out not to exist.
//   title, caption, prompt
//              the card as it should read. The caption identifies the object
//              and never supplies the conclusion; the prompt runs
//              NOTICE -> INFER, per docs/module-07-scaffolding-standard.md.
//
// **Empty, and that is the resting state.** The Unit 5 batch of 2026-09-06 is
// described in docs/module-07-units-5-6-8-9-conversion.md.
//
// **2026-09-06/07, a site-wide check-image-urls.js run found two genuinely
// dead pictures, both in Unit 6.** Yaa_Asantewaa.jpg (Topics 6.3, 6.8) and
// Chinatown_San_Francisco_1880.jpg (Topic 6.7) both 404. This tool was used
// only to run the search fallback and find real filenames; because Unit 6's
// pools belong to build-unit6.js's own MODULE07_EVIDENCE and MEDIA maps, the
// actual fix landed by hand in that generator and was rebuilt, never applied
// by this tool (which correctly refuses to touch Units 6 and 9).
//
// Chinatown resolved: a genuine Harper's Weekly illustration dated exactly
// 1880-03-20, a stronger fit than a plain photograph would have been. Five
// search rounds found no verified Commons photograph of Yaa Asantewaa herself
// under any name or spelling tried, only a modern museum building and family
// house; that card became a documentary text record of her exile instead of a
// forced or unverified picture, the correct outcome per the Image Contract.

// **2026-09-23, the eight pictures and credit links the nightly check reported
// dead** were re-sourced through this file and the Source images workflow over
// three rounds, then placed by hand (several were lecture images or a BeInTheRoom
// background, not Evidence Lab cards; the two Unit 6 ones went into
// build-unit6.js). The one surprise worth recording: Futtle_Rozack.jpg is not a
// photograph of the ship but a page of its 1845 register of indentured
// laborers, a stronger primary source than the dead photo it replaced. The 8.1
// map credit was cleared rather than repointed, because the slot draws local
// artwork and a credit for a different map would be false.

// **2026-09-23, Topic 2.5's two CED summary cards** were replaced by the Mongol
// siege of Baghdad (Bagdad1258.jpg, a Persian manuscript painting of about 1430)
// and the Catalan Atlas caravan (Caravane_Marco_Polo.jpg, 1375). Both verified
// through the Source images workflow; the captions follow what Commons says each
// file is, including that the Baghdad painting was made long after the siege.

// **2026-09-27, Topic 2.5's Dunhuang card** replaced the Cave 96 Buddha
// photograph, which looked up past scaffolding at the statue's chin, with the
// Diamond Sutra of 868 (British Library, CC0), found sealed at the Mogao Caves.
// Verified and applied through this workflow; Commons describes it as the
// frontispiece of the world's earliest dated printed book.

// **2026-09-27, Topic 2.5's paper money card** replaced the 308-pixel Song
// jiaozi print with the Yuan banknote of 1287 and its wooden printing plate
// (PHGCOM, CC BY-SA 3.0), a real note from inside the period. Verified and
// applied through this workflow. Beware "Jiaozi.jpg" on Commons: it is a plate
// of dumplings.

// **2026-10-14, Topic 4.3's Evidence Lab** was rebuilt around the two directions
// of the exchange: the Florentine Codex smallpox page (the 2000-pixel scan, not
// the 640-pixel copy), Frans Post's Dublin sugar mill, Guamán Poma's July
// harvest, Gerard's 1597 "Turkie Corne" and a 1740s Qing album page of sweet
// potatoes from Taiwan. All five verified and applied through this workflow;
// Potosí (4.5) and the casta painting (4.7) left. The Qing page's inscription
// was read from the image and translated for the lesson; the translation is
// recorded in docs/TOPIC-4-3-CLAIM-LEDGER.md.

// **2026-12-16, Topic 7.2's Evidence Lab** replaced its two author-written text
// cards (a rounded dreadnought count that mixed battleships and battlecruisers,
// and a dated summary of the July Crisis) and the 1898 empires map with three
// objects from the period: Kladderadatsch's "Der Stänker" (9 August 1914), the
// French general mobilization poster (printed 1904, dated by hand for 2 August
// 1914) and a Belgian map of the Balkans after the Treaty of Bucharest (about
// 1914). All three verified and applied through this workflow.

// **2026-12-29, Topic 7.9** staged five pictures nobody had used: the armistice
// railway car in 1918 and again in June 1940, BASF's ammonia reactor at Oppau, the
// pen of the 1928 pact, and the Library of Congress portrait of W. E. B. Du Bois.
// All verified through the Source images workflow, then placed by hand.

// 2026-12-31, Topic 8.4: twenty candidates were checked on a GitHub runner (run 52904986274).
// Thirteen were verified; they are used in the lesson and the deck from copies kept on this site.
module.exports = [
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "1958-09-28-Bulletin Referendum.jpg",
  "search": "1958 09 28 Bulletin Referendum jpg",
  "title": "Staged 0",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "HoChiMinhTelegramToTruman1946.png",
  "search": "HoChiMinhTelegramToTruman1946 png",
  "title": "Staged 1",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Vietnam France modus vivendi.JPG",
  "search": "Vietnam France modus vivendi JPG",
  "title": "Staged 2",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Dien Bien Phu 1954 French prisoners.jpg",
  "search": "Dien Bien Phu 1954 French prisoners jpg",
  "title": "Staged 3",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Dien Bien Phu002.jpg",
  "search": "Dien Bien Phu002 jpg",
  "title": "Staged 4",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "1954 Geneva Conference.jpg",
  "search": "1954 Geneva Conference jpg",
  "title": "Staged 5",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "HA 54-59 R2 Manifestation contre le partage du Vietnam.jpg",
  "search": "HA 54 59 R2 Manifestation contre le part",
  "title": "Staged 6",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Six chefs FLN - 1954.jpg",
  "search": "Six chefs FLN   1954 jpg",
  "title": "Staged 7",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Semaine des barricades Alger 1960 Haute Qualité.jpg",
  "search": "Semaine des barricades Alger 1960 Haute ",
  "title": "Staged 8",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Le barrage électrifié sur les frontières Est de l'Algérie.jpg",
  "search": "Le barrage électrifié sur les frontières",
  "title": "Staged 9",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Moudjahiddines algériens à la montagne.jpg",
  "search": "Moudjahiddines algériens à la montagne j",
  "title": "Staged 10",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Les poseuses de bombes.jpg",
  "search": "Les poseuses de bombes jpg",
  "title": "Staged 11",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Accra Riots 1.jpg",
  "search": "Accra Riots 1 jpg",
  "title": "Staged 12",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "KwameNkrumahOnGhanianIndependenceDay6March1957PostageStamp.JPG",
  "search": "KwameNkrumahOnGhanianIndependenceDay6Mar",
  "title": "Staged 13",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "25 pesewas (1958).jpg",
  "search": "25 pesewas  1958  jpg",
  "title": "Staged 14",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "The National Archives UK - CO 1069-124-8.jpg",
  "search": "The National Archives UK   CO 1069 124 8",
  "title": "Staged 15",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Independence Arch - Accra, Ghana1.jpg",
  "search": "Independence Arch   Accra, Ghana1 jpg",
  "title": "Staged 16",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "All India Muslim League Working Committee Lahore 1940.jpg",
  "search": "All India Muslim League Working Committe",
  "title": "Staged 17",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "All India Muslim league conference 1906 attendees in Dhaka.jpg",
  "search": "All India Muslim league conference 1906 ",
  "title": "Staged 18",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Lahore Resolution News BurhanAhmed.png",
  "search": "Lahore Resolution News BurhanAhmed png",
  "title": "Staged 19",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "First meeting session of the Indian National Congress in Bombay, 1885.jpg",
  "search": "First meeting session of the Indian Nati",
  "title": "Staged 20",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "The Indian National Congress moves toward independence.cropped.jpg",
  "search": "The Indian National Congress moves towar",
  "title": "Staged 21",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Lord Mountbatten meets Nehru, Jinnah and other Leaders to plan Partition of India.jpg",
  "search": "Lord Mountbatten meets Nehru, Jinnah and",
  "title": "Staged 22",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Cabinet mission to india1946.jpg",
  "search": "Cabinet mission to india1946 jpg",
  "title": "Staged 23",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Embarque.jpg",
  "search": "Embarque jpg",
  "title": "Staged 24",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Sempreatentos...aoperigo!.jpg",
  "search": "Sempreatentos   aoperigo! jpg",
  "title": "Staged 25",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Propagandalançadadeavião....jpg",
  "search": "Propagandalançadadeavião    jpg",
  "title": "Staged 26",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Luanda,desfilemilitar.jpg",
  "search": "Luanda,desfilemilitar jpg",
  "title": "Staged 27",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Revolução dos Cravos.jpg",
  "search": "Revolução dos Cravos jpg",
  "title": "Staged 28",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "AssaltonaMatadaSanga.jpg",
  "search": "AssaltonaMatadaSanga jpg",
  "title": "Staged 29",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "ASC Leiden - Rietveld Collection - Nigeria 1970 - 1973 - 01 - 093 New Nigerian newspaper page 7 January 1970. End of the Nigerian civil war with Biafra.jpg",
  "search": "ASC Leiden   Rietveld Collection   Niger",
  "title": "Staged 30",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Disabled Biafran war veterans.jpg",
  "search": "Disabled Biafran war veterans jpg",
  "title": "Staged 31",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Nigeria states-1967-1976.png",
  "search": "Nigeria states 1967 1976 png",
  "title": "Staged 32",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Oui1995referendum.jpg",
  "search": "Oui1995referendum jpg",
  "title": "Staged 33",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Non au référendum 1995.png",
  "search": "Non au référendum 1995 png",
  "title": "Staged 34",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "René Lévesque BAnQ (restored).jpg",
  "search": "René Lévesque BAnQ  restored  jpg",
  "title": "Staged 35",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Maitres chez nous 1962.jpg",
  "search": "Maitres chez nous 1962 jpg",
  "title": "Staged 36",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Ahmed Sékou Touré na obisku v Ljubljani 1961 (3).jpg",
  "search": "Ahmed Sékou Touré na obisku v Ljubljani ",
  "title": "Staged 37",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "President John F. Kennedy with President of Guinea, Ahmed Sékou Touré (02).jpg",
  "search": "President John F  Kennedy with President",
  "title": "Staged 38",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "Nasser and Quwatli clasp hands.jpg",
  "search": "Nasser and Quwatli clasp hands jpg",
  "title": "Staged 39",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "British tanks in Port Said.jpg",
  "search": "British tanks in Port Said jpg",
  "title": "Staged 40",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "AfrOcFr 1947 SW48.JPG",
  "search": "AfrOcFr 1947 SW48 JPG",
  "title": "Staged 41",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 }
];
