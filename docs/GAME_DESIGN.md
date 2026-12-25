# New Beginnings — Game Design Document

Shared between Claude (engine, systems, story scripting) and ChatGPT (art, story ideas, review).
Living document. Last updated 25 Dec 2026 (Milestone 2: deeper Chapter 1, long-term life-sim vision).

## 1. Vision

A premium, immersive, replayable **adult life simulation in Singapore, told as an interactive story**.
The player is a 28-year-old who moves to Singapore for an MBA at SMU. Over one season they **learn, earn,
socialise, explore, fall in love and build a career**, and the city keeps living around them whether or not they show up.

This is not a dating sim with homework, and not a career sim with a love interest. It's a life: chaotic nights
out with friends, karaoke disasters, game nights that end in arguments, case competitions, a side hustle in a
borrowed kitchen, salary negotiations, a weekend in Bali you can't afford, and a neighbour who knows everything.

### Pillars

1. **Your life, your trade-offs.** Time, money and energy are finite. Every choice spends one of them.
2. **The world is alive.** Every character has their own ambitions, secrets, relationships and bad days. Things
   happen between them when you're not in the room, and you hear about it later.
3. **People remember.** Friendship, romance and trust are tracked separately. Characters call back to what you
   said and did, sometimes chapters later.
4. **Earned, not bought.** No premium currency. Choices open through relationships, skills, resources and earlier
   decisions, and the game always tells you what was needed.
5. **Fun first.** Humour, chaos and warmth carry the story. Drama lands harder because the fun is real.
6. **Replayable.** Routes, hubs, locked choices and delayed consequences make a second run feel different.
7. **Adult, grounded, tasteful.** Dating, drinking, money stress, ambition, homesickness. Romantic and flirty,
   never explicit.

Audience: adults 22–35, mobile first.

## 2. Chapter length and pacing

**Target: 20–30 minutes of meaningful play per route per chapter** (Chapter 1 measures 20–27 min, average 24,
over 200 automated runs). Length comes from **choices, branches and payoffs, not narration**:

| Rule | Target per chapter |
|---|---|
| Decisions per route | 35–45 |
| Branching hubs (pick-N activities, who-to-sit-with, route picks) | 3–5 |
| Optional side conversations / activities | 8+ (a single run sees about half) |
| Locked choices visible per run | 4–8 |
| Callbacks to earlier choices | 10+ |
| New carry-over flags for later chapters | 15+ |
| Memories | 3–6 per run |
| Narration lines in a row | ≤ 3 (then a line of dialogue, a text or a choice) |

### Chapter shape (template)

```
Cold open (hook)  →  Morning / everyday life (texture, humour)  →  Main event (school, work or adventure)
→  Midday hub (who to spend time with: one deep side conversation)  →  Set piece (pitch, interview, game, trip)
→  Free time planner (life-sim trade-offs)  →  Evening hub (pick 3 of 6–8 activities)
→  Night route (one person, one twist)  →  Home  →  Cliffhanger that depends on your choices  →  Recap
```

## 3. Core loop

```
Story scene → Choice (gated by stats / relationships / flags; may cost energy or money)
    → Effects (stats, relationships, flags, memories) → Next scene
Chapter → hubs and planners (spend time) → set piece → night route → cliffhanger → recap → next chapter / replay
Season → career track × relationship track × lifestyle track → named ending
```

## 4. Player state

| Stat | Range | Start | Meaning | Main sources / sinks |
|---|---|---|---|---|
| Money | S$ | 6,000 | Savings | Rent, nights out, outfits, travel, investments; later: fellowship pay, internship salary, side hustle, bonuses |
| Energy | 0–100 | 80 | Stamina this week | Late nights, work and sport spend it; rest, home food and calls home restore it |
| Academics (`grades`) | 0–100 | 50 | Class performance | Reading, study sessions, cold calls; gates smart answers and case work |
| Confidence | 0–100 | 50 | Social courage | Bold choices, outfits, gym, wins; gates flirting, speaking up, leading |
| Career (`career`) | 0–100 | 10 | Reputation and network | Research, coffee chats, recruiters, competitions; gates job opportunities |

Personality style at the start nudges stats: **Classic** (+6 Academics, +4 Career), **Confident** (+10 Confidence),
**Curious** (+6 Energy, +4 Confidence). Name and age are chosen. `look` and `traits` are stored for future
appearance and personality customization (protagonist presets: see ART_REQUIREMENTS §2).

### Relationships

Main cast: **Maya, Alex, Sophia, Noah**. Each has **Friendship**, **Romance** and **Trust** (0–100).
Someone can adore you and still not trust you. The deepest scenes and the best endings need trust.

### Flags and memories

- **Flags** record decisions and carry across chapters (full list in §10).
- **Memories** are journal moments shown in the Journal tab and the recap. Characters quote them back later.

## 5. Systems roadmap: introduce progressively

Chapter 1 teaches the basics. Each later chapter adds one system, so nothing overwhelms the player.

| Chapter | New system | What it does |
|---|---|---|
| 1 | Stats, relationships, gated choices, checks, planner, activity hub, memories | The foundation (done) |
| 2 | **Weekly schedule** (done) | Spend 8 or 10 slots on case reading, recruiting, interview prep, office hours, tutoring, the kitchen, the fellowship case, study group, gym, a call home or rest. Effects scale per slot; each activity unlocks its own scene later in the week; skipping karaoke buys two extra slots. First budget (phone plan, gym, side income) introduced on Sunday. |
| 3 | **Phone and messages hub** | Optional text conversations between scenes; people text first, including about each other |
| 4 | **Budget and lifestyle** | Monthly bills, spending categories, lifestyle upgrades (a better room, gym membership, outfits) |
| 5 | **Skills** | Named skills that grow with use: Finance, Strategy, Pitching, Cooking, Charm, Fitness; they unlock options |
| 6 | **Applications and interviews** | Apply to firms; case and fit interviews as multi-step checks; offers with salary numbers |
| 7 | **Side hustle and investing** | Noah's chilli, Marcus's fellowship, a startup idea; profit, loss and risk |
| 8 | **Trips** | Group travel (Bali, Langkawi, KL); costs and memories; secrets come out on trips |
| 9 | **Offers and negotiation** | Compare offers; negotiate salary; choose city and life |
| 10 | **Endings** | Career × love × lifestyle → named epilogue |

Engine note: every system above is built from existing step types (choice, plan, check, flags) plus small
additions. Saves stay compatible.

## 6. Life content: the world outside class

Every chapter mixes at least **four of these six strands**, and no more than 40% of any chapter is academics or romance.

| Strand | Examples across the season |
|---|---|
| **Friends and chaos** | Karaoke where Alex refuses to give up the mic; game night that ends a friendship for 48 hours; a durian dare; locked out at 3 a.m.; cooking disaster at Rosie's |
| **Nightlife and fun** | Rooftop bars, Clarke Quay, a hawker crawl, a club with a terrible dress code, Halloween at Universal |
| **Sport and adventure** | Dragon-boat team, MacRitchie trail run, futsal league vs the bankers, cycling at East Coast, scuba (Sophia's page 41) |
| **Learning and competing** | Menon's cold calls, a regional case competition, a hackathon, learning Python or Excel for real, a negotiation class |
| **Career and money** | Coffee chats, recruiter calls, Harbourline insight week, interviews, Marcus's fellowship, salary talks, investing, a startup |
| **Lifestyle and ambition** | Shopping, upgrading your room, travel, a first suit, fine dining you can't afford, sending money home |

## 7. Season structure (10 chapters, 20–30 min each)

| # | Title | Core beats | New system | Detailed outline |
|---|---|---|---|---|
| 1 | The First Night | Arrival, Noah, Rosie, café, Menon, pitch, rooftop party, night route, Harbourline rivalry | Foundation | Playable |
| 2 | Cold Call | Menon's Monday, team-building war with Sophia, Harbourline interview or coffee, karaoke night, Rosie's kitchen | Weekly schedule | **Playable** (`docs/story/CHAPTER_2.md`) |
| 3 | Coffee Chats | Career week, Marcus's fellowship case, the team vote, game night chaos, dragon-boat tryouts, first date | Phone hub | **Playable** (`docs/story/CHAPTER_3.md`) — career fair, superday interviews, real offers and negotiation, Venture Sprint pitch, club night, first date |
| 4 | After Hours | Halloween, a night out goes wrong, money runs low, boundaries | Budget | outline pending |
| 5 | Midterms & Mixed Signals | Exams, Maya's wedding decision, Sophia rivalry peak, jealousy | Skills | |
| 6 | The Internship Hunt | Applications, case interviews, Alex's deadline, Noah's chilli launch | Applications | |
| 7 | The Almost-Date | Confession, choosing between two people, Pinnacle Pay scandal breaks | Side hustle | |
| 8 | A Weekend Away | Group trip to Bali; secrets out; the group nearly breaks | Trips | |
| 9 | The Offer | Offers (or not); money vs passion; commitment | Negotiation | |
| 10 | Your New Chapter | Graduation; where you live, who you're with, what you do | Endings | |

### Season-long arcs (seeded in Chapter 1)

| Arc | Seed in Ch 1 | Pays off |
|---|---|---|
| **The Harbourline slot**: only one team gets it; you vs Sophia | Menon's email | Ch 3 vote, Ch 6 project, Ch 9 offer |
| **Pinnacle Pay**: Marcus's company hides something; Priya walked away from Harbourline because of it | Marcus at the party, Priya's coffee chat, Menon's case | Ch 2 case, Ch 7 scandal |
| **Alex's deadline**: severance runs out in May | Café bill, lunch call, Clarke Quay | Ch 6 (internship or drop out) |
| **Alex × Sophia**: the bootcamp night | Registration, pitch, Maya's gossip, bridge | Ch 4–7 love triangle or reconciliation |
| **Maya's sister's wedding**: February, during midterms | Two truths, lunch, satay call | Ch 5 (go home or stay) |
| **Noah's Ark Chilli**: from a phone-booth kitchen to cafés | Kitchen jars, investment, Rosie's kitchen | Ch 2 kitchen, Ch 6 launch, Ch 9 exit? |
| **Sophia's parents**: Dad's back, the stall | Lunch tiffin, terrace text | Ch 3 visit, Ch 8 crisis |
| **Rosie**: the neighbour who adopts (or judges) you | MRT staircase, soup | Running thread; Ch 10 farewell |

### Endings (target)

Career: dream offer (Harbourline), solid offer (Strand & Pike), founder (Noah's chilli, or your own idea with
Alex), Marcus's company (rich, compromised), or going home on your own terms.
Love: committed with Maya / Alex / Sophia, best friends forever with Noah, or single and thriving.
Lifestyle: comfortable, stretched, or rich and lonely.
Combined into named epilogues, for example "The Lion City Power Couple", "Chilli Empire", "Corner Office, Empty
Flat" or "Back Home, Changed".

## 8. Cast

### Main four (relationship meters)

| id | Name | Who they are | Independent life (exists without you) | Secret / tension | Romance style |
|---|---|---|---|---|---|
| maya | Maya | Cohort connector from Delhi, second-degree black belt, group-chat queen | Sister Riya's wedding; Mum's spreadsheet of suitors; wants to start a community/events business | Deeply homesick; doesn't know what she wants | Warm, playful, needs honesty |
| alex | Alex | Ex-tech PM, food snob, karaoke menace | 110-hawker spreadsheet; secretly applying to food-tech startups | Laid off, not "left"; severance runs out in May; the bootcamp night with Sophia | Flirty, deflects, needs trust |
| sophia | Sophia | Ex-Big Four strategist, the notebook, front-runner | Parents' economic-rice stall in Toa Payoh; Dad's back; wants to learn to dive | Page 41; the bootcamp night with Alex; takes credit under pressure | Slow burn, needs respect and trust |
| noah | Noah | Second-year roommate, ex-engineer, optimist, chilli maker | Noah's Ark Chilli; parents in Penang; weekend market | Didn't get his internship return offer; ex Clara just got engaged | Friendship-first (romance possible later, opt-in) |

### Recurring supporting cast (introduced progressively)

| id | Name | Role | Introduced | Arc |
|---|---|---|---|---|
| rosie | Aunty Rosie | Neighbour, retired hawker (Rosie's Kitchen, 31 years) | Ch 1 | Adopts or judges you; her empty kitchen could save Noah's business |
| menon | Prof. Rajan Menon | Strategy professor, legendary cold-caller, ex-consulting partner | Ch 1 | Mentor or nemesis; knows more about Pinnacle Pay than he says |
| grace | Grace Lee | Head of Talent, Harbourline Capital | Ch 1 | The career door; asks one question; values stories over CVs |
| marcus | Marcus Wee | Alumnus founder, Pinnacle Pay (Harbourline-backed) | Ch 1 | Mentor, temptation, possible villain; the fellowship |
| priya | Priya Raman | Second-year, turned down Harbourline | Ch 1 | Knows the Pinnacle Pay secret; possible friend or romance (Ch 4+) |
| wendy | Wendy | Career office coordinator | Ch 1 (mention) | Quiet ally; tips about early programmes |
| junhao | Jun Hao | First-year, ex-army officer, dragon-boat captain | Ch 2 | New friend; sport strand; rival for Maya's attention? |
| valentina | Valentina | First-year from Bogotá, party organiser, chaotic | Ch 2 | New friend; nightlife strand; karaoke ally |
| daniel | Daniel Ho | Strand & Pike engagement manager, alumnus | Ch 2 | Alternative career path; honest about consulting life |
| mrstan | Mrs. Tan | Sophia's mother | Ch 2 (Sophia route) | Feeds you; judges your chopstick skills |
| kenji | "Laser Pointer" Kenji | First-year from Osaka, frameworks obsessive | Ch 1 (cameo), Ch 2 | Running gag; builds the best model in the cohort; lonely; cousin at Harbourline |
| arjun | Arjun Rao | VP, Harbourline Capital | Ch 2 | The interviewer who tries to break you; knows Pinnacle is overvalued |
| ong | Prof. Ong | Marketing professor | Ch 2 | Turns Noah's chilli into a live pricing case |
| ethan | Ethan | Undergrad you tutor | Ch 2 | Steady side income; comic relief |
| — | Lena, Omar | Overlooked first-years | Ch 2 (underdog team) | Quietly brilliant teammates if nobody else joins you |

Partner firms (fictional): **Harbourline Capital**, **Strand & Pike Consulting**, **Pinnacle Pay** (fintech).

## 9. Choice design rules

| Kind | How it appears | Example |
|---|---|---|
| Free | Teal button | "Ask Maya what the cohort is really like." |
| Cost | Teal with a cost tag (−S$120, −10 Energy) | Buy a party outfit |
| Requirement met | Teal with a gold tag naming the stat that unlocked it | "Confidence": steal Alex's toast |
| Locked | Dark button, lock icon, **exact requirement and your current value** | "Needs Confidence 52 (you 50)" |
| Flag-locked | Dark button with the reason | "Needs: read the case properly last night" |
| Skill check | Free choice; the stat is compared with a difficulty and the result is shown in a toast | Cold call bluff: Confidence 58 |
| Hub | Pick N of M activities, each once | Rooftop party: three of seven |

Rules:

- Every choice screen has at least one open option (the test harness enforces this).
- Locked options are visible on purpose: they show the player another path exists.
- Checks are deterministic (stat ≥ difficulty), so a replay with better stats changes the outcome.
- Romance needs build-up: a kiss needs earlier romance points and usually Confidence or Trust.
- Running out of energy or money closes options but never ends the game. Low energy shortens hubs.
- **Every big choice has a delayed consequence** recorded as a flag and listed in §10.
- **Callbacks**: when a flag is set, find at least one later scene that reacts to it (same chapter or later).

## 10. Carry-over flags (Chapter 1 → later chapters)

| Flag | Values | Set when | Read in |
|---|---|---|---|
| `transport` | taxi / shared / mrt | Getting from Changi | Ch 2 (Rosie, Marcus) |
| `helped_rosie`, `ignored_rosie`, `rosie_forgave` | bool | MRT staircase / soup | Rosie's attitude all season; `rosie_kitchen` |
| `met_marcus_early` | bool | Shared ride | Marcus remembers you |
| `honest_mum`, `called_mum`, `called_home` | bool | Mum at Changi / afternoon | Pitch close; Ch 2 family call |
| `uncle_tip` | bool | Taxi | Laksa answer |
| `noah_sauce`, `helped_noah_sauce`, `noah_offer`, `noah_motivated` | values/bool | Apartment, planner, party | Ch 2 kitchen, Ch 6 launch |
| `noah_invest` | 500 / time / no | Prata | Ch 3 profit share, Ch 6 launch, Ch 9 exit |
| `rosie_kitchen` | bool | Corridor at 3:40 a.m. | Ch 2 kitchen viewing |
| `noah_secret_known` | bool | Apartment | Noah confides about his job search |
| `cafe` | solo / noah / false | Midnight choice | Who knows you best on day two |
| `bill` / `alex_owes` | alex / split / you | Café bill | Alex repays; Ch 3 money reveal |
| `alex_lie_caught`, `alex_layoff_known`, `alex_secret_kept`, `alex_deadline_known`, `alex_pact` | bool | Café, lunch, Clarke Quay | Ch 6 deadline arc |
| `karaoke_promise`, `viral_duet` | bool | Café / DJ booth | Ch 2 karaoke night |
| `maya_wedding_known`, `told_maya_go_home`, `maya_wedding`, `promised_flashcards` | bool / go / deferral / undecided | Two truths, lunch, satay call | Ch 5 wedding decision |
| `maya_sundays`, `booth_photo`, `pirate_icon` | bool / romantic | Bay walk, photo booth | Recurring Sunday scenes, group chat |
| `prep`, `prep_deep` | bool | Stay-in reading | Sophia, Menon |
| `menon` | impressed / solid / bluffed / caught / honest | Cold call | Ch 2 Monday cold call difficulty |
| `lunch_with` | maya / alex / sophia / career | Lunch | Who opens up first in Ch 2 |
| `sophia_stall_known`, `offered_stall_visit` | bool | Lunch, terrace | Ch 3 Toa Payoh visit |
| `pitch_style`, `close`, `pitch_win` | values | Pitch | Ch 2 team-lead vote momentum |
| `sophia_credit` | confronted / private / let_go | After the pitch | Sophia rivalry tone |
| `knows_grace_tip`, `grace_question`, `recruiter_met`, `grace_impressed`, `harbourline_interview` | bool | Career office, Priya, party | Ch 2 interview / coffee |
| `met_priya`, `marcus_suspicion` | bool | Coffee chat, Marcus | Pinnacle Pay arc |
| `marcus_fellowship`, `marcus_questioned` | interested / curious / declined | Party | Ch 3 fellowship case |
| `notebook`, `notebook_confessed`, `notebook_lie` | returned / read / staff | Pool | Sophia trust; Ch 4 the lie surfaces |
| `alex_sophia_known`, `refused_gossip`, `alex_told_bootcamp`, `sophia_told_bootcamp`, `saw_bridge` | bool / values | Photo booth, routes | Triangle arc |
| `ch1_night` | maya / alex / sophia / noah | Night choice | Ch 2 opening |
| `ch1_kiss` | maya / alex / sophia | Kiss | Ch 2 awkward/sweet morning, team politics |
| `maya_sundays`, `alex_rematch`, `sophia_alliance`, `strand_contact`, `replied_now` | bool | Routes, ending | Ch 2 scheduled events |

### Carry-over flags (Chapter 2 → later chapters)

Chapter 2 normalizes older saves on entry (`ch1_kiss: true` → the night's name; `sophia_confronted` / `sophia_private` → `sophia_credit`).

| Flag | Values | Set when | Read in |
|---|---|---|---|
| `wk_<id>` | slots spent (case, recruit, iprep, office, kitchen, fellow, tutor, study, gym, home, rest) | Weekly schedule | Scenes all week; `case_deep` = 2+ case slots |
| `phone_plan`, `gym`, `side_income`, `invested` | cheap/premium · fancy/free/river · tutoring/invest/freelance/none · 1000 | Sunday budget with Noah | Ch 4 budget system (monthly costs), Ch 7 investing |
| `tutor_regular`, `family_help` | bool | Tutoring with Ethan, call home | Ch 4 income; family guilt / pride |
| `maya_status`, `deferral_email`, `wedding_invite` | moment/start/see · strong/sent · bool | Sunday brunch, Thursday | Ch 3 date planner, Ch 5 wedding |
| `laksa_rank`, `alex_money_seen`, `alex_card` | honest/coconut/flattered · talked/covered/ignored · stopped/used | Katong, Lau Pa Sat | Alex money arc, Ch 6 deadline |
| `stall_helped`, `mrs_tan_approves`, `sophia_label`, `rivals_pact`, `merge_floated`, `sophia_money_talk` | values | Sophia Sunday, midnight library | Ch 3 Tans' dinner, Sophia trust |
| `kitchen_deal`, `kitchen_rent`, `paid_kitchen_gap`, `chilli_ready`, `chilli_price`, `chilli_breakeven`, `noah_path` | rosie · 600/700/800/900 · values | Rosie's Kitchen, Ong's class, Friday | Ch 3 chilli launch, Ch 6 scale-up |
| `menon2`, `said_footnote11`, `menon_respect`, `menon_warned` | star/solid/survived/disaster · bool | Monday cold call, office hours | Menon mentor/nemesis; Ch 7 scandal |
| `marcus_breakfast`, `marcus_fellowship` (`fast`/`pending`/`declined`), `marcus_wary`, `asked_marcus_direct`, `conflict_of_interest` | values | Monday call, Tanglin, Friday | Ch 3 Saturday breakfast, Ch 7 scandal (fellowship = S$1,500/month income) |
| `priya_ally`, `priya_hint`, `told_priya` | bool / later | Monday, prata supper | Ch 3 Priya's secret (Vietnam directors) |
| `read_spreadsheet`, `returned_spreadsheet`, `forwarded_spreadsheet`, `sophia_knows_leak`, `leak_confessed`/`leak_denied` | bool | Tuesday spreadsheet, karaoke, coffee cart | Sophia trust; Maya spite; Ch 4 the lie surfaces |
| `team_maya`, `team_alex`, `team_kenji`, `team_val`, `team_jun` | you / sophia / maybe | Recruiting hub, Friday | Ch 3 project scenes, who sits where |
| `team_merge`, `team_underdog`, `team_short`, `pitch_angle` | bool · growth/governance/vietnam/team | Friday deadline, team meeting | Ch 3–6 Harbourline project |
| `karaoke`, `covered_ktv`, `karaoke_ban`, `sophia_at_ktv` | bool | Wednesday | Valentina loyalty, Room 7 banned for a week |
| `insight_week`, `grace_pinnacle_answer`, `strand_interest`, `kenji_cousin` | yes/maybe/no/waitlist · honest/diplomatic/praise · strong/ok/weak/coaching | Thursday | Ch 3 career fair, Ch 6 applications |
| `vote_win`, `vote_score`, `vote_bonus` | bool / number | Friday vote | Who presents first to Harbourline |
| `ch2_kiss` | maya / alex / sophia | Karaoke corridor or clock tower | Ch 3 first date |
| `alex_still_sophia`, `dragon_promise`, `jun_story` | bool | Corridor, recruiting, river | Triangle; Ch 3 dragon-boat tryouts |
| `alex_team` / `ch2_end` | you / sophia / merged | Friday 4:59 p.m. | Ch 3 opening (Alex's call, Sophia + Marcus's invite, or Menon's "close the door") |

## 11. UX

- Mobile portrait first (375 × 812 reference). Safe areas respected; long choice lists scroll on small phones.
- Screens: Title, Story (art, HUD, dialogue), Choices, Planner, Hub, Phone (SMS), Chapter card, Recap.
- Bottom nav: **Story · Profile · People · Journal · Chapters**.
- HUD: chapter and place, money, energy bar. Feedback: stat/relationship toasts (max 4 at once), check results, memories.
- Save: automatic at every scene step (localStorage `nb_engine_v1`). Replay any reached chapter from its start
  snapshot. Old saves pointing at renamed scenes restart that chapter safely.

## 12. Technical architecture

```
play.html               shell + screens (no build step)
engine/engine.js        state, effects, requirements, checks, counters, saves, script runner
engine/ui.js            rendering: art, dialogue, choices, planner, phone, panels, recap
engine/ui.css           visual system (V3 palette: navy, paper, gold, teal)
data/cast.js            characters + art sources (sheet cells or single files, per expression)
data/places.js          locations + art sources (with tint/blur stand-ins)
data/chapters.js        season list
story/chN*.js           chapter N, split by part: STORY.add(n, {start, scenes}) then STORY.scenes(n, {...})
tests/playthrough.js    lint + random headless playthroughs (open play.html#test → NBTEST.all())
docs/story/CHAPTER_N.md detailed storylines before scripting
```

### Script format (summary)

```js
{ place: 'cafe' }                                  // change background
{ n: 'Narration' }  { me: 'Player line', e: 'smile' }  { th: 'Inner thought' }
{ c: 'maya', e: 'laugh', t: 'Character line' }
{ sms: 'noah', t: 'Text message' }                 // sms: 'me' for the player's own texts
{ fade: 'Title|subtitle' }                         // time skip card
{ add: { confidence: 2, 'maya.trust': 3, money: -40 } }
{ set: { flag: true } }   { inc: 'counter' }   { memory: { id, t, d } }   { toast: 'text' }
{ if: "S.flags.cafe", then: [...], else: [...] }   // or { if: "...", go: 'scene' }
{ check: { stat: 'confidence', dc: 55, pass: [...], fail: [...] } }
{ choice: [ { t, if, add, set, inc, cost, req, tag, memory, then | go } ], q: 'Prompt' }
{ plan: { q, sub, pick: 2, options: [ { t, desc, add, cost, req, set, then } ] } }
{ week: { q, sub, slots: 8, options: [ { id, t, desc, add, cost, req, max, if, set, then } ] } }  // sets wk_<id> = slots
{ run: "S.flags.x = ..." }                         // small computed state (also on choice options)
{ go: 'scene' }   { end: true }
```

Hub pattern: a scene whose choice options carry `if: "!S.flags.p_x"`, `set: { p_x: true }`, `inc: 'hub_n'` and
`go` to an activity scene that ends with `{ go: 'hub' }`; the hub starts with `{ if: "(S.flags.hub_n||0) >= 3", go: 'after' }`.

## 13. Quality bar (definition of done for a chapter)

- `NBTEST.all()`: zero lint errors (including unreachable scenes) and 60/60 random playthroughs with no failures.
- 20–30 minutes estimated per route. Every route reachable. 4+ locked options per run.
- 3+ memories. 10+ callbacks. A cliffhanger that changes with earlier decisions.
- At least four of the six life strands (§6).
- Checked at phone size in a real browser.

## 14. Collaboration

| Area | Owner | Where |
|---|---|---|
| Engine, systems, UI code, chapter scripting | Claude | `claude/game-engine` |
| Art (characters, places, UI art) | ChatGPT | `docs/ART_REQUIREMENTS.md` → `assets/art/…` |
| Story outlines and review | Both | this file, `docs/story/`, `docs/INTEGRATION_PLAN.md` |
| Merge to main / production | Human owner only | never automatic |

## 15. Open questions

1. Playtest feedback on Chapters 1–3 (pacing, offer difficulty, romance pacing) before Chapter 4 is scripted.
2. Protagonist customization presets: how many, and should pronouns follow?
3. Should Noah be a romance option (opt-in, later), or stay friendship-only?
4. Monetization (if any) that keeps pillar 4 (earned, not bought): cosmetic outfits only?
5. Rename SMU and real places before any public release (kept for the private prototype).
