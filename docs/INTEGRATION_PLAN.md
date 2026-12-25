# New Beginnings × Lion City Hearts — technical assessment and integration plan

Branch: `claude/game-engine` (created from `v3-illustrated-foundation` @ 9daa6ac, local only, not pushed).
Nothing on `main` or `v3-illustrated-foundation` has been changed, and no artwork has been touched.

## 1. What each version is

| | New Beginnings V3 (repo) | Lion City Hearts (Claude prototype) |
|---|---|---|
| Files | `index.html` (one file: CSS, story, engine), `v3-art.js` + `v3-art.css` (art layer), `assets/art/*.webp` | `index.html` (engine + UI), `art.js` + `sprites.js` (drawn SVG fallback art), `story/ch1–3.js`, `img/images.js` (image manifest), `add-images.ps1` |
| Story model | Scene graph: every node is one screen of text plus 1–3 choices or "Continue" | Scripted steps: one line per tap, inline branches, conditional steps, flags, jumps between scenes |
| Content | Chapter 1, about 40 nodes (around 4–5 minutes) | Chapters 1–3, about 570 steps each (10–15 minutes each), 4 date routes per chapter |
| Cast | Maya, Alex, Sophia, Noah (roommate) and a fixed player (male) | Kai, Elena, Rohan, Mei (love interests), Tomás (flatmate), Victoria (rival), Prof. Lim, Farah, and a player you create yourself |
| Stats | money, energy, grades, confidence, careerReputation; per character friendship / romance / trust (0–100) | smarts, network, charm, cash, gems; one relationship score per character; free-form flags |
| Art | Painted, semi-realistic. A 2×2 character sheet (alpha), a player sprite (alpha), a 2×3 sheet of 6 locations | Code-drawn SVG (rejected by you); can load image files with SVG fallback |
| Save | Whole state saved to localStorage on every scene | Checkpoint saved to localStorage at each step; per-chapter start snapshots for replay; claude.ai reload-safe |
| UI | Top stats bar, location tag, speaker plaque, dialogue panel, teal choice buttons, bottom nav (Story / Profile / People / Chapters), panels | Tap-to-advance dialogue box, sprite slide-in, choice overlay, phone text messages, time-skip cards, stat toasts, chapter-end card, character creator, gem choices |
| Deploy target | Vercel static site (per README) | claude.ai artifact link |

## 2. Findings in the V3 branch

1. **The art is good and on target.** The four characters, the player and the six locations are consistent in style. The character sheet and player have transparency. The locations sheet has none, which is correct for backgrounds.
2. **The art layer is bolted on.** `v3-art.js` watches the DOM with a MutationObserver and re-crops the sprite sheets whenever the dialogue text changes. It works, but every engine change can break it. Art should be chosen by the engine, from data.
3. **Sprite sheets are cropped by percentage.** That only works while every cell is the same size and the figures are framed the same way. In `characters.webp` the four figures are framed differently (bottom-row figures start lower). Single files per character and expression are safer.
4. **Only 6 places exist** (`airport`, `city`, `room`, `cafe`, `campus`, `office`), and only one expression per character.
5. **The story engine is minimal.** It has no flags in conditions, no inline branches, no multi-line scenes, no chapter loading, and chapter 1 is hard-coded into the top bar. `careerReputation` is used but never shown. `choose()` checks for `"chapter2"` twice.
6. **Real names:** the scenes say "SMU · ORIENTATION". Using a real university's name is fine for a private game. If this is ever shared publicly, a fictional school name is safer.
7. **The player is fixed.** `player.webp` is one specific man. That suits "playing as myself", but it rules out the character creator unless more player art is made.

## 3. What to keep

**From New Beginnings V3**
- All artwork in `assets/art/`, unchanged.
- The cast that has art: Maya, Alex, Sophia, Noah and the player.
- The three-axis relationship model (friendship, romance, trust) and energy / money / grades / confidence / career reputation. It is richer than mine and fits a life simulation.
- The emotional beats from Chapter 1: Mum's message on arrival, the roommate meeting, the late-night café, and the recruiter text cliffhanger.
- The location tag, the bottom navigation, and the Profile and People panels.
- The 10-chapter season outline.

**From Lion City Hearts**
- The story engine and its script format (`STORY.add(n, {...})`): tap-through lines, conditions, flags, inline branches, scene jumps, chapter loading.
- Saving: per-step checkpoints, per-chapter snapshots for replay, and recovery when the claude.ai page reloads.
- Presentation pieces: phone text-message overlay, time-skip cards, stat-change toasts, chapter-end summary, premium "gem" choices (optional).
- The image manifest with fallback, so missing art never breaks a scene.
- Chapters 1–3 story content: the plot beats, the cold call, the case deck crisis, the career fair, Victoria's sabotage and the four date routes. These would be re-cast onto the New Beginnings characters (see section 5).
- The automated random-playthrough test.

**Retire**
- My SVG character drawings (keep them only as an invisible fallback, or drop them).
- The MutationObserver art layer, once the engine picks art itself.

## 4. Target architecture on `claude/game-engine`

```
index.html            (untouched until you approve the switch)
play.html             new entry point while we build
engine/engine.js      story runner, state, conditions, save/load
engine/ui.js          dialogue, choices, phone, toasts, panels, nav
engine/ui.css         one visual style, built around the painted art
data/cast.js          characters: name, colour, art per expression
data/places.js        place id -> background (atlas cell or file)
data/chapters.js      season outline (10 chapters)
story/ch1.js ...      one file per chapter, LCH script format
assets/art/...        existing art, untouched; new art added beside it
tests/playthrough.js  random playthrough of every chapter
```

**Unified state (one save schema, versioned)**
```js
{ v: 1, name, age, style,
  stats: { money, energy, grades, confidence, career, gems },
  rel: { maya: { friendship, romance, trust }, ... },
  flags: {}, chapter, done: [], pos: { scene, i } }
```
- Script effects: `add: { money: -12, 'maya.romance': 2, 'noah.friendship': 3 }`. Shorthands from my chapters map over: `smarts`→`grades`, `charm`→`confidence`, `network`→`career`, `cash`→`money`.
- Save migration: an old `newBeginningsSave` from V3 loads into the new schema, so nobody loses progress.

**Art lookup**: `cast.maya.art = { neutral: {sheet:'characters', cell:[0,0]}, smile: 'assets/art/maya_smile.webp' }`. Sheet cells and single files both work, and any missing expression falls back to neutral.

## 5. Cast reconciliation (needs your decision)

| Story role | New Beginnings (has art) | Lion City Hearts equivalent |
|---|---|---|
| Roommate / best friend | Noah | Tomás |
| Warm connector, love interest | Maya | Mei (and parts of Elena) |
| Charming rival, love interest | Alex | Rohan (and parts of Kai) |
| Ambitious classmate, rival or love interest | Sophia | Victoria / Elena |
| Professor, career coach | — (no art) | Prof. Lim, Farah |

My recommendation: make the New Beginnings cast the core, because they already have art. Port my chapter 1–3 beats onto them, and keep Prof. Lim and Farah as supporting characters until their art exists.

## 6. Phased plan

1. **Engine port**: build `play.html` with the engine, unified state, art lookup over the existing sheets, and the bottom nav and panels. Keep `index.html` as it is.
2. **Chapter 1 merge**: one Chapter 1 that combines the V3 arrival (Mum, Noah, the café, Sophia at orientation, the recruiter text) with the LCH welcome party and the night-out choice. Target 10–15 minutes.
3. **Chapters 2–3**: re-cast my existing chapters onto Maya, Alex, Sophia and Noah.
4. **Art requests for ChatGPT**: 2–3 expressions per main character as single transparent files, plus the places chapters 1–3 need (rooftop bar, hawker centre, lecture room, career fair, Clarke Quay, satay street, prata shop, beach).
5. **Test**: random playthroughs of every chapter, plus checks at phone size.
6. **Review**: open a pull request from `claude/game-engine` for you and ChatGPT to review. Merging and deployment are your call.

## 7. Open decisions
1. Which cast: the New Beginnings cast (recommended), the Lion City Hearts cast, or a mix?
2. Fixed player (the current art) or a character creator?
3. A real school name or a fictional one?
4. Keep premium gem choices?
5. Can I push `claude/game-engine` to GitHub, or keep it local for now?
