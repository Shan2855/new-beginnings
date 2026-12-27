# Stakes upgrade — Chapters 5–10: review notes

Companion to `SEASON_STAKES_UPGRADE.md` (the brief) and `SEASON_STAKES_CONTRACT.md` (the implementation contract).

## Changelog for the player (spoiler-free)

- **Chapter 5:** midterms are now a showdown. A surprise competition, a promise you can't keep perfectly, a message that lands wrong, and a rival with an offer you didn't see coming.
- **Chapter 6:** internship season is an auction. Live interview rounds, offers that change under you, a contract with fine print, a Lunar New Year you won't forget, and a twist the night before work starts.
- **Chapter 7:** your first week goes wrong in a way only your job could, on the same evening you promised to be somewhere else. Payday, a karaoke game with real stakes, and a 1 a.m. message.
- **Chapter 8:** every weekend getaway goes differently, and none of them goes to plan. Competitions, a question someone has been avoiding, and a call about Monday.
- **Chapter 9:** one permanent job, two finalists. A rival firm, a finding that breaks your answer, a rooftop party and the truth about Pinnacle Pay.
- **Chapter 10:** graduation week brings one last offer that could change everything, then an ending shaped by your whole year. There are six very different ones.
- Your progress, relationships, money and past decisions carry over exactly. Nothing resets.

## How it fits the save system

- New scenes only, in 20 files `story/ch{5..10}_u*.js`, loaded right after each chapter's existing files. Scene ids are `u5_` … `u10_`. Chapters 6–10 switch `NB.story.ch[n].start`; Chapter 5 already starts in ChatGPT's Case Cup pilot.
- Every legacy Chapter 5–10 scene array is unchanged and still addressable. A save sitting inside a legacy scene continues on the legacy graph, then plays the later chapters in their upgraded form. Each upgraded opening scene carries an inert `if` step (`u*_use_legacy` / `u*_legacy_route`, never set) that keeps the legacy graph linked for lint.
- Pilot edits, string-only: `story/ch5_stakes.js` `{go:'c5_open'}` → `{go:'u5_sunday'}` (one step); `story/ch6_stakes.js` `{go:'c6_open'}` → `{go:'u6_open'}` (four steps). Step counts and indices are unchanged. `tests/stakes-compat.cjs` now expects `u5_sunday` / `u6_open` at those exits, and its "old build" also excludes the `_u` files.
- Every upgraded chapter still sets all legacy output flags (`c5_*` … `c10_*`), so the legacy and upgraded graphs interoperate. Payments use the same guards as before (`c7_paid`, `c8_paid`, `c9_paid`, `u6_cup_paid`) plus new one-off guards (`u6_dec_paid`, the investment payout, the cup prize, the flat deposit).

## Tests

| Test | Result |
|---|---|
| `tests/save-persistence.cjs` | PASS |
| `tests/cloud-sync.cjs` | PASS (offline fakes only) |
| `tests/season-progression.cjs` | PASS: pre-expansion Chapter 3 save → Chapter 4 |
| `tests/season-full.cjs` | PASS: Chapter 3 checkpoint → 10 with 84 cold reloads; chapter 11 sentinel, done 1–10; export/import on a new device; lint 1–10; 84 seeded journeys; all six endings |
| `tests/stakes-compat.cjs` | PASS: all five Case Cup results; Chapter 6 payoff paid exactly once across reloads |
| `tests/stakes-season.cjs` (new) | PASS: details below |
| `tests/check-backup.cjs <file>` (new, manual) | Runs a player's exported backup offline on a copy and finishes the season on 6 seeds. PASS on two stand-in backups (Chapter 4 boundary; mid legacy Chapter 5). The original file is byte-identical afterwards. |

`tests/stakes-season.cjs` covers:
- A pre-upgrade Chapter 4 boundary save plays the upgraded Chapters 5–10; Ch1–4 checkpoints stay identical.
- **Old mid-chapter saves for every chapter 5–10** resume with identical state and pending step (scenes `c5_monday`, `c6_valentine`, `c7_case_noah`, `c8_ubin2`, `c9_present`, `c10_menon`) and finish the season.
- Every chapter starts in its upgraded graph from a boundary save.
- **Reload determinism:** the same seeded journey with and without a cold reload every 9 taps ends in byte-identical state (3 seeds × 6 chapters), so no payment or one-off effect repeats.
- Lint 1–10 clean and zero engine warnings.
- 127 seeded journeys: random, broke-and-exhausted, three partner routes, and all eight Chapter 3 internship states.
- Observed in one run: endings scholar 31, home 39, career 23, hopeful 20, startup 6, love 4; summer jobs tech, research, none, noah, pp, hawkr, sp, ai, ib; relationships single 52, slow 28, dating 14, friends 29.

`npm run build` was not run on this machine (no `node_modules`). Please run it in CI or Vercel.

## Coverage by chapter

Decisions per route come from seeded runs (Chapter 1 → N).

| Ch | Decisions | Pivotal choices → distinct outcomes → downstream effect |
|---|---|---|
| 5 | 34–46 | Case Cup (winner / runner-up / lost / spectator / declined) → founder introduction to Nurul (`u5_founder_intro`), Chapter 6 screening and waitlist help. Kenji's CaseCraft offer (joined / countered / declined; pays once) → Chapter 6 ally or rival, December bootcamp. Tuesday promise vs Menon's clinic (`u5_collision`) → which exam answers you can earn and who sends the misread message (`u5_misread`, fixed or not) → Chapter 6 CNY second chance, Chapter 8 avoided question. Midterm top / pass / struggle → TA, office hours or recovery; research-job eligibility. Ends on "a firm asked about you by name" (it's Marcus). |
| 6 | 37–45 | December (home S$640 / market +S$240 / bootcamp / rest). Firm changes for offer holders (earlier start, seat test, Lumen pay cut that can be countered, team matching, Hawkr raise, Pinnacle upgrade) or a 90-second screen for hunters (real rejection, one late second slot). Three-round live superday → `u6_audition` offer / waitlist / reject. Marcus's contract with clauses 7, 9 and 11 → sign / renegotiate / extension / refuse / withdraw (`u6_terms`). CNY relationship surprise (`u6_heart`). Evidence from public records (`c6_evidence` 0–3). May deadline vs graduations (`u6_deadline`). Night-before twist by job (`u6_twist`). |
| 7 | 34–39 | Crisis for each of the ten jobs: dig / escalate / patch, a diagnosis mini-case, a teammate choice → `u7_crisis`, `u7_teammate`. The 4:40 collision with the evening promise (boundary / negotiate / cover / owe Sophia / stay) → `u7_evening`. Friday meeting → `u7_manager` trust / neutral / doubt → Chapter 9 offer terms. Weekend opportunity vs Dad's 60th. Payday spend (treat / home / invest in Noah / buffer) → Chapter 9 payoff. KTV wheel and truth jar → partner step or almost-date. 1:12 a.m. cliffhanger. |
| 8 | 31–34 | Trip (Bugis free / Ubin S$20 / Sentosa S$150–260 / Penang S$320–460), each with its own competition and surprise (cancelled boat, overbooked hotel, changed flight with paid or free fixes, Adaeze's call) → `u8_surprise`. The avoided question (`u8_question`, reads `u5_misread`). Back a friend's ambition or your own (`u8_support`) → Chapter 10 friend payoff. Repair a missed promise or rivalry (`u8_repair`). Noah's decision. Monday message. |
| 9 | 33–44 | You vs Celeste for one permanent slot; Northlight interview clash (`u9_overcommit` risk). A finding that breaks your answer: flag / both versions / bury / share. Final presentation → `u9_case` → win / lose / conditional win / Pinnacle offer paused by the review. Evidence: with Priya / alone / hand over / step back → `c9_mystery`, `c9_review` (dated independent review; no criminal claims). Rooftop party: games, flirting, Adaeze's venture pitch, Noah's goodbye. Negotiation (leverage / buffer / bonus / bluff / accept), leaving the other firm cleanly, final payslip once. Earlier spend pays off. `u9_commitment`. |
| 10 | 36–37 | Last-chance hook (relocation / merger / study abroad / final round) → `u10_last_chance`. Menon's last cold-call duel (S$150 once). Noah and Valentina reveal. A friend's own dream (reads `u8_support`). Pick three of five farewells. Bumboat party. Friday decision. Graduation (parents fly in S$1,200 or watch online). Final choices → six endings, each with its own epilogue scene, set fourteen months later, with three choices. |

Known gaps:
- Chapter 8 runs 31–34 decisions, just under the 35–50 target.
- The startup and love endings are rarer in random play by design: they need a founder path or a current partner.
- The almost-date in Chapter 7 is rare in random play (about 1 in 50); deliberate flirting reaches it.
- Maya's Delhi line in Chapter 6 checks `u5_met_parents`, which nothing sets yet, so the generic line always plays.
- Pinnacle Pay's supplier is "Saigon Ledger Tech" in the new chapters but "Services" in some legacy lines.

## Curated playthroughs (for narrative QA)

1. **Chapter 5, the clean win.** Your team wins the Case Cup, you keep your promise to Maya, ask about the misread message and fix it, then earn the hard exam answers → top. Nurul, the founder, is impressed. Payoff in Chapter 6: an easier screening and a reference that can lift a waitlist.
2. **Chapter 5, the fall and climb.** You skip sleep for Menon's clinic and miss the promise. A defensive reply leaves the rift open, and the struggling grade leads to a recovery memo. Payoff in Chapter 6: one quiet chance to clear the air at Rosie's CNY dinner.
3. **Chapter 6, the hunter.** With the founder referral you pass the 90-second screen. Kenji's sticky note helps in the group round → offer. You renegotiate Marcus's contract with leverage and refuse it anyway. Twist: your firm is doing due diligence on Pinnacle.
4. **Chapter 6, the hedge.** A Pinnacle holder skims and signs the upgrade and stays out of the evidence. The twist puts them on the Saigon Ledger workstream with clause 7 hanging over them. This calls back to Priya's "read every page" warning.
5. **Chapter 7, the Pinnacle intern.** You find S$4.1m in receivables against S$300k collected, refuse Marcus's footnote, keep the promise to Maya's sangeet and win her trust and the KTV wheel. Walking home, she invites you to the December wedding.
6. **Chapter 7, the broken patch.** A Tessera intern's quick fix breaks, they stay late and miss Alex's open mic. The manager doubts them; a public apology and a second chance repair it. Cliffhanger: a client asks for you by name.
7. **Chapter 8, Ubin.** A monkey steals lunch, you get the pink bike, and the last boat is cancelled. You clean prawns on Mdm Yeo's porch for a free bed, see fireflies after the rain, and Maya finally asks the question.
8. **Chapter 9, the honest loss.** A Strand & Pike intern shares the breaking finding with rival Celeste, lets Northlight's offer lapse, and loses the slot by five points. They step back from the evidence folder and take the study route.
9. **Chapter 9 → 10, the founder.** A Hawkr founder flags the finding, wins, and reports the evidence with Priya through the ethics office. They decline the Chapter 10 merger and stay a founder → startup epilogue.
10. **Chapter 10, home.** A broke player declines the final round and flies home. The home epilogue: Papa's first two kilometres on the new knee.

## Art manifest (dedicated artwork integrated)

- **People:** `nurul` (Nurul Rahman, Tiffin Theory founder, former night-shift nurse, chef's apron), `msang` (Ms. Ang, café-group buyer, reading glasses), `unclelim` (Block 12 carrom champion, 74, singlet), `mdmyeo` (Ubin homestay owner, umbrella), `celeste` (Celeste Wong, rival finalist, former national fencer, immaculate blazer).
- **Places:** `bazaar` (Little India Deepavali bazaar at night), `tiffin` (Kallang meal-prep kitchen; whiteboard reads "CASH IS A FEELING"), `reunion` (Rosie's Block 14 corridor at CNY, steamboat, red lanterns), `u7_latenight` (office after eleven, one row of lights on), `u7_stairwell` (fire stairwell, level 31), `u8_homestay` (Ubin kampong homestay in a storm), `u8_market` (Chowrasta market, George Town, morning), `u9_northlight` (Northlight Advisory, Marina One), `u9_rooftop` (Block 14 rooftop garden, party night), `u10_riverboat` (graduation bumboat on the Singapore River), `u10_conference` (conference hall, one year later).
- Dedicated original WebP artwork for all 16 IDs is registered in `data/season-art.js` after the story scripts. The five portraits are isolated transparent sprites; the eleven backgrounds use the original game’s square location-cell framing, with their own lighting and no placeholder tint/blur. Asset paths are in `assets/art/season1/characters/` and `assets/art/season1/places/`.
- `tests/season-art.cjs` verifies all assets and ensures the existing location labels, IDs, other artwork and cast metadata remain unchanged. No story, save-engine or cloud logic is modified by the artwork integration.

## Independent art integration QA

- All six pre-art regression suites passed on the upgrade branch: save persistence, cloud sync (offline), chapter progression, full season, stakes compatibility, and stakes season. The full-season and stakes tests exercised 84 and 127 seeded journeys respectively, with six reachable endings and legacy mid-chapter saves across Chapters 5–10.
- With the new art registry loaded, save persistence, cloud sync, stakes compatibility, and the new art test passed again. A copied existing Chapter 4 boundary save loaded unchanged and completed six independent seeded runs offline; the copy's file checksum did not change. No database write or schema change was made.
- All 16 images have the expected dimensions and the portraits have alpha transparency. The actual UI's art-loading methods selected and sized every dedicated image in a simulated DOM. A build succeeded with all assets included. Live phone-browser visual QA still needs a manual pass (local Chromium unavailable).
