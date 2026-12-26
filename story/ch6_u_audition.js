/* Chapter 6 stakes upgrade — Part B: the live superday (u6_audition). Round 1 is a firm-specific case, round 2 a shared
   group exercise with a rival (Kenji is an ally or a competitor depending on u5_rival_offer; Sophia is always in the
   room), round 3 the partner's question. Score u6s → u6_audition = '<firm>:<result>'.
   Hunters / hedgers: offer | waitlist | reject.  Chapter 3 offer-holders: star | solid | shaky (offer is never at risk;
   the result decides which project / desk / team they get).  Hawkr: offer = the round closes, waitlist = 'come back in
   six months', reject = no. */
STORY.scenes(6, {
  u6_a_sp: [
    { fade: "February|Strand & Pike · Superday" },
    { place: 'tower' },
    { if: "S.flags.u6_track==='holder'", then: [{ n: "Twelve summer associates who already have offers, in one room, competing for four seats on a single case. It is the politest knife fight you've ever seen." }], else: [{ n: "Forty candidates in borrowed blazers. A wall of glass, a view of the harbour, and a bowl of mints nobody dares to take." }] },
    { c: 'meera', t: "Round one. A chain of thirty clinics. Patient visits up eight percent this year. Revenue flat. Revenue per visit down seven. Why?" },
    { choice: [
      { t: "“Mix shift. Split revenue per visit by patient type: more subsidised-scheme patients and shorter consults would do exactly this. Then check pricing by clinic.”", inc: ['u6s', 'u6s'], set: { u6_r1: 'great' },
        then: [{ c: 'meera', t: "Good. You asked for the split before you guessed the answer. That's the whole job." }] },
      { t: "“They should raise prices to restore revenue per visit.”", set: { u6_r1: 'weak' },
        then: [{ c: 'meera', t: "Maybe. But you don't know why it fell yet. A price rise on the wrong patients empties clinics." }] },
      { t: "“Costs must have gone up. Look for savings.”", inc: 'u6s', set: { u6_r1: 'ok' },
        then: [{ c: 'meera', t: "Costs aren't in the question. Answer the question you were asked first. Then the one you wish you'd been asked." }] }
    ], q: "Round one · The clinic chain" },
    { go: 'u6_round2' }
  ],

  u6_a_ib: [
    { fade: "February|Crane Whitfield · Modelling test" },
    { place: 'tower' },
    { n: "Eighteen laptops, eighteen candidates, one Victor walking the rows like a metronome." },
    { c: 'victor', t: "Warm-up. A company makes twenty million in EBITDA. Comparable companies trade at eight times. Net debt is forty million. What's the equity worth? Thirty seconds." },
    { choice: [
      { t: "“A hundred and twenty million. Enterprise value one-sixty, minus forty of net debt.”", inc: ['u6s', 'u6s'], set: { u6_r1: 'great' },
        then: [{ c: 'victor', t: "Correct. Twenty-two seconds. Don't smile, it wastes time." }] },
      { t: "“A hundred and sixty million.”", set: { u6_r1: 'weak' },
        then: [{ c: 'victor', t: "That's the enterprise. The bank gets paid before you do. Always." }] },
      { t: "“Two hundred million: one-sixty plus the forty.”", inc: 'u6s', set: { u6_r1: 'ok' },
        then: [{ c: 'victor', t: "Right components, wrong sign. Debt is subtracted. Write that on your hand." }] }
    ], q: "Round one · Thirty seconds" },
    { go: 'u6_round2' }
  ],

  u6_a_ai: [
    { fade: "February|Lumen AI · Superday" },
    { place: 'startup_loft' },
    { n: "A shophouse loft, two espresso machines with names, and an office dog asleep on a pile of hospital procurement forms." },
    { c: 'ines', t: "Round one. Our triage model is ninety-two percent accurate. The hospital wants to deploy it in every emergency department next month. What do you ask before you say yes?" },
    { choice: [
      { t: "“Accurate on what? How many truly urgent cases does it miss? If urgent cases are rare, ninety-two percent could still miss most of them.”", inc: ['u6s', 'u6s'], set: { u6_r1: 'great' },
        then: [{ c: 'ines', t: "Base rates. Yes. A model can be ninety-two percent accurate by saying 'not urgent' to everyone. Thank you. I've had six people say 'ship it'." }] },
      { t: "“Ninety-two percent is excellent. Ship it and iterate.”", set: { u6_r1: 'weak' },
        then: [{ c: 'ines', t: "Iterate on what, the patients? No. In hospitals we don't move fast and break things. The things are people." }] },
      { t: "“Ask for more data and a longer test.”", inc: 'u6s', set: { u6_r1: 'ok' },
        then: [{ c: 'ines', t: "Sensible. Vague. What data? What would change your mind? Be specific with me. Always." }] }
    ], q: "Round one · Ninety-two percent" },
    { go: 'u6_round2' }
  ],

  u6_a_tech: [
    { fade: "February|Tessera · Superday" },
    { place: 'office' },
    { if: "S.flags.u6_track==='holder'", then: [{ n: "Team-matching day. Eleven product teams with banners and free tote bags. You're the one being chosen. And choosing." }], else: [{ n: "A campus at one-north: a breakfast bar, a slide nobody uses, and forty candidates trying to look like they use slides." }] },
    { c: 'hana', t: "Round one. We're building ride-hailing features for riders over sixty-five. What's your success metric?" },
    { choice: [
      { t: "“Repeat rides by over-65s within thirty days, plus failed pickups. One says they trust it; the other says why they stop.”", inc: ['u6s', 'u6s'], set: { u6_r1: 'great' },
        then: [{ c: 'hana', t: "Behaviour, not vanity. And a failure metric. You'd be surprised how few people give me a failure metric." }] },
      { t: "“Downloads by older users.”", set: { u6_r1: 'weak' },
        then: [{ c: 'hana', t: "My aunt downloaded it. Her grandson did it for her. She's never opened it. Downloads lie." }] },
      { t: "“Net promoter score among older riders.”", inc: 'u6s', set: { u6_r1: 'ok' },
        then: [{ c: 'hana', t: "Useful, slow, and people are polite on surveys. What do they actually do?" }] }
    ], q: "Round one · Riders over sixty-five" },
    { go: 'u6_round2' }
  ],

  u6_a_hl: [
    { fade: "February|Harbourline Capital · 40th floor" },
    { place: 'boardroom' },
    { n: "The fortieth floor. Carpet so thick it swallows footsteps. Arjun Rao opens a folder; Grace sits at the end of the table and says nothing, which is louder." },
    { c: 'arjun', t: "Round one. We're considering thirty million in a logistics company. Revenue grew forty percent. Receivables grew a hundred and twenty. What do you check first?" },
    { choice: [
      { t: "“Revenue quality. Who are the customers, are any related to insiders, how concentrated are they, and how many days are they taking to pay?”", inc: ['u6s', 'u6s'], set: { u6_r1: 'great' },
        then: [{ n: "Grace looks up for the first time. Arjun writes something and turns the page without comment, which you later learn is his highest compliment." }] },
      { t: "“Forty percent growth is exceptional. I'd move fast before another fund does.”", set: { u6_r1: 'weak' },
        then: [{ c: 'arjun', t: "That's how funds lose thirty million. Slowly at first, then all at once." }] },
      { t: "“I'd interview management about their growth plan.”", inc: 'u6s', set: { u6_r1: 'ok' },
        then: [{ c: 'arjun', t: "Management will tell you a lovely story. The receivables are the story they didn't tell." }] }
    ], q: "Round one · Revenue versus cash" },
    { if: "S.flags.u6_r1==='great' && (S.flags.c5_priya==='ally' || S.flags.c6_elective==='forensic')", then: [{ th: "Revenue up, cash not arriving. I've been reading this shape since October. I just didn't know I was practising." }] },
    { go: 'u6_round2' }
  ],

  u6_a_hawkr: [
    { fade: "February|Hawkr · Investor meeting three" },
    { place: 'startup_loft' },
    { n: "Meeting three. The first two said 'interesting', which in start-up means 'no' wearing a nice shirt. Dev has named the kettle 'Series A' and is now refusing to boil it until they get one." },
    { n: "The investor, a precise man with a fountain pen, leans forward. 'Take rate, and how many stalls leave in the first three months?'" },
    { choice: [
      { t: "Nod at Bee to give the real numbers: fifteen percent, twenty-two percent churn, and the printed-receipt fix.", inc: ['u6s', 'u6s'], add: { 'alex.trust': 2 }, set: { u6_r1: 'great' },
        then: [{ c: 'bee', t: "Twenty-two percent, mostly older stalls who don't use phones much. We're piloting a printed-receipt mode. Uncle Lim is our test case." }, { n: "He writes '22%' and circles it. Then writes 'knows it' and underlines that twice." }] },
      { t: "Round it favourably: “Churn is in the low teens and falling.”", set: { u6_r1: 'weak' },
        then: [{ n: "He asks to see the cohort table. Dev pulls it up. It says twenty-two. The room temperature drops four degrees." }] },
      { t: "Answer for Bee, fast and confident, so she doesn't have to.", inc: 'u6s', set: { u6_r1: 'ok' },
        then: [{ n: "Your numbers are right. The investor notices that you answered, not the CEO. 'Who runs this company?' he asks, pleasantly. Bee goes pink." }] }
    ], q: "Round one · The investor's question" },
    { go: 'u6_round2' }
  ],

  u6_round2: [
    { if: "S.flags.u6_firm==='hawkr'", then: [{ n: "Before he decides, the investor runs a 'portfolio workshop': one person from each start-up he is considering, one shared problem, forty minutes, and his associate pretending to read emails while watching everything. You are there for Hawkr. The other seats are filled by people you know, because Singapore is a village with an MRT." }], else: [{ n: "Round two: a group exercise. Four candidates, one problem, forty minutes, and an assessor pretending to read emails while watching everything." }] },
    { if: "S.flags.u5_rival_offer==='declined'", then: [{ n: "Across the table: Kenji. Of course it's Kenji. He nods at you the way duellists nod." }], else: [{ if: "S.flags.u5_rival_offer==='joined' || S.flags.u5_rival_offer==='countered'", then: [{ n: "Across the table: Kenji, your CaseCraft partner, who mouths 'we've practised this' and gives you a thumbs-up that is deeply against assessment etiquette." }] }] },
    { n: "Also at the table: Sophia, already writing, and a stranger called Marcus-not-that-Marcus who introduces himself with his GPA." },
    { n: "Ten minutes in, the assessor slides over a new page. The client's key assumption was wrong. Half your plan is now useless. The stranger starts talking louder." },
    { choice: [
      { t: "Reset the group: name the broken assumption, split the rework, and make sure everyone gets airtime.", inc: ['u6s', 'u6s'], set: { u6_r2: 'lead_fair' },
        then: [{ n: "You draw three boxes on the whiteboard and hand out markers. Sophia takes one without being asked. The stranger stops talking for the first time." }] },
      { t: "Take control and present the fix yourself. Clock's ticking; somebody has to own it.", inc: 'u6s', set: { u6_r2: 'lead_solo' },
        then: [{ if: "S.flags.u6_firm==='ib'", then: [{ n: "Victor's assessor writes 'decisive'. In banking, that's a compliment." }, { inc: 'u6s' }], else: [{ n: "It works. The fix is right. The assessor also writes something next to 'collaboration' that you can't read and don't love." }] }] },
      { t: "Quietly fix the numbers, then let a teammate present them and give them the credit.", inc: 'u6s', set: { u6_r2: 'support' },
        then: [{ n: "Sophia presents your corrected table. At the end she says, clearly, 'These numbers are theirs.' The assessor looks at you for a long second." }, { add: { 'sophia.trust': 2 } }, { if: "S.flags.u6_firm==='sp' || S.flags.u6_firm==='tech' || S.flags.u6_firm==='hl'", then: [{ inc: 'u6s' }] }] }
    ], q: "Round two · The assumption breaks" },
    { if: "S.flags.u5_rival_offer==='joined' || S.flags.u5_rival_offer==='countered'", then: [{ n: "Kenji slides you a sticky note under the table: 'They want a recommendation, not a process. Say a number.' You say a number. The assessor nods." }, { inc: 'u6s' }] },
    { if: "S.flags.u5_rival_offer==='declined' && S.flags.u5_pen", then: [{ n: "Kenji, out of nowhere, says: 'I'd build on what they just said.' Then, as you leave: 'I owed you a pen. We're even. Next time I destroy you.'" }, { inc: 'u6s' }] },
    { if: "S.flags.u5_rival_offer==='declined' && !S.flags.u5_pen && S.flags.u5_kenji_tone==='rival'", then: [{ n: "Kenji presents his own fix, faster and louder. The assessor writes twice as much about him. 'January,' he murmurs as he passes. 'You said you'd beat me. Not today.'" }] },
    { n: "Lunch break. Sandwiches cut into triangles so small they might be a test. The GPA stranger corners you by the coffee urn: 'Quick one. What did you put for the revised number? I just want to sanity-check mine.'" },
    { choice: [
      { t: "Help him think it through, without handing him your answer.", add: { confidence: 1 }, set: { u6_lunch: 'coach' },
        then: [{ n: "You ask him three questions. By the third he's found his own mistake. He looks at you like you've performed a minor miracle and then, unexpectedly, says 'thanks, genuinely'. Nobody watching. You'd do it again." }] },
      { t: "Politely decline: “Let's both trust our own work.”", set: { u6_lunch: 'decline' },
        then: [{ n: "He shrugs and goes to ask Sophia, who tells him something in a tone that makes him leave the urn entirely." }] },
      { t: "Ignore him and find Sophia for a two-minute pep talk.", add: { 'sophia.friendship': 2 }, set: { u6_lunch: 'sophia' },
        then: [{ c: 'sophia', e: 'smile', t: "You're doing fine. I'm doing fine. That man is not doing fine. Eat your triangle." }] }
    ], q: "Lunch break" },
    { if: "S.flags.u6_firm==='sp'", go: 'u6_r3_sp' },
    { if: "S.flags.u6_firm==='ib'", go: 'u6_r3_ib' },
    { if: "S.flags.u6_firm==='ai'", go: 'u6_r3_ai' },
    { if: "S.flags.u6_firm==='tech'", go: 'u6_r3_tech' },
    { if: "S.flags.u6_firm==='hl'", go: 'u6_r3_hl' },
    { go: 'u6_r3_hawkr' }
  ],

  u6_r3_sp: [
    { c: 'meera', t: "Last round. Tell me about an assumption you got badly wrong, and what it cost." },
    { choice: [
      { t: "Tell her a specific one, with the cost and the fix: the Case Cup, the midterm, or the Tuesday you misjudged.", inc: ['u6s', 'u6s'], set: { u6_r3: 'great' },
        then: [{ c: 'meera', t: "Specific, uncomfortable and fixed. You'd be amazed how rare that combination is." }] },
      { t: "Give a polished answer about 'being too much of a perfectionist'.", set: { u6_r3: 'weak' },
        then: [{ c: 'meera', t: "That's not an assumption. That's a cover letter. Try again in your head on the way home." }] },
      { t: "Tell her about a small work mistake from your old job, honestly but briefly.", inc: 'u6s', set: { u6_r3: 'ok' },
        then: [{ c: 'meera', t: "Honest. Small. I'd have liked to see what you do with a big one." }] }
    ], q: "Round three · Meera" },
    { go: 'u6_score' }
  ],

  u6_r3_ib: [
    { c: 'victor', t: "Sixty seconds. Why should I keep you in Singapore and not someone else?" },
    { choice: [
      { t: "One concrete thing you'll do better than anyone in the room, with evidence. Stop at forty seconds.", inc: ['u6s', 'u6s'], set: { u6_r3: 'great' },
        then: [{ c: 'victor', t: "You stopped early. Nobody stops early. Noted." }] },
      { t: "Talk about how hard you work and how many hours you can handle.", inc: 'u6s', set: { u6_r3: 'ok' },
        then: [{ c: 'victor', t: "Everyone here can work hours. I asked why you." }] },
      { t: "Be honest: your life and the people you love are in Singapore.", inc: 'u6s', set: { u6_r3: 'human' },
        then: [{ c: 'victor', t: "Honest. Irrelevant to the desk, relevant to whether you'll stay. I'll take it into account. Slightly." }] }
    ], q: "Round three · Victor's sixty seconds" },
    { go: 'u6_score' }
  ],

  u6_r3_ai: [
    { c: 'ines', t: "Last question. You have no money and six weeks. What do you build first?" },
    { choice: [
      { t: "“Nothing. I shadow four triage nurses for a week, then fake the product with a spreadsheet and a pager.”", inc: ['u6s', 'u6s'], set: { u6_r3: 'great' },
        then: [{ c: 'ines', t: "Fake it with a spreadsheet. Bien. That's the most founder answer I've heard all year." }] },
      { t: "“A beautiful dashboard the hospital board will love.”", set: { u6_r3: 'weak' },
        then: [{ c: 'ines', t: "The board will love it. The nurses will never open it. The nurses are the customer." }] },
      { t: "“A partnership deck to sign three more hospitals.”", inc: 'u6s', set: { u6_r3: 'ok' },
        then: [{ c: 'ines', t: "Selling before it works. Ambitious. Dangerous. Very start-up. Not yet." }] }
    ], q: "Round three · Six weeks, no money" },
    { go: 'u6_score' }
  ],

  u6_r3_tech: [
    { c: 'hana', t: "An engineer tells you your feature is impossible by June. What do you do?" },
    { choice: [
      { t: "“Ask what is possible by June, cut to the smallest version that still tests the idea, and ship that.”", inc: ['u6s', 'u6s'], set: { u6_r3: 'great' },
        then: [{ c: 'hana', t: "Scope is a negotiation, not a defeat. Yes." }] },
      { t: "“Escalate to their manager.”", set: { u6_r3: 'weak' },
        then: [{ c: 'hana', t: "You've just made an enemy who knows where all the bugs are. Try again." }] },
      { t: "“Offer to work weekends with them to get it done.”", inc: 'u6s', set: { u6_r3: 'ok' },
        then: [{ c: 'hana', t: "Kind. Unsustainable. And now nobody knows the real timeline." }] }
    ], q: "Round three · 'Impossible by June'" },
    { go: 'u6_score' }
  ],

  u6_r3_hl: [
    { c: 'grace', t: "One question. When would you tell me something I didn't want to hear?" },
    { choice: [
      { t: "“As soon as I could support it. Privately first, with the evidence and what I don't know yet.”", inc: ['u6s', 'u6s'], set: { u6_r3: 'great' },
        then: [{ c: 'grace', t: "Privately, with evidence, and with the gaps. That's the right order." }] },
      { t: "“When I was completely sure.”", inc: 'u6s', set: { u6_r3: 'ok' },
        then: [{ c: 'grace', t: "You'll never be completely sure. By then it'll be too late. Remember that." }] },
      { t: "“I'd hope it wouldn't come to that.”", set: { u6_r3: 'weak' },
        then: [{ c: 'grace', t: "It always comes to that. Eventually." }] }
    ], q: "Round three · Grace" },
    { go: 'u6_score' }
  ],

  u6_r3_hawkr: [
    { n: "Two days later, a term sheet: S$1.2 million at a S$6 million valuation. Bee wanted ten. Alex is pacing. Dev is apologising to the kettle." },
    { c: 'alex', e: 'sad', t: "Six. He thinks we're worth six. I think we're worth more. I also think we have five months of cash. Those thoughts are fighting." },
    { choice: [
      { t: "Advise taking it: fair terms from a serious investor beat a dream valuation that never closes.", inc: ['u6s', 'u6s'], add: { 'alex.trust': 2 }, set: { u6_r3: 'take' },
        then: [{ c: 'bee', t: "Okay. We take it. I'm going to cry in the lift so Dev doesn't see." }] },
      { t: "Ask for seven, with a clear reason, and accept six if he says no.", inc: ['u6s', 'u6s'], add: { confidence: 2 }, set: { u6_r3: 'counter' },
        then: [{ if: "S.flags.c6_elective==='negotiation' || S.flags.c6_elective==='venture' || S.stats.confidence>=60", then: [{ n: "He meets you at six and a half. 'You asked properly, with a reason. Most founders just say a bigger number louder.'" }], else: [{ n: "'Six,' he says pleasantly. 'But I respect the ask.' The deal stays on the table." }] }] },
      { t: "Hold out for ten. Believe in the vision.", set: { u6_r3: 'hold' },
        then: [{ n: "Bee writes back asking for ten. He replies, kindly, that he'll 'revisit in six months'." }] }
    ], q: "Round three · The term sheet" },
    { go: 'u6_score' }
  ],

  u6_score: [
    { run: "var F=S.flags, s=F.u6s||0; if(F.u6_cup_referral) s+=1; if(F.c5_midterm==='top') s+=1; if(F.u5_cup_lesson) s+=1; if((F.c6p||0)>=3) s+=1; if(F.u6_prep==='sleep') s+=1; if(F.u6_favour==='sophia' || (F.u6_favour==='alex' && F.u6_firm==='hawkr')) s+=1; if(F.u6_prep==='cram' && S.stats.energy<30) s-=1; F.u6_score=s; var res; if(F.u6_firm==='hawkr'){ res = F.u6_r3==='hold' ? 'reject' : (s>=7 ? 'offer' : (s>=4 ? 'waitlist' : 'reject')); } else if(F.u6_track==='holder'){ res = s>=7 ? 'star' : (s>=4 ? 'solid' : 'shaky'); } else { res = s>=7 ? 'offer' : (s>=4 ? 'waitlist' : 'reject'); } F.u6_result=res; F.u6_audition = F.u6_firm + ':' + res; if(F.u6_firm==='hawkr'){ F.c6_hawkr_raised = res==='offer' || (res==='waitlist' && !!(F.vc_contact||F.hawkr_prize||F.sprint_win)); }" },
    { n: "You walk out into the afternoon heat with your blazer over your arm and your shirt stuck to your back. Somewhere behind those windows, people are deciding your summer. The results come 'after the New Year holiday', which in Singapore means you'll get them at the worst possible moment." },
    { go: 'u6_cny' }
  ]
});
