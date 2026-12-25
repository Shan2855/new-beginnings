# New Beginnings — Game Design Document

Shared between Claude (engine, systems, story scripting) and ChatGPT (art, story ideas, review).
Living document. Last updated 25 Dec 2026 (Phase 1).

## 1. Vision

A premium, immersive, replayable **life simulation told as an interactive story**. The player is a 28-year-old
who moves to Singapore for an MBA at SMU and has one year to build a life: grades, money, energy, a career and
the people they let close. Every choice costs something. Some doors only open because of who you have become.

Pillars:

1. **Your life, your trade-offs.** Time, money and energy are finite. Every choice spends one of them.
2. **People remember.** Friendship, romance and trust are tracked separately for every main character.
3. **Earned, not bought.** No premium currency. Locked choices open through relationships, skills, resources
   and earlier decisions, and the game tells you what was needed.
4. **Replayable.** Every chapter ends with a recap that shows what you missed and invites another run.
5. **Adult, warm, grounded.** Dating, nights out, money stress, ambition and homesickness. Romantic and flirty,
   never explicit.

Audience: adults 22–35, mobile first, sessions of 10–15 minutes (one chapter).

## 2. Core loop

```
Story scene → Choice (gated by stats / relationships / flags; may cost energy or money)
    → Effects (stats, relationships, flags, memories) → Next scene
Chapter → Life-sim planner (spend free time) → Big evening (route choice) → Cliffhanger
    → Chapter recap (deltas, locked choices passed, memories) → Next chapter / replay
```

## 3. Player state

| Stat | Range | Start | Meaning | Main sources / sinks |
|---|---|---|---|---|
| Money | S$ | 6,000 | Savings | Rent, nights out, outfits; later: internship salary, part-time work |
| Energy | 0–100 | 80 | Stamina this week | Late nights and work spend it; rest and calls home restore it |
| Academics (`grades`) | 0–100 | 50 | Class performance | Reading, study sessions; gates smart answers and case work |
| Confidence | 0–100 | 50 | Social courage | Bold choices, outfits, gym; gates flirting, speaking up, leading |
| Career (`career`) | 0–100 | 10 | Professional reputation and network | Research, coffee chats, recruiters; gates job opportunities |

Personality style at the start nudges stats: **Classic** (+6 Academics, +4 Career), **Confident** (+10 Confidence),
**Curious** (+6 Energy, +4 Confidence). Name and age are chosen by the player. `look` and `traits` are stored
for future appearance and personality customization.

### Relationships

Main cast: **Maya, Alex, Sophia, Noah**. Each has three 0–100 meters:

- **Friendship**: liking, fun, time together
- **Romance**: attraction and chemistry
- **Trust**: reliability and honesty; drives the deeper scenes and the confessions

Someone can adore you and still not trust you. The best endings need trust.

### Flags and memories

- **Flags** record decisions (`honest_mum`, `sophia_confronted`, `ch1_night`, `ch1_kiss`, …) and carry across chapters.
- **Memories** are journal moments the player sees in the Journal tab and the recap. Later chapters call back to them.

## 4. Choice design rules

| Kind | How it appears | Example |
|---|---|---|
| Free | Teal button | "Ask Maya what the cohort is really like." |
| Cost | Teal with a cost tag (−S$120, −10 Energy) | Buy a party outfit |
| Requirement met | Teal with a gold tag naming the stat that unlocked it | "Confidence": steal Alex's toast |
| Locked | Dark button, lock icon, **exact requirement and your current value** | "Needs Confidence 52 (you 50)" |
| Skill check | Free choice, outcome decided by stat vs difficulty, shown in a toast | Laksa quiz: Confidence 55 |

Rules:

- Every choice screen has at least one open option (the test harness enforces this).
- Locked options are visible on purpose: they show the player another path exists.
- Skill checks are deterministic (stat ≥ difficulty), so a replay with better stats changes the outcome.
- Romance needs build-up: a kiss requires earlier romance points and usually Confidence.
- Costs are paid when chosen. Running out of energy or money closes options; it never ends the game.

## 5. Season structure (10 chapters, ~10–15 min each)

| # | Title | Core beats | Systems spotlight |
|---|---|---|---|
| 1 | The First Night | Arrival, Noah, the café, orientation, the pitch, rooftop party, night route, recruiter text | All systems introduced |
| 2 | Cold Call | First classes, a brutal professor's cold call, study group forms, deadline disaster | Academics checks, group trust |
| 3 | Coffee Chats | Career week, the fair, coffee chats, first date (route from Ch 1) | Career gating, first date |
| 4 | After Hours | Big night out, chemistry, boundaries, consequences | Energy and money pressure, romance |
| 5 | Midterms & Mixed Signals | Exams collide with love life; Sophia rivalry peaks | Planner with heavy trade-offs |
| 6 | The Internship Hunt | Applications, case interview, networking | Career checks, earlier flags pay off |
| 7 | The Almost-Date | Jealousy, honesty, a choice between two people | Trust meters decide |
| 8 | A Weekend Away | Island trip with the cohort; secrets come out | Memories called back |
| 9 | The Offer | Offers (or not); money vs passion; relationship commitment | Outcomes branch on everything |
| 10 | Your New Chapter | Graduation; where you live, who you're with, what you do | Endings |

### Endings (target)

Career: dream offer (Harbourline), solid offer (Strand & Pike), founder path (with Alex), or going home.
Love: committed with Maya / Alex / Sophia, a best friendship with Noah, or single and thriving.
Combined into named epilogues (for example "The Lion City Power Couple" or "Back Home, Changed").

## 6. Cast

| id | Name | Role | Arc |
|---|---|---|---|
| maya | Maya | Cohort connector | Holds everyone together and has forgotten what she wants herself. Romance: warm, playful, needs honesty. |
| alex | Alex | The charmer | Ex-tech; laid off, hides it behind charm. Romance: flirty, needs trust before he lets you in. |
| sophia | Sophia | The front-runner | Rival turned ally; parents run a hawker stall. Romance: slow burn, needs respect and trust. |
| noah | Noah | Roommate, second-year | Mentor and best friend; the stabilizer. Friendship-first. |
| recruiter | Grace Lee (Harbourline Capital) | Head of Talent | The career door. Met through Career, research or Sophia. |
| director | Programme Director | Faculty | Announces the Industry Partner Project. |

Partner firms (fictional): **Harbourline Capital**, **Strand & Pike Consulting**.

## 7. UX

- Mobile portrait first (375 × 812 reference). Safe areas respected. Works at desktop width as a centred phone frame.
- Screens: Title (name, age, personality), Story (art, HUD, dialogue), Choices, Planner, Phone (SMS), Chapter card, Recap.
- Bottom nav: **Story · Profile · People · Journal · Chapters**.
- HUD: chapter and place, money, energy bar.
- Feedback: stat and relationship toasts, check results, memory saved.
- Save: automatic at every scene step (localStorage `nb_engine_v1`). Replay any reached chapter from its start snapshot.
- The V3 profile (`newBeginningsSave`) is read to pre-fill name, age and style.

## 8. Technical architecture

```
play.html               shell + screens (no build step)
engine/engine.js        state, effects, requirements, checks, saves, script runner
engine/ui.js            rendering: art, dialogue, choices, planner, phone, panels, recap
engine/ui.css           visual system (V3 palette: navy, paper, gold, teal)
data/cast.js            characters + art sources (sheet cells or single files, per expression)
data/places.js          locations + art sources (with tint/blur stand-ins)
data/chapters.js        season list
story/chN.js            one file per chapter: STORY.add(n, {start, scenes})
tests/playthrough.js    lint + random headless playthroughs (open play.html#test → NBTEST.all())
```

### Script format (summary)

```js
{ place: 'cafe' }                                  // change background
{ n: 'Narration' }  { me: 'Player line', e: 'smile' }  { th: 'Inner thought' }
{ c: 'maya', e: 'laugh', t: 'Character line' }
{ sms: 'noah', t: 'Text message' }                 // sms: 'me' for the player's own texts
{ fade: 'Title|subtitle' }                         // time skip card
{ add: { confidence: 2, 'maya.trust': 3, money: -40 } }
{ set: { flag: true } }   { memory: { id, t, d } }   { toast: 'text' }
{ if: "S.flags.cafe", then: [...], else: [...] }   // or { if: {...req}, go: 'scene' }
{ check: { stat: 'confidence', dc: 55, pass: [...], fail: [...] } }
{ choice: [ { t, add, set, cost, req, tag, memory, then | go } ], q: 'Prompt' }
{ plan: { q, sub, pick: 2, options: [ { t, desc, add, cost, req, set, then } ] } }
{ go: 'scene' }   { end: true }
```

`req` keys: any stat, `'<id>.<axis>'`, `flag`, `notFlag`, plus an optional `why` text for flag locks.

## 9. Quality bar (definition of done for a chapter)

- `NBTEST.all()` gives zero lint errors and 60/60 random playthroughs with no failures.
- 10–15 minutes estimated per playthrough. Every route reachable. At least one locked option on most choice screens.
- At least 3 memories. A cliffhanger that changes with earlier decisions.
- Checked at phone size in a real browser.

## 10. Collaboration

| Area | Owner | Where |
|---|---|---|
| Engine, systems, UI code, chapter scripting | Claude | `claude/game-engine` |
| Art (characters, places, UI art) | ChatGPT | `docs/ART_REQUIREMENTS.md` → `assets/art/…` |
| Story outlines and review | Both | this file + `docs/INTEGRATION_PLAN.md` |
| Merge to main / production | Human owner only | never automatic |

## 11. Open questions

1. Chapter 2 outline sign-off (the Cold Call professor, the study group mix).
2. Protagonist customization presets: how many, and should pronouns follow?
3. Monetization (if any) that keeps pillar 3 (earned, not bought): cosmetic outfits only?
4. Rename SMU and real places before any public release (kept for the private prototype).
