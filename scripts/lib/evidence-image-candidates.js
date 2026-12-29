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
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 0.jpg",
  "search": "surrender of Japan USS Missouri September 1945 MacArthur signing",
  "title": "surrender of Japan USS Missouri September 1945 MacArthur signing",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 1.jpg",
  "search": "Japanese representatives USS Missouri surrender ceremony",
  "title": "Japanese representatives USS Missouri surrender ceremony",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 2.jpg",
  "search": "Ho Chi Minh Ba Dinh Square 2 September 1945",
  "title": "Ho Chi Minh Ba Dinh Square 2 September 1945",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 3.jpg",
  "search": "Hanoi independence day 1945 crowd",
  "title": "Hanoi independence day 1945 crowd",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 4.jpg",
  "search": "Atlantic Charter conference Churchill Roosevelt HMS Prince of Wales 1941",
  "title": "Atlantic Charter conference Churchill Roosevelt HMS Prince of Wales 1941",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 5.jpg",
  "search": "Churchill edited draft Atlantic Charter",
  "title": "Churchill edited draft Atlantic Charter",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 6.jpg",
  "search": "surrender of Singapore 1942 Percival white flag",
  "title": "surrender of Singapore 1942 Percival white flag",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 7.jpg",
  "search": "Singapore capitulation 1942 British prisoners",
  "title": "Singapore capitulation 1942 British prisoners",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 8.jpg",
  "search": "British ration book 1946 OR 1947 bread units",
  "title": "British ration book 1946 OR 1947 bread units",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 9.jpg",
  "search": "bread rationing Britain 1946 queue",
  "title": "bread rationing Britain 1946 queue",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 10.jpg",
  "search": "Willow Run B-24 assembly line",
  "title": "Willow Run B-24 assembly line",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 11.jpg",
  "search": "Liberty ship construction 1942 women shipyard",
  "title": "Liberty ship construction 1942 women shipyard",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 12.jpg",
  "search": "Trinity test fireball 1945",
  "title": "Trinity test fireball 1945",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 13.jpg",
  "search": "ENIAC computer 1946",
  "title": "ENIAC computer 1946",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 14.jpg",
  "search": "penicillin production 1944 poster",
  "title": "penicillin production 1944 poster",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 15.jpg",
  "search": "Stalingrad ruins 1943",
  "title": "Stalingrad ruins 1943",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 16.jpg",
  "search": "Soviet tank factory Chelyabinsk 1942 T-34",
  "title": "Soviet tank factory Chelyabinsk 1942 T-34",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 17.jpg",
  "search": "evacuated factory Urals 1941",
  "title": "evacuated factory Urals 1941",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 18.jpg",
  "search": "Raising a flag over the Reichstag",
  "title": "Raising a flag over the Reichstag",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 19.jpg",
  "search": "Red Army Budapest 1945 OR Warsaw 1945 street",
  "title": "Red Army Budapest 1945 OR Warsaw 1945 street",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 20.jpg",
  "search": "Elbe Day 1945 Torgau handshake",
  "title": "Elbe Day 1945 Torgau handshake",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 21.jpg",
  "search": "Robertson Silvashko 1945",
  "title": "Robertson Silvashko 1945",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 22.jpg",
  "search": "Fifth Pan-African Congress Manchester 1945",
  "title": "Fifth Pan-African Congress Manchester 1945",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 23.jpg",
  "search": "Pan-African Congress Chorlton Town Hall plaque",
  "title": "Pan-African Congress Chorlton Town Hall plaque",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 24.jpg",
  "search": "Indian Army soldiers Italy 1944",
  "title": "Indian Army soldiers Italy 1944",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 25.jpg",
  "search": "Indian Army recruiting poster 1943 OR 1944",
  "title": "Indian Army recruiting poster 1943 OR 1944",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 26.jpg",
  "search": "Nnamdi Azikiwe 1940s OR 1950s portrait",
  "title": "Nnamdi Azikiwe 1940s OR 1950s portrait",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 27.jpg",
  "search": "Sukarno Hatta proclamation 17 August 1945",
  "title": "Sukarno Hatta proclamation 17 August 1945",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 28.jpg",
  "search": "Indonesian independence 1945 slogan train",
  "title": "Indonesian independence 1945 slogan train",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 29.jpg",
  "search": "Philippine independence 4 July 1946 flag",
  "title": "Philippine independence 4 July 1946 flag",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 30.jpg",
  "search": "Greek aid Truman Doctrine 12 March 1947 Congress",
  "title": "Greek aid Truman Doctrine 12 March 1947 Congress",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 31.jpg",
  "search": "Truman addressing Congress March 1947",
  "title": "Truman addressing Congress March 1947",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 32.jpg",
  "search": "Plaschke Yalta cartoon",
  "title": "Plaschke Yalta cartoon",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 33.jpg",
  "search": "League of Nations petition Nguyen Ai Quoc 1919",
  "title": "League of Nations petition Nguyen Ai Quoc 1919",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 34.jpg",
  "search": "Revendications du peuple annamite",
  "title": "Revendications du peuple annamite",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 35.jpg",
  "search": "Lend-Lease ship loading 1941 Britain",
  "title": "Lend-Lease ship loading 1941 Britain",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 36.jpg",
  "search": "Anglo-American loan 1945 Keynes Halifax",
  "title": "Anglo-American loan 1945 Keynes Halifax",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 37.jpg",
  "search": "British Empire United States war poster 1941 allies",
  "title": "British Empire United States war poster 1941 allies",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 38.jpg",
  "search": "Attlee cabinet 1945 garden photograph",
  "title": "Attlee cabinet 1945 garden photograph",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.1",
  "replaces": "The Marshall Plan, 1948",
  "file": "Topic 8.1 search 39.jpg",
  "search": "Burma independence 4 January 1948",
  "title": "Burma independence 4 January 1948",
  "caption": "x",
  "prompt": "x"
 }
];
