/* Chapter 7 (stakes upgrade) — Part B: ten sector crises (by u7_job) on Wednesday afternoon, and the Thursday-morning
   pressure beat for each. Every crisis: first move (u7_move dig/escalate/patch), a diagnosis mini-case (u7_pts),
   the teammate moment (u7_tm together/reported/solo; together also sets u7_ally_ok). Crises go to u7_ask;
   pressure beats go to u7_collide. A patch always breaks on Thursday. */
(function () {
  const move = (dig, esc, patch) => ({ choice: [
    { t: dig[0], add: { energy: -3, grades: 1 }, set: { u7_move: 'dig' }, inc: 'u7_pts', then: [{ n: dig[1] }] },
    { t: esc[0], add: { career: 1 }, set: { u7_move: 'escalate' }, then: [{ c: esc[2], t: esc[1] }] },
    { t: patch[0], add: { energy: 2 }, set: { u7_move: 'patch' }, then: [{ th: patch[1] }] }
  ], q: 'Four fifty-two p.m.' });
  const mate = (q, who, together, reported, solo) => ({ choice: [
    { t: together[0], add: { energy: -4, confidence: 1 }, set: { u7_tm: 'together', u7_ally_ok: true }, then: [{ c: who, t: together[1] }] },
    { t: reported[0], add: { career: 1 }, set: { u7_tm: 'reported' }, then: [{ n: reported[1] }] },
    { t: solo[0], add: { energy: -6 }, set: { u7_tm: 'solo' }, then: [{ n: solo[1] }] }
  ], q });
  const patchBreaks = text => ({ if: "S.flags.u7_move==='patch'", then: [{ n: text }, { run: "S.flags.u7_pts=Math.max(0,(S.flags.u7_pts||0)-1);" }, { th: "The patch hid the symptom. The symptom has friends." }] });

  STORY.scenes(7, {
    /* ---------- Strand & Pike: a data discrepancy in a client deck ---------- */
    u7_c_sp: [
      { n: "Orchid Mart HQ in Tai Seng. The borrowed meeting room smells of instant coffee and other consultants' anxiety." },
      { c: 'daniel', t: "The pilot-store deck we sent their CFO at three. Page four says the small-format stores beat the big ones by thirty percent. Their finance team just replied with one word." },
      { c: 'daniel', t: "The word is “Really?” With a question mark. Steering committee is Friday at nine. If that thirty is wrong, I'd like to know before their CFO tells me." },
      { n: "The thirty percent came out of the merged file. The merged file came out of Arif's laptop. Arif is two desks away eating a curry puff with the serenity of a man who doesn't know yet." },
      move(["Open the merged file and trace page four back to the raw data yourself.", "You stop seeing the room. You see rows. By 5:40 you have a suspicion and a headache, in that order."],
        ["Tell Daniel straight away: “I don't know yet. I'll know by seven.”", "That's the most useful sentence an intern can say. Seven it is. Call me at six if it's ugly.", 'daniel'],
        ["Round page four to “over 25%” so it's defensible either way, and move on.", "Vaguer is safer. Isn't it? Isn't it?"]),
      { n: "In the merged file, the Jurong pilot store has sixty-one weeks of sales. The pilot has run for twenty-six weeks." },
      { choice: [
        { t: "“The promotions table has one row per promotion, not per week. Joining on store and week copies every week with two promos.”", inc: ['u7_pts', 'u7_pts'], add: { grades: 2 },
          then: [{ n: "You de-duplicate. The uplift drops from thirty percent to nine. Still positive. Very much not thirty. You feel the specific joy of a mystery solved and the specific dread of having to say so." }] },
        { t: "“The store reported its sales twice. Ask their data team to resend.”", add: { energy: -2 },
          then: [{ n: "Mr. Seah from the data team replies in eleven minutes: “Our data is fine. Check your join.” He attaches a gif of a man slowly shaking his head. You find it at nine p.m. instead of six." }] },
        { t: "Delete duplicate rows by hand until the week counts look right.", inc: 'u7_pts', add: { energy: -3 },
          then: [{ n: "It works for Jurong. There are two other stores. Your wrist files a complaint. But the number is right: nine percent." }] }
      ], q: 'Sixty-one weeks in a twenty-six-week pilot' },
      { n: "The join was Arif's. The file history says so: merge_final_FINAL_arif.xlsx, Monday, 11:48 p.m. He stayed late to get it done for you." },
      mate('Arif', 'arif', ["Walk him through it, fix it together, and keep his name on the corrected file.", "Oh no. Oh no. Okay. Show me. ...Thank you for showing me instead of just fixing it. Nobody has ever done that."],
        ["Tell Daniel plainly where the error came from. Facts, no drama.", "Daniel says “noted, fix it” and nothing else. Arif, two desks away, has stopped eating his curry puff."],
        ["Fix it yourself tonight. No need to make it a thing.", "Clean, fast, invisible. Arif will see the new file history tomorrow. You haven't decided what you'll say."]),
      { go: 'u7_wednight' }
    ],
    u7_p_sp: [
      patchBreaks("At 10:20, the client's finance team asks why the Jurong store's “over 25%” doesn't match their own figure of nine. Your rounded page now looks like a cover-up with good fonts."),
      { n: "Thursday, 10:05. The client's head of strategy pulls Daniel and you into a side room, smiling the smile of someone about to ask a favour." },
      { c: 'daniel', t: "(after she leaves) She wants us to keep “thirty percent” on the slide because the CEO already told the board twelve stores. “Put the nine in an appendix,” she says. What do you think?" },
      { choice: [
        { t: "“Nine goes on the slide. Then we give the CEO a path to twelve: six now, six when the first six hit target.”", inc: 'u7_pts', add: { career: 2, confidence: 1 }, set: { u7_press: 'honest' },
          then: [{ c: 'daniel', t: "That's a recommendation a CEO can say yes to and a CFO can sleep after. Draft it." }] },
        { t: "“Both numbers on the slide, clearly labelled. Let them see the gap.”", add: { career: 1 }, set: { u7_press: 'both' },
          then: [{ c: 'daniel', t: "Defensible. A bit cowardly. Defensible." }] },
        { t: "“It's their slide. If she wants thirty, give her thirty with a footnote.”", run: "S.flags.u7_pts=Math.max(0,(S.flags.u7_pts||0)-1);", set: { u7_press: 'caved' },
          then: [{ c: 'daniel', t: "We don't change the answer because the audience is uncomfortable. We change how we get them there. Try again." }] }
      ], q: 'Thirty or nine?' },
      { go: 'u7_collide' }
    ],

    /* ---------- Crane Whitfield: covenant headroom that isn't ---------- */
    u7_c_ib: [
      { n: "Crane Whitfield, 32nd floor. A silence so focused you can hear people blinking." },
      { c: 'rachel', t: "PortLink credit memo. Committee Friday nine. Victor's already told the client it's “a formality”. Your covenant table says leverage is 3.1 times against a 3.5 limit. Plenty of headroom." },
      { c: 'rachel', t: "Except their CFO just emailed a “minor clarification” about the EBITDA. Nobody sends a minor clarification at 4:50 on a Wednesday." },
      { n: "The clarification: the EBITDA in your table is “adjusted”. The adjustment includes a S$14 million gain from selling a warehouse." },
      move(["Pull the covenant definition and rebuild the ratio yourself before anyone panics.", "Page 41 of the facility agreement. You read it like a thriller. It's a slow thriller."],
        ["Walk to Rachel's desk: “This might change the headroom. I'll know in an hour.”", "Good. You came to me with a problem and a timeline. That's two more things than most people bring.", 'rachel'],
        ["Add a footnote saying figures are “as provided by management” and let committee sort it out.", "Footnotes are where problems go to retire. Aren't they?"]),
      { n: "PortLink: total debt S$620 million. Adjusted EBITDA S$200 million, including the S$14 million warehouse gain." },
      { choice: [
        { t: "“Strip the one-off: 620 ÷ 186 is about 3.33 times. Still under 3.5, but the headroom halves, and a 5% volume drop breaches.”", inc: ['u7_pts', 'u7_pts'], add: { grades: 2 },
          then: [{ c: 'rachel', t: "Yes. That's the sentence. “Under, but fragile.” Victor will hate it. Victor will use it." }] },
        { t: "“Leverage is fine at 3.1 times. One-offs are normal.”", add: { confidence: -1 },
          then: [{ c: 'rachel', t: "The covenant definition excludes one-off gains. Page 41. I'm not angry. I'm pointing at page 41." }] },
        { t: "“Recalculate with leases added to debt.”", inc: 'u7_pts', add: { grades: 1 },
          then: [{ c: 'rachel', t: "Leases matter, but not in this covenant. You found the warehouse on the way though. Strip it out." }] }
      ], q: 'Is the headroom real?' },
      { n: "The table was built by Arif, the other summer intern, straight from the client's management pack. He used their “adjusted” line. Everyone uses their adjusted line." },
      mate('Arif', 'arif', ["Sit with him, rebuild it together, and keep his name on the table.", "I just copied the line they labelled EBITDA. ...I won't do that again. Thank you for explaining instead of telling Rachel."],
        ["Tell Rachel it was Arif's table. It's the truth and she'll ask anyway.", "Rachel nods once. Arif, who heard, says nothing for the rest of the afternoon. It's a very loud nothing."],
        ["Rebuild it yourself after he leaves.", "You finish at 11:40. Arif will open the file tomorrow and find his work rewritten without a word."]),
      { go: 'u7_wednight' }
    ],
    u7_p_ib: [
      patchBreaks("At 10:10, Victor reads the footnote, calls the client CFO himself, and finds the warehouse in four minutes. Rachel's face goes very still."),
      { n: "Thursday, 10:05. Victor stops by Rachel's desk, which in this building is like weather arriving." },
      { c: 'victor', t: "The client's a friend of the bank. If the downside case breaches, we'll get a covenant reset negotiated quietly next year. Do we need the breach scenario in the memo at all?" },
      { choice: [
        { t: "“Yes. Committee should see the breach case and the mitigant: a reset at 4.0 times with a cash sweep.”", inc: 'u7_pts', add: { career: 2, confidence: 1 }, set: { u7_press: 'honest' },
          then: [{ c: 'victor', t: "(a long look) A breach case with a solution. Fine. Put it in. Don't make it the headline." }] },
        { t: "“Put it in the appendix, sir. Committee can find it if they look.”", add: { career: 1 }, set: { u7_press: 'both' },
          then: [{ c: 'rachel', t: "(after he leaves) Committee never looks. But it's there. It's something." }] },
        { t: "“Understood. We'll leave it out.”", run: "S.flags.u7_pts=Math.max(0,(S.flags.u7_pts||0)-1);", set: { u7_press: 'caved' },
          then: [{ c: 'rachel', t: "(quietly) He was testing you. He does that. You failed politely." }] }
      ], q: 'Nine seconds of Victor' },
      { go: 'u7_collide' }
    ],

    /* ---------- Lumen AI: a technical failure ---------- */
    u7_c_ai: [
      { n: "Lumen AI's Robinson Road loft. Exposed brick, three dogs, and a fridge labelled “GPU budget, do not drink”." },
      { c: 'ines', t: "Siam Office Supply, our biggest customer, says our product flagged twelve hundred of their invoices as five hundred and forty-three years overdue. Their CFO used the word “cancel”. In capital letters." },
      { c: 'ines', t: "Renewal call Friday at nine. If they go, our runway gets shorter by a frightening amount. Find me why." },
      move(["Pull a sample of the broken invoices and look at them with your own eyes.", "Two hundred PDFs. A dog falls asleep on your foot. By six you've seen a pattern."],
        ["Message Inès: “On it. I'll have a cause by seven or I'll tell you I don't.”", "Perfect. Honesty with a deadline. I'm stealing that for investor updates.", 'ines'],
        ["Suppress the overdue alerts for Siam's account until the call.", "If nobody sees the alerts, nobody panics. That's... a strategy."]),
      { n: "Every broken invoice is Thai. Every broken date reads 2569." },
      { choice: [
        { t: "“Thai documents use the Buddhist Era. 2569 BE is 2026. Monday's model update stopped converting. Subtract 543.”", inc: ['u7_pts', 'u7_pts'], add: { grades: 2 },
          then: [{ c: 'tomas', t: "(staring at the screen) ...Five hundred and forty-three. Of course. The old model learned it from data. The new one I trained cleaner. Too clean. It forgot Thailand exists." }] },
        { t: "“It's a typo on their invoices.”", add: { confidence: -1 },
          then: [{ c: 'tomas', t: "Twelve hundred identical typos? That's not a typo, that's a culture." }] },
        { t: "“Roll back to last week's model now, diagnose later.”", inc: 'u7_pts', add: { career: 1 },
          then: [{ c: 'tomas', t: "That stops the bleeding. The new model's better at everything else, though. We'll lose two weeks of improvement. Okay. Rolling back. Then we find the real cause." }] }
      ], q: 'Why 2569?' },
      { n: "Tomás shipped the update on Monday. He built the model. He takes every churn number personally, and this one is very personal." },
      mate('Tomás', 'tomas', ["Show him what you found and write the fix with him, his commit, your test.", "You came to me before Inès. You could have gone the other way. I won't forget it. Also I'm going to write a test for every calendar on earth."],
        ["Tell Inès the cause was Tomás's update.", "It's accurate. Inès thanks you. Tomás, on the other side of the loft, puts his headphones on and doesn't take them off until ten."],
        ["Patch the date parser in his pipeline yourself tonight.", "It works. At 9 a.m. Tomás finds a commit in his pipeline he didn't write, from an intern, at 1 a.m."]),
      { go: 'u7_wednight' }
    ],
    u7_p_ai: [
      patchBreaks("At 10:15 Siam's CFO emails again: their own team noticed the alerts stopped, and they'd like to know why their product “went quiet” the week it broke."),
      { n: "Thursday, 10:05. Inès drags a beanbag next to your desk, which is how meetings start here." },
      { c: 'ines', t: "For the call: do we tell Siam it was our model update, or call it “a data-format edge case”? The second is technically true. Investors are watching our churn." },
      { choice: [
        { t: "“Tell them exactly what broke, what we fixed, and the test that stops it happening again. Plus a month's credit.”", inc: 'u7_pts', add: { career: 2, confidence: 1 }, set: { u7_press: 'honest' },
          then: [{ c: 'ines', t: "A month's credit. Ouch. ...Customers forgive mistakes. They don't forgive being managed. Write it." }] },
        { t: "“Say edge case, but offer the credit.”", add: { career: 1 }, set: { u7_press: 'both' },
          then: [{ c: 'ines', t: "Half-honest, fully generous. It's a very start-up answer." }] },
        { t: "“Edge case. It's technically true and it protects the round.”", run: "S.flags.u7_pts=Math.max(0,(S.flags.u7_pts||0)-1);", set: { u7_press: 'caved' },
          then: [{ c: 'ines', t: "Their CFO used to be an engineer. She'll know. ...I asked because I hoped you'd say the other thing." }] }
      ], q: 'Edge case or our fault?' },
      { go: 'u7_collide' }
    ],

    /* ---------- Tessera: a broken experiment ---------- */
    u7_c_tech: [
      { n: "Tessera's one-north campus: free breakfast, a slide nobody uses, meeting rooms named after islands. You get lost between Pulau Ubin and Sentosa twice a day." },
      { c: 'weiling', t: "Hana's presenting the Indonesia pricing test to the regional VP Friday at nine. Your dashboard says the higher price wins: revenue per user up eleven percent. She's put it on a slide. With a rocket emoji." },
      { n: "Something about your dashboard has bothered you since lunch. The treatment group has 52,000 users. Control has 48,000. It was supposed to be fifty-fifty." },
      move(["Dig into the assignment logs before you say anything.", "Assignment logs are the plumbing of an experiment. You put on metaphorical gloves."],
        ["Tell Wei Ling now: “I think the split is off. I'll know how much by seven.”", "Thank you for saying it before Hana says it to a VP. Go.", 'weiling'],
        ["Re-weight to fifty-fifty in the dashboard so the chart looks clean.", "Weights are just maths. Maths is neutral. Right?"]),
      { choice: [
        { t: "“Sample ratio mismatch. Something is pushing users into treatment, or out of control. Until we know what, the eleven percent means nothing.”", inc: ['u7_pts', 'u7_pts'], add: { grades: 2 },
          then: [{ n: "You find it at 6:20: a free-trial banner that shipped only to the treatment group. You weren't testing a price. You were testing a price plus a gift." }] },
        { t: "“52/48 is close enough. Random noise.”", add: { confidence: -1 },
          then: [{ c: 'weiling', t: "With a hundred thousand users? That's not noise. That's a signal wearing a fake moustache." }] },
        { t: "“Re-run the analysis on only the users who saw identical pages.”", inc: 'u7_pts', add: { grades: 1 },
          then: [{ n: "Cleaner, smaller, honest. The uplift shrinks to two percent and the confidence interval crosses zero. You still don't know why the split broke. But you know the rocket emoji has to go." }] }
      ], q: 'A 52/48 split' },
      { n: "The experiment flags were set up by Arif, the other summer intern, from a config template someone gave him on his second day." },
      mate('Arif', 'arif', ["Go through the config with him line by line and write a pre-launch checklist together.", "The template had the banner on. Nobody told me what a banner flag was. ...Can the checklist have my name on it too? I want my mum to see it."],
        ["Tell Wei Ling the flags were Arif's.", "Wei Ling writes it down without comment. Arif finds out from the incident doc, where his name is in bold."],
        ["Fix the flags quietly yourself.", "Fixed by midnight. Arif's config now has your initials all over it. He'll notice."]),
      { go: 'u7_wednight' }
    ],
    u7_p_tech: [
      patchBreaks("At 10:20 a data scientist from another team comments on your dashboard: “Why are these weights not 1?” Then tags Hana."),
      { n: "Thursday, 10:05. Hana stops at your desk, coffee in hand, rocket emoji still very much in her heart." },
      { c: 'hana', t: "The VP wants a decision, not a methods seminar. Can we present the eleven percent as “directional” and fix the test next quarter?" },
      { choice: [
        { t: "“Present it as invalid, and propose a clean two-week re-run. A wrong price across six countries costs more than two weeks.”", inc: 'u7_pts', add: { career: 2, confidence: 1 }, set: { u7_press: 'honest' },
          then: [{ c: 'hana', t: "(sighs) That's the right answer and I hate it. Write me two sentences I can say without crying." }] },
        { t: "“Show both: the headline and the caveat, side by side.”", add: { career: 1 }, set: { u7_press: 'both' },
          then: [{ c: 'hana', t: "The VP will read the headline and skip the caveat. But fine. It's there." }] },
        { t: "“Directional works. We'll fix it next quarter.”", run: "S.flags.u7_pts=Math.max(0,(S.flags.u7_pts||0)-1);", set: { u7_press: 'caved' },
          then: [{ c: 'weiling', t: "(later, quietly) “Directional” is what we say when we mean “wrong, but confidently”." }] }
      ], q: 'Directional?' },
      { go: 'u7_collide' }
    ],

    /* ---------- Pinnacle Pay: the number someone wants cleaned ---------- */
    u7_c_pp: [
      { n: "Pinnacle Pay, Tanjong Pagar. A wall of screens shows payments moving across the region in glowing arcs. It looks like a film about money. It is, in a way." },
      { c: 'farah', t: "Board pack closes Friday nine. Marcus wants your collections dashboard in it. As of this afternoon your dashboard says Orchid Merchant Services owes us S$4.1 million and has paid S$300,000." },
      { c: 'farah', t: "Marcus's chief of staff has asked for “the version without the noise”. I'd like to know what you think the noise is." },
      { if: "S.flags.c6_marcus==='confronted'", then: [{ th: "Marcus already knows I ask questions. He walked past my desk twice today. Both times he smiled." }] },
      move(["Reconcile the dashboard to the bank statements yourself before anyone touches it.", "Revenue says one thing. Cash says another. You write down what you see and when, in your own words."],
        ["Go to Farah: “The dashboard's right. That's the problem. Can we talk?”", "(quietly) Yes. Not here. The pantry. It's the only room on this floor with no screens.", 'farah'],
        ["Give the chief of staff the clean version. It's their board pack.", "It's not my company. It's not my board. It's not my problem. Is it?"]),
      { choice: [
        { t: "Show recognised revenue and cash collected side by side, and label the related-party customers.", inc: ['u7_pts', 'u7_pts'], add: { grades: 2 },
          then: [{ n: "It isn't an accusation. It's a table. If there's an accusation, the table makes it, not you. Farah reads it twice and says, “That's the one.”" }] },
        { t: "Show revenue only. Collections are finance's problem.", add: { confidence: -1 },
          then: [{ c: 'farah', t: "Collections ARE finance. I'm finance. Hello." }] },
        { t: "Show both, with the related-party detail in a clearly titled appendix.", inc: 'u7_pts', add: { grades: 1 },
          then: [{ c: 'farah', t: "Defensible. My eyebrows say “barely”. My eyebrows are not your manager. I am. Fine." }] }
      ], q: 'Revenue versus cash' },
      { n: "At six you find the receivables tab gone from the shared file. The edit log says Arif, the other intern, deleted it at 5:12, after a message from the chief of staff: “simplify pls”." },
      mate('Arif', 'arif', ["Rebuild it with him and explain why that tab matters.", "He said simplify. I thought simplify meant fonts. ...I didn't know it meant this. Thank you for telling me instead of telling them."],
        ["Tell Farah that Arif deleted the tab.", "Farah writes the time down in her own spreadsheet. Arif, told by someone else, looks at you like you've joined a side he didn't know existed."],
        ["Restore it from version history yourself, quietly.", "Restored at 11:50. The edit log now shows you undoing Arif's work. He'll see it."]),
      { go: 'u7_wednight' }
    ],
    u7_p_pp: [
      patchBreaks("At 10:20 Farah opens the board-pack draft, sees the clean version, closes her laptop and says nothing for a full minute. It's the loudest minute of your summer."),
      { n: "Thursday, 10:05. Marcus perches on the edge of your desk like a man posing for a magazine about himself." },
      { c: 'marcus', t: "The critical thinker! Look, receivables are timing. Orchid pays slow, everyone pays slow. Put the related-party labels in a footnote. Boards hate clutter. You'll go far here, you know." },
      { choice: [
        { t: "“With respect, the labels belong in the table. I'm happy to add a line on payment timing next to them.”", inc: 'u7_pts', add: { career: 1, confidence: 2 }, set: { u7_press: 'honest', u7_pp_stood: true },
          then: [{ c: 'marcus', t: "(the smile stays; the eyes don't) Of course. Of course. Your call. Farah's call." }, { th: "That was not a compliment. That was a note being taken." }] },
        { t: "“I'll check with Farah.”", add: { career: 1 }, set: { u7_press: 'both' },
          then: [{ c: 'farah', t: "(later) You checked with me. I say the table. Thank you for checking." }] },
        { t: "“Footnote. Got it.”", run: "S.flags.u7_pts=Math.max(0,(S.flags.u7_pts||0)-1);", set: { u7_press: 'caved' },
          then: [{ th: "He thanked me. He used my name. I feel like I've been handed something I'm going to have to carry for a while." }] }
      ], q: 'Clutter' },
      { go: 'u7_collide' }
    ],

    /* ---------- Hawkr: a production failure ---------- */
    u7_c_hawkr: [
      { n: "Hawkr's office above a car workshop in Lavender. Every hour, on the hour, someone downstairs revs an engine for no reason." },
      { c: 'bee', t: "Lunch peak today. Three hundred and forty customers charged twice for their chicken rice. The hawker uncles are calling me. One of them is calling me in four languages." },
      { c: 'bee', t: "Investor update goes out Friday at nine. I'd like it not to say “and then we robbed our users”." },
      { if: "S.flags.c7_partner==='alex'", then: [{ c: 'alex', e: 'neutral', t: "(at the next desk, on two phones) For the record, at work I'm your colleague. Right now I'm your colleague who is apologising to an auntie in Teochew. Help." }] },
      move(["Pull the payment logs and look for the pattern yourself.", "Timestamps, retries, bank responses. The pattern climbs out of the logs at 5:30 like a cockroach out of a drain."],
        ["Tell Bee: “I'll find the cause. I'll tell you by seven either way.”", "Good. My list has two items now: “refund everyone” and “trust the intern”. Don't make me cross out the second one.", 'bee'],
        ["Refund the angry ones who called. The others might not notice.", "The loud ones get their money. The quiet ones... it's only S$4.50 each. Right?"]),
      { choice: [
        { t: "“The new retry logic resends a payment when the bank is slow, without an idempotency key. Slow bank at lunch peak means double charges.”", inc: ['u7_pts', 'u7_pts'], add: { grades: 2 },
          then: [{ c: 'dev', t: "...Idempotency. I wrote a blog post about idempotency. In 2019. I'm going to delete the blog." }] },
        { t: "“It's the bank's fault. Call the bank.”", add: { confidence: -1 },
          then: [{ c: 'dev', t: "The bank was slow. We were stupid. Those are separate facts." }] },
        { t: "“Turn retries off until we know.”", inc: 'u7_pts', add: { career: 1 },
          then: [{ n: "The double charges stop. Failed payments triple. The uncles call again, differently angry. But you've bought time to find the real cause." }] }
      ], q: 'Why twice?' },
      { n: "Dev shipped the retry change at 11:50, ten minutes before peak. He hasn't looked up since 12:15." },
      mate('Dev', 'dev', ["Pair with him on the fix and the refund script. His code, your checks.", "You could have just told Bee it was me. ...Thank you. I'm going to write you a guide called “Things I Should Have Known”. It'll be short. It'll be humbling."],
        ["Tell Bee it was Dev's release.", "Bee already knew. She thanks you anyway. Dev hears, and apologises to the server out loud, which is how you know it landed."],
        ["Write the refund script yourself tonight.", "You push it at midnight. Dev, who's still awake, sees your commit in his repo and doesn't reply to the notification."]),
      { go: 'u7_wednight' }
    ],
    u7_p_hawkr: [
      patchBreaks("At 10:15 a quiet customer posts a screenshot of her double charge on the neighbourhood Facebook group. Forty comments in twenty minutes. Several aunties have opinions."),
      { n: "Thursday, 10:05. Bee spins her chair to face you, marker behind her ear." },
      { c: 'bee', t: "Investor update. Do we mention the incident? We're raising in September. Some founders would bury it. I'm asking you, not telling you." },
      { choice: [
        { t: "“Lead with it: what broke, refunds done within 24 hours, the fix, and the uncles who sent us kopi anyway.”", inc: 'u7_pts', add: { career: 2, confidence: 1 }, set: { u7_press: 'honest' },
          then: [{ c: 'bee', t: "Lead with it. ...Investors fund teams who fix things. Okay. Write it like a story, not a confession." }] },
        { t: "“One line, near the end. Mention it, don't feature it.”", add: { career: 1 }, set: { u7_press: 'both' },
          then: [{ c: 'bee', t: "Near the end. Where people skim. Hm. Okay." }] },
        { t: "“Leave it out. It's fixed.”", run: "S.flags.u7_pts=Math.max(0,(S.flags.u7_pts||0)-1);", set: { u7_press: 'caved' },
          then: [{ c: 'bee', t: "It's on Facebook. Investors have Facebook. Their mothers have Facebook." }] }
      ], q: 'Bury it?' },
      { go: 'u7_collide' }
    ],

    /* ---------- Harbourline: a key client and an inflated market ---------- */
    u7_c_hl: [
      { n: "Harbourline Capital, 40th floor. Carpet thick enough to lose a pen in. A reception desk that says good morning to you by name." },
      { c: 'arjun', t: "Investment committee, Friday at nine. The pre-read says our target, a Vietnamese logistics-software company, has a S$2.4 billion market. The partner loves that number. The founder flies in Thursday night to meet him." },
      { c: 'arjun', t: "You were asked to “sense-check” the market sizing on Monday. I'd like the sense checked. Now, ideally." },
      move(["Rebuild the market from the bottom up before you say a word.", "Number of firms, spend per firm, adoption. Three columns. A very long evening."],
        ["Tell Arjun: “I'm not comfortable with 2.4 yet. I'll show you why by seven.”", "Not comfortable is a perfectly good finding. Show me by seven.", 'arjun'],
        ["Add “per consultant estimates” under the number. It's their number, not yours.", "Attribution is a shield. Isn't it?"]),
      { n: "The consultant report adds up Vietnam, Thailand and Indonesia. The Thai and Indonesian figures include regional customers already counted in Vietnam." },
      { choice: [
        { t: "“Bottom-up: about 3,000 mid-size logistics firms, roughly S$300,000 each on software. About S$900 million. Big, not 2.4 billion.”", inc: ['u7_pts', 'u7_pts'], add: { grades: 2 },
          then: [{ c: 'arjun', t: "Nine hundred million is still a fine market. It's just a different deal at a different price. That's exactly what IC is for." }] },
        { t: "“Trust the consultants. That's what they're paid for.”", add: { confidence: -1 },
          then: [{ c: 'arjun', t: "Consultants are paid to produce a report. We're paid to be right. Different jobs." }] },
        { t: "“Haircut it by thirty percent to be conservative.”", inc: 'u7_pts', add: { grades: 1 },
          then: [{ c: 'arjun', t: "Conservative but arbitrary. Why thirty? ...Find me the real number. You're close." }] }
      ], q: 'Is S$2.4 billion real?' },
      { n: "Arif, the other summer intern, pasted the consultant number into the pre-read on Monday. He was told to “just drop it in”." },
      mate('Arif', 'arif', ["Rebuild the section with him, his formatting, your numbers, both names.", "I just dropped it in. Like they said. ...I'll never just drop anything in again. Thank you for not making me the story."],
        ["Tell Arjun it was Arif who pasted it.", "Arjun nods. Arif, who's been here a week longer than you, now nods at you in the corridor the way people nod at the weather."],
        ["Rewrite his section yourself after he leaves.", "Done by midnight. His name is still on a section that no longer contains a word he wrote."]),
      { go: 'u7_wednight' }
    ],
    u7_p_hl: [
      patchBreaks("At 10:10 a Harbourline associate on another deal points out, helpfully, in a group email, that the same consultant's Thai figure double-counts customers. Cc: the partner."),
      { n: "Thursday, 10:05. Grace Lee passes the glass wall, then doubles back and steps in." },
      { c: 'grace', t: "The partner would like the 2.4 billion to stay in the pre-read for tonight's dinner with the founder and be “refined” for committee. Arjun tells me you have opinions. Through the right doors, what are they?" },
      { choice: [
        { t: "“The dinner should hear the same number as committee. Nine hundred million, and why it's still a good deal at the right price.”", inc: 'u7_pts', add: { career: 2, confidence: 1 }, set: { u7_press: 'honest' },
          then: [{ c: 'grace', t: "One number for every room. That's rarer than you'd think on this floor. I'll tell him you said it. Politely." }] },
        { t: "“Give the founder a range: 0.9 to 2.4, with our base case.”", add: { career: 1 }, set: { u7_press: 'both' },
          then: [{ c: 'grace', t: "A range. Diplomatic. The founder will anchor on the top. Founders always do." }] },
        { t: "“It's the partner's dinner. His call.”", run: "S.flags.u7_pts=Math.max(0,(S.flags.u7_pts||0)-1);", set: { u7_press: 'caved' },
          then: [{ c: 'grace', t: "It is his call. I asked for yours." }] }
      ], q: 'One number for every room?' },
      { go: 'u7_collide' }
    ],

    /* ---------- Research: a data discrepancy with a co-author ---------- */
    u7_c_research: [
      { n: "SMU in June: quiet corridors, the aircon set to arctic, a dying plant on your shared desk that you've started talking to." },
      { c: 'menon', t: "Melbourne has run our first robustness check. Forty of your six hundred coded transactions disagree with Mei's coding of the same reports. The conference deadline is Friday, seven a.m. our time." },
      { c: 'menon', t: "Find out who is wrong. If it is you, I would like to know before Melbourne does. If it is Mei, I would like to know before Mei does. That is a joke. Mostly." },
      move(["Pull all forty and compare them against the coding manual yourself.", "Forty annual reports, two codings, one manual. You open a fresh notebook. It's that kind of evening."],
        ["Knock on Menon's open door: “I'll have the cause by seven. If it's mine, I'll say so.”", "Good. People who say “if it's mine” are usually the ones it isn't. Usually.", 'menon'],
        ["Change your forty codes to match Mei's and send the file.", "Agreement is agreement. The numbers will match. Nobody needs to know why."]),
      { n: "The forty disagreements all involve loans to directors." },
      { choice: [
        { t: "“Version 6 of the rules counted all director loans as related-party. Version 7 excludes loans under S$100,000. I coded my first two weeks on version 6.”", inc: ['u7_pts', 'u7_pts'], add: { grades: 2 },
          then: [{ th: "Mei told me about version 7 in my first week. I wrote it on a sticky note. The sticky note is on the plant. The plant is dying. We're all failing together." }] },
        { t: "“Average the two codings.”", add: { confidence: -1 },
          then: [{ c: 'menon', t: "We are not making soup." }] },
        { t: "“Re-code all six hundred from scratch tonight.”", inc: 'u7_pts', add: { energy: -5, grades: 1 },
          then: [{ n: "Thorough, brutal, correct. By 3 a.m. you know the version problem in your bones, along with every director's loan in Singapore's mid-cap market." }] }
      ], q: 'Forty disagreements' },
      { n: "The error is yours. But Menon doesn't know that yet, and the disagreement looks, on paper, like it could be either of you." },
      mate('Mei', 'mei', ["Tell Mei first, ask her to check your recode, and credit her for the catch.", "You came to me before Menon. ...That almost never happens in academia. People usually let the PhD student take the weather. Thank you."],
        ["Tell Menon it was “a version confusion between Mei and me”.", "Technically true. Menon looks at Mei. Mei looks at you. The plant, if it could, would look away."],
        ["Recode quietly overnight and say nothing about whose error it was.", "The numbers will match by morning. Mei will open the file and see forty of her flags resolved without a word."]),
      { go: 'u7_wednight' }
    ],
    u7_p_research: [
      patchBreaks("At 10:15 Melbourne writes back: “Odd: your forty codes changed overnight to exactly match Mei's, including the three she's since corrected. Could you explain?”"),
      { n: "Thursday, 10:05. Menon stands in your doorway, which is technically a visit." },
      { c: 'menon', t: "Melbourne suggests we drop the forty from the sample entirely. Cleaner results. A stronger paper. The coefficient becomes significant. What do you think?" },
      { choice: [
        { t: "“Keep all six hundred, correctly coded, and report the version change in a footnote. Dropping them because they're inconvenient is how bad papers are made.”", inc: 'u7_pts', add: { grades: 2, confidence: 1 }, set: { u7_press: 'honest' },
          then: [{ c: 'menon', t: "(a very long pause) I asked to see whether you would say that. I am relieved. Do not tell anyone I said relieved." }] },
        { t: "“Run it both ways and report both.”", add: { grades: 1 }, set: { u7_press: 'both' },
          then: [{ c: 'menon', t: "A robustness table. Acceptable. Reviewers will look at the column they like." }] },
        { t: "“If it makes the paper stronger, drop them.”", run: "S.flags.u7_pts=Math.max(0,(S.flags.u7_pts||0)-1);", set: { u7_press: 'caved' },
          then: [{ c: 'menon', t: "Stronger is not the same as truer. That is the whole of research, in one sentence. Try again." }] }
      ], q: 'Drop the forty?' },
      { go: 'u7_collide' }
    ],

    /* ---------- Noah's business: a production deadline ---------- */
    u7_c_noah: [
      { n: "Rosie's shared kitchen in an industrial estate that smells, from three streets away, of shallots." },
      { c: 'noah', e: 'surprised', t: "Brew & Bao's six hundred jars. Delivery Friday at nine. Jun Hao just did the seal test on the last batch. A hundred and twenty jars went “pop”." },
      { c: 'noah', t: "Pop is bad. Pop means air. Air means mould. Mould means a food-safety officer in my life, and I've worked very hard to keep officers out of my life." },
      move(["Pull a popped jar and an unpopped jar, and work out what's different.", "Same lids, same oil, same jars. Different times on the batch sheet. Interesting."],
        ["Tell Rosie and Noah straight away: “I'll find out why by seven. Don't ship anything yet.”", "Don't ship. Okay. You sound like my mother. She was usually right.", 'rosie'],
        ["Ship the popped jars with “refrigerate after opening” stickers. They'll probably be fine.", "Probably fine is a kind of fine. Isn't it?"]),
      { choice: [
        { t: "“They were filled after the oil cooled below 85 degrees. Hot-fill needs the heat to pull the vacuum. Re-heat, re-fill, re-seal.”", inc: ['u7_pts', 'u7_pts'], add: { grades: 2 },
          then: [{ c: 'rosie', t: "Eighty-five. My mother said “fill when it's angry”. Same thing. Angry oil, good seal." }] },
        { t: "“Bad lids. Buy new lids.”", add: { confidence: -1 },
          then: [{ c: 'rosie', t: "Same lids eleven years. The lids are innocent." }] },
        { t: "“Pull them from Brew & Bao, sell them refrigerated at the market this week instead.”", inc: 'u7_pts', add: { career: 1 },
          then: [{ c: 'noah', t: "That saves the jars, not the order. We're a hundred and twenty short. But it's not waste. Okay. Then we find out why." }] }
      ], q: 'Why did the seals fail?' },
      { n: "Jun Hao filled the last batch while you were on a call. He followed your timing sheet. Your timing sheet said “fill when ready”." },
      mate('Jun Hao', 'junhao', ["Tell him the sheet was the problem, then re-do the batch with him.", "It was the sheet? Your sheet? ...You could have let me take that. Thank you. I'll rewrite it. In red."],
        ["Tell Noah that Jun Hao filled them too cold.", "True. Jun Hao, who was following your instructions, says “okay” in the voice of someone who used to be an army officer and is remembering why he left."],
        ["Re-do the batch yourself tonight while Jun Hao goes home.", "You finish at midnight. In the morning Jun Hao finds his batch redone and a sticky note that says “fixed”."]),
      { go: 'u7_wednight' }
    ],
    u7_p_noah: [
      patchBreaks("At 10:10 Brew & Bao's owner calls: one of the stickered jars arrived at his outlet already hissing. He'd like to “understand the process”."),
      { n: "Thursday, 10:05. Noah, phone pressed to his chest like it might bite." },
      { c: 'noah', t: "Brew & Bao will take five hundred today and the last hundred on Monday, or all six hundred today at a ten percent discount. Rosie says take the discount and work all night. Rosie is seventy." },
      { choice: [
        { t: "“Five hundred today, a hundred Monday, sealed properly. Never trade a discount for a safety corner.”", inc: 'u7_pts', add: { career: 2, confidence: 1 }, set: { u7_press: 'honest' },
          then: [{ c: 'noah', e: 'smile', t: "Five and one. Okay. You said it like a CFO. Rosie, the CFO has spoken. Rosie is pretending not to have heard." }] },
        { t: "“Take the discount, but only if the re-sealed jars pass the test by six.”", add: { career: 1 }, set: { u7_press: 'both' },
          then: [{ c: 'noah', t: "Conditional. I like conditional. It means I can blame the test." }] },
        { t: "“Take the discount. Ship everything. We'll be fine.”", run: "S.flags.u7_pts=Math.max(0,(S.flags.u7_pts||0)-1);", set: { u7_press: 'caved' },
          then: [{ c: 'rosie', t: "Fine is not a temperature." }] }
      ], q: 'Discount or delay?' },
      { go: 'u7_collide' }
    ],

    /* ---------- No internship: a freelance client's memo ---------- */
    u7_c_none: [
      { n: "The library in summer: half-empty, cold, and full of people writing cover letters with the haunted look of the recently ghosted." },
      { n: "Wendy's off-cycle lead turned into your first paid client: S$400 for a one-page pricing memo for Koh Family Bakery. You sent it on Monday. Early, to impress." },
      { sms: 'mdmkoh', t: "Your memo says raise kaya croissant price 30 cents and margin goes up 40%. My son says impossible. My son is an engineer. He is annoying but he can count. Board meeting Friday 9am. My board is my sons. Explain." },
      move(["Rebuild the memo's numbers from scratch before replying.", "You open a blank sheet and do it like it's an exam. It is, sort of."],
        ["Call Mdm Koh now: “I'm checking it. You'll have an answer tonight either way.”", "Tonight. Good. My son says you will hide. You are not hiding. I tell him.", 'mdmkoh'],
        ["Reply that the son is “probably looking at it differently”.", "Every number is a matter of perspective. Right?"]),
      { n: "Croissant price S$2.50. Cost S$1.55. New price S$2.80." },
      { choice: [
        { t: "“I divided by cost, not price. That's markup, not margin. Margin really goes from 38% to about 45%. Still good. Not forty percent better.”", inc: ['u7_pts', 'u7_pts'], add: { grades: 2 },
          then: [{ th: "Markup versus margin. The most embarrassing mistake in business, and I've just made it for money." }] },
        { t: "“The son is mixing up profit and revenue.”", add: { confidence: -1 },
          then: [{ th: "...Is he, though? He is an engineer. Let me check. Oh. Oh no. It's me." }] },
        { t: "“Withdraw the number and send a softer memo with no figures.”", inc: 'u7_pts', add: { career: 1 },
          then: [{ n: "Safe, vague and, you realise halfway through, not what she paid for. You find the real error on the second read: markup, not margin." }] }
      ], q: 'Margin up 40%?' },
      { n: "Omar checked the memo for you on Sunday. He's an ex-teacher; he marked it with a smiley face. Under the smiley face, the error." },
      mate('Omar', 'omar', ["Show Omar the error and redo the numbers together, as a pair.", "I gave it a smiley face. A SMILEY FACE. I'm going back to red pen. Thank you for not telling her your reviewer missed it."],
        ["Tell Mdm Koh your reviewer missed it too.", "“So two of you are wrong,” she replies. Omar, cc'd by accident, sends a single grey thumbs-up."],
        ["Redo it alone and don't mention it to Omar.", "Done by eleven. Omar will ask on Saturday how the bakery memo went, and you'll have to decide what to say."]),
      { go: 'u7_wednight' }
    ],
    u7_p_none: [
      patchBreaks("At 10:10 Mdm Koh forwards your “looking at it differently” reply to her son. His answer is a photo of a calculator. Just the calculator."),
      { n: "Thursday, 10:05. A second message from Mdm Koh." },
      { sms: 'mdmkoh', t: "My son says if the memo is wrong I should not pay. I say we see. Also: can you add a line saying the price rise was his idea? He will agree faster." },
      { choice: [
        { t: "Send the corrected memo with a clear note of the mistake, and the idea credited to whoever had it: you.", inc: 'u7_pts', add: { career: 2, confidence: 1 }, set: { u7_press: 'honest' },
          then: [{ sms: 'mdmkoh', t: "You admit mistake. Good. My husband never admitted mistake for 41 years. I keep the memo." }] },
        { t: "Send the corrected memo, and leave the credit question to her.", add: { career: 1 }, set: { u7_press: 'both' },
          then: [{ sms: 'mdmkoh', t: "Okay. I decide. I always decide. Thank you." }] },
        { t: "Write that the price rise was the son's idea. Whatever gets the yes.", run: "S.flags.u7_pts=Math.max(0,(S.flags.u7_pts||0)-1);", set: { u7_press: 'caved' },
          then: [{ sms: 'mdmkoh', t: "Hm. My son says he never had this idea. He is now suspicious of everything. Thank you very much." }] }
      ], q: 'Whose idea?' },
      { go: 'u7_collide' }
    ]
  });
})();
