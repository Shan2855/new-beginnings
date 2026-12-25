# Chapter 3 — Coffee Chats

Detailed storyline for scripting. Status: **playable** in `play.html` (story/ch3*.js). Measured 21–28 min per playthrough (avg 24) across 150 random runs. The shipped script expands this outline: Sunday market, project-team meeting, superday interviews with real offers and negotiation, offer-day lunch, Venture Sprint pitch competition, Friday date or friends night, and the closing call.

**Timeframe:** Saturday of week one → Friday of week two (career week).
**Logline:** Career week turns the cohort into a marketplace. You get your first real taste of Singapore's
corporate world, your first real date, and your first real evidence that Pinnacle Pay is hiding something.
Then Harbourline makes you an offer with a condition attached.
**New system:** the **phone hub**: between scenes, open Messages and choose who to reply to; people text first,
and text about each other. **Strands:** career (fair, fellowship, coffee chats), sport (dragon boat), friends and
chaos (game night), side hustle (chilli launch), family (Toa Payoh), romance (first date), money (the date budget, investing).
**New recurring characters:** Jun Hao (dragon-boat captain), Daniel Ho (Strand & Pike), Mrs. Tan (on screen).

---

## 1. Scene list

### 3.1 Saturday: breakfast with Marcus, or something better (cold open)

If Marcus sent the invite (Ch 2), a private members' club, 8 a.m. He orders for you. He's funny, generous, and
asks exactly one too many questions about what Menon said about footnote 11.
- He offers: the fellowship **with a S$5,000 signing bonus**, no case required.
- Choices: accept (`marcus_deal`, +S$5,000 next chapter, grades risk, moral weight later); ask for time;
  decline; or record him on your phone (Confidence 60, `marcus_recording`, a huge later payoff, legally grey).
- If you skip breakfast, you join **dragon-boat tryouts** at Kallang River instead (3.2).

### 3.2 Saturday: dragon-boat tryouts (sport strand, optional hub)

Jun Hao, ex-army, runs tryouts like basic training. Maya signs up "for the team photos". Alex signs up because
Jun Hao said he couldn't. Comedy: the boat capsizes, and someone has to save Kenji's laptop bag.
- Check: Energy 40 + Confidence 50 to make the boat (`dragon_boat`).
- New friendship meter for Jun Hao starts here (supporting cast use flags, not full meters).
- Maya and Jun Hao chemistry is seeded: **a love interest who isn't you**. The player can encourage, tease or
  quietly mind (`maya_junhao`).

### 3.3 The phone hub (new system), first appearance

After the tryouts, open the phone. Five threads with unread messages; you have time to reply to **three**:

| Thread | What's waiting | Reply effect |
|---|---|---|
| Alex | About the team news (Ch 2 cliffhanger) | Make up / stay cool / go deeper (romance) |
| Sophia | Team-lead rivalry, or a dive-shop link (page 41 callback) | Rivalry tone or alliance |
| Maya | Group chat drama: she's hurt about Sophia's spreadsheet rating, or wedding news | Friendship / trust |
| Noah | The kitchen inspection is Monday and he's panicking | Help on Monday morning (costs a slot) |
| Mum | A photo of your old room: "We kept it the same" | Homesickness; +Confidence if you call |

Unanswered threads leave a mark: the person mentions it later.

### 3.4 Monday: the career fair (career set piece, hub of four booths)

Pick **three** booths; each is a scene with a check or choice:

- **Harbourline:** Grace Lee remembers your Pinnacle answer (`grace_pinnacle_answer`). The insight week list is "being finalised".
- **Strand & Pike:** Daniel Ho does a live mini-case at the booth (Academics check), honest and kind. Real alternative path; `strand_interest`.
- **Pinnacle Pay:** a flashy booth with a gong. Marcus greets you like an old friend in front of everyone, and Sophia sees.
- **A tiny startup booth** (food-tech): two founders looking for an MBA intern, unpaid but equity. Alex is lingering here (callback: his secret applications).
- Also: Kenji's cousin, a free-tote stampede, and Valentina networking with absolutely everyone.

### 3.5 Tuesday: coffee chats (three short scenes, pick two)

- **Priya**, now ready to talk (if `met_priya`; one notch more if `marcus_suspicion`). Pinnacle Pay books revenue from
  a shell company Marcus controls. Harbourline knew and invested anyway. She has no proof. "If you go looking,
  go carefully." (`priya_secret`)
- **A Harbourline VP:** salary reality check. S$9,000/month as an intern, 80-hour weeks. The money system is introduced
  in words ("that's a lifestyle you can get used to").
- **Noah's ex-manager** (Noah asks you to go for him): find out why he didn't get the return offer. The answer:
  a partner liked him, but HR "needed to cut one". Tell Noah, or protect him (`noah_truth`).

### 3.6 Tuesday night: game night at Maya's (friends and chaos)

A codeword party game, eight people, fairy lights, too much wine. **Forced teams: Alex and Sophia on the same
side.** It starts funny (Alex's clues are all food) and escalates: Sophia snaps "you never take anything
seriously", Alex replies "you never let anything just be fun", and everyone realises it isn't about the game.

Player options (one per round, three rounds):
- Defuse with humour (Confidence check), take a side, change the game to karaoke (callback `karaoke_ban`),
  or follow one of them out to the balcony afterwards. **Balcony with Alex** or **balcony with Sophia**: the
  bootcamp night, finally spoken about. If you're romantically involved with either, this is where it gets complicated.
- Result: `triangle_state` (calm / simmering / open), and Maya, as host, is furious or grateful.

### 3.7 Wednesday: Rosie's Kitchen launch (side hustle)

If `kitchen_deal`: the first 100-jar day. Rosie supervises with a rolled-up newspaper. A café owner arrives to
collect, and you negotiate the price (Career check). If `noah_invest===500`, you see your first S$40 return and
feel like a tycoon. If the kitchen deal fell through, Noah fails to fill the order. Help him with a rented
kitchen (−S$300) or let him learn the hard way. Flags: `chilli_order` (won/lost), `chilli_price`.

### 3.8 Thursday: Toa Payoh (family strand; Sophia-weighted)

If `stall_helped` or Sophia trust ≥ 20: dinner at the Tans' flat. Mrs. Tan grills you (chopstick skills,
salary expectations, "what do your parents do?"). Mr. Tan says one sentence all evening, and it's the most
important one: "She works too hard because of us. Tell her to stop." Otherwise Sophia goes alone and texts
from the MRT; a quieter scene. Flags: `tans_dinner`, `mr_tan_words`.

### 3.9 Friday: the first date (romance set piece)

The highest-romance character (≥ 15), or the `ch1_kiss` / `ch2_kiss` person, asks you out (or you ask; the phone
hub decides who). A **date planner**: pick a venue on a budget.

| Venue | Cost | Vibe | Best for |
|---|---|---|---|
| Hawker crawl at Maxwell (callback: taxi uncle) | S$25 | Fun, local | Alex, Maya |
| Rooftop cocktails, Marina Bay | S$140 | Glam | Maya, Sophia |
| Night dive class at a pool (page 41!) | S$90 | Meaningful | Sophia |
| Cook together at Rosie's Kitchen | S$15 | Intimate, chaotic; Rosie interrupts | Any; Noah route opt-in |
| Night cycling along East Coast | S$20 | Active | Alex, Maya |

The date has three conversation beats: one funny, one real, one decisive (kiss / relationship talk / friend
zone by choice). The person's own life intrudes: Maya gets the wedding call, Alex gets a bank alert, Sophia's
mother calls. **No one-dimensional dates.** Flags: `date_with`, `date_venue`, `relationship` (dating / slow / friends).

If no romance is high enough: a "friends' night" alternative (Noah's comedy-club open mic; he bombs, you save him).

### 3.10 Cliffhanger: the call

11:48 p.m. Grace Lee calls (if `insight_week` is yes or maybe):

> "You're on the insight week list. Congratulations. One thing. Our partner Marcus Wee mentioned you've been
> asking questions about Pinnacle Pay. Harbourline is a significant shareholder. I'd consider whether that's
> the reputation you want to start with."

**Choice (ends the chapter):** "Understood" (`grace_condition`: accepted), "I'll think about it", or "With respect,
I think someone should be asking" (`grace_condition`: refused). Then:
- If `priya_secret` or `marcus_recording`: a final text from Priya: *"Grace called you, didn't she. She called me too,
  last year. Meet me tomorrow. Bring whatever you have."*
- Otherwise: Menon's email: *"My office, Monday, 8 a.m. Close the door when you come in."*

If you're not on the insight week list, Marcus calls with the mirror-image offer ("Harbourline won't take you.
I will.") and the same choice.

---

## 2. Callbacks used

From Ch 1: `uncle_tip`, `notebook` / `notebook_confessed` / `notebook_lie`, `met_priya`, `marcus_suspicion`,
`noah_invest`, `noah_secret_known`, `rosie_kitchen`, `helped_rosie`, `sophia_stall_known`, `alex_layoff_known`,
`alex_pact`, `maya_wedding`, `ch1_kiss`, `karaoke_promise`.
From Ch 2: `marcus_breakfast`, `team`, `alex_team`, `read_spreadsheet`, `stall_helped`, `kitchen_deal`,
`insight_week`, `grace_pinnacle_answer`, `karaoke_ban`, `ch2_kiss`, `maya_status`.

## 3. New carry-over flags

`marcus_deal`, `marcus_recording`, `dragon_boat`, `maya_junhao`, `strand_interest`, `startup_interest`,
`priya_secret`, `noah_truth`, `triangle_state`, `chilli_order`, `chilli_price`, `tans_dinner`, `mr_tan_words`,
`date_with`, `date_venue`, `relationship`, `grace_condition`, plus phone-hub `replied_*` flags.

## 4. Trade-offs checklist

| Type | Trade-off in this chapter |
|---|---|
| Academic | Career week eats study time; Strand's live case |
| Financial | Marcus's S$5,000; the date budget; first chilli returns; rented-kitchen rescue |
| Career | Harbourline vs Strand & Pike vs the startup; Grace's condition |
| Friendship | Game-night sides; Noah's truth; Maya and Jun Hao |
| Romance | The first date and its venue; the triangle on the balcony |
| Integrity | Recording Marcus; Grace's condition; Priya's secret |

## 5. Art and places needed

Places: `river`, `gamenight`, `fintech`, `stall`, `kitchen`, plus a career-fair hall (stand-in `hall`).
Characters: `junhao`, `daniel`, `mrstan`, `priya`, `marcus`, `grace`.

## 6. Shipped carry-over flags (for Chapter 4)

| Flag | Values | Meaning |
|---|---|---|
| `internship` | sp, ib, ai, tech, pp, hawkr, hold, none | Summer internship accepted (`intern_pay` monthly pay) |
| `offers_n`, `leverage`, `bonus_extra`, `bluff_risk` | number / true | Offer count and how negotiation went |
| `marcus_deal`, `marcus_recording`, `grace_condition`, `ch3_end` | named/quiet/declined; accepted/thinking/refused/marcus_yes/marcus_no | The Harbourline / Pinnacle thread |
| `date_with`, `date_venue`, `relationship`, `ch3_kiss`, `intimate` | maya/alex/sophia; single/friends/slow/dating | Romance state at the end of the week |
| `triangle_state`, `maya_jealous`, `declined_date` | calm/simmering/open | Jealousy and friend-group tension |
| `sprint_win`, `chilli_prize`, `hawkr_prize`, `vc_contact`, `blogger` | true | Side-hustle and founder path |
| `kenji_comforted`, `maya_wedding_help`, `alex_loan`, `sophia_hospital` | various | Friendship debts to pay off later |
