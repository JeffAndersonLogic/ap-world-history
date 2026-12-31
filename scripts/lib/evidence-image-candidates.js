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

module.exports = [
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "People's daily 13 Aug 1958 .jpg",
  "search": "People's Daily 1958 Macheng",
  "title": "Staged 0",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Backyard furnace4.jpg",
  "search": "backyard furnace 1958 China",
  "title": "Staged 1",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "People's commune canteen.jpg",
  "search": "people's commune canteen 1958",
  "title": "Staged 2",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "People's commone canteen3.jpg",
  "search": "people's commune canteen",
  "title": "Staged 3",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Xinyang working at night.jpg",
  "search": "people's commune 1958 fields",
  "title": "Staged 4",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Cải cách ruộng đất thắng lợi, nông dân vui sướng đốt văn tự cũ.jpg",
  "search": "Vietnam land reform 1955 peasants",
  "title": "Staged 5",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Denunciation session, North Vietnam.jpg",
  "search": "Vietnam land reform 1954",
  "title": "Staged 6",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "WhiteRevolution.jpg",
  "search": "White Revolution Iran Shah land titles",
  "title": "Staged 7",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Reforma agraria 1952.jpg",
  "search": "Guatemala reforma agraria 1952",
  "title": "Staged 8",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Ethiopian soldiers at a pro-government rally.jpg",
  "search": "Ethiopia Derg rally",
  "title": "Staged 9",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Ethiopia IMG 4846 Addis Abeba (38824861344).jpg",
  "search": "Ethiopia Derg land reform poster 1975",
  "title": "Staged 10",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Eradicate pests and diseases and build happiness for ten thousand generations.jpg",
  "search": "four pests campaign poster sparrow",
  "title": "Staged 11",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Mukden 1931 japan shenyang.jpg",
  "search": "Mukden incident 1931 Japanese troops",
  "title": "Staged 12",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "重慶會談 蔣介石與毛澤東.jpg",
  "search": "Chiang Kai-shek Mao Zedong Chongqing 1945",
  "title": "Staged 13",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Chinese Communist troops marched north(1945) 03.jpg",
  "search": "Chinese land reform 1950 peasants",
  "title": "Staged 14",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Namboodiripad 1957 Kerala ministry.jpg",
  "search": "Namboodiripad Kerala ministry 1957",
  "title": "Staged 15",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Kerala land reform.jpg",
  "search": "Kerala paddy field workers",
  "title": "Staged 16",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Land reform China 1950 landlord.jpg",
  "search": "土地改革 1950 地主",
  "title": "Staged 17",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Peng Dehuai 1959.jpg",
  "search": "Peng Dehuai 1959 Lushan",
  "title": "Staged 18",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 },
 {
  "topic": "8.4",
  "replaces": "Ethiopia nationalizes rural land",
  "file": "Long March 1935 photograph.jpg",
  "search": "Red Star Over China Mao 1936 Baoan",
  "title": "Staged 19",
  "caption": "Staged for verification only.",
  "prompt": "NOTICE what the picture shows. INFER why it was made."
 }
];
