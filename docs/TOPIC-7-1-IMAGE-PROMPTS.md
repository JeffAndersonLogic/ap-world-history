# Topic 7.1 Image Prompts: AI Historical Reconstructions for the Deck

**Written 2026-12-15** in the 7.1 build. Jeff asked for five or six photorealistic cinematic
reconstructions that "minimize repetition and are historically accurate". The six below each sit in
a different country, season and kind of scene: a summer courtyard in Beijing, a winter street in a
Chinese city, a dry-season cane field in Mexico, a snowy bread line in Petrograd, a grey November
sea off Istanbul and an autumn street in Ankara. Together they carry the story's spine: pressure
from outside, pressure from inside, old orders breaking, and much kept going.

## Status: one made, none placed (the generator was down, then out of credits)

**No picture in this file has been made.** On 2026-12-15 every call to Canva's image generator,
including a one-line test prompt, failed with the same error on Canva's side ("Structured content
does not match the tool's output schema: data must have required property 'jobId'"). The Hugging
Face route was tried as well: the public FLUX Space refused an anonymous request for lack of free
GPU quota, and running it on paid Hugging Face hardware would have spent Jeff's money without his
say-so, so it was not done. The build container has no image key of its own.

**Update, 2026-12-16.** Canva's generator worked once more. Prompt 4, the Petrograd bread line, was generated and is in Jeff's Canva account (media id `MAHd2YE-Mb4`, 2720 by 1536 pixels). The next five calls failed again, and Canva then refused a design job with "Not enough AI credits", which is the likely reason. The build container can reach only a 198-pixel thumbnail of the one picture made, so it is not in the repository, and it has not had its full-size check against the list below. To use it: open it in Canva, download it, check it at full size, and save it as `assets/images/topics/7-1/petrograd-bread-line-1917.jpg`.

So the deck ships without these six pictures. Each planned slot is named in the table at the end,
and `teacher/data/topic-7-1-presentation-assets.js` lists the same plan, commented out, so placing a
picture later is one file copy and one uncommented line per picture. Until then the question and
landing slides use real photographs that were already mirrored for the course (credits on the
slides), and the story slides carry their meaning in words.

**To finish this later:** run each prompt below in Canva (or any generator Jeff chooses), place it
full-bleed on a 16:9 page, export a 1920x1080 JPG, check it at full size against its list, and only
then copy it to `assets/images/topics/7-1/` under the filename in the table.

Rules these pictures live under (`docs/PRESENTATION-AUTHORING.md`, "AI-generated images"): on a slide
each carries exactly `Historical Reconstruction - AI Generated` (the visuals carry `ai: true`);
**never in the Evidence Lab** and never called evidence; a picture that fails a "check before use"
item is made again or dropped. No corpses, no executions, no one being shot: 7.1 is about states
breaking, and the slides carry the violence in words and numbers.

## Shared style line (already in each prompt)

Photorealistic cinematic historical reconstruction, wide 16:9 film still, natural light, documentary
realism, 35mm film grain, no text, no lettering, no signs, no watermark.

## 1. Foreign troops in the Forbidden City, Beijing, summer 1900 (the topic question)

**Prompt.** "Photorealistic cinematic historical reconstruction, wide 16:9 film still, documentary
realism, 35mm film grain. Beijing, late summer 1900, after the Boxer Uprising: a long column of
foreign soldiers marches across a vast paved stone courtyard inside the Forbidden City toward a great
hall with red walls, white marble terraces and yellow glazed roof tiles. The soldiers are from
several nations in the uniforms of 1900: British infantry in khaki with sun helmets, Indian Sikh
soldiers in khaki with turbans, Japanese soldiers in white summer uniforms and peaked caps, Russian
soldiers in white tunics and peaked caps, American soldiers in campaign hats. Rifles on shoulders,
no firing. At the edge of the courtyard a few Qing palace servants in dark long robes stand and
watch in silence. Hot summer haze, low afternoon sun, long shadows, muted natural color, calm empty
sky across the top of the frame. Historically accurate to 1900: no modern vehicles, no tourists, no
electric lights, no modern flags, no text, no letters, no signs, no watermark."

**Check before use.** Several nations' uniforms, all of 1900 (no steel helmets, no camouflage); the
hall's yellow roof and red walls; no shooting and no bodies; no modern objects; no lettering.

## 2. Cutting the queue, a Chinese city street, winter 1912 (China: reform too late)

**Prompt.** "Photorealistic cinematic historical reconstruction, wide 16:9 film still, documentary
realism, 35mm film grain. A street in a Chinese city in early 1912, just after the fall of the Qing
dynasty: on a packed-earth street lined with low grey brick shops with wooden shutters and tiled
roofs, a young man in a padded dark-blue cotton jacket sits on a wooden stool while a barber with
scissors cuts off his long braided queue. A small crowd of men in padded jackets, long gowns and
winter caps watch; one older man still wears his queue and looks on doubtfully; a young soldier in
a plain grey-green New Army uniform and peaked cap stands nearby. Cold winter light, breath visible,
a dusting of frost, muted natural colors. Historically accurate to 1912: no cars, no electric signs,
no modern clothing, no plastic, no text, no Chinese characters, no letters, no signs, no watermark."

**Check before use.** A queue (a single long braid from the back of the head) being cut, not a
modern haircut; New Army uniform plain and period, not a later Nationalist or Communist uniform; no
written characters anywhere (a generator writes false ones); no modern objects.

## 3. Zapatista villagers at a sugar hacienda, Morelos, about 1912 (Mexico: a political crisis)

**Prompt.** "Photorealistic cinematic historical reconstruction, wide 16:9 film still, documentary
realism, 35mm film grain. The state of Morelos, Mexico, about 1912, in the dry season: a group of
village farmers, men in white cotton shirts and trousers, wide straw sombreros and leather sandals,
some with rifles slung on their shoulders and cartridge belts across their chests, stand at the edge
of a sugar cane field and look toward a large hacienda: a stone and plaster main house with arches,
a tall brick mill chimney and a stone aqueduct. Women in long dark skirts and rebozo shawls stand
with them. Dry brown hills and a hazy volcano on the horizon. Warm afternoon light, dust in the air,
muted natural colors, calm sky across the top of the frame. Dignified and tense, no fighting, no
bodies, no fire. Historically accurate to 1912: no cars, no trucks, no modern clothing, no text, no
letters, no signs, no watermark."

**Check before use.** White cotton work clothes and straw hats (Zapata's villagers were farmers, not
cowboys in leather); rifles carried, not fired; a sugar hacienda with a mill chimney; no fighting; no
lettering.

## 4. The women's bread line, Petrograd, February 1917 (Russia: war breaks the tsar)

**Prompt.** "Photorealistic cinematic historical reconstruction, wide 16:9 film still, documentary
realism, 35mm film grain. Petrograd, Russia, February 1917, a bitter winter morning: a long line of
working women in dark wool coats, heavy shawls and headscarves, some with empty baskets, stand in
deep snow outside a bakery in a street of tall grey and ochre stone apartment buildings. A few
soldiers in long grey greatcoats and fur hats stand at the corner, rifles slung, watching the
women, not threatening them. Breath steaming in the cold, a pale low sun, snow on the cornices,
muted natural colors, calm empty sky across the top. Historically accurate to 1917: no cars, no
modern clothing, no red flags yet, no text, no Cyrillic letters, no signs, no watermark."

**Check before use.** Women in the line (the February Revolution began with women workers); soldiers
in greatcoats and papakha fur hats, not later Red Army uniforms with stars; no signs or letters (a
generator writes false Cyrillic); no violence.

## 5. Allied warships in the Bosphorus, Istanbul, November 1918 (Ottomans: an empire becomes a nation)

**Prompt.** "Photorealistic cinematic historical reconstruction, wide 16:9 film still, documentary
realism, 35mm film grain. Istanbul, November 1918, at the end of the First World War: a line of grey
British and French battleships and cruisers of the First World War, with tall funnels and gun
turrets, lies at anchor in the Bosphorus strait. In the foreground, on a stone quay, a small group
of Ottoman Turkish men in dark overcoats and red fezzes and a woman in a dark charshaf watch the
ships in silence. Behind the ships, the skyline of the old city with domed mosques and slender
minarets. Grey overcast late-autumn light, cold wind on the water, muted natural colors. No firing,
no smoke from guns. Historically accurate to 1918: no modern ships, no cars, no bridges across the
Bosphorus, no text, no letters, no flags with readable writing, no watermark."

**Check before use.** First World War warships (tall funnels, no radar masts, no aircraft carriers);
no bridge across the Bosphorus (the first opened in 1973); fezzes on the men; no lettering.

## 6. Ankara, autumn 1923 (the landing slide: what changed, what kept going)

**Prompt.** "Photorealistic cinematic historical reconstruction, wide 16:9 film still, documentary
realism, 35mm film grain. Ankara, Turkey, October 1923, the new capital of a new republic: a modest
two-story stone building with a red tiled roof and arched windows, the assembly hall, stands on a
dusty unpaved street. Men in dark suits and overcoats, most still wearing red fezzes, some in
military greatcoats, gather outside it in small groups and talk. A horse cart passes. Behind, the
bare brown hills of Anatolia and the old citadel on its rocky hill. Clear autumn light, long
shadows, muted natural colors, calm sky across the top. Historically accurate to 1923: men still in
fezzes (the hat law came in 1925), no cars, no modern buildings, no text, no letters, no signs, no
flags with readable writing, no watermark."

**Check before use.** Fezzes still worn (the hat law was 1925, so a hatless or Western-hatted crowd
is wrong for 1923); a small provincial town, not a modern city; the citadel on its hill; no
lettering.

## Results and placement

| # | Scene | File (planned) | Slide | Status |
|---|---|---|---|---|
| 1 | Forbidden City, summer 1900 | `forbidden-city-1900.jpg` | `question` | Not generated: generator down, then out of Canva AI credits |
| 2 | Queue cutting, winter 1912 | `queue-cutting-1912.jpg` | `china` | Not generated: generator down, then out of Canva AI credits |
| 3 | Morelos hacienda, about 1912 | `morelos-hacienda-1912.jpg` | `mexico` | Not generated: generator down, then out of Canva AI credits |
| 4 | Petrograd bread line, February 1917 | `petrograd-bread-line-1917.jpg` | `revolutions` | Generated 2026-12-16 in Jeff's Canva (media `MAHd2YE-Mb4`); download and full-size check still to do |
| 5 | Allied fleet in the Bosphorus, November 1918 | `bosphorus-fleet-1918.jpg` | `ottomans` | Not generated: generator down, then out of Canva AI credits |
| 6 | Ankara, October 1923 | `ankara-1923.jpg` | `close` | Not generated: generator down, then out of Canva AI credits |
