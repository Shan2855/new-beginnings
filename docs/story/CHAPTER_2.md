# Chapter 2 — Cold Call

Detailed storyline. **Status: scripted and playable** in `story/ch2*.js` (Sunday `ch2.js`, Monday–Tuesday `ch2_week.js`, Wednesday–Thursday `ch2_karaoke.js`, Friday `ch2_friday.js`, scheduled-week scenes `ch2_days.js`, budget + team meeting + Monday morning + vote campaign `ch2_life.js`, pricing class `ch2_class.js`). The script adds to this outline: a Sunday budget with Noah, a Tuesday pricing case on Noah's chilli, scenes for each scheduled activity, a midnight-library / prata alternative for karaoke skippers, a Thursday-night debrief, a Friday vote campaign and the first team meeting (pitch angle). Estimated 17–25 min per route by the harness (reading at 200 wpm, 9 s per decision).

**Timeframe:** Sunday → Friday of week one.
**Logline:** You have six days to survive Menon's cold call on Marcus Wee's company, build a team that can beat
Sophia's for the only Harbourline slot, and keep a group of brand-new friends from splitting into two camps.
**New system:** the **weekly schedule** (§2). **Strands:** academics, career, friends and chaos (karaoke),
side hustle (Rosie's Kitchen), romance (route follow-up), family.
**New recurring characters:** Valentina (party organiser, chaos), "Laser Pointer" Kenji (gets a real arc).

---

## 1. Scene list

### 2.1 Sunday morning: the morning after (route-dependent cold open)

Opens on whoever you spent the night with in Ch 1 (`ch1_night`), with a different tone if `ch1_kiss` is set.

| `ch1_night` | Sunday scene | Key choices | Flags |
|---|---|---|---|
| maya | Sunday satay pact moves to brunch; Maya hungover and mortified (if kiss) or giddy. Riya texts a wedding-outfit poll mid-brunch. | Define what last night was (if kiss): "a moment" / "a start" / "let's see". Help with the outfit poll (fun). If `maya_wedding==='deferral'`: help draft the email to the programme office. | `maya_status` (moment/start/see), `deferral_email` |
| alex | Laksa rematch, three stalls in three hours (if `alex_rematch`/kiss); you rank them, and he's genuinely nervous about your verdict. He gets a bank alert mid-meal. | Rank honestly or flatter. Pay or let him (callback `bill`). Ask about the alert, or don't. | `laksa_rank`, `alex_money_seen` |
| sophia | 7 a.m. Toa Payoh (if `offered_stall_visit`): you help Mrs. Tan run the stall while Mr. Tan rests. Chaos: you're terrible at portioning; the aunties in the queue love you anyway. | Work the stall (−20 energy, +Sophia trust, +Mrs. Tan) or bring breakfast and go. If kiss: Sophia introduces you as "a classmate". Correct her, or let it go. | `stall_helped`, `mrs_tan_approves`, `sophia_label` |
| noah | Rosie's Kitchen viewing (if `rosie_kitchen`), otherwise a failed hunt for a commercial kitchen around Bugis. Dust sheets, a giant wok, Rosie's late husband's photo still on the wall. | Negotiate rent with Rosie (check Confidence 55 or `helped_rosie` auto-pass). Offer to clean it yourselves. If `noah_invest==='time'`: you draft the business plan tonight. | `kitchen_deal` (rosie/none), `kitchen_rent` |

**Side texts on Sunday (phone):** Mum asks for photos; Grace Lee or Strand & Pike confirms a time if you
replied (`replied_now`); Marcus sends the fellowship case if `marcus_fellowship==='interested'`, and an unknown
number sends "Valentina here!! karaoke wednesday for my bday, you're coming, non-negotiable 🎤".

### 2.2 Sunday night: the weekly schedule (new system)

A new planner screen: **10 slots** (morning and evening, Mon–Fri), each slot one activity. Teaches the system
with a clear purpose: Monday's cold call and Friday's team vote.

| Activity | Effect | Notes |
|---|---|---|
| Read the Pinnacle Pay case | +Academics, unlocks Monday answers | 1 slot = basic, 2 slots = `case_deep` (finds the footnote about "related-party revenue") |
| Study group (with Maya / Alex) | +Academics, +friendship | Choose who; the other notices |
| Recruit teammates | +Career, adds a recruit | Each slot = one conversation (see 2.5) |
| Harbourline / Strand & Pike prep | +Career | Needed for Thursday |
| Noah's kitchen (evenings) | +Noah trust, chilli progress | Only if `kitchen_deal` |
| Fellowship case for Marcus | +Career, +money later | Only if interested; deadline week three |
| Gym / run | +Confidence, +energy cap | |
| Rest | +Energy | Low energy closes Friday options |
| Call home | +Confidence, family thread | |
| Free evening | Random event (see 2.6) | |

Wednesday evening is pre-filled: **Valentina's karaoke birthday** (you can skip it for 2 free slots, with consequences).

### 2.3 Monday 8:30: the cold call (set piece)

Menon opens on you as promised. A **three-question chain**, each a choice plus a check:

1. "What does Pinnacle Pay actually sell?" Easy if the case was read; bluffing is a Confidence check, harder if
   `menon==='caught'`.
2. "Should Harbourline have acquired a stake at that valuation?" Options shaped by `case_deep`, `did_research`,
   `marcus_questioned`.
3. "What's in footnote 11?" Only answerable with `case_deep`: related-party revenue, 30% of income from a
   company Marcus also owns. The room goes silent. Menon: "Interesting. We'll come back to that."

Outcomes: `menon2` = star / solid / survived / disaster. Sophia gets the follow-up question either way, and
**she builds on your answer** (if `sophia_alliance` or `notebook==='returned'`) or **dismantles it** (if
`sophia_credit==='confronted'`). Kenji throws in a 2×2 matrix that accidentally makes your point.

Callback: if `menon==='impressed'`, Menon raises the bar: "Footnotes, I said."

### 2.4 Monday lunch: Marcus calls

Marcus has heard (everyone hears everything). If you raised footnote 11, he invites you to breakfast at a
private club: charming, faintly threatening, and offering the fellowship "fast-tracked".
Choices: accept breakfast (Tue morning slot, +money option later, `marcus_breakfast`), decline, or tell Priya
(if `met_priya`): she goes pale and says "Not on the phone."

### 2.5 Mon–Thu: building the team (the war with Sophia)

You need three teammates by Friday. Sophia is recruiting too, and she's good at it. Each recruit is a short
scene, unlocked by schedule slots. **Friends must pick sides**, and it hurts.

| Candidate | What they want | How to win them | If Sophia gets them |
|---|---|---|---|
| **Maya** | To be seen as more than "the glue" | Offer her the presenter role (`maya_believed` helps); don't treat her as a given | Maya joins Sophia "for the experience" and avoids you for a day |
| **Alex** | Money and a paid internship (May deadline) | `alex_pact` = auto-yes; otherwise trust 15+ or Career 25 | **Sophia asks him first.** See the cliffhanger |
| **Kenji** | Respect for his frameworks | Laugh with him, not at him; he's brilliant at Excel | Sophia makes him "head of analytics" and wins him |
| **Valentina** | Fun, and an impressive team | Show up at karaoke (2.6) | She joins whoever she sang with |
| **Jun Hao** (cameo) | Discipline | Career 30 or a good cold call | Teaser for Ch 3 dragon boat |

Ethical choice: Sophia's team spreadsheet lands in your inbox by mistake (Kenji's fault). Read it and counter
her offers (`read_spreadsheet`, big advantage, trust risk later), return it unread (+Sophia trust), or forward it
to Maya ("look how she rates us"). Maya is hurt by her rating, and the Maya–Sophia conflict deepens.

### 2.6 Wednesday night: Valentina's karaoke birthday (friends and chaos)

A private KTV room in Bugis, twelve people, a two-hour booking that becomes five. A comedy set piece with hub choices:

- **Song choice** (duet partner = relationship moment): Alex (if `viral_duet`, the "rooftop duo" reunion and
  the room chants), Maya (Bollywood medley; she's shockingly good), Sophia (she refuses, then destroys a 90s
  ballad; if `notebook_confessed`, she dedicates it "to people who tell the truth").
- **The bill problem:** Valentina's card is declined; someone has to cover S$480. Split / you cover /
  Alex quietly tries to cover and can't (callback `alex_money_seen`).
- **The incident:** Kenji and Alex have a mic-off. The neighbouring room complains. A manager appears.
  Talk your way out (Confidence check) or everyone gets banned "for one week".
- **The late moment:** someone corners you in the corridor: whoever has the highest romance. A flirtation
  scene; kiss possible (romance gates); `ch2_kiss`.
- Skipping karaoke gives 2 free slots, but Valentina joins Sophia and the group chat roasts you.

### 2.7 Thursday 4 p.m.: Harbourline (career set piece)

| Flag | Scene |
|---|---|
| `harbourline_interview` | Insight-week interview with Grace Lee and a VP: one fit question, one mini-case (Indonesian port; `did_research` helps), and Grace's curveball: "What do you think of Pinnacle Pay?" Answer honestly (risky), diplomatically, or praise it. |
| `recruiter_met` | Coffee with Grace: shorter, warmer; she mentions the insight week "might still have a place". |
| `strand_contact` | Daniel Ho (Strand & Pike): honest about consulting life; an alternative path is seeded. |
| none | Wendy at the career office; Kenji has a cousin at Harbourline (comic, but it works). |

Flags: `insight_week` (yes/maybe/no), `grace_pinnacle_answer`.

### 2.8 Friday: the vote and the deadline (cliffhanger)

- Morning: the cohort votes on team leads; momentum comes from `pitch_win`, `menon2`, karaoke, recruits.
- Afternoon: team sheets due at 5 p.m. You submit (with whoever you recruited); a hard choice if you're one
  short: take whoever's left (Kenji?) or merge with Sophia (an alliance ending, `team_merge`).
- 4:58 p.m.: Alex hasn't signed with anyone.

**Cliffhanger (varies):**
- If Alex is not on your team: a text from Alex: *"Sophia asked me first. Before you hear it from her: I said yes.
  And there's something else. Can we talk tonight? Not about the project."*
- If Alex is on your team: Sophia's text: *"Congratulations. You took the one person I needed. You don't know
  what you've started."* Then a calendar invite from Marcus Wee: **"Breakfast. Saturday. Just us."**
- If `team_merge`: Menon's email: *"An unusual choice. Harbourline has asked to meet your merged team on Monday.
  So has Pinnacle Pay. That is not a coincidence."*

---

## 2. Callbacks used (from Chapter 1)

`ch1_night`, `ch1_kiss`, `maya_wedding`, `alex_rematch`, `offered_stall_visit`, `rosie_kitchen`, `helped_rosie`,
`noah_invest`, `menon`, `prep_deep`, `did_research`, `marcus_fellowship`, `marcus_questioned`, `met_priya`,
`sophia_credit`, `notebook`, `notebook_confessed`, `sophia_alliance`, `viral_duet`, `karaoke_promise`, `bill`,
`alex_pact`, `alex_layoff_known`, `maya_believed`, `harbourline_interview`, `recruiter_met`, `strand_contact`,
`replied_now`, `pitch_win`.

## 3. New carry-over flags

`maya_status`, `deferral_email`, `laksa_rank`, `alex_money_seen`, `stall_helped`, `mrs_tan_approves`,
`sophia_label`, `kitchen_deal`, `kitchen_rent`, `case_deep`, `menon2`, `marcus_breakfast`, `team` (member ids),
`read_spreadsheet`, `team_merge`, `valentina_side`, `karaoke_ban`, `ch2_kiss`, `insight_week`,
`grace_pinnacle_answer`, `alex_team` (you/sophia).

## 4. Trade-offs checklist

| Type | Trade-off in this chapter |
|---|---|
| Academic | Case reading slots vs everything else; Menon's chain |
| Financial | Kitchen rent, karaoke bill, Marcus's money; Alex's money problem |
| Career | Harbourline prep vs team recruiting; Marcus's breakfast |
| Friendship | Recruiting friends means some say no or pick Sophia; the spreadsheet |
| Romance | Route follow-up vs karaoke corridor moment; Sophia's "classmate" label |

## 5. Art and places needed

Places: `karaoke`, `kitchen`, `stall`, `boardroom` (+ existing). Characters: `valentina`, `mrstan`, `menon`, `grace`, `marcus`, `priya`.
