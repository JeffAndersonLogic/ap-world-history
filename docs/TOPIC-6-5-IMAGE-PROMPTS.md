# Topic 6.5 Image Prompts: AI Historical Reconstructions for the Deck

**Written 2026-12-13** in the 6.5 build. No AI picture was made: there was no image key
(`GEMINI_API_KEY`) in the build container, so per the build-topic skill (Phase 6) the prompts are saved
here and the deck uses real objects only. A real object outranks an AI scene wherever one exists, and
this deck has three: the Dock 1 photograph of the Buenos Aires port (about 1900), Edward Duncan's 1843
print of the Nemesis at Anson's Bay, and Charles Trotin's 1869 Suez Canal medal.

Rules these pictures live under (`docs/PRESENTATION-AUTHORING.md`, "AI-generated images"): on a slide
each carries exactly `Historical Reconstruction - AI Generated`; **never in the Evidence Lab** and never
called evidence; a picture that fails a "check before use" item is made again or dropped. No opium
smoking, no violence against people, no punishment is pictured.

## Shared style line (already in each prompt)

Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary
realism, no text, no captions, no watermark, no logos.

## 1. The opium auction, Calcutta, 1830s (slide 8, Tea, Silver and Opium)

**Prompt.** A large colonial auction hall in Calcutta in the 1830s: British and Indian merchants in
period dress (frock coats; white cotton jamas and turbans) bidding from benches; wooden opium chests,
plain mango-wood boxes about the size of a small trunk, stacked along one wall with painted lot
numbers; an auctioneer at a raised desk; tall windows with wooden shutters, ceiling punkah fans of
cloth on wooden frames. Shared style line.

**Check before use.** No modern lettering; chests are plain wooden boxes, not barrels or crates with
company logos; no one smoking; punkah fans, not electric fans; no women in the hall unless clearly
spectators.

## 2. Lighters in the river, Buenos Aires, about 1880 (slide 13, the port)

**Prompt.** The wide, shallow, brown Río de la Plata at Buenos Aires about 1880: tall-masted
sailing ships and a few steamships anchored far out on the horizon; in the foreground, small sailing
lighters and high-wheeled horse carts driven into knee-deep water, men unloading bales and hides
between them; the low city skyline behind with church domes. Shared style line.

**Check before use.** The carts are high two-wheeled carts with horses in the water; no modern
docks, cranes or concrete quays (those came in 1889 to 1897); muddy brown water, not blue.

## 3. The export house, Alexandria, 1870s (slide 15, cotton)

**Prompt.** A cotton export warehouse in Alexandria in the 1870s: pressed bales of white cotton
wrapped in sacking and bound with iron hoops, stacked high; Egyptian porters carrying bales on their
backs; a European clerk in a light suit and fez at a standing desk with a ledger; arched stone
doorway opening onto a harbor with steamships and sailing ships. Shared style line.

**Check before use.** No Arabic or European lettering on the bales; no machinery later than the
1870s; the clerk is one figure, not the center of the scene.

## 4. Palm oil casks, Opobo, 1880s (slide 17, palm oil)

**Prompt.** A river landing in the Niger Delta in the 1880s: large wooden casks (puncheons) of palm
oil rolled down to the water; long dugout trading canoes with many paddlers; a British trading hulk
(an old dismasted sailing ship with a roof built over its deck) moored in the river; mangroves and
oil palms along the banks; African traders in wrappers and hats overseeing the loading. Shared style
line.

**Check before use.** Mangroves and oil palms only (no baobabs, no coconut-lined beach); the hulk is
roofed and dismasted; no chains, no one in distress; Jaja himself is not pictured (no verified
likeness is being imitated).

## 5. Lin Zexu's destruction of the opium, Humen, June 1839 (slide 9, the First Opium War)

**Added 2026-12-13**, when Jeff asked for five photorealistic cinematic reconstructions. Checked
against the accounts of the destruction: from 3 June 1839, for about 23 days, some 500 workers
soaked the seized opium in salt water in pits dug by the shore, broke it down with lime, and let it
out to sea at low tide. It was not burned, although Chinese tradition calls it "the burning of opium
at Humen", so the picture has no fire.

**Prompt.** On the shore at Humen, near the mouth of the Pearl River in southern China, June 1839:
long rectangular pits lined with stone and timber dug beside the sea, filled with murky brown water;
Chinese laborers in loose pale cotton tunics and trousers, with shaved foreheads and long braided
queues down their backs, some in wide conical straw hats, break open plain wooden chests and drop
dark brown balls into the pits, stir the brown sludge with long wooden rakes, and tip baskets of
white lime and salt into the water; a sluice channel runs from the pits to the sea; Qing officials in
long dark blue robes with embroidered square badges on the chest and conical summer hats with a red
tassel and a small finial stand watching under a bamboo and matting shelter; green hills and a low
stone fort across the wide river mouth; hazy summer light. No fire, no flames, no smoke, no one
smoking, no weapons, no Europeans. Shared style line.

**Check before use.** No fire or smoke; every Chinese man with the Qing queue (shaved forehead, long
braid); officials in Qing robes and hats, not Ming or modern dress; no Western ships in the pits'
foreground; no readable writing.

## Where the five go, and the layout each slide needs

Placing a picture means changing four slide layouts to ones that take a full-screen scene. The
content stays the same:

| Picture | Slide | Layout change |
|---|---|---|
| 1. Calcutta opium auction | 8, opium | `exchange-flow` to `cine-lower`, four beats: Britain buys tea with silver; the Company sells opium at auction in Calcutta; private merchants smuggle it into China; so silver flows out of China |
| 5. Humen, 1839 | 9, linwar | `story-steps` to `cine-chain`, same steps, links "then, then, so" |
| 2. Buenos Aires lighters | 13, buenosaires | `timeline` to `cine-lower`, the four dated events as beats, with the Dock 1 photograph as the inset ("what the loans built") |
| 3. Alexandria export house | 15, cotton | `split-matrix` to `cine-banner`, India and Egypt as left and right, same four rows |
| 4. Opobo palm oil landing | 17, palmoil | `cause-chain` to `cine-chain`, same steps and links |

The retelling slide (19, `cine-matrix`) can then carry four of them as row pictures: Humen for China,
the lighters for Argentina, Alexandria for Egypt, Opobo for palm oil.

## What happened on 2026-12-13

Canva's image generator made picture 1 (the Calcutta auction; Canva media `MAHdnqwa17Q`), then
refused the rest: first a credit cooldown, then "the design generation quota was exceeded", so the
picture could not even be placed on a page and exported at full size. The Hugging Face connector does
not allow running image models, and Jeff declined adding a Gemini key. The deck is unchanged, with
its three real objects. When Canva's allowance resets, run the five prompts in order, place each
full-bleed on a 16:9 page, export a 1920x1080 JPG to `assets/images/topics/6-5/`, check each against
its list at full size, then make the layout changes in the table above.
