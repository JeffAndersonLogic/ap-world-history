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
// 2026-12-31, Topic 8.5: forty-two candidates were checked on a GitHub runner (run 52999507952, stopped by its
// time limit after the checks were done). Thirty-five were verified; the ones used are served from this site.
module.exports = [
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-00.jpg",
  "search": "Mohandas Gandhi 1906 South Africa",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-01.jpg",
  "search": "Gandhi burning passes Johannesburg memorial",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-02.jpg",
  "search": "José Figueres mazo Cuartel Bellavista",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-03.jpg",
  "search": "Greenham Common women",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-04.jpg",
  "search": "Greenham Common 1982",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-05.jpg",
  "search": "Martin Luther King Vietnam 1967",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-06.jpg",
  "search": "Montgomery bus boycott",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-07.jpg",
  "search": "Rosa Parks fingerprint",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-08.jpg",
  "search": "Rosa Parks bus 1956",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-09.jpg",
  "search": "Nelson Mandela",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-10.jpg",
  "search": "Nelson Mandela burning pass",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-11.jpg",
  "search": "apartheid sign Europeans only",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-12.jpg",
  "search": "arpillera",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-13.jpg",
  "search": "Estadio Nacional 1973",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-14.jpg",
  "search": "Junta militar Chile 1973",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-15.jpg",
  "search": "La Moneda 1973",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-16.jpg",
  "search": "Agrupación Familiares Detenidos Desaparecidos",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-17.jpg",
  "search": "plebiscito 1988 Chile",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-18.jpg",
  "search": "Pinochet Kissinger 1976",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-19.jpg",
  "search": "Eisenhower farewell address",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-20.jpg",
  "search": "Idi Amin",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-21.jpg",
  "search": "Ugandan Asians",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-22.jpg",
  "search": "Francisco Franco 1939",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-23.jpg",
  "search": "Euskara Franco",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-24.jpg",
  "search": "nuclear stockpiles chart",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-25.jpg",
  "search": "Titan missile assembly",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-26.jpg",
  "search": "Sendero Luminoso",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-27.jpg",
  "search": "El Ojo que Llora",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-28.jpg",
  "search": "Yuyanapaq",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-29.jpg",
  "search": "Nairobi August 7 Memorial",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-30.jpg",
  "search": "Nairobi embassy bombing 1998",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-31.jpg",
  "search": "National September 11 Memorial names",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-32.jpg",
  "search": "Tribute in Light",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-33.jpg",
  "search": "Birmingham campaign 1963",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-34.jpg",
  "search": "Kelly Ingram Park sculpture",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-35.jpg",
  "search": "Sixteenth Street Baptist Church",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.7",
  "replaces": "Gandhi leading the Salt March, 1930",
  "file": "zz-search-only-36.jpg",
  "search": "Museo Memoria Santiago Chile",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.6",
  "replaces": "Jawaharlal Nehru and Lord Mountbatten, August 1947",
  "file": "zz-search-only-37.jpg",
  "search": "Letelier memorial Sheridan Circle",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 },
 {
  "topic": "8.8",
  "replaces": "Reagan and Gorbachev at the Geneva Summit, 1985",
  "file": "zz-search-only-38.jpg",
  "search": "Uganda Tanzania war",
  "title": "x",
  "caption": "x",
  "prompt": "x"
 }
];
