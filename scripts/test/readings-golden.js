#!/usr/bin/env node
'use strict';

/**
 * Content preserved across the unit readings migration.
 *
 *   node scripts/test/readings-golden.js              against the frozen fixture
 *   node scripts/test/readings-golden.js --from-disk  against the files as they are now
 *
 * --from-disk is the migration run, used while the hand-authored pages are still
 * on disk. After they are replaced it would compare the generated page against
 * itself, so the committed fixture is the baseline from then on.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { extractReading, diffReadings } = require('../lib/reading-extract');
const { build, allTopics } = require('../build-unit-readings');

const ROOT = path.resolve(__dirname, '..', '..');
const FIXTURE = path.join(__dirname, 'fixtures', 'readings-before.json');
const fromDisk = process.argv.includes('--from-disk');

// Unit 2 was deliberately reauthored as the 2026-09-17 reference standard, with Topic 2.2's story-first First & 10 revision reviewed and approved on 2026-09-21.
// Topic 2.3's story-first rewrite and the removal of two em dashes from Topic 2.2 landed on
// 2026-09-22. The story was first built under an explicit waiver, then reviewed and
// approved as written by Jeff the same evening.
// Topic 2.4's last callout gained its missing </strong> the same night, a markup
// repair with no change to the words.
// Topic 2.4's story-first rewrite landed 2026-09-22, its story reviewed and approved
// as written by Jeff before it was built.
// Two camel-saddle sentences were softened the same night, on review, so they no
// longer imply the desert could not be crossed regularly before 1200.
// Topic 2.5's story-first rewrite landed 2026-09-23, its story reviewed and approved
// as written by Jeff before it was built, with the one requested refinement: the
// networks -> contact -> diffusion and adaptation -> change chain made explicit.
// Topic 2.7's story-first rewrite landed 2026-09-23, its story (same problem,
// different ground, different tools, same results) reviewed and approved by Jeff
// before it was built.
// Topic 2.5's chain was carried into its last two callouts and its takeaway on
// 2026-09-25, when Jeff approved the story again and asked that the chain be
// unmistakable: sections 3 and 4 and the BeReady line now end on it too.
// Topic 2.6's story-first rewrite landed 2026-09-26, at Jeff's request that it be
// brought into the style of the topics around it. It carries the story the 2.6
// deck already teaches (trade accidentally connected ecosystems; the same network
// could feed you and kill you). Jeff approved it as written the same day, when
// asked to choose between shipping it and reading it first.
// Keep the historical fixture untouched, but accept that full rewrite only while
// its canonical source file is byte-for-byte the approved version below. Any
// later Unit 2 First & 10 edit changes this Git blob hash and forces a new review.
const APPROVED_UNIT2_REWRITE_BLOB = '3f4056c0d0af2585e0d9cf48bb95fedc7cd11e63';
const unit2SourcePath = path.join(ROOT, 'scripts', 'lib', 'reading-content', 'unit-2.js');
function gitBlobSha(text) {
  const body = Buffer.from(text, 'utf8');
  return crypto.createHash('sha1').update(Buffer.from(`blob ${body.length}\0`)).update(body).digest('hex');
}
const approvedUnit2Rewrite = !fromDisk && fs.existsSync(unit2SourcePath)
  && gitBlobSha(fs.readFileSync(unit2SourcePath, 'utf8')) === APPROVED_UNIT2_REWRITE_BLOB;

// Unit 3 was deliberately realigned to the Fall 2026 CED after the course-wide
// audit. Accept that reviewed First & 10 rewrite only while the authored Unit 3
// source remains byte-for-byte this approved Git blob. Any later edit forces a
// fresh review instead of silently moving the historical baseline.
// Topic 3.1's story-first First & 10 rewrite landed 2026-10-04. Topic 3.2 and
// Topic 3.3 were approved on 2026-10-06. Topic 3.4's rewrite, "Same Jobs,
// Different Tools", was written from Jeff's approved 3.4 story and Jeff explicitly
// approved the First & 10 prose on 2026-10-06 ("First & 10 approved — finish it.").
// A comparison against the prior approved Unit 3 blob shows only the 3.4 entry
// changed; 3.1, 3.2 and 3.3 are byte-for-byte unchanged.
const APPROVED_UNIT3_REWRITE_BLOB = '00403cfc49c8bf9ba6811f974387edf8ba8617a6';
const unit3SourcePath = path.join(ROOT, 'scripts', 'lib', 'reading-content', 'unit-3.js');
const approvedUnit3Rewrite = !fromDisk && fs.existsSync(unit3SourcePath)
  && gitBlobSha(fs.readFileSync(unit3SourcePath, 'utf8')) === APPROVED_UNIT3_REWRITE_BLOB;

// Unit 4 was deliberately realigned to the Fall 2026 CED after the course-wide
// audit. Accept the reviewed First & 10 rewrite only while the authored Unit 4
// source remains byte-for-byte this approved Git blob. Any later edit forces a
// fresh review instead of silently moving the historical baseline.
// Topic 4.1's story-first rewrite, "Getting Home", was written from Jeff's
// approved 4.1 story (2026-10-11), aligned to the CED's own wording on 2026-10-12
// (astronomical charts, currents, the translators of Toledo), and Jeff approved
// the prose on 2026-10-12 ("The reading is approved, build the deck."). A
// comparison against the prior approved Unit 4 blob (574729..., the 2026-09-18
// repair) shows only the 4.1 entry changed; 4.2 to 4.8 are byte-for-byte
// unchanged. On 2026-10-12, after three independent review passes, Jeff approved
// nine corrections to that prose ("Approved"), listed with their reasons in
// docs/TOPIC-4-1-READING-CORRECTIONS.md; the fingerprint moved from 7f110bc...
// and again only the 4.1 entry changed.
// Topic 4.2's story-first rewrite, "Who Paid?", was written from the 4.2 story
// (docs/TOPIC-4-2-STORY-DRAFT.md) on 2026-10-12 and went through three
// independent review passes (six reviewers; findings and dispositions in
// docs/TOPIC-4-2-CLAIM-LEDGER.md), approved under Jeff's standing rule of
// 2026-10-12, which delegates story and reading approval to the reviewer loop.
// The fingerprint moved from b2880b2... and only the 4.2 entry changed; 4.1 and
// 4.3 to 4.8 are byte-for-byte unchanged.
// On 2026-10-13 a fourth review pass found one unqualified "first" in the 4.2
// entry ("the first crossing of the Pacific"; Polynesian voyagers crossed it
// centuries earlier); it now reads "the first European crossing". The fingerprint
// moved from b98e3cd... and only that 4.2 sentence changed.
// Topic 4.3's story-first rewrite, "What the Ships Carried", was written from the
// 4.3 story (docs/TOPIC-4-3-STORY-DRAFT.md) on 2026-10-14 and went through three
// independent review passes (six reviewers, 112 findings; dispositions in
// docs/TOPIC-4-3-CLAIM-LEDGER.md), approved under Jeff's standing rule of
// 2026-10-12, which delegates story and reading approval to the reviewer loop.
// The loop ended on its three-pass safety valve, every finding fixed or logged.
// The fingerprint moved from 3c4abac... and only the 4.3 entry changed; 4.1, 4.2
// and 4.4 to 4.8 are byte-for-byte unchanged.
// On 2026-10-14 the independent review of the rebuilt 4.3 lecture cards found the
// sweet potato's route to China stated as one road ("by the Pacific road"); Ping-ti
// Ho records it in Yunnan in the 1560s and 1570s, probably overland. The 4.3 entry
// now says it came by more than one route, one through the Philippines to Fujian.
// The fingerprint moved from 85f1913... and only that 4.3 sentence changed.
// Topic 4.4's story-first rewrite, "Empires from the Sea", was written from the
// 4.4 story (docs/TOPIC-4-4-STORY-DRAFT.md) on 2026-10-14 and went through three
// independent review passes (six reviewers; findings and dispositions in
// docs/TOPIC-4-4-CLAIM-LEDGER.md), approved under Jeff's standing rule of
// 2026-10-12, which delegates story and reading approval to the reviewer loop.
// The loop ended on its three-pass safety valve, every finding fixed or logged.
// The build was taken over by a second session on 2026-10-15, which reran pass 2
// and ran pass 3. The fingerprint moved from 0394dcf... and only the 4.4 entry
// changed; 4.1 to 4.3 and 4.5 to 4.8 are byte-for-byte unchanged.
// Topic 4.5's story-first rewrite, "Making Empires Pay", was written from the
// 4.5 story (docs/TOPIC-4-5-STORY-DRAFT.md) on 2026-10-15 and went through three
// independent review passes (six reviewers; findings and dispositions in
// docs/TOPIC-4-5-CLAIM-LEDGER.md), approved under Jeff's standing rule of
// 2026-10-12, which delegates story and reading approval to the reviewer loop.
// The loop ended on its three-pass safety valve, every finding fixed or logged;
// pass 3 was interrupted by a usage limit and resumed on 2026-10-16. The
// fingerprint moved from 431fa88... and only the 4.5 entry changed; 4.1 to 4.4
// and 4.6 to 4.8 are byte-for-byte unchanged.
// Topic 4.6's story-first rewrite, "Push and Pushback", was written from the
// 4.6 story (docs/TOPIC-4-6-STORY-DRAFT.md) on 2026-10-16 and went through three
// independent review passes on 2026-10-17 (six reviewers; findings and
// dispositions in docs/TOPIC-4-6-CLAIM-LEDGER.md), approved under Jeff's
// standing rule of 2026-10-12, which delegates story and reading approval to
// the reviewer loop. The loop ended on its three-pass safety valve, every
// finding fixed or logged. The fingerprint moved from c72ff38... and only the
// 4.6 entry changed; 4.1 to 4.5 and 4.7 to 4.8 are byte-for-byte unchanged.
// Topic 4.7's story-first rewrite, "Who Belongs, Who Rises", was written from the
// 4.7 story (docs/TOPIC-4-7-STORY-DRAFT.md) and went through three independent
// review passes on 2026-10-18 (six reviewers; findings and dispositions in
// docs/TOPIC-4-7-CLAIM-LEDGER.md), approved under Jeff's standing rule of
// 2026-10-12, which delegates story and reading approval to the reviewer loop.
// The loop ended on its three-pass safety valve, every finding fixed; pass 2
// was interrupted by a usage limit and resumed. The fingerprint moved from
// 2675b76... and only the 4.7 entry changed; 4.1 to 4.6 and 4.8 are
// byte-for-byte unchanged.
// Topic 4.8's story-first rewrite, "Follow the Trade to the People", was written
// from the 4.8 story (docs/TOPIC-4-8-STORY-DRAFT.md) and went through three
// independent review passes on 2026-10-18 (six reviewers; findings and
// dispositions in docs/TOPIC-4-8-CLAIM-LEDGER.md), approved under Jeff's
// standing rule of 2026-10-12, which delegates story and reading approval to the
// reviewer loop. The loop ended on its three-pass safety valve, every finding
// fixed or answered. The fingerprint moved from 03b7f51... and only the 4.8 entry
// changed; 4.1 to 4.7 are byte-for-byte unchanged.
// On 2026-11-11 Jeff asked for one correction that the 4.8 audit of 2026-10-18 had
// logged against the 4.4 entry and left open: "on the Gold Coast of West Africa,
// the Asante kingdom rose" placed an inland forest kingdom on the coast. It now
// reads "inland from the Gold Coast", as the 4.8 entry already said. The
// fingerprint moved from a6badc5... and only that 4.4 sentence changed.
// On 2026-11-17 Jeff asked for one 4.7 correction, raised by an external review of
// Unit 4 by Region: the leaders of Christian and Jewish communities "answered to
// the sultan for their community's taxes and good behavior" described the later,
// formal arrangement the 4.7 story itself warns against reading backward. It now
// says many Christians and Jews also took cases to the Islamic court (4.7 ledger,
// row narrowed). The fingerprint moved from 5080ceb... and only that 4.7 sentence
// changed.
// 2026-11-22: one 4.7 correction, raised by the Unit 4 by Region review (pass 1,
// reviewer B, finding B7; docs/UNIT-4-BY-REGION-CLAIM-LEDGER.md). The casta paragraph
// put birthplace inside the casta ranking. Casta ranked ancestry; the crown's
// appointments, separately, favored men born in Spain. The only phrases that changed:
// "Among people counted as Spanish, birthplace mattered too. At the top were
// peninsulares" now reads "People of Spanish ancestry were at the top. Among them,
// birthplace mattered too, because the king gave the highest offices to peninsulares",
// and "Next came creoles" now reads "Creoles were". The fingerprint moved from
// cfc26f6... and only that 4.7 paragraph changed.
// 2026-11-23: one 4.7 correction, raised by the Unit 4 by Region review (pass 3, reviewer R,
// finding R2; docs/UNIT-4-BY-REGION-CLAIM-LEDGER.md). "He needed their armies and their
// loyalty, and he got them" was too tidy: Mewar never submitted to Akbar (Haldighati, 1576)
// and made peace with the Mughals only in 1615, under Jahangir. The only phrases that changed:
// "and he got them" now reads "and he won much of both", followed by two new sentences, "Not
// every Rajput king joined him. Mewar fought on, and it made peace with the Mughals only in
// 1615, ten years after Akbar died." The fingerprint moved from a3a1a99... and only that 4.7
// paragraph changed.
const APPROVED_UNIT4_REWRITE_BLOB = '079d41a55f1b2efae5b69172127d1f65a2e9cae3';
const unit4SourcePath = path.join(ROOT, 'scripts', 'lib', 'reading-content', 'unit-4.js');
const approvedUnit4Rewrite = !fromDisk && fs.existsSync(unit4SourcePath)
  && gitBlobSha(fs.readFileSync(unit4SourcePath, 'utf8')) === APPROVED_UNIT4_REWRITE_BLOB;

// Unit 5 had no approved fingerprint until its first story-first rewrite.
// Topic 5.1's rewrite, "By What Right?", was written from the 5.1 story
// (docs/TOPIC-5-1-STORY-DRAFT.md), built from the Unit 5 CED source file
// transcribed on 2026-10-20, and went through three independent review
// passes on 2026-10-20 (six reviewers; findings and dispositions in
// docs/TOPIC-5-1-CLAIM-LEDGER.md), approved under Jeff's standing rule of
// 2026-10-12, which delegates story and reading approval to the reviewer
// loop. The loop ended on its three-pass safety valve, every finding fixed
// or answered. Against main at 85cf5f9 only the 5.1 entry changed.
// 2026-10-21: Topic 5.2's rewrite, "How Revolutions Made Nations", written from
// the 5.2 story (docs/TOPIC-5-2-STORY-DRAFT.md) and the same CED source file,
// went through three independent review passes on 2026-10-21 (six reviewers;
// findings and dispositions in docs/TOPIC-5-2-CLAIM-LEDGER.md), approved under
// Jeff's standing rule of 2026-10-12. The loop again ended on its three-pass
// safety valve, every finding fixed or answered. Against main at 97156bd
// (whose unit-5.js is the 5.1 blob fa6d292a) only the 5.2 entry changed;
// 5.3 to 5.10 are byte-for-byte the readings in the committed fixture.
// 2026-10-22: Topic 5.3's rewrite, "Coal, Water, and One Roof", written from
// the 5.3 story (docs/TOPIC-5-3-STORY-DRAFT.md) and the same CED source file,
// went through three independent review passes on 2026-10-22 (six reviewers;
// findings and dispositions in docs/TOPIC-5-3-CLAIM-LEDGER.md), approved under
// Jeff's standing rule of 2026-10-12. The loop ended on its three-pass safety
// valve, every finding fixed or answered. Against main at e2adf9d (whose
// unit-5.js is the 5.2 blob a7e7c179) only the 5.3 entry changed; 5.4 to 5.10
// are byte-for-byte the readings in the committed fixture.
// 2026-10-22: Topic 5.4's rewrite, "Who Made the World's Goods?", written from
// the 5.4 story (docs/TOPIC-5-4-STORY-DRAFT.md) and the same CED source file,
// went through three independent review passes on 2026-10-22 (six reviewers;
// findings and dispositions in docs/TOPIC-5-4-CLAIM-LEDGER.md), approved under
// Jeff's standing rule of 2026-10-12. The loop ended on its three-pass safety
// valve, every finding fixed or answered. Against main at 1161bb82 (whose
// unit-5.js is the 5.3 blob a491c3f6) only the 5.4 entry changed; 5.5 to 5.10
// are byte-for-byte the readings in the committed fixture.
// 2026-10-23: Topic 5.5's rewrite, "More Power, Longer Reach", written from
// the 5.5 story (docs/TOPIC-5-5-STORY-DRAFT.md) and the same CED source file,
// went through three independent review passes on 2026-10-22 and 2026-10-23
// (six reviewers; findings and dispositions in docs/TOPIC-5-5-CLAIM-LEDGER.md),
// approved under Jeff's standing rule of 2026-10-12. The loop ended on its
// three-pass safety valve, every finding fixed or answered. Against the 5.4
// branch at b16d1c64 (whose unit-5.js is the 5.4 blob 9b377229) only the 5.5
// entry changed; 5.6 to 5.10 are byte-for-byte the readings in the committed
// fixture.
// 2026-10-24: Topic 5.6's rewrite, "Industry on Purpose", written from the 5.6
// story (docs/TOPIC-5-6-STORY-DRAFT.md) and the same CED source file, went
// through three independent review passes on 2026-10-24 (six reviewers;
// findings and dispositions in docs/TOPIC-5-6-CLAIM-LEDGER.md), approved under
// Jeff's standing rule of 2026-10-12. The loop ended on its three-pass safety
// valve, every finding fixed or answered. Against main at 8f6a5002 (whose
// unit-5.js is the 5.5 blob df49073b) only the 5.6 entry changed; 5.7 to 5.10
// are byte-for-byte the readings in the committed fixture.
// 2026-10-29: Topic 5.7's rewrite, "Freer Trade, Bigger Business", written from
// the 5.7 story (docs/TOPIC-5-7-STORY-DRAFT.md) and the same CED source file,
// went through three independent review passes on 2026-10-29, across two
// sessions (six reviewers; findings and dispositions in
// docs/TOPIC-5-7-CLAIM-LEDGER.md), approved under Jeff's standing rule of
// 2026-10-12. The loop ended on its three-pass safety valve, every finding
// fixed or answered. Against main at ec768c94 (whose unit-5.js is the 5.6 blob
// a0c635d9) only the 5.7 entry changed; 5.8 to 5.10 are byte-for-byte the
// readings in the committed fixture.
// 2026-11-01: Topic 5.8's rewrite, "Calls for Change", written from the 5.8
// story (docs/TOPIC-5-8-STORY-DRAFT.md) and the same CED source file, went
// through three independent review passes on 2026-11-01 (six reviewers;
// findings and dispositions in docs/TOPIC-5-8-CLAIM-LEDGER.md), approved under
// Jeff's standing rule of 2026-10-12. The loop ended on its three-pass safety
// valve, every finding fixed or answered. Against main at f8251dda (whose
// unit-5.js is the 5.7 blob ca9371a9) only the 5.8 entry changed; 5.1 to 5.7,
// 5.9 and 5.10 are byte-for-byte unchanged.
// 2026-11-07: one sentence in Topic 5.8's "Political" reform paragraph, at Jeff's
// request. It said the Reform League's meetings led Parliament to pass "Reform Acts in
// 1867 and 1884", but the League dissolved in 1869; the claim ledger
// (docs/TOPIC-5-8-CLAIM-LEDGER.md) ties its meetings to the 1867 act only. It now names
// the 1867 act for the towns and the 1884 act for the countryside as a separate step,
// matching the 5.8 deep reading. Against the 5.8 blob bf7b3cb8 only that sentence
// changed; every other Unit 5 reading is byte-for-byte unchanged.
// 2026-11-16: two sentences in Topic 5.6's Egypt section, found by the Unit 5 by
// Region review (pass 1, reviewer B; docs/UNIT-5-BY-REGION-CLAIM-LEDGER.md). They said
// money from long-staple cotton, "first grown for sale in 1820", paid for factories
// built "from the late 1810s", which the dates themselves rule out: the earlier crop
// monopolies (grain and others) paid for the first mills, and cotton from the 1820s.
// Against the approved blob 7456ea90 only those two sentences changed; every other
// Unit 5 reading is byte-for-byte unchanged.
// 2026-11-16, later the same day: one phrase in Topic 5.1, found by the Unit 5 by Region
// review (pass 2, reviewer F). Rousseau's "Man is born free" opens Book I, Chapter 1 of The
// Social Contract, not the book, so "began his own book" is now "opened the first chapter of
// his own book". Against the blob e797bdbe only that phrase changed.
// 2026-11-16, pass 3 of the same review (reviewer J): Topic 5.4 said Cockerill began at
// Seraing "In Belgium" in 1817, and its takeaway "at Seraing in Belgium in 1817"; Liège was in the
// United Kingdom of the Netherlands until Belgium's independence in 1830. Both now say "in what is
// today Belgium". Against the blob 6b593eeb only those two phrases changed.
// 2026-11-17: Topics 5.9 and 5.10 brought onto main from claude/topic-5-10-build
// (Jeff: "A, run pass 3": only 5.9 and 5.10, not that branch's other deck work).
// Topic 5.9's rewrite, "A New Ladder", was approved on that branch by the
// independent reviewer loop (three passes; docs/TOPIC-5-9-CLAIM-LEDGER.md) under
// Jeff's standing rule of 2026-10-12. Topic 5.10's rewrite, "How Much Changed?",
// had two passes there; its third runs now, and this pin moves again once that
// pass's fixes land. Against the blob e1d2719a only the 5.9 and 5.10 entries changed.
// 2026-11-17, after Topic 5.10's third review pass (docs/TOPIC-5-10-CLAIM-LEDGER.md):
// the Wallace paragraph no longer prints the answer to the Primary Source questions, the
// energy sentence matches coal's "about half" by 1900, the crossing times say they count
// every emigrant ship, the 1846 to 1940 span says it runs past the unit, and China's share is
// of manufactured goods. Against the provisional blob 39898dd5 only the 5.10 entry changed.
// 2026-11-22: corrections raised by the Unit 5 by Region review (pass 1 and the 2026-11-21
// pass; docs/UNIT-5-BY-REGION-CLAIM-LEDGER.md), each fixed on every surface that carried it.
// The only phrases that changed: in 5.1, "What they questioned was not faith itself, but
// religion used as a power of government" (C2, an overcorrection) now says deists rejected
// miracles and revelation, a few writers such as d'Holbach argued there is no God, and above
// all they attacked the church's power over government and law; in 5.2, Hidalgo's call to rise
// gains two sentences, his defeat and execution in 1811 and independence in 1821 under
// conservative creoles led by Iturbide; in 5.6, "kept cheap British cloth out of Egypt" (E2)
// now says he controlled Egypt's trade and could limit how much came in, "In 1868 ... overthrew
// the shogun" now separates the shogun's handing back of power late in 1867 from the young
// samurai taking the court early in 1868 and adds the civil war won by 1869, and the 1871
// sentence no longer folds in the 1873 conscription law (with its exemptions) or the 1876 loss
// of the right to wear swords; in 5.8, "while it was still banned, it won more votes" now says
// the law banned socialist groups, meetings and newspapers but not candidates, and socialist
// candidates won the most votes, about 20 percent. Against the blob fe67539a only those
// sentences in 5.1, 5.2, 5.6 and 5.8 changed; every other Unit 5 reading is byte-for-byte
// unchanged.
// 2026-11-22, Unit 5 by Region review pass 2 (docs/UNIT-5-BY-REGION-CLAIM-LEDGER.md, M1 and M2,
// carried to the topics): in 5.4, "the number of handlooms in ... Aleppo and Damascus held steady
// from 1860 to 1914" now first gives Aleppo's steep fall (about 40,000 handlooms in the 1700s,
// about 5,000 from 1838 to 1850; Pamuk and Williamson 2009, citing Issawi); in 5.5, the 1860s
// steamship crossing from England is "about two weeks", not "about 12 days" (Hatton 2023, Table
// 2: steamship averages of 14 to 16 days). Against the blob 51676d1a only those two sentences
// changed.
// 2026-11-23, Unit 5 by Region review pass 3 (docs/UNIT-5-BY-REGION-CLAIM-LEDGER.md, V1, V4,
// W1, W3 and W5, carried to the topics). The only sentences that changed: in 5.2, "In 1802 he
// brought slavery back in other French colonies, such as Guadeloupe, and sent an army to retake
// Saint-Domingue" (V4, the order reversed) now reads "Late in 1801 he sent an army to retake
// Saint-Domingue. It landed in February 1802. In May 1802 a French law kept slavery in colonies
// where it had never ended, such as Martinique. In July 1802 Napoleon brought slavery back in
// Guadeloupe", and "His officer Jean-Jacques Dessalines fought on, and yellow fever and the war
// destroyed the French army" (V1) now reads "His officer Jean-Jacques Dessalines had given in to
// the French in the spring of 1802. In October 1802 he turned against them, because it looked as
// if France would bring back slavery in Saint-Domingue too. Yellow fever and the war destroyed
// the French army"; in 5.2, "Other Balkan peoples followed, and in 1878 Serbia, Montenegro, and
// Romania were recognized as independent" (W1, no cause) now reads "Other Balkan peoples wanted
// their own states too, and a war gave them the chance. In 1877 Russia went to war with the
// Ottoman Empire and won. In 1878 Europe's great powers met at the Congress of Berlin and
// recognized Serbia, Montenegro, and Romania as independent"; in 5.6, "The French left in 1801"
// (W3) now reads "In 1801 the French army in Egypt surrendered to British and Ottoman forces";
// in 5.8, "; around 1850 it got steam engines and machines from Britain and Belgium" (W5) now
// reads ". From 1843 it got steam engines and machines from Britain, France and Belgium".
// Against the blob 8863cbc4 only those sentences in 5.2, 5.6 and 5.8 changed; every other
// Unit 5 reading is byte-for-byte unchanged.
// 2026-11-23, Unit 5 by Region review pass 4 (docs/UNIT-5-BY-REGION-CLAIM-LEDGER.md, AE1, AE3,
// AD3, AD4, AG3 and AG4, carried to the topics). The only sentences that changed: in 5.2, "joined
// most of it into one kingdom in 1861, and added Rome in 1870" (AE3) now reads "joined most of it
// into one kingdom in 1861. Venetia was added in 1866, and Rome in 1870"; in 5.2, "Britain was an
// ocean away, and its victory in 1763 had pushed France out of North America, so the colonists no
// longer needed British soldiers to protect them from a French army next door" (AD4, AG3) now reads
// "Britain was an ocean away. Its victory in 1763 took Canada and the land east of the Mississippi
// River from France. With no French army next door, many colonists felt they needed British
// soldiers less. Native American peoples did fight the British that same year, in Pontiac's War";
// in 5.2, "In April 1803, with his army in Saint-Domingue dying of yellow fever and a new war with
// Britain coming, Napoleon sold Louisiana to the United States" (AG4) now reads "In April 1803
// Napoleon sold Louisiana to the United States. His army in Saint-Domingue was dying of yellow
// fever. A new war with Britain was coming, and he needed money. These troubles helped push him to
// sell"; in 5.6, "From 1820 a new crop, long-staple cotton (cotton with long fibers, which makes
// strong, fine thread), earned a great deal of money" (AE1) now reads "From 1821 peasants grew a
// new crop for sale: long-staple cotton. Its long fibers make strong, fine thread. Within a few
// years it was Egypt's main export, and it earned a great deal of money"; in 5.7, "By 1886 he had
// registered the Sunlight name in the United States, and from 1888" (AD3) now reads "In 1886 he
// applied to register the Sunlight name as a trademark in the United States. It was registered in
// 1887. From 1888". Against the blob 2907e42b only those sentences in 5.2, 5.6 and 5.7 changed;
// every other Unit 5 reading is byte-for-byte unchanged.
// 2026-11-24: Topic 5.1 alone, carried from claude/ebook-regional-reading-status-n1uc9j so
// 5.1 can be taught on 2026-11-30 without the rest of that branch (Jeff: "only finish up 5.1").
// Correction C2 of the Unit 5 by Region review (pass 1, reviewer C;
// docs/TOPIC-5-1-CLAIM-LEDGER.md): "What they questioned was not faith itself, but religion
// used as a power of government" overcorrected. It now says deists rejected miracles and
// revelation, a few writers such as d'Holbach argued there is no God, and above all they
// attacked the church's power over government and law. Against the blob fe67539a only that
// 5.1 paragraph changed; the branch's 5.2, 5.4, 5.5, 5.6 and 5.8 fixes are not on this pin.
// 2026-11-24, later the same day: the Topic 5.1 pre-teaching audit
// (docs/topic-audits/topic-5-1-2026-11-24.md). In 5.1 only: Newton's lesson is framed as one
// "many readers took"; Rousseau's first line gets a one-sentence gloss; "one church was the law"
// reads "the law backed one official church"; Alexander II's 1856 words are their own sentence;
// the voting paragraph no longer says every change "took decades of campaigning"; the callout
// says spreading the rights took more than a century; de Gouges was executed "for her political
// writings"; the Seneca Falls resolutions are separated from the declaration; the closing paragraph
// no longer says the ideas were "everywhere" or that people "turned them into revolutions"; the
// takeaway says the ideas led many people to see "the people" as a nation; question 2 asks what
// document de Gouges was rewriting, not what she was "arguing against". Against the blob
// d019d0ae only those 5.1 sentences changed.
// 2026-12-03: the Topic 5.3 pre-teaching audit (docs/topic-audits/topic-5-3-2026-12-03.md),
// its second open recommendation, accepted by Jeff the same day. Spinning mills of the 1770s and
// 1780s ran on water, so "Cheap coal then made Manchester an even better place to build mills"
// now reads "Cheap coal helped Manchester grow. Later, once steam engines drove the machines, it
// made the town an even better place to build mills" (docs/TOPIC-5-3-CLAIM-LEDGER.md, "Decisions
// on the 2026-12-03 audit"). Against the blob 587255eb only that 5.3 sentence changed.
// 2026-12-08: main merged into claude/ebook-regional-reading-status-n1uc9j. The pin is now the
// merge of both sides above: the branch's 5.2, 5.4, 5.5, 5.6, 5.7 and 5.8 fixes plus main's 5.1
// audit and 5.3 audit sentences. No sentence was written for the merge itself.
// 2026-12-26: an outside accuracy review of 5.4 to 5.10 that Jeff supplied and asked to have
// evaluated and applied (docs/UNIT-5-ACCURACY-REVIEW-2026-12-26.md has each finding, its source
// and what was done). In 5.6: a monopoly is one seller, not "one buyer or seller"; the treaties of
// 1854 (supplies) and 1858 (trade) are told apart; reform and the first state industries are told
// as happening in the same years, the land tax is dated 1873 and the railway's London loan is
// named; "Weeks later" now follows the 1894 agreement it refers to, not the 1911 date. In 5.7: the
// railway companies' own Acts come before the laws of 1855 and 1856; Unilever was agreed in 1929
// and began on January 1, 1930. In 5.9: the working class "depended mainly on" wages, and some
// skilled workers owned their tools; the one-earner middle-class home is an ideal. Against the
// blob d343d0b8 only those sentences in 5.6, 5.7 and 5.9 changed.
// 2026-12-26, later: two dates fixed at Jeff's request ("Check both dates against sources and fix
// them"; sources in the same review file). In 5.8 the constitution (1876) and the first parliament
// (1877) are told apart. In 5.9 charges for serious crimes peaked in 1842 and 1848. Against the
// blob 0635b896 only those sentences changed.
// 2026-12-27: more findings from the same outside review, which Jeff supplied to be applied
// (docs/UNITS-5-AND-6-ACCURACY-REVIEW-2026-12-27.md). In 5.3 and 5.9 urbanization is a growing
// share of people living in towns, not city growth alone. In 5.5 the closing summary no longer has
// coal driving the telegraph. Against the blob 0167a05c only those sentences changed.
// 2026-12-30: Topic 5.6 audit (docs/topic-audits/topic-5-6-2026-12-30.md). Two wordings in 5.6:
// "Topic 5.5 tells how" for "showed how", because the January class reads 5.6 before 5.5; and
// "Muhammad Ali also sent" for "he also sent", whose "he" had no name in its paragraph. Approved
// under Jeff's standing rule of 2026-10-12. Against the blob acf26332 only those sentences changed.
const APPROVED_UNIT5_REWRITE_BLOB = '9067a784a67d942560ba5590fe373aa694822435';
const unit5SourcePath = path.join(ROOT, 'scripts', 'lib', 'reading-content', 'unit-5.js');
const approvedUnit5Rewrite = !fromDisk && fs.existsSync(unit5SourcePath)
  && gitBlobSha(fs.readFileSync(unit5SourcePath, 'utf8')) === APPROVED_UNIT5_REWRITE_BLOB;
// The Unit 6 pin. scripts/lib/reading-content/unit-6.js holds only Topic 6.1 (6.2 to 6.8 are
// written by scripts/build-unit6.js from scripts/lib/f10-content.js and are not pinned here).
// 2026-12-08: Topic 6.1's story-first rewrite, "Selling Empire at Home", written from the CED
// (scripts/lib/ced-source/unit-6.js, p. 116) and docs/TOPIC-6-1-STORY-DRAFT.md, then corrected
// through three independent review passes (docs/TOPIC-6-1-CLAIM-LEDGER.md, "Review findings");
// approved under Jeff's standing rule of 2026-10-12, the loop stopping at its three-pass safety
// valve. Against main (8f02a3da) only the 6.1 entry changed.
// 2026-12-24: one sentence in the 6.1 entry corrected at Jeff's request ("Do the fixes"). The July
// 1885 vote was more money for a war France had been fighting in Madagascar since 1883, not a new
// expedition (docs/TOPIC-6-12-CLAIM-LEDGER.md, pass 1, H1). Nothing else in the file changed.
// 2026-12-27: one passage in the 6.1 entry corrected from an outside review Jeff supplied
// (docs/UNITS-5-AND-6-ACCURACY-REVIEW-2026-12-27.md). Darwin did write about human ancestry and
// race (1871); what natural selection does not do is say who should rule. Nothing else changed.
const APPROVED_UNIT6_REWRITE_BLOB = '4d48cb365689edce64fbb1689a4febf037ccdbc4';
const unit6SourcePath = path.join(ROOT, 'scripts', 'lib', 'reading-content', 'unit-6.js');
const approvedUnit6Rewrite = !fromDisk && fs.existsSync(unit6SourcePath)
  && gitBlobSha(fs.readFileSync(unit6SourcePath, 'utf8')) === APPROVED_UNIT6_REWRITE_BLOB;
// The Unit 7 pin. scripts/lib/reading-content/unit-7.js holds Topics 7.1 to 7.9.
// 2026-12-17: Topic 7.1's story-first rewrite, "Pressure Inside, Pressure Outside", written from
// the CED (scripts/lib/ced-source/unit-7.js, p. 130) and docs/TOPIC-7-1-STORY-DRAFT.md, then
// corrected through three independent review passes and one targeted fourth history pass
// (docs/TOPIC-7-1-CLAIM-LEDGER.md, "Review findings"); approved under Jeff's standing rule of
// 2026-10-12, the loop stopping at its safety valve. Against main (3ae99924) only the 7.1 entry
// changed.
// 2026-12-17: Topic 7.2's story-first rewrite, "One Murder, a World War", written from the CED
// (scripts/lib/ced-source/unit-7.js, p. 131) and docs/TOPIC-7-2-STORY-DRAFT.md, then corrected
// through three independent review passes and one targeted fourth pass (docs/TOPIC-7-2-CLAIM-
// LEDGER.md, "Review findings"); approved under Jeff's standing rule of 2026-10-12, the loop
// stopping at its safety valve. Against main (180eff341, which carries 7.1) only the 7.2 entry
// changed.
// 2026-12-17: Topic 7.3's story-first rewrite, "The First Total War", written from the CED
// (scripts/lib/ced-source/unit-7.js, p. 132) and docs/TOPIC-7-3-STORY-DRAFT.md, then corrected
// through three independent review passes and one targeted fourth history pass (docs/TOPIC-7-3-
// CLAIM-LEDGER.md, "Review findings"); approved under Jeff's standing rule of 2026-10-12, the
// loop stopping at its safety valve. Against main (4498a79c, which carries 7.1 and 7.2) only the
// 7.3 entry changed.
// 2026-12-27: Topic 7.4's story-first rewrite, written from the CED (scripts/lib/ced-source/
// unit-7.js) and docs/TOPIC-7-4-STORY-DRAFT.md, then corrected through three independent review
// passes and one targeted fourth history pass (docs/TOPIC-7-4-CLAIM-LEDGER.md, "Review
// findings"); approved under Jeff's standing rule of 2026-10-12, the loop stopping at its safety
// valve. Against 4b27e335 (which carries 7.1 to 7.3) only the 7.4 entry changed.
// 2026-12-28: Topic 7.4 corrected again after ChatGPT's outside review and one fresh check of the
// corrected passages (same ledger, last two sections). Against 4b27e335 still only 7.4 changed.
// 2026-12-28: Topic 7.5's story-first rewrite, "They Asked for a Say", written from the CED
// (scripts/lib/ced-source/unit-7.js, p. 134) and docs/TOPIC-7-5-STORY-DRAFT.md, then corrected
// through three independent review passes and one targeted fourth history pass (docs/TOPIC-7-5-
// CLAIM-LEDGER.md, "Review findings"); approved under Jeff's standing rule of 2026-10-12, the
// loop stopping at its safety valve. Against 123ecdd0 (which carries 7.1 to 7.4) only the 7.5
// entry changed.
// 2026-12-28: Topic 7.5 corrected again after ChatGPT's outside review and one fresh check of the
// corrected passages (same ledger, last two sections); approved under Jeff's standing rule of
// 2026-10-12. Against 123ecdd0 still only the 7.5 entry changed.
// 2026-12-28: Topic 7.8's story-first rewrite, "A Crime Without a Name", written from the CED
// (scripts/lib/ced-source/unit-7.js, p. 137) and docs/TOPIC-7-8-STORY-DRAFT.md, then corrected
// through three independent review passes and one targeted fourth history pass (docs/TOPIC-7-8-
// CLAIM-LEDGER.md, "Review findings"); approved under Jeff's standing rule of 2026-10-12, the
// loop stopping at its safety valve. Against 785b9f4b (which carries 7.1 to 7.5) only the 7.8
// entry changed.
// 2026-12-29: Topic 7.9's story-first rewrite, "The Same Railway Car, Twice", written from the CED
// (scripts/lib/ced-source/unit-7.js, p. 138) and docs/TOPIC-7-9-STORY-DRAFT.md, then corrected
// through three independent review passes and one targeted fourth history pass (docs/TOPIC-7-9-
// CLAIM-LEDGER.md, "Review findings"); approved under Jeff's standing rule of 2026-10-12.
// Against 64a438f2 (which carries 7.1 to 7.5 and 7.8) only the 7.9 entry changed.
// 2026-12-29, later: Topic 7.9 corrected again after ChatGPT's outside review and one fresh
// reviewer of the changed passages (the claim ledger, "Outside review by ChatGPT"); approved under
// Jeff's standing rule of 2026-10-12. Against d3229571 only the 7.9 entry changed.
const APPROVED_UNIT7_REWRITE_BLOB = '47c98c880693892400f2d097c0151df5b967d081';
const unit7SourcePath = path.join(ROOT, 'scripts', 'lib', 'reading-content', 'unit-7.js');
const approvedUnit7Rewrite = !fromDisk && fs.existsSync(unit7SourcePath)
  && gitBlobSha(fs.readFileSync(unit7SourcePath, 'utf8')) === APPROVED_UNIT7_REWRITE_BLOB;
// 2026-12-29: Topic 8.1's story-first rewrite, "One Day, Two Ceremonies", written from the CED
// (scripts/lib/ced-source/unit-8.js, p. 144) and docs/TOPIC-8-1-STORY-DRAFT.md, then corrected
// through three independent review passes and one targeted fourth history pass (docs/TOPIC-8-1-
// CLAIM-LEDGER.md, "Review findings"); approved under Jeff's standing rule of 2026-10-12, the
// loop stopping at its safety valve. Against d4f5be0e only the 8.1 entry changed.
// 2026-12-30: moved after ChatGPT's outside review (22 findings, all fixed) and one fresh
// reviewer's pass over the corrected passages (docs/TOPIC-8-1-CLAIM-LEDGER.md), under the same
// standing rule. Against 4ee41f61 only the 8.1 entry changed.
// 2026-12-30, later: Topic 8.2's story-first rewrite, written from the CED
// (scripts/lib/ced-source/unit-8.js, p. 145) and docs/TOPIC-8-2-STORY-DRAFT.md, then corrected
// through three independent review passes and one targeted fourth history pass (docs/TOPIC-8-2-
// CLAIM-LEDGER.md, "Review findings"); approved under Jeff's standing rule of 2026-10-12, the
// loop stopping at its safety valve. Against 8b2c03c6 only the 8.2 entry changed.
// 2026-12-30, later still: moved after ChatGPT's outside review of 8.2 (26 findings: 25 fixed in
// full, one in part) and one fresh reviewer's pass over the changed passages (docs/TOPIC-8-2-
// CLAIM-LEDGER.md), under the same standing rule. Against 3a3bc09c only the 8.2 entry changed.
// 2026-12-30, last: Topic 8.3's story-first rewrite, written from the CED
// (scripts/lib/ced-source/unit-8.js, p. 146) and docs/TOPIC-8-3-STORY-DRAFT.md, then corrected
// through three independent review passes and one targeted fourth history pass (docs/TOPIC-8-3-
// CLAIM-LEDGER.md, "Review findings"); approved under Jeff's standing rule of 2026-10-12, the
// loop stopping at its safety valve. Against 27707206 only the 8.3 entry changed.
// 2026-12-31: moved after ChatGPT's outside review of 8.3 (22 findings: 21 supported, one in part)
// and one fresh reviewer's pass over the changed passages (docs/TOPIC-8-3-CLAIM-LEDGER.md), under
// the same standing rule. Against a6134d21 only the 8.3 entry changed.
// 2026-12-31: moved for 8.4, "Who Gets the Land?", after three independent review passes and one
// targeted fourth, which was clean (docs/TOPIC-8-4-CLAIM-LEDGER.md, "Review findings"); approved
// under Jeff's standing rule of 2026-10-12. Against 5411c372 only the 8.4 entry changed.
// 2026-12-31, later: moved after ChatGPT's outside review of 8.4 (27 findings: 24 confirmed, three
// met with safer wording) and one fresh reviewer's pass over the changed passages (8 small findings,
// all fixed; docs/TOPIC-8-4-CLAIM-LEDGER.md); approved under Jeff's standing rule of 2026-10-12.
// Against 97b92029 only the 8.4 entry changed.
// 2026-12-31: moved for 8.5, "Who Gets Asked?", after three independent review passes and one
// targeted fourth history pass (docs/TOPIC-8-5-CLAIM-LEDGER.md, "Review findings"); approved under
// Jeff's standing rule of 2026-10-12, the loop stopping at its safety valve. Against f3307fdb only
// the 8.5 entry changed.
// 2027-01-01: moved after ChatGPT's outside review of 8.5 (28 findings, all leading to a change, two
// in part) and one fresh reviewer's pass over the changed passages (5 findings, all fixed;
// docs/TOPIC-8-5-CLAIM-LEDGER.md); approved under Jeff's standing rule of 2026-10-12. Against
// 75545a8b only the 8.5 entry changed.
// 2027-01-01, later: moved for 8.6, "Who Holds the Keys?", after three independent review passes and
// one targeted fourth history pass (docs/TOPIC-8-6-CLAIM-LEDGER.md, "Review findings"); approved under
// Jeff's standing rule of 2026-10-12, the loop stopping at its safety valve. Against 20d701e1 only the
// 8.6 entry changed.
// 2027-01-01, later: moved for 8.7, "One Date, Three Answers", after three independent review passes
// and one targeted fourth history pass (docs/TOPIC-8-7-CLAIM-LEDGER.md, "Review findings"); approved
// under Jeff's standing rule of 2026-10-12, the loop stopping at its safety valve. Against 20d701e1
// only the 8.7 entry changed.
// 2027-01-01, merge: 8.6 and 8.7 were built on separate branches from the same 8.5 commit. This is the
// fingerprint of the file holding both approved readings; neither entry's wording changed in the merge.
const APPROVED_UNIT8_REWRITE_BLOB = '26cd34bc981eb1b5574ae9566af8af3ca632618a';
const unit8SourcePath = path.join(ROOT, 'scripts', 'lib', 'reading-content', 'unit-8.js');
const approvedUnit8Rewrite = !fromDisk && fs.existsSync(unit8SourcePath)
  && gitBlobSha(fs.readFileSync(unit8SourcePath, 'utf8')) === APPROVED_UNIT8_REWRITE_BLOB;
const R = '\x1b[31m', G = '\x1b[32m', Y = '\x1b[33m', W = '\x1b[1m', D = '\x1b[2m', X = '\x1b[0m';

let baseline = null;
if (!fromDisk) {
  if (!fs.existsSync(FIXTURE)) {
    console.error('No baseline fixture. Run with --from-disk while the originals are still present.');
    process.exit(1);
  }
  baseline = JSON.parse(fs.readFileSync(FIXTURE, 'utf8'));
}

/**
 * Changes made deliberately after the migration, each pinned to the exact value
 * it produces.
 *
 * The fixture is the historical record of what the hand-authored pages said, and
 * it stays that way: editing it to match a new decision would erase the evidence
 * the check exists to hold. Divergences are declared here instead, with the
 * value they must produce, so this list can only ever accept the specific edit
 * it describes. Any other change to the same field still fails.
 */
/**
 * Every Unit 8 reading named its AP learning objective by letter, "AP LO C asks
 * you to compare", and a student has no way to know what that letter means. The
 * letter is a CED index, not something the exam ever asks for. Each one now says
 * what the objective actually asks, so the sentence teaches on its own.
 */
const LO_LETTERS_REMOVED = 'the AP learning objective letters were replaced with what each objective actually says, 2026-09-08. "LO J" told a student nothing; the letter is a CED index and never appears on the exam.';

/**
 * Topic 2.6's own Key Concept (KC-3.1.IV) names crop diffusion, bananas in
 * Africa, new rice varieties in East Asia, citrus in the Mediterranean, as
 * an environmental consequence of connectivity, alongside the plague. The
 * reading, the learning targets, and Checkpoint 2 covered only the plague.
 * Jeff's 2026-09-11 build brief flagged the gap; this folds crop diffusion
 * into the existing sections and questions rather than adding new ones, so
 * the reading keeps its four sections and three check questions.
 */
const CROP_DIFFUSION_2_6 = 'Topic 2.6\'s reading, targets, and Checkpoint 2 covered only the plague; its own Key Concept also names crop diffusion (bananas in Africa, new rice varieties in East Asia, citrus in the Mediterranean) as an environmental consequence of connectivity, added 2026-09-11.';

const CHINGGIS_NAMING = 'Coursewide naming standard changed the legacy English spelling to “Chinggis Khan” on 2026-09-21.';

const INTENTIONAL = [
  { field: 'sections[].paragraphs[].text', contains: 'grandson of Chinggis Khan', why: CHINGGIS_NAMING },
  { field: 'sections[].blocks[].text', contains: 'grandson of Chinggis Khan', why: CHINGGIS_NAMING },

  { field: 'footerNote',
    after: 'Organize your thinking here, submit your final work in Canvas.',
    why: 'the Google Form was retired 2026-08-07; 28 readings still pointed students at it. This is the wording the other 30 already used.' },
  { field: 'support[].body', contains: 'submit it in Canvas',
    why: 'same retirement, in the support card of 5.9, 5.10 and 6.1' },
  { field: 'header.badge', after: 'Module 02',
    why: 'the First & 10 is module 02 in the ten-module standard. Three readings badged themselves "First & 10"; 1.1, 2.1, 3.1, 3.2 and 8.9 carried "Module 01", which is the Map module number; and 2.3 through 2.7 counted 03 to 07, numbering by topic position in the unit rather than by module position in the lesson.' },
  { field: 'header.name', after: 'First & 10 Reading',
    why: 'those three put the topic title here instead; 55 others use the module name' },
  { field: 'support[].heading', after: 'Before You Read',
    why: 'those three said "What to do"; 55 others say Before You Read' },
  { field: 'support[].heading', after: 'Reading Target',
    why: 'those three said "Why it matters"; 55 others say Reading Target' },
  { field: 'header.subtitle',
    after: 'Topic 5.9, Society and the Industrial Age | AP World History',
    why: 'same retirement again, in the header of 5.9. These three were the last student-facing text in the course still telling students to build a Google Form response, three weeks after the form was removed. The other 55 already carry the topic title here.' },
  { field: 'header.subtitle',
    after: 'Topic 5.10, Continuity and Change in the Industrial Age | AP World History',
    why: 'same retirement, in the header of 5.10' },
  { field: 'header.subtitle',
    after: 'Topic 6.1, Rationales for Imperialism | AP World History: Modern',
    why: 'same retirement, in the header of 6.1' },

  { field: "support[].body",
    after: "Track two things as you read: (1) how each superpower used alliances, arms, and proxy forces to maintain influence, and (2) where their methods were similar and where they differed. The learning objective asks you to compare, not just describe, so focus on the structural patterns that appear across Korea, Angola, and Nicaragua.",
    why: LO_LETTERS_REMOVED },
  { field: "takeaway",
    after: "The Cold War produced three interconnected effects: new military alliances (NATO and the Warsaw Pact) that extended superpower influence across the globe; nuclear proliferation and MAD that deterred direct conflict while redirecting competition into proxy methods; and proxy wars in Korea, Angola, and Nicaragua where local forces fought Cold War battles with superpower arms, funding, and backing. Both the United States and Soviet Union used the same structural tools, alliances, arms, advisors, local clients, but differed in how they framed their involvement and how directly they intervened. Comparing these methods, not just cataloguing them, is what the learning objective requires.",
    why: LO_LETTERS_REMOVED },
  { field: "support[].body",
    after: "This topic has two distinct learning objectives: one covers China, the causes and consequences of the communist seizure of power, and the other covers movements to redistribute economic resources across Africa, Asia, and Latin America. Track both as you read. For China, trace the two causes the CED specifies: internal tension AND Japanese aggression. For the redistribution cases, note what drove each movement and what effect it produced.",
    why: LO_LETTERS_REMOVED },
  { field: "sections[].label",
    after: "Causation, KC-6.2.I.i, communism in China",
    why: LO_LETTERS_REMOVED },
  { field: "sections[].label",
    after: "Causation, KC-6.3.I.A.ii, communism in China",
    why: LO_LETTERS_REMOVED },
  { field: "sections[].label",
    after: "Causation / Comparison, KC-6.2.II.D.i, redistribution movements",
    why: LO_LETTERS_REMOVED },
  { field: "sections[].callout.body",
    after: "These four cases cover revolutionary (Vietnam), military-junta (Ethiopia), democratic-electoral (Kerala/India), and monarchical top-down (Iran) paths to redistribution. The causes differ; so do the effects. The learning objective asks you to explain causes AND effects. Use the cases comparatively: identify where causes overlapped (colonial inequality, rural land hunger) and where effects diverged (independence vs. civil war vs. democratic reform vs. revolution against the reformer).",
    why: LO_LETTERS_REMOVED },
  { field: "takeaway",
    after: "Two learning objectives, one topic. China: it turned communist because of internal tension (warlordism, KMT failure, land inequality) AND Japanese aggression, both causes are required. The Great Leap Forward shows what communist state control of the economy looks like at catastrophic scale: collectivization, backyard steel furnaces, inflated production reporting, grain extraction based on fake numbers, and a famine that killed tens of millions. Redistribution: movements in Vietnam (revolutionary), Ethiopia (military junta), Kerala/India (democratic election), and Iran (monarchical decree) show four different causes and four different effects, use the comparison to show the range, not just to list the cases.",
    why: LO_LETTERS_REMOVED },
  { field: "support[].body",
    after: "Track three threads as you read: (1) the strategies nationalist leaders used, what made them effective in their specific colonial context; (2) what conditions pushed a colony toward negotiated independence vs. armed struggle; (3) how inherited colonial boundaries produced conflicts that outlasted colonial rule. The learning objective asks you to compare these processes, so focus on what made paths similar and different, not just on memorizing case names.",
    why: LO_LETTERS_REMOVED },
  { field: "sections[].callout.body",
    after: "All four CED examples involve nationalist leaders seeking independence, but their strategies differ significantly. The INC and CPP used nonviolent mass mobilization; Ho Chi Minh used armed resistance; Nasser used state power and economic nationalization. The learning objective asks you to compare processes, so the comparison question is not just who succeeded, but why each chose the strategy they did, and what conditions made each strategy work (or fail to work) in its specific context.",
    why: LO_LETTERS_REMOVED },
  { field: "takeaway",
    after: "Three things to carry forward from this reading. First, nationalist leaders used different strategies, nonviolent mass mobilization (Gandhi, Nkrumah), armed resistance (Ho Chi Minh), state power and economic nationalism (Nasser), each calibrated to its specific colonial context. Second, the key comparison the learning objective asks for: negotiated independence happened where the colonial power calculated withdrawal was less costly than occupation; armed struggle happened where the stakes were too high to negotiate, especially settler presence, metropole politics, and Cold War framing. Third, inherited imperial boundaries were the fault lines of postcolonial conflict: Partition, Québec, Biafra, three very different cases, one structural cause: colonizers drew borders for themselves, and the people who lived inside them were left with those borders when empire ended.",
    why: LO_LETTERS_REMOVED },
  { field: "support[].body",
    after: "Track two threads as you read: (1) the political thread, how colonial withdrawal produced new states, and why those new states' boundaries generated conflict and displacement; and (2) the economic thread, what changed (who controls the economy) and what continued (migration ties, trade dependencies) after formal independence. Both of this topic's learning objectives are active here, one on the political changes that led to territorial, demographic, and nationalist developments, the other on the economic changes and continuities that followed decolonization. You need both threads to answer the checkpoint questions.",
    why: LO_LETTERS_REMOVED },
  { field: "sections[].callout.body",
    after: "The learning objective asks for both economic changes AND continuities. What changed: who controls the economy. Newly independent governments nationalized key industries and directed economic development, replacing colonial firms with state-owned enterprises and ending the automatic preference for metropolitan interests. What continued: migration corridors and trade dependencies. Former colonial subjects moved to the metropole's cities, sending remittances home; trade patterns often still ran through the former colonizer. Economic independence was harder to achieve than political independence, the structures of the colonial economy persisted even after the colonial flag came down.",
    why: LO_LETTERS_REMOVED },
  { field: "sections[].callout.body",
    after: "The mechanism matters for AP credit. \"The U.S. had a strong military\" is a fact. \"U.S. technological development, specifically SDI and the shift toward microelectronics, created pressure the Soviet economy could not match because Soviet industrial capacity was strongest in heavy manufacturing and weakest in computing, so the arms race moved into terrain where the Soviets were structurally outmatched\" is a causal explanation. The learning objective asks you to explain the causes of the end of the Cold War, which means explaining mechanisms, not just listing events.",
    why: LO_LETTERS_REMOVED },
  { field: "sections[].callout.body",
    after: "The Soviet economic crisis was not new in 1985, the structural problems had been building since at least the 1970s. What changed was Gorbachev's decision to respond with reform rather than repression. CCOT for the end of the Cold War: the continuity was chronic economic weakness; the change was glasnost releasing the public discontent that weakness had been generating for decades. The 1989 revolutions and the 1991 dissolution were not sudden, they were the accumulated result of structural weakness intersecting with a reform response that released pressures the system could not absorb.",
    why: LO_LETTERS_REMOVED },
  { field: "support[].body",
    after: "The learning objective asks you to evaluate the extent to which Cold War effects were similar across hemispheres. This means you need two things: a catalog of effects across both hemispheres (what the Hemispheric Effects Matrix will give you), and a degree claim (were effects largely similar, largely different, or mixed ?). As you read, track which hemisphere each effect falls in, and start forming a hypothesis about the dominant pattern.",
    why: LO_LETTERS_REMOVED },
  { field: "vocab[]",
    after: "Hemispheric Comparison",
    why: LO_LETTERS_REMOVED },
  { field: "sections[].callout.body",
    after: "The four effect categories (KC-6.2.IV.C) are your analytical framework for the learning objective. Before you can evaluate the \"extent\" of similarity, you need to populate the matrix with specific evidence in each category for each hemisphere. A pattern that holds across all four categories points toward \"largely similar.\" A pattern that diverges sharply in two or more categories points toward \"mixed\" or \"largely different.\" Your thesis will name which pattern dominates your evidence.",
    why: LO_LETTERS_REMOVED },
  { field: "takeaway",
    after: "The Cold War shaped every corner of the world, but not always in the same way. KC-6.2.IV.C's four categories (economic, political, social, cultural) give you the framework. The learning objective asks you to evaluate how much overlap there was. Your thesis needs a degree claim: \"to a great extent,\" \"to a moderate extent,\" or \"to a limited extent.\" The matrix builds your evidence. The thesis commits to your interpretation of it.",
    why: LO_LETTERS_REMOVED },

  /**
   * Topic 2.6's own Key Concept (KC-3.1.IV) names crop diffusion, bananas in
   * Africa, new rice varieties in East Asia, citrus in the Mediterranean, as
   * an environmental consequence of connectivity, alongside the plague. The
   * reading, the learning targets, and Checkpoint 2 covered only the plague.
   * Jeff's 2026-09-11 build brief flagged the gap; this folds crop diffusion
   * into the existing sections and questions rather than adding new ones, so
   * the reading keeps its four sections and three check questions.
   */
  { field: "band.deck",
    after: "Trade routes carried disease as efficiently as they carried goods, and just as easily carried crops and farming knowledge the other way. In the mid-14th century, the bubonic plague traveled along the trade networks of Afro-Eurasia and killed tens of millions of people, while those same networks spread bananas, new rice varieties, and citrus to farmers who had never grown them before. Connectivity's consequences ran in more than one direction.",
    why: CROP_DIFFUSION_2_6 },
  { field: "support[].body",
    after: "By the end, you should be able to explain how trade routes enabled the Black Death's spread, describe its demographic and social consequences, explain how those same networks diffused crops such as bananas, new rice varieties, and citrus, and evaluate whether trade networks brought both prosperity and catastrophe.",
    why: CROP_DIFFUSION_2_6 },
  { field: "vocab[]",
    after: "Crop Diffusion",
    why: CROP_DIFFUSION_2_6 },
  { field: "sections[].heading",
    after: "Social, Institutional, and Ecological Consequences",
    why: CROP_DIFFUSION_2_6 },
  { field: "sections[].paragraphs[].text",
    after: "The Church, which had no explanation for the disaster and no power to stop it, suffered severe damage to its authority, and some survivors began to question institutional religion when priests and bishops died alongside peasants and prayers offered no protection. Connectivity's consequences were not only catastrophic: the same trade networks also carried crops the other way, bananas continuing to spread into East Africa, new rice varieties reaching East Asia, and citrus becoming established around the Mediterranean, proof that a trade network moves more than one kind of cargo.",
    why: CROP_DIFFUSION_2_6 },
  { field: "sections[].blocks[].text",
    after: "The Church, which had no explanation for the disaster and no power to stop it, suffered severe damage to its authority, and some survivors began to question institutional religion when priests and bishops died alongside peasants and prayers offered no protection. Connectivity's consequences were not only catastrophic: the same trade networks also carried crops the other way, bananas continuing to spread into East Africa, new rice varieties reaching East Asia, and citrus becoming established around the Mediterranean, proof that a trade network moves more than one kind of cargo.",
    why: CROP_DIFFUSION_2_6 },
  { field: "takeaway",
    after: "The Black Death originated in Central Asian rodent populations and traveled along Mongol trade routes westward. It killed 30–60% of Europe's population, causing demographic collapse, labor shortages that weakened serfdom, and damage to Church authority. The same networks also diffused crops, bananas into East Africa, new rice varieties into East Asia, citrus around the Mediterranean, proof that connectivity's consequences were not only catastrophic. The central AP lesson: the same networks that carried silk and spices also carried plague and produce, connectivity creates both prosperity and vulnerability, and the two cannot be separated.",
    why: CROP_DIFFUSION_2_6 },
  { field: "check.questions[].text",
    after: "Explain two consequences of Afro-Eurasian connectivity in this period, one related to the spread of disease and one related to the diffusion of crops or agricultural practices. Use specific evidence for each.",
    why: CROP_DIFFUSION_2_6 },
  { field: "check.questions[].placeholder",
    after: "One consequence, the spread of disease, was... A second consequence, the diffusion of crops, was...",
    why: CROP_DIFFUSION_2_6 }
];

/** Parse one diff line back into field, before, after. */
function parseDiff(d) {
  const m = d.match(/^(.+?):\n\s+before: ([\s\S]*)\n\s+after:  ([\s\S]*)$/);
  if (!m) return null;
  const val = (raw) => { try { return JSON.parse(raw); } catch (_) { return raw; } };
  return { field: m[1].replace(/\[\d+\]/g, '[]'), before: val(m[2]), after: val(m[3]) };
}

function intentional(d) {
  const p = parseDiff(d);
  if (!p) return null;
  return INTENTIONAL.find(rule => rule.field === p.field
    && (rule.after !== undefined
      ? p.after === rule.after
      : String(p.after).includes(rule.contains))) || null;
}

let failed = 0, checked = 0;
const accepted = new Set();
const failures = [];
console.log(`\n${W}Unit readings, content preserved${X} ${D}(${fromDisk ? 'baseline: files on disk' : 'baseline: committed fixture'})${X}\n`);

// A combined lesson (scripts/lib/combined-lessons.js) is new writing: there is
// no hand-authored original to preserve, so this check has nothing to compare
// it with. It is named here rather than skipped in silence. Its review is the
// independent reviewer loop, and its CED coverage is ced-source.test.js.
const { combinedLesson } = require('../lib/combined-lessons');
const newCombined = [];

for (const topic of allTopics()) {
  const rel = `${topic.unitDir}/${topic.sourceFile}`;
  if (combinedLesson(topic.topicKey)) { newCombined.push(`${topic.topicKey} (${combinedLesson(topic.topicKey).label})`); continue; }
  let before;
  if (fromDisk) {
    const p = path.join(ROOT, rel);
    if (!fs.existsSync(p)) { console.log(`  ${R}✗${X} ${topic.topicKey}  missing ${rel}`); failed++; continue; }
    before = extractReading(fs.readFileSync(p, 'utf8'));
  } else {
    const rec = baseline.topics[topic.topicKey];
    if (!rec) { console.log(`  ${R}✗${X} ${topic.topicKey}  no recorded baseline`); failed++; continue; }
    before = rec.extraction;
  }

  const all = diffReadings(before, extractReading(build(topic)));
  checked++;
  if (approvedUnit2Rewrite && /^2\.[1-7]$/.test(topic.topicKey)) {
    if (all.length) accepted.add('Unit 2 First & 10 reference-standard rewrite approved 2026-09-17; guarded by the exact canonical source Git blob hash.');
    continue;
  }
  if (approvedUnit3Rewrite && /^3\.[1-4]$/.test(topic.topicKey)) {
    if (all.length) accepted.add('Unit 3 First & 10 Fall 2026 CED realignment approved 2026-09-17; guarded by the exact authored source Git blob hash.');
    continue;
  }
  if (approvedUnit4Rewrite && /^4\.[1-8]$/.test(topic.topicKey)) {
    if (all.length) accepted.add('Unit 4 First & 10 Fall 2026 CED realignment approved 2026-09-17; guarded by the exact authored source Git blob hash.');
    continue;
  }
  if (approvedUnit5Rewrite && /^5\.([1-9]|10)$/.test(topic.topicKey)) {
    if (all.length) accepted.add('Topics 5.1 (2026-10-20), 5.2 (2026-10-21), 5.3 and 5.4 (2026-10-22), 5.5 (2026-10-23), 5.6 (2026-10-24), 5.7 (2026-10-29), 5.8 (2026-11-01), 5.9 (2026-11-08) and 5.10 (2026-11-17, after its third review pass) First & 10 story-first rewrites approved under the standing rule; guarded by the exact authored Unit 5 source Git blob hash.');
    continue;
  }
  if (approvedUnit6Rewrite && topic.topicKey === '6.1') {
    if (all.length) accepted.add('Topic 6.1 (2026-12-08, after three review passes) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 6 source Git blob hash.');
    continue;
  }
  if (approvedUnit7Rewrite && topic.topicKey === '7.1') {
    if (all.length) accepted.add('Topic 7.1 (2026-12-17, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 7 source Git blob hash.');
    continue;
  }
  if (approvedUnit7Rewrite && topic.topicKey === '7.2') {
    if (all.length) accepted.add('Topic 7.2 (2026-12-17, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 7 source Git blob hash.');
    continue;
  }
  if (approvedUnit7Rewrite && topic.topicKey === '7.3') {
    if (all.length) accepted.add('Topic 7.3 (2026-12-17, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 7 source Git blob hash.');
    continue;
  }
  if (approvedUnit7Rewrite && topic.topicKey === '7.4') {
    if (all.length) accepted.add('Topic 7.4 (2026-12-27, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 7 source Git blob hash.');
    continue;
  }
  if (approvedUnit7Rewrite && topic.topicKey === '7.5') {
    if (all.length) accepted.add('Topic 7.5 (2026-12-28, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 7 source Git blob hash.');
    continue;
  }
  if (approvedUnit7Rewrite && topic.topicKey === '7.8') {
    if (all.length) accepted.add('Topic 7.8 (2026-12-28, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 7 source Git blob hash.');
    continue;
  }
  if (approvedUnit7Rewrite && topic.topicKey === '7.9') {
    if (all.length) accepted.add('Topic 7.9 (2026-12-29, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 7 source Git blob hash.');
    continue;
  }
  if (approvedUnit8Rewrite && topic.topicKey === '8.1') {
    if (all.length) accepted.add('Topic 8.1 (2026-12-29, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 8 source Git blob hash.');
    continue;
  }
  if (approvedUnit8Rewrite && topic.topicKey === '8.2') {
    if (all.length) accepted.add('Topic 8.2 (2026-12-30, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 8 source Git blob hash.');
    continue;
  }
  if (approvedUnit8Rewrite && topic.topicKey === '8.3') {
    if (all.length) accepted.add('Topic 8.3 (2026-12-30, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 8 source Git blob hash.');
    continue;
  }
  if (approvedUnit8Rewrite && topic.topicKey === '8.4') {
    if (all.length) accepted.add('Topic 8.4 (2026-12-31, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 8 source Git blob hash.');
    continue;
  }
  if (approvedUnit8Rewrite && topic.topicKey === '8.5') {
    if (all.length) accepted.add('Topic 8.5 (2026-12-31, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 8 source Git blob hash.');
    continue;
  }
  if (approvedUnit8Rewrite && topic.topicKey === '8.6') {
    if (all.length) accepted.add('Topic 8.6 (2027-01-01, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 8 source Git blob hash.');
    continue;
  }
  if (approvedUnit8Rewrite && topic.topicKey === '8.7') {
    if (all.length) accepted.add('Topic 8.7 (2027-01-01, after three review passes and a targeted fourth) First & 10 story-first rewrite approved under the standing rule; guarded by the exact authored Unit 8 source Git blob hash.');
    continue;
  }
  const diffs = [];
  for (const d of all) {
    const rule = intentional(d);
    if (rule) accepted.add(rule.why); else diffs.push(d);
  }
  if (diffs.length === 0) continue;
  failed++;
  failures.push({ key: topic.topicKey, rel, diffs });
}

for (const f of failures) {
  console.log(`  ${R}✗${X} ${W}${f.key}${X}  ${f.diffs.length} difference(s)  ${D}${f.rel}${X}`);
  for (const d of f.diffs.slice(0, 6)) console.log(`      ${Y}${d}${X}`);
  if (f.diffs.length > 6) console.log(`      ${D}...and ${f.diffs.length - 6} more${X}`);
}

console.log(`\n${'─'.repeat(60)}`);
for (const c of newCombined) console.log(`${Y}Not compared:${X} ${D}combined lesson ${c} is new writing with no original; ced-source.test.js and the reviewer loop cover it.${X}`);
if (accepted.size) {
  console.log(`${Y}Deliberate changes since the originals:${X}`);
  for (const why of accepted) console.log(`  ${D}${why}${X}`);
  console.log('');
}
if (failed) {
  console.log(`${R}${W}${failed} of ${checked} readings differ.${X}  ${G}${checked - failures.length} identical.${X}`);
  process.exit(1);
}
console.log(`${G}${W}${checked} readings match the hand-authored originals, allowing for the declared changes above.${X}`);
