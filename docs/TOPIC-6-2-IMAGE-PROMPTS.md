# Topic 6.2 Image Prompts: AI Historical Reconstructions for the Deck

**Written 2026-12-11 at Jeff's request** ("beautiful photorealistic historical cinematic
recreations that are historically accurate. Use the images from Unit 4 as a reference"), from the
story (`docs/TOPIC-6-2-STORY-DRAFT.md`) and the claim ledger. One prompt per story beat that has
no real historical picture in the repository. The beats that already carry a real object keep it:
the Berlin engraving (slides 3, 11, 18), the Dutch East India Company yard (slide 7, now pinned in
the corner of the proclamation scene) and the 1894 Japanese print (slide 10). A real object
outranks an AI scene.

**How they were made.** No generator key is set in the build container, so the pictures were made
with the Canva connector: generate the image, place it full-bleed on a 16:9 page, export that page
as a 1920x1080 JPG. Unit 4's reconstructions (`assets/images/topics/4-1/`, `4-4/`) are the
reference for the look: wide cinematic photographs, natural light, many people doing period work,
no text in the picture.

Rules these pictures live under (`docs/PRESENTATION-AUTHORING.md`, "AI-generated images"):

- On a slide each one carries exactly `Historical Reconstruction - AI Generated` (the renderer adds
  it from `ai: true`).
- **Never in the Evidence Lab**, and never called evidence anywhere, slide notes included.
- A picture that fails a "check before use" item is regenerated or dropped, not captioned around.

No generator can promise accuracy. The prompts name the period details and the common errors to
exclude; the check after generation is what makes a picture usable. Each picture's check result
is recorded under its prompt.

## Shared style line (already in each prompt)

Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light,
documentary realism, no text, no captions, no watermark, no logos.

---

## 1. Road 1: the Queen's proclamation read at Allahabad, 1 November 1858 (slide 7)

**What it teaches:** the same land gets a new ruler; the Company's India becomes the Crown's.

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. Allahabad, northern India, 1 November 1858. Outside the walls of a large red sandstone Mughal fort, a British official in a dark frock coat stands on a raised wooden platform draped with red cloth and reads aloud from a large unrolled paper proclamation. Behind him stand British officers in scarlet tunics and Indian soldiers in red coats and white trousers with turbans, in neat ranks, holding muzzle-loading rifles upright. A large crowd of Indian townspeople in white cotton dhotis, kurtas, shawls and turbans listens, some seated on the ground. A Union flag of the 1800s flies from a pole. Late morning haze, dust in the air, neem trees. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: modern buildings, cars, microphones, khaki uniforms, pith helmets, the modern Indian flag, the Taj Mahal, anyone kneeling in chains, readable writing.

**Check before use:** red coats, not khaki (khaki became general later); a Mughal fort, not the
Taj Mahal; the 1801 Union flag; muzzle-loaders, no machine guns; no readable text. The caption
says the scene evokes the reading of the proclamation; it does not record what that day looked
like.

## 2. Road 1: the Belgian Chamber votes on the Congo, August 1908 (slide 8)

**What it teaches:** a king's colony becomes a country's, by a vote in a parliament where nobody
from the Congo sits.

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. Brussels, August 1908. The semicircular debating chamber of the Belgian Chamber of Representatives: tiers of dark wooden benches and desks, a high gilded and coffered ceiling, tall windows with heavy curtains, a raised presidential tribune. About eighty men, all white Europeans in dark frock coats, waistcoats and stiff white collars, many with beards and moustaches, sit and stand at their benches; one deputy stands and speaks with a raised hand while others lean forward or raise hands to vote; clerks write at a table below the tribune; electric bulbs and daylight together. Serious, tense mood. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: women deputies, modern suits or ties, microphones, screens, flags of the European Union, anyone from Africa in the chamber, readable writing.

**Check before use:** all-male, all-European chamber (true in 1908: Belgian women could not sit
in the Chamber until after 1920, and no Congolese person sat in it); period dress; no microphones.
It is a generic chamber, not a portrait of the real room.

## 3. Road 2: Japanese troops land on Taiwan, May 1895 (slide 9)

**What it teaches:** a new power moves into Asia; Taiwan changes hands by treaty after a war, then
has to be taken on the ground.

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. The northeast coast of Taiwan near Keelung, late May 1895. Japanese soldiers of the Meiji army in dark blue wool uniforms with white summer cap covers, white leggings and leather packs, carrying single-shot bolt-action rifles with bayonets, wade ashore from wooden rowing boats onto a rocky beach in light rain. Offshore, gray steam warships with tall funnels and two masts lie at anchor, coal smoke trailing. Steep green hills covered in subtropical forest and mist rise behind the beach; a few local fishing boats are pulled up on the sand. Officers with swords direct the landing. Wet, gray, uneasy mood. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: khaki uniforms, steel helmets, machine guns, tanks, aircraft, the Japanese naval ensign drawn wrong, rising-sun flags on every surface, samurai armor, katanas held by every soldier, modern ports.

**Check before use:** dark blue Meiji uniforms with white cap covers (khaki came after 1904);
steam warships, no aircraft; no samurai armor; rain-soaked northeast coast. The landing at Aodi,
near Keelung, began on 29 May 1895; the caption says "evokes", not "shows".

## 4. Road 3: a French column moves inland from Senegal, 1890s (slide 12)

**What it teaches:** warfare turned claims made in Europe into control on the ground.

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. The upper Niger valley in West Africa, dry season, about 1890. A French colonial column marches along a dusty red track through open dry savanna of tall golden grass with scattered low thorny acacia trees and round-crowned shea trees. In the foreground march Black West African soldiers, the tirailleurs sénégalais, recruited from the Senegal and Niger valleys: dark-skinned African men in dark blue jackets, wide red sashes, white trousers and red chechia caps, carrying single-shot rifles on their shoulders. Behind them a few white French officers in white tropical uniforms and white sun helmets on horseback, Black African porters carrying loads on their heads, and mules pulling a small mountain gun. Beside the track the broad brown Niger river with two long wooden dugout canoes (pirogues) poled by African boatmen. No baobab trees, no palm trees, no steamboat. Harsh low sun, red dust. No text, no captions, no watermark, no logos, no readable lettering.
>
> (The prompt as finally used, after review pass 4. The first version asked for baobabs and a stern-wheel steamer; see the check results.)
>
> Exclude: jungle rainforest, camels, tanks, trucks, modern camouflage, khaki, machine guns on tripods in every hand, chains, anyone being harmed on screen.

**Check before use:** savanna, not rainforest (the upper Niger is savanna), and no tall flat-topped Madagascar baobabs; red
chechia and blue jackets for the tirailleurs; one small gun, not modern weapons; no atrocity on
screen. Many of the soldiers in such columns were West Africans, which is the point the notes
make (narrowed from "mostly" in review pass 3). The soldiers must read as West African men.

## 5. Road 4: a settler farm on the North Island, New Zealand, about 1860 (slide 13)

**What it teaches:** in a settler colony people from the ruling country came to stay and took the
land.

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, soft overcast light, documentary realism. New Zealand, North Island, about 1860. A freshly cleared hillside: blackened tree stumps across the slope where native forest was felled and burned, smoke drifting from a pile of cut timber. A small weatherboard settler cottage with a shingle roof and a brick chimney, a split-rail fence. A British settler in a collarless linen shirt, waistcoat and wide felt hat guides a wooden plough behind two oxen; a woman in a long plain dress and bonnet carries a bucket; a boy gathers sticks. In the middle distance, across a wide river in the same scale and light, a Māori village with a carved wooden palisade and low thatched houses; Māori people go about their work outside it, some wearing woven flax cloaks. Steep green hills of dense native bush and tall tree ferns behind, under low cloud. Quiet tension. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: tractors, wire fences, corrugated iron, sheep in huge flocks, cowboy hats, guns, people standing on a hilltop like statues, costumes, palm trees other than nikau, readable writing.

**Check before use:** shingle roof (corrugated iron was only beginning to arrive); Māori people
shown at their own work, at the same scale as the settlers, not as costumed onlookers; native
bush and tree ferns. First attempt (2026-12-11) failed this check: two Māori men stood on a ridge
like pasted-in figures. Regenerated.

## 6. Road 5: Russian troops at the walls of Tashkent, June 1865 (slide 14)

**What it teaches:** some expansion never crossed an ocean; Russia grew by conquering the land next to
it.

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. Central Asia, June 1865, outside Tashkent. A long, high wall of sun-dried mud brick with rounded towers and a heavy wooden gate, dust and smoke in the hot air. In the foreground, Russian infantry of the 1860s in white linen summer tunics and white peaked caps with white cloth neck-covers, leather belts and ammunition pouches, carrying muzzle-loading rifles with long bayonets, wait in a dusty field beside two bronze field cannon. A mounted officer in a white tunic with gold shoulder boards looks toward the wall. Poplar trees and irrigation ditches, distant snow-capped mountains to the east. Harsh midday light. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: khaki, Soviet symbols, red stars, tanks, modern rifles, onion-domed churches, desert sand dunes, camels in front of the soldiers, readable writing.

**Check before use:** white summer tunics and caps with neck-covers (Russian Turkestan dress of
the 1860s); mud-brick walls, not stone castles; muzzle-loaders and bronze guns; oasis country
(poplars, irrigation), not open desert; no Soviet symbols.

## 7. Road 5: settlers clear land on Hokkaido, 1870s (slide 14, second panel)

**What it teaches:** Japan also grew next door, onto the land of the Ainu people.

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. Hokkaido, northern Japan, early 1870s, late autumn. Japanese settler-soldiers in plain dark Western-style work jackets and trousers with cloth caps clear a forest of tall birch and fir with axes and two-man saws; stumps, a row of new log-and-board barracks with shingle roofs, a muddy track. A government surveyor in a dark Western coat sets up a tripod. At the forest edge, two Ainu men in patterned elm-bark-fiber robes with bold appliqué designs, one with a full beard, watch from beside their own thatched house. Gray sky, first snow on distant mountains. Same scale and light for everyone. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: samurai armor, kimonos on the workers, cherry blossoms, temples, Mount Fuji, modern clothing, chainsaws, readable writing.

**Check before use:** northern forest (birch, fir), not cherry blossoms or Fuji; Ainu robes with
appliqué, not costume; settlers in plain work clothes; no readable text.

## 8. Road 5: railroad and settlers on the Great Plains, late 1860s (slide 14, first panel)

**What it teaches:** the United States grew west onto land where Native nations lived; settlers and
railroads followed purchase, removal and war. Added once the slide's template showed all three
land empires side by side.

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. The Great Plains of Nebraska, United States, about 1868. Across open, rolling shortgrass prairie under a huge sky, a crew of railroad workers in rough wool shirts, braces and slouch hats lays iron rails on wooden ties for a new railroad, with a flat car of rails behind them pulled by a small 1860s steam locomotive with a tall flared smokestack. A line of telegraph poles runs beside the track. In the middle distance a line of white canvas-covered settler wagons pulled by oxen moves west along a dirt trail, and a new homesteader's sod house with a stovepipe stands near a small plowed field. Late afternoon light, long shadows, dust. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: modern trains, diesel engines, paved roads, wire fences, cowboy-movie gunfights, feathered headdresses, anyone being harmed, mountains, deserts, cacti, readable writing.

**Check before use:** an 1860s wood-burning locomotive (headlamp, cowcatcher, tall stack), not a
later engine; telegraph poles; ox-drawn covered wagons; a sod house; open shortgrass prairie, no
mountains or desert; no Native people drawn as movie extras.

---

## Check results, 2026-12-11

Each picture was exported at 1920x1080, viewed whole and, where a detail was in doubt, zoomed, and
held to its list above. Two failed and were made again; a failed picture was never captioned
around.

| # | File in `assets/images/topics/6-2/` | Result |
|---|---|---|
| 1 | `allahabad-proclamation-1858.jpg` | PASS. Red coats with white cross-belts, no khaki; a red sandstone Mughal-style fort, not the Taj Mahal; the post-1801 Union flag (zoomed); no readable text. A generic fort: the caption and notes say the scene evokes the proclamation. REVIEW PASS 4 FAILED IT: the seven British soldiers on the left wore stiff peaked caps with gilt badges and chinstraps and medal ribbons, a 20th-century look (the other ranks' peaked cap came in 1905; in India in 1858 infantry wore the shako or a peakless forage cap, often white-covered with a neck curtain). A fresh generation failed too (spiked white helmets of a later pattern, two medals on every chest). FIXED by editing the first picture: only the seven caps were replaced, with white-covered peakless caps with neck curtains, and the badges and medals removed; zoomed, it passes, and the rest of the scene is unchanged. |
| 2 | `belgian-chamber-congo-vote-1908.jpg` | PASS. All-male, all-European chamber in frock coats; candle-style fittings, no microphones or screens. A small dark case on the clerk's desk reads as a desk object at slide size (zoomed). A generic chamber, not the real room. |
| 3 | `japanese-landing-taiwan-1895.jpg` | PASS. Dark blue uniforms with white cap covers; boats onto a rocky, rain-soaked coast; steam warships; no armor, no aircraft. |
| 4 | `french-column-upper-niger-1890.jpg` | FIRST ATTEMPT FAILED: Madagascar-type baobabs (tall, smooth, flat-topped, the "Avenue of the Baobabs" look). SECOND ATTEMPT, marked PASS on 2026-12-11, was WRONG: review pass 4 (both reviewers) showed its middle-distance baobabs were still the Madagascar shape, and its stern-wheeler looked like a Mississippi passenger boat. THIRD ATTEMPT FAILED: the soldiers in front did not read as West African men. FOURTH ATTEMPT FAILED: West African soldiers, but the distant baobabs were again tall and flat-topped. FIFTH ATTEMPT PASS (review pass 4 fix): no baobabs at all, open savanna with acacia and shea trees, which is accurate for the upper Niger; Black West African tirailleurs in red chechia, dark blue jackets, red sashes and white trousers; three French officers in white on horseback; porters with head loads; a small gun drawn by mules; two dugout canoes poled on the river, no steamer; no violence on screen. Lesson kept: when the model keeps drawing one wrong detail, leave the detail out rather than caption around it. |
| 5 | `new-zealand-settler-farm-1860.jpg` | FIRST ATTEMPT FAILED (Māori figures pasted on a ridge, see above). SECOND ATTEMPT PASS: shingle roof and brick chimney; burned stumps and a smoking timber pile; ox plough; native bush and tree ferns; a palisaded village across the river with people at their own work, in the same light. The village is distant, so the slide's notes name the Māori owners of the land. |
| 6 | `russian-troops-tashkent-1865.jpg` | PASS. White tunics and white caps with neck-covers; bronze guns on field carriages; mud-brick walls with rounded towers; poplars and irrigation ditches; snow-capped mountains; no Soviet symbols. |
| 7 | `hokkaido-settlers-ainu-1870s.jpg` | PASS. Birch and fir forest, snow on the mountains; settlers in plain dark work clothes with a two-man saw; a surveyor's tripod; log barracks; two Ainu men in robes with bold appliqué beside a thatched house. REVIEW PASS 4 FAILED IT: both Ainu men wore tied-back ponytails and the younger was clean-shaven, where Ainu men wore their hair loose and cut at the shoulders and did not shave. SECOND ATTEMPT (now in use) is better but not perfect: both men have full beards and appliquéd robes, and the first man's hair is loose at the shoulders, but the second man's hair is still gathered in a small knot behind his head. Two edits to loosen it changed nothing. A third attempt with one Ainu man is in Jeff's Canva account (media MAHdeKnVW_k) but could not be exported because Canva's credit cooldown was on. At slide size the knot is not visible (slide 14 checked), so the picture is used and the detail is listed in the build report. |
| 8 | `us-railroad-settlers-plains-1868.jpg` | PASS. An 1860s-style locomotive with headlamp, cowcatcher and tall stack; telegraph line; ox-drawn covered wagons; a sod house; open prairie. A second track beside the one being laid reads as a siding. |

All eight carry `ai: true` in `teacher/data/topic-6-2-presentation-assets.js`, so every slide
prints the house label, and each slide's notes say the picture evokes and is not evidence.
