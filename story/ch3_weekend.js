/* Chapter 3 — Part G: Sunday at the weekend market with Noah's chilli (side-hustle money), and Wednesday morning
   before the superday. */
STORY.scenes(3, {
  c3_sunday: [
    { fade: "Sunday|Bugis weekend market · 10:00 a.m." },
    { place: 'hawker' },
    { n: "Noah has rented a two-metre table at the Sunday market for S$40. On it: sixty jars, a hand-painted sign, a bowl of crackers for tasting, and a very nervous engineer." },
    { c: 'noah', e: 'shy', t: "Rules of the market. One: smile. Two: let them taste. Three: never say 'it's not that spicy'. It's always that spicy." },
    { if: "S.flags.chilli_price===22", then: [{ c: 'noah', t: "Your class said S$22 with a story. I've printed a story. It's about my grandmother. My grandmother is alive and hates chilli. Don't tell anyone." }] },
    { if: "S.flags.chilli_price===6", then: [{ c: 'noah', t: "I priced them at S$12. Not six. Six was a crime. Ong told me." }] },
    { n: "First customer: an auntie who tastes three crackers, says 'too spicy', buys two jars and walks away without explaining." },
    { n: "Second: a tourist couple who want a photo with the jar but not the jar. Third: a man who wants to negotiate for twenty minutes about one dollar." },
    { choice: [
      { t: "Take over the haggler. You've got this.", add: { confidence: 1 },
        then: [{ check: { stat: 'confidence', dc: 50, label: 'Confidence',
          pass: [{ n: "You offer him three jars for S$33 'because he has a good face'. He buys five. He comes back twenty minutes later with his brother. The brother buys five." }, { inc: 'mkt' }, { inc: 'mkt' }],
          fail: [{ n: "He wins. He walks away with a jar for S$9 and the smile of a man who has done this every Sunday since 1987." }] } }] },
      { t: "Run the tasting bowl and tell everyone the Rosie story.", add: { 'noah.friendship': 2 }, inc: 'mkt',
        then: [{ n: "By noon a small crowd forms just to hear about the photo above the stove. Half of them buy a jar. One woman cries a little." }] },
      { t: "Post a video on the cohort chat: 'Support your local engineer'.", add: { 'maya.friendship': 1 }, inc: 'mkt',
        then: [{ n: "Within an hour Maya arrives with four friends, Valentina arrives with six, and Kenji arrives with a card reader he bought specifically for this." }] }
    ] },
    { n: "At one o'clock a woman with three phones and a ring light stops at the table. A food blogger. 210,000 followers. She tastes. She chews. She says nothing for an uncomfortably long time." },
    { choice: [
      { t: "Offer her a free jar and an honest story, no pitch.", add: { 'noah.trust': 2 }, inc: 'mkt',
        then: [{ n: "That night, a forty-second video: 'Two guys, one ark, and the best chilli I've had this year.' Noah's order inbox explodes. He has to stop taking orders at 11 p.m." }, { set: { blogger: true } }] },
      { t: "Give her the full investor pitch.",
        then: [{ n: "She nods politely and moves on to the kaya toast stall. The kaya toast stall gets the video." }] }
    ] },
    { run: "var m=S.flags.mkt||0; S.flags.mkt_jars = 20 + m*12; S.flags.mkt_cash = S.flags.mkt_jars*12;" },
    { n: "By four, the table is nearly bare. Noah counts the cash box twice, then a third time, his lips moving." },
    { if: "(S.flags.mkt||0) >= 3", then: [{ c: 'noah', e: 'laugh', t: "Fifty-six jars. FIFTY-SIX. That's more than I sold in a month last year. Here. Your cut. Don't argue, I've already made it into an envelope." }, { add: { money: 120, 'noah.trust': 3 } }] },
    { if: "(S.flags.mkt||0) < 3", then: [{ c: 'noah', e: 'smile', t: "Thirty-something jars. Not bad! Rent's covered. Profit is... emotional. Thanks for spending your Sunday on my table." }, { add: { money: 40, 'noah.friendship': 2 } }] },
    { if: "S.flags.c3_love", then: [
      { n: "As you pack up, someone you've been thinking about all weekend wanders over with two iced kopis and offers you one without saying anything." },
      { run: "var k=S.flags.c3_love; if(S.rel[k]) S.rel[k].romance += 2;" },
      { if: "S.flags.c3_love==='maya'", then: [{ c: 'maya', e: 'smile', t: "I bought six jars. I don't even like spicy food. That's how much I support this. Remember that." }] },
      { if: "S.flags.c3_love==='alex'", then: [{ c: 'alex', e: 'smirk', t: "I've ranked the stalls in this market. Noah's is second. The kaya toast is first. Don't tell him." }] },
      { if: "S.flags.c3_love==='sophia'", then: [{ c: 'sophia', e: 'smile', t: "You're good at this. Selling. Talking to strangers. It's annoying. I mean that as a compliment." }] }
    ] },
    { memory: { id: 'market', t: "Sunday at the market", d: "A haggler since 1987, a food blogger, and a cash box counted three times." } },
    { go: 'c3_monday' }
  ],

  wed_am: [
    { fade: "Wednesday|6:40 a.m." },
    { place: 'kopitiam' },
    { n: "You wake up before your alarm with your heart already racing. The kopitiam uncle takes one look at you in a suit and gives you an extra egg for free. 'Interview, ah? Eat first.'" },
    { sms: 'mum', t: "Good luck beta. Papa says remember to breathe. Papa also says don't say 'synergy'. He read an article." },
    { if: "S.flags.relationship==='dating' || S.flags.c3_love", then: [
      { if: "S.flags.c3_love==='maya'", then: [{ sms: 'maya', t: "you're going to be incredible. if anyone is mean to you tell me their name. black belt. just saying." }] },
      { if: "S.flags.c3_love==='alex'", then: [{ sms: 'alex', t: "remember: every company is a restaurant. find the kitchen. also you look good in a suit. i assume. i haven't seen it. send a photo. for science." }] },
      { if: "S.flags.c3_love==='sophia'", then: [{ sms: 'sophia', t: "Good luck. Don't be better than me. Be just slightly worse. ...Be great." }] }
    ] },
    { place: 'tower' },
    { n: "8:20 a.m. The lift in the tower. The doors are closing when a hand stops them. Sophia, in a navy suit, holding a folder colour-coded by firm." },
    { c: 'sophia', e: 'neutral', t: "Floor thirty-one?" },
    { me: "Thirty-one.", e: 'neutral' },
    { n: "Thirty-one floors. Two people. One lift. The same interview list. The silence has texture." },
    { choice: [
      { t: "\"Want to quiz each other? Thirty seconds each.\"", add: { 'sophia.friendship': 3, grades: 1 },
        then: [{ c: 'sophia', e: 'surprised', t: "...Fine. What's the payback on a S$600 million port with a hundred million a year?" }, { me: "Six years. What's twelve times fifty million?", e: 'smirk' }, { c: 'sophia', e: 'laugh', t: "Six hundred million. Oh no. We're helping each other. This is terrible." }] },
      { t: "\"You look like you'd win every one of these.\"", add: { 'sophia.romance': 2 },
        then: [{ c: 'sophia', e: 'shy', t: "I'm going to pretend that's strategy and not a compliment, because otherwise I'll be distracted for the whole case." }] },
      { t: "Say nothing. Rivals in a lift.", add: { confidence: 1 },
        then: [{ n: "At floor thirty-one, she steps out first, then turns back. 'Good luck.' She says it like she means it. Rivals can mean it." }] }
    ] },
    { go: 'c3_wed' }
  ]
});
