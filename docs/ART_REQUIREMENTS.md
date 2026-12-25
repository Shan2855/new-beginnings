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

**Count for Chapter 1 main cast (P1): 8 + 7 + 8 + 8 + 5 = 36 character files.**

### Supporting cast (new in Milestone 2): these appear in the expanded Chapter 1

They speak now, but without a sprite. Each file arriving makes them appear automatically once added to `data/cast.js`.

| id | Who | Look (for the artist) | Expressions | P |
|---|---|---|---|---|
| `rosie` | Aunty Rosie, 68, neighbour, retired hawker | Small, sharp-eyed Chinese-Singaporean auntie, floral blouse, reading glasses on a chain, plastic bag of vegetables | neutral, smile, angry (the "durian look"), laugh | P1 |
| `menon` | Prof. Rajan Menon, 55, strategy professor | Thin Indian-Singaporean man, linen shirt, silver stubble, no notes, piercing eyes, faint smile | neutral, smirk, surprised | P1 |
| `grace` | Grace Lee, 40s, Head of Talent, Harbourline | Sharp navy suit, short bob, name badge, wine glass, unreadable | neutral, smile | P1 |
| `marcus` | Marcus Wee, 34, alumnus fintech founder | Open-collared shirt, very expensive watch, slicked hair, magnetic grin; slightly too much | neutral, smile, smirk | P1 |
| `priya` | Priya, 29, second-year, ex-Harbourline intern | Sharp blazer over T-shirt, braid, guarded expression, coffee in hand | neutral, smile, serious (`sad` key) | P2 |

**Supporting cast for Chapter 1: 4 + 3 + 2 + 3 + 3 = 15 files.** Same canvas and framing rules as the main cast.

### Chapter 2 cast (P1 for Chapter 2 — the chapter is playable now; these replace the name-plate-only fallback)

Chapter 2 is scripted. Until a file exists, these characters speak with a coloured name plate and no portrait,
which works but feels thin. Ordered by screen time.

| id | Who | Look | Expressions | Scenes | P |
|---|---|---|---|---|---|
| `valentina` | Valentina, 30, first-year from Bogotá, ex-live-events producer | Curly hair, bold gold earrings, sequins at all times, huge smile | neutral, laugh, flirty, shy (`sad` key) | Sunday text, recruiting, the karaoke birthday, the S$480 bill | P1 |
| `kenji` | Kenji, 31, first-year from Osaka, ex-analyst | Neat shirt buttoned to the top, round glasses, laser pointer clipped to pocket, laptop under arm | neutral, smile, serious | Menon's class (the matrix), the spreadsheet, recruiting, the karaoke mic-off | P1 |
| `junhao` | Jun Hao, 32, first-year, ex-army captain | Athletic, buzz cut, dragon-boat team T-shirt, very upright posture | neutral, smile (rare), angry | River run, recruiting (pull-ups), karaoke | P1 |
| `mrstan` | Mrs. Tan, 58, Sophia's mother, runs an economic-rice stall | Apron, hair net, ladle, sharp eyes, warm but formidable | neutral, smile, angry | Sunday at the stall (Sophia route) | P1 |
| `arjun` | Arjun Rao, 38, VP at Harbourline | Perfect navy suit, no tie, expensive watch, unreadable face | neutral, smirk, serious | Thursday interview | P1 |
| `ong` | Prof. Ong, 50s, marketing professor | Bright scarf, reading glasses on a chain, holds a jar of chilli | neutral, laugh | Tuesday pricing class | P2 |
| `daniel` | Daniel Ho, 34, Strand & Pike engagement manager | Tired consultant, rolled sleeves, loosened tie, lanyard, kind eyes | neutral, smile | Thursday Strand chat | P2 |
| `wendy` | Wendy, 40s, career office | Cardigan, lanyard, coffee mug that says 'You've got this' | neutral, smile | Thursday recovery path | P2 |
| `ethan` | Ethan, 19, undergrad you tutor | Hoodie that says 'I CAN'T EVEN', backpack, earbuds | neutral, laugh | Monday tutoring | P3 |
| `ktv` | KTV manager | Polo shirt, clipboard, very tired | neutral, angry | Karaoke | P3 |

**Chapter 2 cast: 4 + 3 + 3 + 3 + 3 + 2 + 2 + 2 + 2 + 2 = 26 files** (P1 alone: 16). Riya texts only and needs no art.

### Delivered by ChatGPT (art-cast-wave-1, commit 0b4dac2)

`rosie`, `menon`, `grace`, `marcus`, `valentina` — neutral portraits are wired into the game. Extra expressions listed above are still wanted.

### Chapter 3 people still using placeholders (P2)

| id | Who | Look | Expressions |
|---|---|---|---|
| `victor` | Victor Lim, MD at Crane Whitfield (bank) | 50s, grey suit, taps his watch, no smile | neutral, smirk |
| `ines` | Inès Moreau, CEO of Lumen AI | 40s, French, black turtleneck, cropped hair, intense | neutral, smile |
| `hana` | Hana Park, product director at Tessera | 30s, Korean, hoodie under blazer, warm | neutral, smile |
| `mrtan` | Mr. Tan, Sophia's father, hawker | 60s, singlet, towel on shoulder, bad back | neutral, smile |

### Chapter 3 places still using stand-ins

`fair` (career fair hall), `tower` (CBD office lift lobby), `nightclub`, `maxwell` (hawker centre at night), `eastcoast` (beach park at night), `river` (dragon boats at Kallang), `gamenight` (living room), `flat`.

### Still coming in Chapter 3 (P2)

| id | Who | Look | Expressions |
|---|---|---|---|
| `lena` | Lena, ex-nurse from Manila (underdog teammate) | Calm, hair tied back, cardigan, notebook | neutral, smile |
| `omar` | Omar, ex-teacher from Cairo (underdog teammate) | Warm, beard, chinos, marker in hand | neutral, smile |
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
| `mrt` | MRT arrival route | Empty late-night MRT carriage, bright, spotless, one suitcase, a durian in a red bag | Night | P1 |
| `corridor` | Rosie's soup, 3:40 a.m. corridor | HDB-style open corridor, 14th floor, shoe racks, potted plants, plastic stool, city lights beyond the railing | Late night | P1 |
| `kopitiam` | Breakfast with Noah | Coffee shop with ceiling fans, marble tables, plastic chairs, uncle at the drinks counter | Morning | P1 |
| `lawn` | Lunch on the Green | Campus lawn with white tents, buffet tables, a big shady tree | Midday | P1 |
| `pool` | Party: the notebook | Rooftop infinity pool at night, loungers, skyline, someone fully clothed in the water | Night | P1 |
| `hawker` | Later chapters | Hawker centre, stalls, crowds, ceiling fans | Day | P2 |
| `library` | Ch 2 Sophia Sunday, spreadsheet, recruiting, Friday team room, midnight study | University library, tall windows, glass study pods, level 4 at night with humming lights | Day / Night | P1 |
| `mrt` | Ch 2 commute | MRT train carriage, standing passengers | Day | P2 |
| `interview` | Ch 6 / Ch 9 | Glass meeting room, city view, corporate | Day | P2 |
| `beach` | Ch 8 weekend | Island beach at golden hour | Sunset | P3 |
| `karaoke` | Ch 2 Valentina's birthday | Private KTV room, neon, sofa, two mics, screen with lyrics | Night | P1 |
| `kitchen` | Ch 2 Rosie's Kitchen (Noah route, kitchen nights) | Old hawker kitchen behind a shuttered stall: steel counters, giant woks, dust sheets, one working light; a framed photo of a laughing man above the stove | Day / Night | P1 |
| `stall` | Ch 2 Sunday at the Tans' stall (Sophia route) | Economic-rice stall in a busy hawker centre, trays of dishes, Mrs. Tan with a ladle; queue of aunties | Morning | P1 |
| `boardroom` | Ch 2 Harbourline interview | Glass meeting room, 40th floor, Marina Bay view, two chairs, one water glass | Day | P1 |
| `gamenight` | Ch 3 game night | Small living room, board game chaos, snacks, fairy lights, people mid-argument | Night | P2 |
| `river` | Ch 3 dragon-boat tryouts | Kallang River at dawn, dragon boats, paddles, mist | Dawn | P2 |
| `fintech` | Ch 3 Pinnacle Pay office | Flashy start-up office: neon logo, bean bags, a gong, glass walls | Day | P2 |
| `laksa` | Ch 2 Alex route Sunday | Katong street: three laksa stalls in a row, Peranakan shophouses, bowls on a steel table | Morning | P1 |
| `club` | Ch 2 Marcus breakfast | Colonial members' club dining room: ceiling fans, white tablecloths, rattan chairs, gliding waiters | Morning | P1 |
| `menon_office` | Ch 2 office hours | Professor's office: floor-to-ceiling books, one thriving plant, a framed photo with a minister | Day | P2 |

**Count for Chapter 1 (P1): 14 backgrounds** (9 from Milestone 1 + 5 new). **Chapter 2 adds 7 P1** (`library`, `karaoke`, `kitchen`, `stall`, `boardroom`, `laksa`, `club`) and 1 P2 (`menon_office`). Chapter 2 also reuses `kopitiam`, `bedroom`, `classroom`, `lawn`, `corridor`, `satay`, `prata`, `bay`. Chapter 3 adds `gamenight`, `river`, `fintech`.

## 4. UI art (optional, P2)

| File | Use | Spec |
|---|---|---|
| `assets/art/ui/chapter_<n>.webp` | Chapter title card art | 1080 × 1920, moody key art for each chapter |
| `assets/art/ui/cover.webp` | Title screen | 1080 × 1920, protagonist + city, space at top for the logo |

## 5. Hand-off

Commit new files to `v3-illustrated-foundation` (or a branch `chatgpt/art-*`) under the paths above.
Claude will wire them in `data/cast.js` / `data/places.js`; no other code changes are needed.
