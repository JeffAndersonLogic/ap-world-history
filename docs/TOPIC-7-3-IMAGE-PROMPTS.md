# Topic 7.3 Image Prompts: AI Historical Reconstructions for the Deck

**Written 2026-12-17** in the 7.3 build. Jeff asked for five or six photorealistic cinematic
reconstructions that "minimize repetition and are historically accurate", so each picture below sits
in a different place, year, light and kind of scene: a trench in Flanders in winter, London's rooftops
at night, a factory floor, a cinema in the dark, the East African bush in the dry season, and a cemetery
in France in spring. Together they follow the topic's spine: the front froze (the trench), the war
reached civilians and cities (the airship), governments mobilized the home front (the factory) and its
minds (the cinema), the colonies were made to serve (the carriers), and the cost was counted (the
cemetery). **None shows fighting, a wound or a body.** The killing is told on the slides and in real
objects (the Cheshire Regiment photograph, Sargent's *Gassed*), never pictured by a generator.

They were generated in Canva's image generation (there is no Gemini key in the build container),
placed full-bleed on the 16:9 page of an existing Canva design (`DAHdwZldSuQ`), exported as 1920x1080
JPGs at quality 92, checked at full size and in close crops against their lists, and only then copied
to `assets/images/topics/7-3/`.

**The same trim on every picture.** Each export was cropped to its top-left 1830 by 1029 pixels and
scaled back to 1920 by 1080 (Lanczos, JPEG quality 86). That removes any generator mark from the
bottom-right corner the same way on all six. None of the six showed one at full size, so the trim is a
precaution kept identical across the set.

**Retries.** Canva's generator allows about one picture every few minutes; a call made sooner fails
with "must have required property 'jobId'", which is a rate limit, not a refusal. The munitions,
cinema and airship prompts each needed more than one attempt for that reason; the prompt recorded
below is the one that produced the file. No prompt was refused for its content.

Rules these pictures live under (`docs/PRESENTATION-AUTHORING.md`, "AI-generated images"): on a slide
each carries exactly `Historical Reconstruction - AI Generated` (the visuals carry `ai: true` in
`teacher/data/topic-7-3-presentation-assets.js`); **never in the Evidence Lab** and never called
evidence; a picture that fails a "check before use" item is made again or dropped. The lesson page's
lecture cards do not use them, because the lesson renderer has no AI label; the cards carry real
objects from Commons instead.

## Shared style line (in each prompt)

Photorealistic cinematic historical reconstruction, wide 16:9 film still, documentary realism, 35mm
film grain, no text, no lettering, no watermark.

## 1. A trench line in Flanders, December 1914 (the question slide)

File: `trench-line-flanders-1914.jpg` · Canva media `MAHd_-8QdgQ`

**Prompt as used.** "Photorealistic cinematic historical reconstruction, wide 16:9 film still,
documentary realism, 35mm film grain, muted winter colors. Absolutely no text, no lettering, no signs,
no watermark anywhere. Flanders, Belgium, at dawn in December 1914: a newly dug zigzag trench line runs
away across a flat, waterlogged farm field under low grey mist. The trench walls are raw brown clay
reinforced with sandbags and wooden planks; a few coils of barbed wire on wooden stakes stand in front
of it. Water lies in the bottom of the trench. Three soldiers in long greatcoats and soft wool caps
stand quietly with shovels, their breath visible in the cold. Bare pollarded willow trees and a ruined
brick farmhouse in the far distance. A calm, empty band of pale grey sky across the top third of the
frame. Quiet, cold, still. Historically accurate to 1914: no steel helmets, no tanks, no modern
equipment, no bodies, no fighting."

**Check before use.** Soft caps, no steel helmets (passed: British steel helmets were issued only from
late 1915 into 1916); sandbags, planks and wire on stakes (passed); flat wet Flanders ground with
pollarded willows (passed); no bodies, no fighting (passed); no text or mark (passed).

## 2. An airship over London at night, 1915 (the deadlock slide, new weapons reaching cities)

File: `airship-london-1915.jpg` · Canva media `MAHeABUO7-Y`

**Prompt as used.** "Photorealistic cinematic historical recreation, London at night, 1915. View from
a rooftop of terraced brick houses with chimney pots and slate roofs. High in the dark sky, a long
silver-grey cigar-shaped rigid airship is caught in the crossing beams of three white searchlights from
the ground. On the rooftop in the foreground, seen from behind and slightly to the side, a man in a
cloth cap and wool coat and a woman in a dark shawl look up at it. Faint gas street lamps below, a
church spire on the skyline, light haze. No fire, no explosions, no smoke, no damage, no blood. Muted,
period-accurate colors, 35mm film grain, deep shadows, natural moonlight. No text, no words, no logos,
no watermark."

**Check before use.** A rigid airship with gondolas under the hull, not a blimp or an aircraft (passed);
searchlight beams converging on it (passed); terraced brick houses, chimney pots, slate (passed); cloth
cap and shawl, no modern clothing (passed); no fire, bombs or damage (passed); no text or mark
(passed). **One liberty, kept and noted:** a few windows and street lamps are lit, where London's
lighting was dimmed under wartime restrictions from 1914 and 1915. It does not change what the slide
teaches, and the slide notes do not claim the city was lit.

## 3. A munitions factory, 1917 (the home-front slide)

File: `munitions-factory-1917.jpg` · Canva media `MAHeAKeq78A`

**Prompt as used.** "Photorealistic cinematic still, Britain, 1917. Interior of a vast wartime factory:
a long brick-and-iron shed with sawtooth skylights letting in pale morning light. Rows of young women
workers in loose khaki-brown overalls and mob caps that cover their hair, standing at long wooden
benches, carefully filling rows of polished brass cases by hand with small scoops from shallow trays of
yellow powder. A female supervisor in a darker smock walks the aisle holding a clipboard. Overhead line
shafting and leather drive belts, hanging lamps, stacked wooden crates, a hand-painted wall sign reading
"NO MATCHES". Soft haze in the air, muted earth tones, 35mm film grain, documentary realism, no modern
equipment."

**Check before use.** Overalls and mob caps covering the hair (passed); sawtooth skylights, line
shafting and belts (passed); a "NO MATCHES" sign, the one piece of lettering allowed, because filling
sheds banned anything that could strike a spark (passed, it reads correctly); hanging electric lamps
(passed, plausible for a 1917 factory); no men in uniform, no fire (passed); no other text or mark
(passed). The words "brass cylinders" in an earlier draft were changed to "brass cases" so the picture
shows shell cases, not something else.

## 4. A cinema audience watching *The Battle of the Somme*, August 1916 (the media slide)

File: `cinema-somme-film-1916.jpg` · Canva media `MAHeADHmdAM`

**Prompt as used.** "Photorealistic cinematic historical reconstruction, wide 16:9 film still,
documentary realism, 35mm film grain. Absolutely no text, no lettering, no signs, no watermark
anywhere. Inside a crowded small British picture house in August 1916, seen from the back of the hall
in the dark. Rows of wooden seats filled with ordinary people seen from behind and in profile: women in
wide-brimmed hats and long coats, older men in flat caps and bowler hats, a few boys, an elderly woman
holding a handkerchief. Every face is turned toward a large pale screen at the far end showing a
flickering black-and-white silent film of a grey, misty open landscape with tiny distant figures
walking. A single beam of light from the projector booth cuts through drifting smoke above the
audience. An upright piano beside the screen with a pianist in silhouette. Ornate plaster walls, wall
lamps turned low. Quiet, solemn mood. Historically accurate to 1916: no modern seats, no modern
clothing, no colour on the screen."

**Check before use.** Audience from behind in flat caps and hats (passed); projector beam through haze
(passed); a pianist beside the screen, since the film was silent (passed); black-and-white film of
soldiers crossing ground, nothing violent on the screen (passed); no text or mark (passed).

## 5. Carriers in East Africa, 1917 (the colonies slide)

File: `carriers-east-africa-1917.jpg` · Canva media `MAHeAKsn-Uo`

**Prompt as used.** "Photorealistic cinematic historical recreation, East Africa, 1917, dry season. A
long single-file line of African porters walks along a narrow dusty track through open bush country
with flat-topped acacia trees and tall dry grass, under a hazy afternoon sun. Each man carries a wooden
box, a bundle or a sack balanced on his head, steadying it with one hand. They wear simple cotton
shorts or wrapped cloth, some with a numbered tin tag on a cord around the neck, barefoot or in
sandals. The line stretches back into the distance and out of sight. In the middle distance, one
European officer in a khaki uniform and pith helmet walks beside the line holding a notebook. Dust in
the air, warm muted colors, 35mm film grain, documentary realism. No weapons, no guns, no fighting, no
injuries, no text, no words, no logos, no watermark."

**Check before use.** Loads carried on the head on grass head-rings (passed); identity discs on cords,
which the Carrier Corps issued so men could be named and paid (passed: the generator drew round discs
without visible numbers, which is fine at slide size); a line that runs out of sight, to show the
scale (passed); a British officer in khaki walking beside the line, not driving the men (passed); no
weapons, no injuries, no caricature (passed); no text or mark (passed).

## 6. A war cemetery in northern France, spring 1919 (the closing slide)

File: `war-cemetery-france-1919.jpg` · Canva media `MAHd_5MkTh0`

**Prompt as used.** "Photorealistic cinematic historical reconstruction, wide 16:9 film still, soft
overcast spring light, documentary realism, 35mm film grain. Absolutely no text, no lettering, no
signs, no watermark anywhere. Northern France in spring 1919, a few months after the end of the First
World War. A newly laid-out military cemetery on a gentle slope of churned farmland: long straight rows
of simple plain wooden crosses, hundreds of them, stretching into the distance, each the same height,
freshly painted white. A few civilian labourers in flat caps and waistcoats and two men in plain khaki
uniform without helmets work quietly with spades and a wheelbarrow, setting out a new row with a taut
string line. Bare shell-scarred trees and low ruined farm walls on the horizon, with the first green
grass returning to the mud. A calm, empty band of pale sky across the top of the frame. Quiet,
mournful, orderly. Historically accurate to 1919: no stone headstones yet, no modern vehicles, no
modern clothing, no flags, no weapons, no people grieving dramatically."

**Check before use.** Wooden crosses, not stone headstones (passed: the Imperial War Graves
Commission's stone headstones replaced the wooden crosses through the 1920s); laborers and soldiers
without helmets (passed); shattered trees and ruined walls (passed); no weapons, no flags (passed); no
text or mark (passed).

## Not made, and why

Every beat that has a real object uses it instead of a reconstruction: the Somme slide uses John
Warwick Brooke's photograph of the 11th Cheshires in a captured trench (July 1916), the posters slide
uses the Kitchener and Flagg posters, and the Gandhi slide uses Brooke's photograph of Indian cyclist
troops on the Somme road (July 1916). A reconstruction is used only where no verified photograph or
object was available to the build, or where the scene (an audience, a factory floor at work, a line of
carriers) is the point.

## After review pass 1 (2026-12-17)

- **munitions-factory-1917.jpg:** the history reviewer noted the cases look like brass, while shell
  bodies filled with explosive were steel. Kept as a labeled reconstruction; its description now says
  "shell cases", and the slide notes tell the teacher the colour is the artist's, not evidence.
