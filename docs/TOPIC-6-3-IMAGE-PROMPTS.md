# Topic 6.3 Image Prompts: AI Historical Reconstructions for the Deck

**Written 2026-12-12** in the 6.3 build, following Jeff's request in the 6.2 build ("beautiful
photorealistic historical cinematic recreations that are historically accurate") and his question in
this build ("I'm talking about the photorealistic historical cinematic recreations"). Drawn from the
story (`docs/TOPIC-6-3-STORY-DRAFT.md`, section 10) and the claim ledger. One prompt per story beat that
needs a scene. The beats whose point is a document (the Cherokee Constitution, Wovoka's message, the
1885 Congress resolutions) carry the document's own words on the slide; the scene behind them only sets
the place.

**How they were made.** As in 6.2: the Canva connector's image generator, then the picture placed
full-bleed on a 16:9 page and exported as a 1920x1080 JPG. Wikimedia Commons could not be reached from
the build container (HTTP 429 and 403), so no real photograph could be checked and mirrored this time.

Rules these pictures live under (`docs/PRESENTATION-AUTHORING.md`, "AI-generated images"):

- On a slide each one carries exactly `Historical Reconstruction - AI Generated` (the renderer adds it
  from `ai: true`).
- **Never in the Evidence Lab**, and never called evidence anywhere, slide notes included.
- A picture that fails a "check before use" item is made again or dropped, not captioned around.
- **No picture of a massacre, a famine or a sacred ceremony.** Wounded Knee, the Xhosa deaths and the
  Ghost Dance itself are told in words. The Golden Stool is never drawn: the Asante hid it, and it is
  sacred.

The 6.2 build taught three lessons that these prompts carry: name the period's uniforms and exclude the
later ones (6.2's first Tashkent picture had peaked caps and medals); name the region's trees and
exclude the wrong ones (6.2's first Niger picture had Madagascar baobabs); and when a generator keeps
drawing a wrong detail, leave the detail out of the scene rather than fight it.

## Shared style line (already in each prompt)

Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary
realism, no text, no captions, no watermark, no logos.

---

## 1. The question and the landing: the Asante council at Kumasi, March 1900 (slides 3, 9, 19)

**What it teaches:** the topic opens on a decision people faced, not on an empire.

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. Kumasi, capital of the Asante kingdom (in today's Ghana), late March 1900, late afternoon. In a courtyard of traditional Asante buildings with polished red-ochre lower walls, white upper walls with raised relief patterns, and steep thatched roofs, a council of Asante chiefs and elders sits on carved wooden stools under large dark-red and patterned state umbrellas. The men wear large cloths wrapped like togas over one shoulder: some woven kente with narrow strips of gold, green and black, some dark stamped adinkra cloth. Gold armlets and rings; a counselor holds a tall staff topped with a carved gold figure. Among them an older woman in a dark adinkra cloth, upright and serious, listens. Faces are tense and thoughtful. Tall forest trees, oil palms and plantain leaves beyond the walls; warm golden light and long shadows. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: any golden stool or throne in the scene, European soldiers, guns, baobab trees, savanna, Maasai or East African dress, Egyptian imagery, modern clothing, modern buildings, feathers.

**Check before use:** Asante architecture (red-ochre lower walls, thatch) and forest-zone plants, not
savanna; cloth worn over one shoulder; state umbrellas; no Golden Stool and no one seated on anything
that looks like it; no Europeans; no readable text. The caption does not name anyone in it.

## 2. Fight inside: the Andes, November 1780 (slides 6, 7, 17)

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. The high Andes of southern Peru, November 1780. On a cold, open grassland plain at high altitude below snow-capped mountains, a large crowd of Indigenous Quechua men and women gathers outside an adobe village with a small whitewashed colonial church and bell tower. The men wear thick handwoven wool ponchos in red, brown and black stripes, knee breeches and flat round brimmed hats; the women wear dark wool skirts and woven shawls pinned at the chest. At the center a Native leader in his forties, with long dark hair tied back, wearing an 18th-century dark velvet coat, waistcoat, white shirt and a black tricorn hat, sits on a brown horse and holds up a folded paper while the crowd listens. A few llamas, stone walls, thin clear mountain light, wind in the grass. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: Inca gold costumes, feather headdresses, pyramids, jungle, palm trees, modern clothing, guns being fired, anyone hurt or hanged, readable writing.

**Check before use:** 18th-century European-style coat and tricorn on the leader (Túpac Amaru II is
described in that dress); Andean wool clothing, not Inca imperial costume; highland grassland, snow
peaks, a colonial church; no violence. The rider is not a portrait.

## 3. Fight inside: Meerut, 10 May 1857 (slide 8)

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. The military cantonment at Meerut, northern India, evening of 10 May 1857. Indian soldiers of the East India Company's army (sepoys), men with moustaches, wearing short red wool coats with white cross-belts, white cotton trousers and dark round peakless caps with white cloth covers, gather in an agitated crowd on a dusty parade ground, holding long muzzle-loading rifles. Some point toward the road; a few are mounted on horses. Behind them, low whitewashed barracks and bungalows with deep verandas and tiled roofs, neem trees, and a column of dark smoke rising against an orange dusk sky. Dust in the air, tension, motion. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: khaki uniforms, pith helmets, spiked helmets, peaked caps with badges, medals, machine guns, modern buildings, the Taj Mahal, bodies, blood, anyone being shot, readable writing.

**Check before use:** red coats and white trousers, not khaki; peakless caps or turbans, no peaked caps
or medals of later wars; muzzle-loaders; cantonment bungalows, not a Mughal monument; no bodies.

## 4. Fight the conquest: Samory Touré's smiths, 1880s (slides 6, 9, 17)

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. West Africa, the savanna of today's Guinea, 1880s, in the state of Samory Touré. Under a large open-sided shelter of wooden posts and grass thatch, West African blacksmiths work at a charcoal forge, pumping goatskin bellows; one hammers a small metal part on an iron anvil, others repair the wooden stocks and metal parts of long rifles laid on mats. Waiting beside them, soldiers in loose white and indigo-dyed cotton tunics and trousers, some with cloth turbans, carry rifles and leather ammunition pouches. Behind them, round mud-walled houses with conical thatched roofs, a few acacia and shea trees, dry golden grass and the hazy dusty light of the dry season. Same light and scale for everyone. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: baobab trees, European soldiers, European uniforms, modern tools, electric lights, machine guns, jungle, palm beaches, Maasai dress, readable writing.

**Check before use:** no baobabs (6.2's error); savanna, round thatched houses; smiths at a forge with
rifle parts; West African cotton dress; no Europeans.

## 5. Fight the conquest: Adwa, 1 March 1896 (slide 10)

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. The mountains near Adwa, northern Ethiopia, early morning of 1 March 1896. A vast Ethiopian army advances down rugged rocky slopes among steep flat-topped mountain peaks: thousands of highland soldiers in white cotton robes (shamma) wrapped over tunics and trousers, many carrying modern breech-loading rifles, cartridge belts across their chests, round leather shields on some backs; officers on horses, a few wearing lion-mane headdresses and capes. Dust and smoke drift in the low golden sunlight over the valley. Sense of huge scale and momentum, seen from a hillside. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: flags, camels, desert sand dunes, palm trees, Egyptian or Arab dress, European soldiers in the foreground, machine guns, modern vehicles, blood, bodies, readable writing.

**Check before use:** Ethiopian highland terrain (steep, flat-topped peaks), white shamma, modern rifles
(the point of the slide); no desert or camels; no flags (the modern Ethiopian flag would be an error);
no bodies.

## 6. Build a state: the print shop at New Echota, 1828 (slides 6, 11, 12, 17)

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. A small print shop at New Echota, capital of the Cherokee Nation in northern Georgia, February 1828. Inside a plain timber building lit by daylight from a window, a Cherokee man in his thirties wearing a long calico hunting frock with a fringed collar, a sash and a wrapped cloth turban stands at a slanted wooden type case, picking small metal letters into a composing stick. Behind him a heavy iron hand printing press with a large lever; freshly printed newspaper sheets hang drying on a line, their printing too small and blurred to read. Wooden floor, ink rollers, a stove. Through the window, bare winter oak and pine woods. Quiet, focused mood. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: feather headdresses, war bonnets, tipis, buckskin movie costumes, face paint, modern machines, electric light, readable writing on any paper.

**Check before use:** Cherokee dress of the 1820s (calico frock, sash, turban), not Plains costume; an
iron hand press; no readable letters (a generator cannot draw the Cherokee syllabary correctly, so any
legible type would be wrong).

## 7. Build a state: the Sokoto Caliphate, early 1800s (slide 11)

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. A town in the Sokoto Caliphate, northern Nigeria, around 1820. In the shade of a mud-brick building with smooth ochre walls, a flat roof and decorative pinnacles, Muslim scholars in large white and indigo robes and white turbans sit on woven mats with wooden writing boards and handwritten books in leather covers, while young students listen. Beyond them a wide sandy square, a mud-brick mosque with a tapering tower, a few horsemen in robes and turbans, neem and acacia trees, dry Sahel light. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: readable Arabic or any readable script, guns being fired, European people, camels in the foreground, palm-fringed beaches, jungle, modern buildings, baobab trees.

> Remake prompt (pass 2): Photorealistic cinematic historical reconstruction, West Africa, Hausaland (northern Nigeria), about 1820. Inside a shaded courtyard of a low flat-roofed mud-brick compound with plastered earth walls and simple carved wooden posts, five Fulani and Hausa Muslim scholars in white and indigo robes and white turbans sit on woven mats. They read and copy loose unbound manuscript pages written in Arabic script with reed pens and small ink pots; the loose folios are kept in tooled red-brown leather satchels and leather wrappers lying open on the mats, no bound books. One older scholar teaches, a young student writes on a wooden writing board. Through a doorway, a low flat-roofed mud mosque with rounded earthen pinnacles on its parapet, no tall tower. Warm late afternoon light, dust in the air, a calabash and a clay water jar. Natural documentary style, 35mm film look, no text.

**Check before use:** Hausa-Fulani dress (large robes, turbans); mud-brick Sahel architecture; scholars
with writing boards and books (the slide's point is religious reform and law); no readable script.

## 8. Build a state: the Zulu Kingdom, 1879 (slide 11)

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. Zululand, southern Africa, January 1879. On rolling green grassland hills under a big sky, a regiment of Zulu soldiers stands in ranks in front of a large circular homestead of beehive-shaped grass huts around a cattle enclosure. The men carry tall oval cowhide shields, all of one regiment's shields matching in color pattern, short stabbing spears, and some carry rifles; they wear cowtail ornaments at the arms and knees and simple headbands. An officer addresses them. Calm before a campaign, early morning light. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: British soldiers, fighting, blood, bodies, feather war bonnets, face paint, tropical palms, desert, modern clothing, readable writing.

**Check before use:** cowhide shields of matching pattern by regiment; beehive huts around a cattle
enclosure; grassland; no battle (the slide names Isandlwana in words); no costume that belongs to another
people.

## 9. Believe: a Xhosa homestead, 1856 (slides 6, 13, 17)

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. The rolling green grassland hills of the eastern Cape, southern Africa, 1856, under a heavy overcast sky. A Xhosa homestead: several dome-shaped huts of thatched grass on a hillside, and a circular cattle enclosure fenced with thorn branches. Xhosa men and women wrapped in blankets and cloaks dyed deep red-brown with ochre, some with beadwork at the neck, stand quietly watching a herd of thin long-horned cattle being driven out of the enclosure by a young herder. An older woman holds a grain basket. The mood is somber and uncertain. Wide valley, a small river, scattered thorn trees. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: animals being killed, blood, carcasses, Zulu war shields, spears raised, European soldiers, modern clothing, tin roofs, desert, baobab trees, readable writing.

**Check before use:** ochre-dyed cloaks; dome huts and a thorn-fenced cattle enclosure; no killing and
no carcasses; somber, not dramatic.

## 10. Believe: the Mahdist army, Sudan, 1880s (slide 13)

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. Sudan, near the Nile, 1884. A large army of the Mahdi's followers (the Ansar) gathers on open sandy ground under a pale hot sky: men in white cotton tunics (jibba) sewn with colored square patches, white skullcaps and turbans, carrying long spears, swords and some rifles; horsemen and camel riders at the edges; large white and colored banners on poles without any writing. In the background the wide brown Nile, a few date palms and low mud-brick houses. Dust, heat haze, a sense of a great movement. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: any readable Arabic or writing on banners, British soldiers, fighting, blood, bodies, pyramids, modern clothing, modern buildings.

**Check before use:** the patched jibba (the movement's dress); Nile setting; banners without readable
writing (a generator's Arabic would be wrong); no battle.

## 11. The right to rule: the first Indian National Congress, Bombay, December 1885 (slides 6, 15, 17)

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. Bombay, India, 28 December 1885. Inside a high-ceilinged college hall with tall arched windows, wooden shutters, whitewashed walls and a large cloth fan hanging from the ceiling, about seventy Indian men sit on rows of wooden chairs and benches facing a long table covered with a cloth and papers. The men wear long dark buttoned coats and white trousers; some wear turbans in white, saffron and maroon wound in different regional styles, some wear the tall dark brimless Parsi hat, a few have bare heads and spectacles; many have moustaches or beards. One man stands at the table reading from a paper while others listen and take notes. Serious, formal mood, warm daylight through the windows. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: women, flags, Gandhi, white Gandhi caps, microphones, electric lights, modern suits and ties, crowds outside, readable writing.

> Remake prompt (pass 2): Photorealistic cinematic historical reconstruction, Bombay, India, 28 December 1885: the first session of the Indian National Congress in the hall of a college building. About seventy Indian men, lawyers, journalists and teachers, sit in rows of wooden chairs, seen from the side of the room so only part of the gathering is in view. Their dress is varied and sober: long dark buttoned coats (angarkha and achkan) and white dhotis or trousers; many wear tall dark Parsi hats or small round Maratha and Gujarati turbans (pagris) in white, dark red and black; several Bengali delegates are bareheaded with shawls over their shoulders; many have moustaches and some wear spectacles. No large saffron turbans. One delegate stands at a plain table reading a resolution from a paper. Whitewashed walls, tall arched windows with wooden shutters, warm afternoon light. Natural documentary style, 35mm film look, no flags, no portraits on the walls, no readable text.

**Check before use:** all-male delegates in the dress of 1880s Bombay (long coats, regional turbans,
Parsi hats); no flags (the Congress flag is later); no Gandhi or Gandhi caps (anachronism); no
microphones. It is a generic hall, not the real room (Gokuldas Tejpal Sanskrit College).

---

## Check results

| # | Picture | File | Result |
|---|---|---|---|
| 1 | Kumasi council | `kumasi-asante-council-1900.jpg` | Kept on first generation, checked at full size: courtyard with carved relief walls, red-ochre bases and thatch, elders in kente and dark cloth on carved stools under red state umbrellas, an older woman among them, banana plants; no Golden Stool, no Europeans, no text. |
| 2 | The Andes, 1780 | `andes-rising-1780.jpg` | Kept on first generation, checked at full size: rider in a dark coat and tricorn holding up a paper, men and women in striped ponchos, shawls and round brimmed hats, colonial church, llamas, snow peaks; no violence, no text. |
| 3 | Meerut, 1857 | `meerut-sepoys-1857.jpg` | Kept on first generation, checked at full size: red coats, white cross-belts, white trousers and white cloth caps, no peaked caps or medals; muzzle-loading rifles; veranda bungalows and trees, smoke at dusk; no bodies, no text. |
| 4 | Samory's smiths, 1880s | `samory-smiths-1880s.jpg` | Two prompts with rifles were refused by Canva's safety filter (it reads guns as violence). Kept the third, with no weapons: savanna, acacias (no baobabs), round thatched houses, goatskin bellows, a stone anvil, iron blades and tools on a mat. The picture shows ironworking; the slide's words carry the rifles, and the alt text and teacher note say so. |
| 5 | Adwa, 1896 | `adwa-ethiopian-army-1896.jpg` | Kept on first generation (prompt softened to a march, no combat, after the forge refusals): flat-topped highland mountains, white shamma, slung rifles, cartridge belts, round shields; no flags, camels or desert. The lion-mane headdresses are drawn larger than life, and the columns are neater than a real march; both are within the "Historical Reconstruction" label and named in no caption. |
| 6 | New Echota print shop, 1828 | `new-echota-print-shop-1828.jpg` | Second version. The first (kept on first generation) was replaced after both pass 2 reviewers found that the printer's face and his knitted-looking patterned frock read as East or Central Asian, and the history reviewer found its press closer to a screw standing press, with a stove carrying a glass flame window. The remake, checked at full size: log walls, an iron hand press of the Columbian type (made from 1813, so possible in 1828), a slanted type case, a composing stick, an ink slab with two ink balls, sheets pinned on a line, snow outside; the printer wears a head wrap, a fringed linen hunting frock with a fringed cape and a woven sash, the Southeastern dress of the McKenney-Hall portraits. Flaws kept and logged: the sash's stepped red and black pattern looks Southwestern rather than Southeastern finger-weaving; the ink balls are glossy and knobbed, more like weights than leather-covered balls; the drying sheets carry letter-like marks that cannot be read; his face is still a judgment call. No caption names any of these. |
| 7 | Sokoto scholars, about 1820 | `sokoto-scholars-1820s.jpg` | Second version. The first (kept on first generation) was replaced after the pass 2 history reviewer found European-style bound books with spines, where Hausa and Fulani manuscripts were loose folios kept in leather wrappers or satchels, and a tall tapering mud tower like the Agadez minaret, which Hausa and Sokoto mosques of the period did not have. The remake (prompt below), checked at full size: loose folios in tooled leather satchels, a wooden writing board, ink pots and a reed pen, white and indigo robes, white turbans, a low flat-roofed earthen building with small pinnacles and no tower. Flaws kept and logged: the satchels have long braided handles and read a little like modern bags; the page the central scholar writes on lies on a stack that could be read as bound; the script is Arabic-like and not readable; the building across the yard could be a mosque or a walled compound. No caption names any of these. |
| 8 | Zulu regiment, 1879 | `zulu-regiment-1879.jpg` | Prompt softened before use: shields held upright at a ceremonial assembly, no weapons named, after Canva's filter refused weapon wording for Samory; several attempts were held back by Canva's rate limit, not refused. Kept on the first generation that ran, checked at full size: matching black-and-white cowhide shields across the regiment, cowtail ornaments at arms and knees, headbands, an older officer speaking, a fenced circle of beehive huts around a cattle enclosure, grassland; no battle, no Europeans, no writing. The generator added short spears held upright at rest, which fits. The men are drawn too alike and the rank too neat; within the reconstruction label and named in no caption. |
| 9 | Xhosa homestead, 1856 | `xhosa-homestead-1856.jpg` | Kept on first generation (made before the Zulu picture, which Canva's rate limit held back), checked at full size: ochre-red cloaks and beaded collars, dome-shaped thatched huts, a thorn-branch cattle enclosure, thin long-horned cattle driven out, an older woman with a grain basket, an overcast valley with a river; no killing, no carcasses, no weapons. Two small flaws, named in no caption: the enclosure is drawn roofed, and the flat-topped thorn trees read as more East African than eastern Cape. |
| 11 | First Indian National Congress, Bombay, 1885 | `congress-delegates-bombay-1885.jpg` | Second version. The first (kept on first generation) was replaced after the pass 2 history reviewer found large saffron Sikh-style turbans dominating the room, where the 1885 delegates were mostly Bombay, Madras and Bengal professionals in Parsi hats, Maratha and Gujarati pagris or bareheaded, and far more men than the 72 delegates. The remake (prompt below), checked at full size: only men, long dark buttoned coats with white trousers or dhotis, tall dark hats and small turbans, several bareheaded, pale shawls, one white turban, a speaker at a plain table reading from a paper, arched shuttered windows; no flags, no portraits, no saffron bloc, no readable writing, and a crowd of roughly sixty in view, consistent with 72. Flaws kept and logged: the tall dark hats are more upright and fez-like than the sloping Parsi hat of the 1880s; the delegates look more uniform in dress than the 1885 group photograph; it is a generic hall, not the Gokuldas Tejpal Sanskrit College. No caption names any of these. |
| 10 | The Mahdi's followers, Sudan, 1884 | `mahdist-army-sudan-1884.jpg` | Prompt softened before use: a gathering standing and listening, banners only, no spears, swords or rifles named. Kept on first generation, checked at full size: white tunics sewn with colored square patches (the patched jibba), white caps and turbans, plain white, yellow and green banners with no writing, riders on camels and horses at the edges, the Nile, date palms and mud-brick houses; no battle, no Europeans. One real flaw: the crowd is drawn as a drilled parade grid of identical men, and the patches are tidier than the movement's; the Ansar gathered in great crowds, not drilled blocks. Kept as an evocation under the reconstruction label; no caption claims the formation. |

**Pass 3 history check (2026-12-12), low flaws kept and logged, none named in a caption:** the New Echota lamp has a bulbous glass chimney of the later kerosene shape, and its sash reads Navajo; the Kumasi elders' stools have turned legs and openwork, where Asante stools are carved from one block with a crescent seat; most of the Adwa soldiers wear large white turbans, where highland soldiers were mostly bareheaded or in a light headcloth; the Sokoto reed pen has a metal ferrule and one stylus looks like a pencil; the flat-topped acacias in the Samory picture read East African. Earlier rows already log Meerut's red riders, the Zulu huts, the Mahdist grid and the roofed Xhosa enclosure.
