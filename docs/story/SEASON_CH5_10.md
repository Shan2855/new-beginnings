# Chapters 5–10 — story and flag contract

Shared contract for the writers of Chapters 5–10. Read `docs-season-expansion.md` first; this file narrows it into concrete flags so the chapters can be written in parallel and still connect.

## Season arc (one sentence per chapter)

| # | File(s) | Time | Arc |
|---|---|---|---|
| 5 | `story/ch5*.js` | Weeks 5–6, October | Midterms collide with a side gig, family pressure and a misunderstanding inside the friend group. Bad results are recoverable. |
| 6 | `story/ch6*.js` | January → late May | The internship hunt (or onboarding prep for those who already accepted), the January round, contingencies; the Pinnacle Pay thread turns from rumour into evidence. Ends the day before the internship starts. |
| 7 | `story/ch7*.js` | June, internship weeks 1–3 | Real work: a project deadline versus a personal promise. First (pro-rated) payslip. Relationship gets a real scene with agency. |
| 8 | `story/ch8*.js` | July, one weekend | A weekend away (staycation / day trip / optional regional trip with transparent cost). Friends' truths surface; rival cooperation. |
| 9 | `story/ch9*.js` | August, end of internship | Final project, return-offer decision and negotiation, the Grace/Marcus/Priya thread resolves responsibly, family call, relationship plans. |
| 10 | `story/ch10*.js` | The following year: graduation | Graduation week and an epilogue. At least 5 distinct endings that overlap organically. Ends with `{ end: true }`. |

## Fixed facts (do not contradict)

- Fictional firms: Strand & Pike (consulting, `sp`), Crane Whitfield (bank, `ib`), Lumen AI (`ai`), Tessera (big tech, `tech`), Pinnacle Pay (fintech run by Marcus Wee, `pp`), Hawkr (Alex's food-tech start-up with Bee and Dev, `hawkr`), Harbourline Capital (investor; Grace Lee is Head of Talent; Harbourline is a significant shareholder in Pinnacle Pay).
- People: Daniel Ho (Strand & Pike), Victor Lim (Crane Whitfield MD), Inès Moreau (Lumen AI CEO), Hana Park (Tessera product director), Wendy (career office), Prof. Rajan Menon (strategy), Priya (second-year who raised a revenue question last year and was quietly labelled "difficult"), Kenji, Valentina, Jun Hao, Lena and Omar (classmates), Aunty Rosie (neighbour; Rosie's Kitchen), Mr. and Mrs. Tan (Sophia's parents, hawker stall, Mr. Tan's bad back), Riya (Maya's sister, wedding), Mum (player's mother, texts as `mum`).
- Romance-capable leads: Maya, Alex, Sophia (all adults). Noah is the roommate and best friend (chilli-oil business with Aunty Rosie). Only these four have relationship meters.
- The Pinnacle Pay concern: related-party revenue. Customers and a supplier in Vietnam share directors with Pinnacle Pay insiders; reported revenue grew far faster than cash collected. This is a concern supported by public filings, never a proven crime. Resolution in Chapter 9 is responsible reporting (school ethics office, Harbourline's compliance or whistleblowing channel, an independent review being commissioned). No invented court cases, arrests or convictions.

## Flags each chapter MUST set (outputs)

Prefix every new flag with the chapter (`c5_`, `c6_` …). Every chapter ends by setting `cN_complete: true` and a memory with id `cN_end_*`.

### Chapter 5 — Midterms & Mixed Signals
| Flag | Values |
|---|---|
| `c5_week` | set by the `week` step, i.e. `wk_<id>` counts; also store `c5_focus` = 'study' / 'gig' / 'rest' / 'friends' (largest allocation) |
| `c5_gig` | 'noah' (chilli stall shifts) / 'tutor' / 'hawkr' / 'none'; `c5_gig_income` number actually earned |
| `c5_midterm` | 'top' / 'pass' / 'struggle' |
| `c5_recovery` | true if a struggle was turned around (office hours, study group, resubmission) |
| `c5_health` | 'good' / 'tired' / 'sick' |
| `c5_family` | 'supported' / 'pressure' / 'honest' (a call with Mum about money, marriage questions or coming home) |
| `c5_rift` | 'maya' / 'alex' / 'sophia' / 'noah' / null — whose misunderstanding happened; `c5_rift_fixed` true/false |
| `c5_priya` | 'ally' / 'distant' |

### Chapter 6 — The Internship Hunt
| Flag | Values |
|---|---|
| `c6_job` | final summer job: 'sp' / 'ib' / 'ai' / 'tech' / 'pp' / 'hawkr' / 'hl' (Harbourline) / 'research' (Menon's research assistant) / 'noah' (full-time on the chilli business with Rosie) / 'none' |
| `internship` | update ONLY if the player deliberately takes a different job (hold/none paths, or an ethical withdrawal). Otherwise leave it. |
| `c6_pay` | monthly pay for `c6_job` (use `intern_pay` when it is the Chapter 3 job; hl 10500, research 2200, noah share ≈ 1800, hawkr 1500 stipend if Bee raised money else 0, none 0) |
| `c6_withdrew` | true if an accepted offer was withdrawn cleanly and honestly |
| `c6_evidence` | 0–3: how much verifiable evidence the player has on the Pinnacle Pay concern (0 = none / stayed out) |
| `c6_marcus` | 'distance' / 'engaged' / 'confronted' |
| `c6_prep` | 'strong' / 'ok' / 'thin' — onboarding preparation quality |

Do NOT credit salary in Chapter 6 (never pay internship salary in advance).

### Chapter 7 — The Almost-Date
| Flag | Values |
|---|---|
| `c7_paid` | true once the first payslip is credited (half a month of `c6_pay`, minus rent S$1,150 — keep money ≥ 0). Guard with `if: "!S.flags.c7_paid"`. |
| `c7_project` | 'delivered' / 'shared' / 'late' |
| `c7_promise` | 'kept' / 'renegotiated' / 'broken' |
| `c7_review` | 'strong' / 'solid' / 'mixed' (manager's mid-point review) |
| `c7_spark` | 'maya' / 'alex' / 'sophia' / null — evolving attraction on single/friends routes (optional, never forced) |
| `relationship` | may change deliberately (e.g. slow → dating, dating → friends by mutual decision). No forced breakups. |

### Chapter 8 — A Weekend Away
| Flag | Values |
|---|---|
| `c8_paid` | true once July's full payslip is credited (`c6_pay` − rent 1,150) |
| `c8_trip` | 'staycation' / 'daytrip' / 'regional' / 'home' |
| `c8_with` | 'friends' / 'partner' / 'solo' |
| `c8_rival` | 'cooperate' / 'compete' (Sophia, or Kenji if Sophia is the partner) |
| `c8_noah` | 'stay' / 'go' — Noah has an offer to scale the chilli business back home in Penang, or a job in Singapore |
| `c8_truth` | which friend shared their real worry: 'maya' (wedding/family) / 'alex' (Hawkr runway) / 'sophia' (her father's stall) / 'noah' |

### Chapter 9 — The Offer
| Flag | Values |
|---|---|
| `c9_paid` | final August payslip credited once |
| `c9_offer` | 'return' (full-time return offer accepted) / 'other' (a different employer) / 'startup' (Hawkr, Noah's business or own venture) / 'study' (stay on for research or further study) / 'search' (no offer yet, actively searching) |
| `c9_salary` | annual base in SGD for the accepted job (0 for startup/study/search) |
| `c9_negotiated` | true / false |
| `c9_mystery` | 'reported' / 'handed_over' (gave evidence to Priya/Menon to report) / 'stepped_back' / 'unresolved' |
| `c9_family` | 'blessing' / 'home_pull' / 'tension' |
| `c9_together` | 'sg' / 'distance' / 'apart' / 'single' |

### Chapter 10 — Your New Chapter
| Flag | Values |
|---|---|
| `c10_ending` | 'career' / 'startup' / 'love' / 'home' / 'hopeful' (and optionally 'scholar') |
| `c10_complete` | true, then `{ end: true }` |

## Flags you can READ (inputs)

Chapter 1–3 history: `relationship` (dating/slow/friends/single), `date_with` (maya/alex/sophia), `ch3_kiss`, `c3_love`, `intimate`, `internship` (sp/ib/ai/tech/pp/hawkr/hold/none or missing), `intern_pay`, `offers_n`, `leverage`, `alex_team`, `ch3_end`, `hl_call`, `grace_condition`, `priya_secret`, `priya_burned`, `marcus_recording`, `insight_week`, `sprint_win`, `chilli_prize`, `hawkr_prize`, `vc_contact`, `kenji_comforted`, `maya_wedding_help`, `alex_loan`, `sophia_hospital`, `triangle_state`, `dragon_boat`, `kitchen_deal`, `founder_contacts`.

Chapter 4 outputs: `c4_evidence` (public/support/distance), `c4_menon` (evidence/caution/people), `c4_team` (sophia/maya/alex), `c4_lead`, `c4_followup` (sample/dates/later), `c4_hl_interest` (transparent/declined, optional), `c4_party_plan`, `c4_analysis` (sensitivity/pilot/visual), `c4_listen`, `c4_project_ready`, `c4_marcus_event` (yes/open/no), `c4_night` (roof/supper/quiet), `c4_walk` (optional), `c4_romance` (steady/slow/friends, optional), `c4_sleep`, `c4_case` (strong/partial/team), `c4_project_result` (excellent/revise), `c4_credit`, `c4_midterm_plan` (balanced/study/rest), `c4_complete`.

Never assume any input exists; always provide a sensible default branch.

## Art manifest for ChatGPT (Chapters 5–10)

Every id below is defined with a guarded add at the top of its chapter's first file. Places reuse an existing painting with a tint and blur, and people have no `art` field (they show the name plate only) until real art lands. To deliver art, add files and point the existing ids at them. No ids need to change.

### New people (neutral portrait first; extra expressions optional)
| id | Chapter | Who |
|---|---|---|
| `bee` | 6–10 | Hawkr co-founder (operations), 30s, ex-logistics, Hawkr T-shirt, marker behind ear |
| `dev` | 6–8 | Hawkr co-founder and engineer, 30s, hoodie, apologetic smile |
| `thao` | 5–6 | First-year from Hanoi, ex-auditor, glasses, quiet and precise |
| `tasha` | 6 | Pinnacle Pay people team, friendly, lanyard |
| `meera` | 6 | Strand & Pike partner, about 50, kind eyes, stopwatch |
| `rachel` | 7 | Crane Whitfield associate, two phones |
| `arif` | 7 | Fellow intern from Kuala Lumpur, notebook |
| `weiling` | 7 | Tessera product manager |
| `farah` | 7 | Pinnacle Pay finance manager, "WORLD'S OKAYEST ACCOUNTANT" mug |
| `tomas` | 7 | Lumen AI machine-learning lead |
| `mei` | 7 | Accounting PhD student |
| `mdmkoh` | 7 | Bakery owner, 60s |
| `interviewer` | 7 | Logistics hiring manager on a video call |
| `noahma`, `noahpa` | 8 | Noah's mother (runs the family kopitiam in Penang) and father (retired engineer) |
| `boatman`, `officer`, `clerk` | 8 | Bumboat uncle, immigration officer, hotel receptionist (low priority) |
| `adaeze` | 9–10 | Adaeze Okafor, partner at Tidewater Ventures, Nigerian, 40s, blazer, big laugh |
| `drfarah` | 9 | Dr. Farah Aziz, Ethics & Integrity Office, Malay, 50s, former auditor, notebook |
| `elaine` | 9 | Elaine Chua, Head of Compliance at Harbourline, 40s, minimal and precise |

### New places
| id | Chapter | Scene |
|---|---|---|
| `exam_hall` | 5 | Rows of exam desks, invigilator's table, cold fluorescent light |
| `little_india` | 5 | Serangoon Road under the Deepavali light-up, marigolds, night crowds |
| `clinic` | 5 | Small student health clinic waiting room |
| `startup_loft` | 6 | Bugis co-working loft: whiteboards, bean bags, kettle |
| `c7_client` | 7 | Borrowed grocery-HQ meeting room in Tai Seng, old carpet |
| `c7_lumen` | 7 | Shophouse loft on Robinson Road, brick walls, beanbags, an office dog |
| `c7_tessera` | 7 | Big-tech campus at one-north, breakfast bar, an unused slide |
| `c7_pinnacle` | 7 | Tanjong Pagar fintech office, wall of glowing payment screens |
| `c7_hawkr` | 7 | Office above a car workshop in Lavender, six desks |
| `c7_lab` | 7 | Small research office, two desks, a dying plant |
| `c7_cc` | 7 | Community-club hall dressed for a sangeet, marigolds and fairy lights |
| `c7_openmic` | 7 | Narrow Bugis bar, leaning mic stand, forty stools |
| `c7_market` | 7 | Bugis night market, ROSIE & NOAH banner, pyramid of jars |
| `c7_boatquay` | 7 | Boat Quay riverside bar tables at dusk |
| `c8_sentosa` | 8 | Sentosa beach hotel: carpark in front, a sliver of sea |
| `c8_jetty` | 8 | Changi Point bumboat jetty, morning |
| `c8_ubin` | 8 | Pulau Ubin red-earth trail, rental bikes, kampong house |
| `c8_seafood` | 8 | Changi Village chilli-crab table at dusk |
| `c8_airport` | 8 | Changi Terminal 4 before dawn |
| `c8_penang` | 8 | George Town pastel shophouses, five-foot way, trishaw |
| `c8_kopitiam` | 8 | Noah's family kopitiam in Penang, family table, warm light |
| `c8_hill` | 8 | Sunset from Penang Hill over the strait and bridge |
| `c8_voiddeck` | 8 | HDB void deck at night, stone table, karaoke speaker with disco light |
| `ethics_office` | 9 | Quiet university meeting room, frosted glass, wiped whiteboard |
| `cowork` | 9 | Tanjong Pagar shophouse co-working space, routers blinking |
| `gardens` | 9–10 | Gardens by the Bay Supertree Grove at night, purple and gold |
| `grad_hall` | 6, 10 | Graduation hall, gowned graduates, stage under warm lights |
| `empty_flat` | 10 | The Bugis flat half-packed, taped boxes, pale rectangles on the walls |
| `home_city` | 10 | Parents' modest balcony at dusk, plants, two cups of tea |

## Extra fixed facts introduced by the writers (do not contradict later)

- Pinnacle Pay's top "customers" and supplier: Orchid Merchant Services, Kestrel Retail Solutions, Saigon Ledger Tech. Final-case companies: Lotus Health, Meridian Logistics / PortLink, Sunda Learning, GreenLeaf Mart, Kampung Health. Tidewater Ventures is Adaeze's fund.
- Chapter 6 repays `alex_loan` at Chinese New Year (`c6_loan_back`). Priya graduates in May. Noah graduates in May; if `c8_noah === 'go'` he flies to Penang on 30 August.
- The player's father has a knee operation in November of year two (Chapter 10).
