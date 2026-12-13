# Topic 6.4 Image Prompts: AI Historical Reconstructions for the Deck

**Written 2026-12-13** in the 6.4 build, following Jeff's request in the 6.2 build ("beautiful
photorealistic historical cinematic recreations that are historically accurate"). Drawn from the story
(`docs/TOPIC-6-4-STORY-DRAFT.md`, section 10) and the claim ledger. One prompt per story beat that needs
a scene. The beats whose point is a document (Fillmore 1850, Kingsley 1897, the 1911 *Britannica* on
Congo rubber) carry the document's own words on the slide.

**How they were made.** As in 6.2 and 6.3: the Canva connector's image generator, exported as a 16:9
JPG and saved to `assets/images/topics/6-4/`. Wikimedia Commons could not be reached from the build
container (HTTP 429), so no real photograph could be checked and mirrored this time.

Rules these pictures live under (`docs/PRESENTATION-AUTHORING.md`, "AI-generated images"):

- On a slide each one carries exactly `Historical Reconstruction - AI Generated` (the renderer adds it
  from `ai: true`).
- **Never in the Evidence Lab**, and never called evidence anywhere, slide notes included.
- A picture that fails a "check before use" item is made again or dropped, not captioned around.
- **No picture of violence or suffering.** The Congo's forced labor is told in words and in the 1911
  *Britannica*'s figures, never drawn. No workers in chains, no punishments, no compounds.

Lessons carried from 6.2 and 6.3: name the region's trees and exclude the wrong ones (6.2's first Niger
picture had Madagascar baobabs); name the period's ships and machines and exclude later ones; when a
generator keeps drawing a wrong detail, leave the detail out rather than fight it.

## Shared style line (already in each prompt)

Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary
realism, no text, no captions, no watermark, no logos.

---

## 1. The question and the landing: guano ships off the Chincha Islands, Peru, 1850s

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. The Chincha Islands off the dry desert coast of Peru, 1850s, late afternoon. Steep bare rocky islands with no plants at all, their tops covered in thick pale cream-colored layers of dried seabird droppings, with huge flocks of seabirds (cormorants, boobies and pelicans) circling and resting on the rocks. In the calm blue-grey sea below, dozens of tall wooden three-masted sailing ships of the 1850s lie at anchor close together, sails furled, waiting to load. Small wooden boats move between the cliffs and the ships. A hazy dry sky, no rain clouds; the brown desert mountains of the mainland faint on the horizon. Sense of enormous scale. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: steamships, smokestacks, modern ships, green vegetation, palm trees, beaches with sunbathers, flags, close-up faces, workers in chains, readable writing.

**Check before use:** bare rock with pale guano cover; seabirds; sailing ships, not steamers; desert coast,
no greenery; no close-up suffering.

## 2. Egypt: cotton on the Nile, 1860s

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. A cotton field in the Nile Delta of Egypt in the 1860s, in strong summer sunlight. Rows of green cotton plants with white open bolls stretch to the horizon, crossed by a straight irrigation canal of brown water. At the canal's edge a wooden water wheel (a saqiya) turned by a blindfolded ox lifts water into a channel. Egyptian farmers (fellahin) in long loose blue and white cotton robes and white or brown head wraps pick cotton into cloth sacks. Date palms line the canal, and a mud-brick village with flat roofs stands in the distance under a pale hot sky. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: pyramids, camels in the field, modern pumps, tractors, metal windmills, European figures, palm oil palms, readable writing.

**Check before use:** a saqiya or shaduf, not a windmill or pump; date palms; Egyptian rural dress; flat
Delta land; no pyramids.

## 3. West Africa: palm oil at a river trading station, Niger Delta, 1860s

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. A wide brown river in the Niger Delta of West Africa in the 1860s, humid and green. Long dugout canoes paddled by African men bring large wooden casks and clay pots of reddish-orange palm oil to a wooden trading station on stilts at the riverbank. On the landing, African traders in wrapped cloth and loose shirts, some with hats, stand beside stacked barrels and bolts of cloth, bargaining. Mangroves line the water, and tall oil palm trees with feathery fronds and clusters of orange-red fruit rise behind. A hazy, heavy tropical sky. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: baobab trees, savanna, coconut palms on a beach, plantation rows, modern boats, outboard motors, chains, anyone being beaten, readable writing.

**Check before use:** oil palms (fruit clusters), mangroves; African traders as traders; casks of red oil;
no baobabs, no coconut-beach palms, no plantation rows.

## 4. The Amazon: a tapper at a wild rubber tree, 1890s

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. Deep in the Amazon rainforest of Brazil in the 1890s, early morning mist. A rubber tapper (seringueiro), a lean man in a plain shirt, loose trousers and a straw hat, with a small curved knife, cuts slanting grooves in the bark of a single tall wild rubber tree; white milky latex runs into a small tin cup fixed to the trunk. Around him dense mixed jungle of many different kinds of trees, vines and giant leaves; the rubber tree stands alone among them. A narrow muddy trail leads away into the forest. Shafts of soft green light. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: plantation rows, trees planted in lines, plastic cups, plastic rain guards, modern clothing, chainsaws, readable writing.

**Check before use:** one wild tree among mixed forest, not rows; a tin or clay cup, no plastic; period
dress.

## 5. South Africa: the Kimberley mine, 1870s

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. The Kimberley diamond mine in South Africa in the 1870s. A huge open pit dug deep into grey-blue and yellow rock, its floor divided into many small square claims at different depths. Hundreds of taut wire cables run from wooden platforms around the rim down into the pit, carrying buckets up and down. Small figures of miners work in the claims below. Around the rim, wooden frames, winding wheels and canvas tents, and a dusty flat dry landscape stretching to the horizon under a wide pale sky. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: modern trucks, excavators, electric lights, steel skyscrapers, fences of barbed wire, anyone being punished, readable writing.

**Check before use:** open pit with claims and a web of cables, as in period photographs; no modern
machinery; dry flat veld.

## 6. The pampas: cattle on the grassland, 1870s

> Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary realism. The pampas of Argentina in the 1870s: completely flat open grassland stretching to the horizon under a huge sky with tall clouds. A large herd of cattle grazes on the tall grass. Two gauchos on horseback herd them; they wear wide-brimmed flat hats, ponchos, loose baggy trousers (bombachas) and leather boots, and one carries a coiled rope. A single ombú tree stands far off. Golden late-afternoon light. No text, no captions, no watermark, no logos, no readable lettering.
>
> Exclude: mountains, forests, fences of modern wire, cowboy hats of the American West, pickup trucks, readable writing.

**Check before use:** flat treeless grassland (a lone ombú is fine); gaucho dress, not American cowboy
dress; no mountains.

## Results

Filled in as each picture is made and checked.

| # | File | Result |
|---|---|---|
