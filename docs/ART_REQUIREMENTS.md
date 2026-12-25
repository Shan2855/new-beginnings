# Art requirements — for ChatGPT (image generation)

Owner of this list: Claude (engine). Owner of the art: ChatGPT. Status date: 25 Dec 2026.

`play.html` already runs on the existing art (`assets/art/characters.webp`, `player.webp`, `locations.webp`).
Everything below **adds** to that; nothing existing is overwritten. Missing files fall back automatically
(expressions → neutral; places → a tinted stand-in), so art can arrive one file at a time.

## 1. Delivery rules (please follow exactly)

| Rule | Value |
|---|---|
| One file per image | **No sprite sheets** for new art. One character + one expression per file. |
| Format | `.webp`, quality ~85. Characters **with transparent background (alpha)**. Backgrounds without alpha. |
| Character canvas | **1024 × 1536** portrait (2:3). Figure framed from **top of head to mid-thigh**, head top ~6% from the top edge, centred, feet/legs cropped by the bottom edge. Same framing and camera height for every file of the same character, so expressions swap without the figure jumping. |
| Background canvas | **1080 × 1920** portrait (9:16), phone-first. Keep the important detail in the middle 60% (the dialogue box covers the bottom 25%). |
| Style | Match the existing painted look: semi-realistic digital painting, soft cinematic lighting, warm highlights, navy/teal shadows. Same faces, hair, skin tones and proportions as the current sheet. |
| Naming | `assets/art/characters/<id>_<expression>.webp`, `assets/art/characters/<id>_<outfit>_<expression>.webp`, `assets/art/places/<place>.webp` (ids below, lowercase, no spaces). |
| Content | Adult characters (late 20s), tasteful. Flirty is fine; no nudity. No real logos or brand names; SMU campus may be evoked but not with real signage. |

## 2. Characters and expressions

The script already uses these expression keys (`e:` in `story/ch1.js`). Priority **P1 = needed for Chapter 1**,
P2 = Chapters 2–3, P3 = later.

| Expression key | Description for the artist | P |
|---|---|---|
| `neutral` | Relaxed, attentive, slight smile (exists for all four in the sheet; please also deliver as single files) | P1 |
| `smile` | Warm open smile, eyes engaged | P1 |
| `laugh` | Mid-laugh, eyes crinkled, head slightly tilted back | P1 |
| `shy` | Looking down/aside, small embarrassed smile, hand near face or neck | P1 |
| `surprised` | Eyebrows up, lips parted, body slightly back | P1 |
| `sad` | Downcast eyes, soft frown, shoulders lowered | P1 |
| `angry` | Narrowed eyes, tight jaw, arms crossed or hand on hip | P2 |
| `flirty` | Half-lidded eyes, playful smile, chin slightly down, leaning in | P1 |
| `smirk` | One-sided smile, raised brow, confident | P1 |

### Per character (ids are fixed — used in code)

| id | Who | Expressions needed (P1 unless noted) | Signature pose |
|---|---|---|---|
| `player` | Protagonist (current `player.webp`: South Asian man, dark shirt, white tee, backpack) | neutral, smile, laugh, shy, surprised, sad, flirty, smirk | Hand on backpack strap (arrival); hands in pockets (default) |
| `maya` | Cohort connector, warm, expressive, burgundy top | neutral, smile, laugh, shy, surprised, sad, flirty | Waving / both hands animated |
| `alex` | The charmer, olive jacket, easy confidence | neutral, smile, laugh, shy, surprised, sad, flirty, smirk | Leaning, one hand in pocket |
| `sophia` | The front-runner, cream blouse, leather notebook | neutral, smile, laugh, shy, surprised, sad, angry, smirk | Holding notebook against chest |
| `noah` | Roommate, second-year, friendly, blue shirt | neutral, smile, laugh, shy, smirk | Carrying grocery bags (P2) |

**Count for Chapter 1 (P1): 8 + 7 + 8 + 8 + 5 = 36 character files.**

### Outfits (P2 — Chapter 1 works without them)

Suffix the outfit before the expression, e.g. `maya_party_flirty.webp`. Deliver `neutral`, `smile`, `flirty` for each.

| Outfit id | Description | Characters |
|---|---|---|
| `party` | Rooftop evening wear: dark, elegant, a little daring | player, maya, alex, sophia |
| `campus` | Smart casual for class / orientation, lanyard | player, maya, alex, sophia, noah |
| `home` | Lounge clothes, T-shirt, relaxed | player, noah |

### Future player customization (P3 — design only, no files yet)

The engine stores `look` and `traits` on the save. For a later phase we want the protagonist selectable as
**2–4 presets** (e.g. man / woman, two skin tones), each with the same expression set. Please keep the protagonist's
framing identical across presets so they can be swapped without code changes.

## 3. Backgrounds (places)

Six exist in `locations.webp`. The engine currently fakes the rest with tints and blur. Each one below
replaces a stand-in the moment its file exists (the code change is one line in `data/places.js`).

| Place id | Scene in Chapter 1 | Description | Time | P |
|---|---|---|---|---|
| `taxi` | Ride from Changi | Back seat of a Singapore taxi, city lights through the window, expressway | Night | P1 |
| `bedroom` | Stay-in / ending | Small HDB-style bedroom, desk, window with city glow, fan | Late night | P1 |
| `hall` | Orientation | University lecture hall / auditorium, rows of seats, stage, projector | Day | P1 |
| `classroom` | Pitch icebreaker | Seminar room, U-shaped tables, whiteboard, laptops | Day | P1 |
| `rooftop` | Welcome party | Rooftop bar 50+ floors up, bay skyline, string lights, people silhouettes | Night | P1 |
| `bay` | Maya night walk | Waterfront promenade, skyline reflected in the water, lamp posts | Night | P1 |
| `clarke` | Alex night | Riverside nightlife strip, neon shophouses, river reflections, bridge | Night | P1 |
| `satay` | Maya night | Street-food lane, charcoal smoke, plastic stools, string lights | Night | P1 |
| `prata` | Noah night | 24-hour prata shop, fluorescent light, steel tables, open kitchen | 3 a.m. | P1 |
| `hawker` | Later chapters | Hawker centre, stalls, crowds, ceiling fans | Day | P2 |
| `library` | Ch 2 study | University library, tall windows, study pods | Day | P2 |
| `mrt` | Ch 2 commute | MRT train carriage, standing passengers | Day | P2 |
| `interview` | Ch 6 / Ch 9 | Glass meeting room, city view, corporate | Day | P2 |
| `beach` | Ch 8 weekend | Island beach at golden hour | Sunset | P3 |

**Count for Chapter 1 (P1): 9 backgrounds.**

## 4. UI art (optional, P2)

| File | Use | Spec |
|---|---|---|
| `assets/art/ui/chapter_<n>.webp` | Chapter title card art | 1080 × 1920, moody key art for each chapter |
| `assets/art/ui/cover.webp` | Title screen | 1080 × 1920, protagonist + city, space at top for the logo |

## 5. Hand-off

Commit new files to `v3-illustrated-foundation` (or a branch `chatgpt/art-*`) under the paths above.
Claude will wire them in `data/cast.js` / `data/places.js`; no other code changes are needed.
