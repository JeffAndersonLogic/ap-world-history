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

module.exports = [
 {
  "topic": "8.1",
  "replaces": "League of Nations Mandate Map",
  "file": "zz search 0.jpg",
  "search": "surrender Singapore 1942 Percival",
  "title": "surrender Singapore 1942 Percival",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "League of Nations Mandate Map",
  "file": "zz search 1.jpg",
  "search": "Singapore 1942 British prisoners of war",
  "title": "Singapore 1942 British prisoners of war",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "League of Nations Mandate Map",
  "file": "zz search 2.jpg",
  "search": "Willow Run bomber plant",
  "title": "Willow Run bomber plant",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "League of Nations Mandate Map",
  "file": "zz search 3.jpg",
  "search": "B-24 Liberator assembly line Ford",
  "title": "B-24 Liberator assembly line Ford",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "League of Nations Mandate Map",
  "file": "zz search 4.jpg",
  "search": "Trinity test 1945 fireball",
  "title": "Trinity test 1945 fireball",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.2",
  "replaces": "The Marshall Plan, 1948",
  "file": "zz search 5.jpg",
  "search": "Stalingrad 1943 ruins city center",
  "title": "Stalingrad 1943 ruins city center",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.2",
  "replaces": "The Marshall Plan, 1948",
  "file": "zz search 6.jpg",
  "search": "T-34 tank factory 1942",
  "title": "T-34 tank factory 1942",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.2",
  "replaces": "The Marshall Plan, 1948",
  "file": "zz search 7.jpg",
  "search": "Soviet factory evacuation 1941",
  "title": "Soviet factory evacuation 1941",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.2",
  "replaces": "The Marshall Plan, 1948",
  "file": "zz search 8.jpg",
  "search": "Red Army Berlin 1945 Reichstag soldiers",
  "title": "Red Army Berlin 1945 Reichstag soldiers",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.2",
  "replaces": "The Marshall Plan, 1948",
  "file": "zz search 9.jpg",
  "search": "Red Army Budapest 1945",
  "title": "Red Army Budapest 1945",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.3",
  "replaces": "NATO founding ceremony, 1949",
  "file": "zz search 10.jpg",
  "search": "Elbe Torgau 1945 Americans Soviets",
  "title": "Elbe Torgau 1945 Americans Soviets",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.3",
  "replaces": "NATO founding ceremony, 1949",
  "file": "zz search 11.jpg",
  "search": "East Meets West Robertson Silvashko",
  "title": "East Meets West Robertson Silvashko",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.3",
  "replaces": "NATO founding ceremony, 1949",
  "file": "zz search 12.jpg",
  "search": "Pan-African Congress 1945",
  "title": "Pan-African Congress 1945",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.3",
  "replaces": "NATO founding ceremony, 1949",
  "file": "zz search 13.jpg",
  "search": "Chorlton Town Hall",
  "title": "Chorlton Town Hall",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.3",
  "replaces": "NATO founding ceremony, 1949",
  "file": "zz search 14.jpg",
  "search": "Nnamdi Azikiwe portrait",
  "title": "Nnamdi Azikiwe portrait",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.4",
  "replaces": "Great Leap Forward propaganda poster, 1958",
  "file": "zz search 15.jpg",
  "search": "bread rationing Britain 1946",
  "title": "bread rationing Britain 1946",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.4",
  "replaces": "Great Leap Forward propaganda poster, 1958",
  "file": "zz search 16.jpg",
  "search": "British ration book 1946",
  "title": "British ration book 1946",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.4",
  "replaces": "Great Leap Forward propaganda poster, 1958",
  "file": "zz search 17.jpg",
  "search": "bread queue Britain 1946",
  "title": "bread queue Britain 1946",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.4",
  "replaces": "Great Leap Forward propaganda poster, 1958",
  "file": "zz search 18.jpg",
  "search": "Indian Army Italy 1944 soldiers",
  "title": "Indian Army Italy 1944 soldiers",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.4",
  "replaces": "Great Leap Forward propaganda poster, 1958",
  "file": "zz search 19.jpg",
  "search": "Indian Army recruitment poster Second World War",
  "title": "Indian Army recruitment poster Second World War",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "zz search 20.jpg",
  "search": "Sukarno proclamation independence 1945",
  "title": "Sukarno proclamation independence 1945",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "zz search 21.jpg",
  "search": "Indonesia 1945 graffiti merdeka",
  "title": "Indonesia 1945 graffiti merdeka",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "zz search 22.jpg",
  "search": "Philippines independence ceremony July 4 1946",
  "title": "Philippines independence ceremony July 4 1946",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "zz search 23.jpg",
  "search": "Truman address Congress 1947",
  "title": "Truman address Congress 1947",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.5",
  "replaces": "Mahatma Gandhi, Salt March, 1930",
  "file": "zz search 24.jpg",
  "search": "Truman Doctrine Greece Turkey 1947",
  "title": "Truman Doctrine Greece Turkey 1947",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz search 25.jpg",
  "search": "penicillin 1944 production",
  "title": "penicillin 1944 production",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz search 26.jpg",
  "search": "ENIAC 1946",
  "title": "ENIAC 1946",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz search 27.jpg",
  "search": "Annamite revendications 1919",
  "title": "Annamite revendications 1919",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz search 28.jpg",
  "search": "Nguyen Ai Quoc 1919 Paris",
  "title": "Nguyen Ai Quoc 1919 Paris",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz search 29.jpg",
  "search": "Attlee 1945 Bevin Potsdam",
  "title": "Attlee 1945 Bevin Potsdam",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz search 30.jpg",
  "search": "Churchill draft Atlantic Charter corrections",
  "title": "Churchill draft Atlantic Charter corrections",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz search 31.jpg",
  "search": "Atlantic Charter poster 1943",
  "title": "Atlantic Charter poster 1943",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz search 32.jpg",
  "search": "Lend-Lease loading ship 1941",
  "title": "Lend-Lease loading ship 1941",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz search 33.jpg",
  "search": "Liberty ships shipyard 1943",
  "title": "Liberty ships shipyard 1943",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz search 34.jpg",
  "search": "Rosie shipyard women welders 1943",
  "title": "Rosie shipyard women welders 1943",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz search 35.jpg",
  "search": "Japanese troops Singapore Fullerton Square 1942",
  "title": "Japanese troops Singapore Fullerton Square 1942",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz search 36.jpg",
  "search": "Quit India procession 1942",
  "title": "Quit India procession 1942",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz search 37.jpg",
  "search": "Ernest Bevin 1947",
  "title": "Ernest Bevin 1947",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz search 38.jpg",
  "search": "Jaffa OR Athens British soldiers 1944",
  "title": "Jaffa OR Athens British soldiers 1944",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz search 39.jpg",
  "search": "Burma independence 1948 ceremony",
  "title": "Burma independence 1948 ceremony",
  "caption": "x",
  "prompt": "x"
 }
];
