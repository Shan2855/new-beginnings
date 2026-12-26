# Stakes upgrade — implementation contract (Chapters 5–10)

Read with `docs/story/SEASON_STAKES_UPGRADE.md` (the creative brief) and `docs/story/SEASON_CH5_10.md` (the original flag contract). This file fixes the technical shape and the new cross-chapter flags so the upgraded chapters can be written in parallel.

## Shape of every upgraded chapter

- New scenes live in new files `story/chN_u*.js` (e.g. `ch7_u.js`, `ch7_u_work.js`) using `STORY.scenes(N, {...})`. Every new scene id starts with `uN_`.
- The first upgraded file of a chapter sets `window.NB.story.ch[N].start = 'uN_open'` (Chapters 5 and 6 already start in ChatGPT's pilots, `u5_cup_open` and `u6_cup_open`).
- **Never edit an existing scene array** (legacy `cN_*` scenes or the pilots). Saves may point at their exact step indices. Exception, agreed for this upgrade: in `story/ch5_stakes.js` and `story/ch6_stakes.js` you may change the *target string* of `{ go: 'c5_open' }` / `{ go: 'c6_open' }` steps to your new scene. Change only the string, so step counts and indices stay identical. List every such change in your report.
- You may route into a legacy scene when it is genuinely strong, but remember that legacy scenes chain onward to the legacy ending. Usually it is cleaner to write the upgraded spine fully in `uN_` scenes and reuse legacy *ideas and lines*.
- **The upgraded route must still set every legacy output flag** for its chapter, as listed in `SEASON_CH5_10.md` (`c5_midterm`, `c5_family`, `c6_job`, `c6_pay`, `c6_evidence`, `c7_paid`, `c7_review`, `c8_trip`, `c9_offer`, `c10_ending` …), plus `cN_complete: true`, because the other chapters (legacy and upgraded) read them. Set them with the same meanings and value sets.
- Payments are guarded by the same legacy flags: `c7_paid`, `c8_paid`, `c9_paid` (and `u6_cup_paid` from the pilot). Never pay twice; never pay before work is done.
- End every chapter with a memory `uN_end_*`, `set: { cN_complete: true, uN_complete: true }`, then `{ end: true }`. Chapter 10 also sets `c10_ending` and `c10_complete`.
- New places and minor cast use guarded adds at the top of your first file, the same pattern as the existing `ch7.js` and `ch9.js`. Do not redefine an id that already exists (check `data/` and every `story/ch*.js` for guarded adds first).

## New cross-chapter flags (outputs → later readers)

| Flag | Set in | Values | Read later for |
|---|---|---|---|
| `u5_collision` | 5 | 'promise' (kept the social promise) / 'exam' (protected exam prep) / 'helped' (negotiated help, did both imperfectly) / 'dropped' (let something slide) | Ch6 friend standing; Ch8 repair conflict |
| `u5_rival_offer` | 5 | 'joined' / 'declined' / 'countered': a surprising offer from a competitor (e.g. Kenji's venture or a Cup judge) | Ch6 audition ally/competitor; Ch9 alternative offer |
| `u5_misread` | 5 | 'maya' / 'alex' / 'sophia' / 'noah' / null; `u5_misread_fixed` true/false | Ch8 "the question someone has been avoiding" |
| `u5_founder_intro` | 5 or 6 | true if the Cup winner (or the runner-up with the extra memo) got the warm founder introduction | Ch6 founder angle; Ch9 startup / alternative offer |
| `u6_audition` | 6 | `{firm}:{result}` string, e.g. 'sp:offer', 'ai:waitlist', 'ib:reject', 'none:skip' | Ch7 workplace attitude; Ch9 conditions |
| `u6_terms` | 6 | 'accepted' / 'renegotiated' / 'refused' (hidden-terms offer) | Ch9 negotiation leverage; integrity ending |
| `u6_deadline` | 6 | 'met' / 'missed' | Ch7 manager first impression |
| `u6_heart` | 6 | 'date' / 'friends' / 'solo' / 'surprise': the Lunar New Year or Valentine relationship surprise | Ch7 evening promise |
| `u6_twist` | 6 | short id of the pre-internship twist (e.g. 'pp_review', 'manager_left', 'project_swap') | Ch7 opening crisis |
| `u7_crisis` | 7 | 'solved' / 'escalated' / 'missed' / 'repaired' | Ch9 offer conditions |
| `u7_manager` | 7 | 'trust' / 'neutral' / 'doubt' | Ch9 return offer terms (doubt → conditional or lost unless repaired) |
| `u7_teammate` | 7 | 'ally' / 'hurt' / 'repaired' | Ch9 final case help |
| `u7_spend` | 7 | 'treat' / 'home' / 'invest' / 'buffer' (+ `u7_spend_amt`) | Ch8 budget, Ch9 payoff (investment result, family call, friends) |
| `u7_evening` | 7 | 'kept' / 'negotiated' / 'missed' / 'helped' | Ch8 repair route |
| `u8_surprise` | 8 | short id of the weekend surprise (e.g. 'booking_cancelled', 'friend_news', 'flight_change') | Ch9 |
| `u8_support` | 8 | 'friend' (backed a friend's ambition) / 'self' | Ch9 / Ch10 friend payoff |
| `u8_repair` | 8 | 'done' / 'partial' / 'none' / 'na' | Ch9 relationship plans |
| `u8_question` | 8 | who asked the avoided question, or null | Ch9 / Ch10 |
| `u9_case` | 9 | 'strong' / 'ok' / 'weak' | Ch10 |
| `u9_overcommit` | 9 | true if the player lost an opportunity by overcommitting or choosing a competing offer | Ch10 |
| `u9_commitment` | 9 | the unresolved trade-off carried into graduation (short id) | Ch10 last chance |
| `u10_last_chance` | 10 | what the final graduation-week opportunity was and whether it was taken | epilogue |

Never assume a flag exists. Always give a sensible default for players who came through legacy scenes, the pilot or older saves.
