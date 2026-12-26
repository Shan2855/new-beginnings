/* Chapter 6 stakes upgrade — "The Internship Hunt: the auction of choices", Part A.
   Entered from the Case Cup payoff pilot (u6_cup_* → u6_open). New scenes only; legacy c6_* scenes stay addressable.
   Spine: January (the auction opens: December money, an elective that matters later, Marcus's message, and either a
   firm's "changes" call for Chapter 3 offer-holders or the main recruiting round with a real screening rejection) →
   February live audition (ch6_u_audition.js) → Rosie's reunion dinner, Marcus's hidden-terms offer, second chances and
   the summer decision (ch6_u_auction.js) → Holi, the Pinnacle evidence thread, the May deadline and the pre-internship
   twist (ch6_u_end.js).
   Track flags: u6_track ('holder' | 'hunt' | 'hedge'), u6_firm (the firm you audition with), u6s (audition score),
   c6p (legacy prep counter → c6_prep). */
(function () {
  const P = window.PLACES, C = window.CAST;
  if (!P.grad_hall) P.grad_hall = { label: 'SMU · Graduation hall', sheet: 'locations', cell: [1, 2], tint: 'warm', blur: 2 };
  if (!P.startup_loft) P.startup_loft = { label: 'Bugis · Start-up co-working loft', sheet: 'locations', cell: [1, 1], tint: 'indoor', blur: 2 };
  if (!P.reunion) P.reunion = { label: "Block 14 · Rosie's reunion dinner", sheet: 'locations', cell: [1, 1], tint: 'party', blur: 2 };
  if (!C.thao) C.thao = { name: 'Thao', color: '#5a6a3a', role: 'First-year, ex-auditor from Hanoi', bio: 'Six years auditing manufacturers in Vietnam. Reads balance sheets like novels. Very quiet until she is very right.' };
  if (!C.tasha) C.tasha = { name: 'Tasha', color: '#6a4a5a', role: 'People team, Pinnacle Pay', bio: 'Pinnacle Pay HR. Efficient, friendly, visibly tired of forwarding emails from the founder.' };
  if (!C.meera) C.meera = { name: 'Meera', color: '#5a3a3a', role: 'Partner, Strand & Pike', bio: 'Fifty, kind eyes, a stopwatch she never touches. Hates unexamined assumptions.' };
  if (!C.bee) C.bee = { name: 'Bee', color: '#7a4a2a', role: 'Co-founder, Hawkr', bio: 'Ex-logistics manager. Runs Hawkr on spreadsheets, kopi and refusal to quit.' };
  if (!C.dev) C.dev = { name: 'Dev', color: '#3a5a4a', role: 'Co-founder and engineer, Hawkr', bio: 'Ex-engineer. Apologises to his code when it breaks.' };
  if (!C.nurul) C.nurul = { name: 'Nurul Rahman', color: '#9a5a2a', role: 'Founder, Tiffin Theory (meal prep)', bio: 'Former night-shift nurse turned founder. Her whiteboard says CASH IS A FEELING.' };
})();

STORY.scenes(6, {
  u6_open: [
    /* Compatibility anchor: keeps the legacy Chapter 6 graph (c6_open onward) referenced and addressable for saves made
       inside it. Never set by the story. */
    { if: "S.flags.u6_use_legacy_graph===true", go: 'c6_open' },
    { if: "!S.flags.u6_cup_access", then: [{ fade: "January|Term two · Week one" }] },
    { place: 'room' },
    { run: "var F=S.flags; F.c6_ch3_job = F.internship || 'none'; F.u6_holder = ['sp','ib','ai','tech','pp','hawkr'].indexOf(F.internship)>=0; F.c6p = F.c6p || 0; F.u6s = 0; var d=F.date_with, three=['maya','alex','sophia']; F.u6_partner=(['dating','slow'].indexOf(F.relationship)>=0 && three.indexOf(d)>=0)?d:null;" },
    { n: "Term one ended in a blur of finals, farewell suppers and Noah's annual attempt to bake a Christmas cake in a rice cooker. It went exactly as well as last year, according to Noah. Nobody remembers last year." },
    { if: "S.flags.c5_midterm==='top' || S.flags.c5_recovery", then: [{ n: "Your term-one results arrived on Christmas Eve. Better than you feared. Menon's comment: 'Improving. Keep asking why.'" }, { add: { confidence: 2 } }], else: [{ n: "Your term-one results arrived on Christmas Eve. Respectable. The kind of grades nobody frames and nobody worries about." }] },
    { if: "S.flags.u6_cup_project==='strong' || S.flags.u6_cup_project==='solid'", then: [{ th: "And I've already done one paid piece of real work this year. Nurul's kitchen. A signed pilot. It's a small thing that doesn't feel small." }] },
    { th: "December. What did I actually do with it?" },
    { choice: [
      { t: "Flew home for twelve days: S$640 return, and Mum's cooking.", cost: { money: 640 }, add: { confidence: 3, energy: 6 }, set: { u6_dec: 'home' },
        then: [{ n: "Papa picked you up at the airport forty minutes early and pretended he'd just arrived. Mum fed you as if you'd been at sea. You slept eleven hours a night and woke up feeling nine years old, in the best way." }] },
      { t: "Worked Rosie and Noah's Christmas market: S$240, earned in jars.", add: { 'noah.trust': 2, energy: -3 }, set: { u6_dec: 'market' },
        then: [
          { if: "!S.flags.u6_dec_paid", then: [{ add: { money: 240 }, set: { u6_dec_paid: true } }] },
          { if: "S.flags.u5_noah_deal==='trial' || S.flags.u5_noah_deal==='tasting'", then: [{ c: 'noah', e: 'laugh', t: "Ms. Ang reordered! Twice! The Tembusu Lane cafés now have a 'chilli of the month' board and it is always us. You did that. The badge was right." }] },
          { if: "S.flags.u5_noah_deal==='thin' || S.flags.u5_noah_deal==='solo_thin'", then: [{ c: 'noah', e: 'sad', t: "The café deal is selling loads and making almost nothing. Rosie calls it 'charity with labels'. We need to renegotiate. Later. After I stop crying into the sambal." }] }
        ] },
      { t: "Ran CaseCraft's holiday bootcamp with Kenji: S$270.", if: "S.flags.u5_rival_offer==='joined' || S.flags.u5_rival_offer==='countered'", add: { career: 1, energy: -3 }, set: { u6_dec: 'casecraft' },
        then: [
          { if: "!S.flags.u6_dec_paid", then: [{ add: { money: 270 }, set: { u6_dec_paid: true } }] },
          { c: 'kenji', t: "Three sessions. Sixty-one students. One of them cried, in a good way. I have updated your lanyard. It now says CO-FOUNDER. No brackets." }
        ] },
      { t: "Stayed put: slept, read every firm's annual report, cooked badly.", add: { energy: 8, grades: 1 }, inc: 'c6p', set: { u6_dec: 'rest' },
        then: [{ n: "You read four annual reports cover to cover. It turns out the interesting bits are always in the notes. Menon would be unbearable about it." }] }
    ], q: "How you spent December" },
    { place: 'classroom' },
    { n: "First week of term two. Elective bidding closes at noon. Wendy calls it 'the most underrated decision of the MBA'. Nobody believes her. Everybody will." },
    { choice: [
      { t: "Negotiation Lab: role plays, contracts, and never signing the first draft.", add: { confidence: 2 }, set: { c6_elective: 'negotiation' },
        then: [{ n: "Week one's motto, written on the whiteboard by a former labour lawyer: 'The first draft is written by the person who benefits from it.'" }] },
      { t: "Forensic Analytics: reading accounts for things they'd rather you didn't notice.", add: { grades: 2 }, set: { c6_elective: 'forensic' },
        then: [{ n: "Week one's motto, from a former auditor: 'Revenue is an opinion. Cash is a fact.' Thao sits next to you and nods like someone hearing her religion recited." }] },
      { t: "New Venture Lab: build something real in ten weeks.", add: { career: 1, 'alex.friendship': 1 }, set: { c6_elective: 'venture' },
        then: [{ n: "Week one's motto, from a founder who has failed twice and succeeded once: 'Talk to customers before you talk to investors.'" }] }
    ], q: "Your term-two elective" },
    { n: "By Wednesday, three friends have each asked for 'a small favour this term'. In MBA language, 'small' means 'enormous, but with snacks'." },
    { choice: [
      { t: "Maya: co-run the Holi festival committee in March.", add: { 'maya.friendship': 2, energy: -2 }, set: { u6_favour: 'maya' },
        then: [{ c: 'maya', e: 'laugh', t: "YES. You're in charge of colour logistics. That means buckets. So many buckets." }] },
      { t: "Alex: test Hawkr's new merchant app every Sunday with real stall uncles.", add: { 'alex.friendship': 2, energy: -2 }, set: { u6_favour: 'alex' },
        then: [{ c: 'alex', t: "Uncle Lim already likes you more than me. This is going to be humiliating and I'm so grateful." }] },
      { t: "Sophia: be her study partner for Corporate Finance II. She does not do study partners.", add: { 'sophia.friendship': 2, grades: 1, energy: -2 }, set: { u6_favour: 'sophia' },
        then: [{ c: 'sophia', e: 'smirk', t: "Tuesdays and Thursdays, 7 p.m., library level four. Arrive with questions. Leave with answers. Snacks are permitted but judged." }] },
      { t: "Say a kind no to all three. This term, you guard your time.", add: { energy: 4 }, set: { u6_favour: 'none' },
        then: [{ th: "Three disappointed faces. Then three 'fair enough's. Turns out friends survive a no. Who knew?" }] }
    ], q: "Small favours" },
    { if: "S.flags.u5_lena_rematch || S.flags.u5_rival_offer==='joined'", then: [
      { if: "S.flags.u5_rival_offer==='joined'", then: [{ n: "The Inter-University Case Championship happens in the second week of January. Your team (you, Kenji and, after a negotiation Kenji describes as 'hostile', Lena) comes second out of twenty-two. Kenji calls it 'statistically a win'. Lena calls it 'the rematch with the universe: draw'." }], else: [{ n: "Lena enters the Inter-University Championship with Omar and Jun Hao and comes fourth. She sends you a photo of the scoring sheet with one line circled: 'Downside clearly stated.' Then: 'Universe rematch, part two, pending.'" }] }
    ] },
    { place: 'bedroom' },
    { n: "Friday night. Your phone buzzes with a number you don't have saved, from someone who clearly has yours." },
    { sms: 'marcus', t: "Happy New Year. In October I asked your career office about you, by name. You ask questions. I like people who ask questions. I'd rather they asked them inside my building. Lunch at Tanglin, end of February? I'd like to make you an offer before anyone else does. — Marcus Wee" },
    { if: "S.flags.u5_msg && !S.flags.u6_holder", then: [{ th: "The firm that asked about me by name. Of course it was him." }] },
    { if: "S.flags.c5_priya==='ally'", then: [{ th: "Priya would read that message twice and say nothing. I read it three times." }] },
    { choice: [
      { t: "Reply: “Happy New Year. Lunch sounds good. I'll bring questions.”", add: { confidence: 1 }, set: { u6_marcus_reply: 'yes' },
        then: [{ sms: 'marcus', t: "I'd be disappointed if you didn't." }] },
      { t: "Reply: “Thank you. I'm keeping my options open this term.”", add: { confidence: 2 }, set: { u6_marcus_reply: 'open' },
        then: [{ sms: 'marcus', t: "So am I. That's why I'm writing to you." }] },
      { t: "Don't reply. Screenshot it and send it to Priya instead.", if: "S.flags.c5_priya==='ally' || S.flags.c5_pp_warned", set: { u6_marcus_reply: 'priya' },
        then: [{ sms: 'priya', t: "He did the same to me two years ago. Word for word, nearly. Read everything he sends you. Twice." }] },
      { t: "Leave it on read. Let him wonder.", set: { u6_marcus_reply: 'none' } }
    ], q: "A message from Marcus Wee" },
    { th: "The auction is open. And apparently I'm one of the lots." },
    { go: 'u6_rent' }
  ],

  u6_rent: [
    { place: 'flat' },
    { n: "Saturday morning. Noah is standing in the kitchen holding a letter like it might bite. 'The landlord,' he says. 'Rent goes up a hundred and fifty a month from February. Each.'" },
    { c: 'noah', e: 'sad', t: "I have done the maths. The maths says 'no'. The maths has also started crying." },
    { choice: [
      { t: "Draft a polite counter together: a one-year lease, no increase, and you'll fix the leaking tap yourselves.", add: { confidence: 1 }, set: { u6_rent: 'counter' },
        then: [{ check: { stat: 'confidence', dc: 55, label: 'Confidence',
          pass: [{ n: "The landlord, Mr. Goh, replies with a thumbs-up and 'ok one year can'. Noah frames the message. Literally. It is now on the wall next to Rosie's first invoice." }, { set: { u6_rent: 'won' } }, { add: { 'noah.trust': 2 } }],
          fail: [{ n: "Mr. Goh meets you halfway: seventy-five more each, one-year lease. Not a win. Not a loss. A Singapore landlord compromise, which is basically a win." }, { set: { u6_rent: 'half' } }, { add: { money: -75 } }] } }] },
      { t: "Pay your share and keep the peace: S$150 now, and budget for the rest.", cost: { money: 150 }, add: { 'noah.friendship': 1 }, set: { u6_rent: 'paid' },
        then: [{ th: "Expensive. Calm. Sometimes calm is what you're buying." }] },
      { t: "Offer to take the box room for a lower share, so Noah keeps the bigger one for his jars.", add: { 'noah.trust': 3, energy: -2 }, set: { u6_rent: 'boxroom' },
        then: [{ c: 'noah', e: 'surprised', t: "You'd sleep next to the chilli inventory? For me? That's... that's the nicest and spiciest thing anyone's ever done." }, { n: "Your new room is small and smells faintly of sambal. Your share stays the same. You fall asleep every night dreaming of shallots." }] }
    ], q: "The rent letter" },
    { if: "S.flags.u6_holder", go: 'u6_holder' },
    { go: 'u6_hunt' }
  ],

  u6_hcoffee: [
    { place: 'cafe' },
    { n: "In February, your firm assigns you a 'buddy': a second-year associate who buys you coffee and answers questions nobody puts in an FAQ." },
    { choice: [
      { t: "Ask what separates the interns who get return offers from the ones who don't.", add: { career: 1 }, inc: 'c6p', set: { u6_buddy: 'return' },
        then: [{ n: "'They write things down, they ask before they guess, and they're nice to the assistants. Mostly the assistants.' You write that down. Then you feel smug about writing it down." }] },
      { t: "Ask what the job is actually like at eleven p.m. on a Thursday.", add: { grades: 1 }, set: { u6_buddy: 'honest' },
        then: [{ n: "They laugh for a long time. Then they tell you the truth, which involves a vending machine, a sleeping bag and a client who emails in capitals. You appreciate them enormously." }] },
      { t: "Ask whether anyone ever says no to the firm, and survives.", add: { confidence: 1 }, set: { u6_buddy: 'no' },
        then: [{ n: "'All the time. The good ones say no early, with a reason. The ones who say yes to everything burn out by August.' You think about Marcus's message. You don't mention it." }] }
    ], q: "Coffee with your buddy" },
    { if: "S.flags.u6_audition==='pp:skip'", go: 'u6_cny' },
    { go: 'u6_prep' }
  ],

  u6_pp_visit: [
    { fade: "February|Pinnacle Pay · Raffles Place · 'Intern preview day'" },
    { place: 'office' },
    { n: "Pinnacle invites its summer class for a preview day. Free lunch, branded hoodies, a wall of screens showing transactions flowing across Southeast Asia like a weather map. It's genuinely impressive. That's the problem." },
    { c: 'tasha', t: "Welcome! Tour, lunch, Q&A with the Vietnam team. And Marcus will drop in at some point. He always says 'at some point'. It's usually the point you're eating." },
    { choice: [
      { t: "Ask the Vietnam team how merchants pay them, and how long it takes.", add: { grades: 1 }, inc: 'c6p', set: { u6_ppv: 'ask' },
        then: [{ n: "A friendly analyst explains 'flexible settlement terms' with a slide. The slide says 'up to 180 days'. Nobody else in the room seems to notice. You notice." }] },
      { t: "Make friends with the other summer associates. You'll be spending June together.", add: { confidence: 1, energy: -1 }, set: { u6_ppv: 'friends' },
        then: [{ n: "Five people, one group chat called 'Pinnacle Pups' by lunch. One of them, a quiet engineer called Wen, says 'the numbers on that wall don't refresh, have you noticed?' and then changes the subject." }] },
      { t: "Collect the hoodie, eat the lunch, leave early. Save your energy.", add: { energy: 3 }, set: { u6_ppv: 'leave' },
        then: [{ n: "It is a very good hoodie. You feel slightly bought. You wear it anyway, because it's soft." }] }
    ], q: "Preview day" },
    { n: "Marcus drops in. At the point you're eating. He shakes everyone's hand, remembers everyone's name, and says to you, last, quietly: 'Lunch on the twenty-seventh. Read the contract before you come.'" },
    { th: "He's telling me to read it. Either he's confident it's fine, or he's confident I won't understand it." },
    { choice: [
      { t: "Ask him directly what's new in the contract.", add: { confidence: 2 }, set: { u6_ppv_q: 'ask' },
        then: [{ c: 'marcus', t: "More money. More responsibility. A few standard protections, for both of us. Bring your questions on the twenty-seventh." }] },
      { t: "Smile, thank him, and say nothing.", set: { u6_ppv_q: 'quiet' } }
    ], q: "Marcus drops in" },
    { go: 'u6_hcoffee' }
  ],

  u6_holder: [
    { set: { u6_track: 'holder' } },
    { run: "S.flags.u6_firm = S.flags.internship;" },
    { if: "S.flags.u5_msg==='call'", then: [{ th: "I called first thing, back in October, like I said I would. They remembered that." }, { inc: 'c6p' }] },
    { if: "S.flags.internship==='sp'", go: 'u6_h_sp' },
    { if: "S.flags.internship==='ib'", go: 'u6_h_ib' },
    { if: "S.flags.internship==='ai'", go: 'u6_h_ai' },
    { if: "S.flags.internship==='tech'", go: 'u6_h_tech' },
    { if: "S.flags.internship==='hawkr'", go: 'u6_h_hawkr' },
    { go: 'u6_h_pp' }
  ],

  u6_h_sp: [
    { place: 'office' },
    { c: 'daniel', t: "So. Good news, weird news. Meera is choosing four of the twelve summer associates for the flagship case: a regional hospital group, real stakes, partner exposure. She's choosing them with a live challenge in February." },
    { c: 'daniel', t: "The other eight get staffed on, and I quote the email, 'a very important procurement benchmarking study'. I did one of those. I learned the price of every stapler in Southeast Asia." },
    { c: 'daniel', t: "Also, the start date moved two weeks earlier, to 19 May. Which is finals week. I argued. I lost." },
    { choice: [
      { t: "Accept the earlier start. Finals and onboarding in the same week: you'll manage.", add: { career: 2, energy: -4 }, set: { u6_start: 'early' }, inc: 'c6p',
        then: [{ c: 'daniel', t: "Brave. Slightly unwise. Very Strand and Pike. I'll make sure your first week is mostly reading." }] },
      { t: "Ask, with a reason, to keep the original 2 June start.", add: { confidence: 1 }, set: { u6_start: 'ask' },
        then: [{ if: "S.flags.c6_elective==='negotiation' || S.flags.u5_msg==='call' || S.stats.confidence>=60", then: [{ c: 'daniel', t: "You gave them a reason and a solution. Granted. Honestly, they respect the ask more than the yes." }, { set: { u6_start: 'kept' } }], else: [{ c: 'daniel', t: "They said no for everyone. But they noticed you asked properly. That's not nothing." }, { set: { u6_start: 'early' } }] }] },
      { t: "Ask what the flagship case actually is before deciding anything.", add: { grades: 1 }, set: { u6_start: 'early' }, inc: 'c6p',
        then: [{ c: 'daniel', t: "Commercial due diligence for an investor looking at a hospital group. Lots of patient-flow data. That's all I can say. Which is already too much." }] }
    ], q: "Strand & Pike's changes" },
    { go: 'u6_hcoffee' }
  ],

  u6_h_ib: [
    { place: 'tower' },
    { c: 'victor', t: "We've merged the Singapore and Hong Kong summer classes. Eighteen of you. Twelve seats on the Singapore desk. The other six do their first month in Hong Kong." },
    { c: 'victor', t: "A live modelling test in February decides who sits where. No appeals. I don't do appeals. I barely do lunch." },
    { choice: [
      { t: "Prepare like it's war: three-statement models every night for two weeks.", add: { grades: 2, energy: -6 }, inc: ['c6p', 'c6p'], set: { u6_ib_plan: 'grind' },
        then: [{ n: "By the second week you can balance a balance sheet in your sleep, and once, according to Noah, actually do." }] },
      { t: "Volunteer for Hong Kong. A month in a new city sounds like an adventure.", add: { confidence: 2 }, set: { u6_ib_plan: 'hk' },
        then: [{ c: 'victor', t: "A volunteer. We never get volunteers. Fine. You'll still sit the test. I want to know what I'm sending." }] },
      { t: "Ask how the test is scored. Process, or the final number?", add: { career: 1 }, inc: 'c6p', set: { u6_ib_plan: 'ask' },
        then: [{ c: 'victor', t: "Process. A wrong number with clean logic beats a right number from a mess. Don't tell the others I told you." }] }
    ], q: "Crane Whitfield's changes" },
    { go: 'u6_hcoffee' }
  ],

  u6_h_ai: [
    { place: 'startup_loft' },
    { c: 'ines', t: "I'll be direct, because I'd want directness. Our Series B tranche slipped to September. I can honour your role, but at five thousand a month instead of seven. I'd double your options." },
    { c: 'ines', t: "Or you walk away, no hard feelings, and I write you a reference so good Tessera will cry. Your choice. I mean that." },
    { if: "S.flags.c6_elective==='negotiation'", then: [{ th: "Negotiation Lab, week two: when the other side is honest about a constraint, trade on what's cheap for them and valuable for you." }] },
    { choice: [
      { t: "Accept: five thousand, double options. You believe in the company.", add: { confidence: 1 }, set: { u6_ai_pay: 5000, u6_ai_deal: 'accepted' },
        then: [{ c: 'ines', t: "Merci. Truly. You'll get the hospital pilot. And my eternal guilt, which is worth more than options." }] },
      { t: "Counter: six thousand, the same options, and the hospital pilot as your named project.", add: { confidence: 2 }, set: { u6_ai_deal: 'countered' },
        then: [{ if: "S.flags.c6_elective==='negotiation' || S.flags.u6_cup_referral || S.flags.c5_midterm==='top' || S.flags.leverage", then: [{ c: 'ines', t: "Six, the pilot, and the original options. You traded on the right things. I'm annoyed I didn't think of it first." }, { set: { u6_ai_pay: 6000 } }], else: [{ c: 'ines', t: "Five and a half, the pilot is yours, options doubled. That's the edge of what I can do without lying to my board." }, { set: { u6_ai_pay: 5500 } }] }] },
      { t: "Walk away honestly and enter the main recruiting round.", add: { confidence: 1 }, set: { u6_ai_deal: 'walked', c6_withdrew: true, c6_withdrew_from: 'ai' },
        then: [{ c: 'ines', t: "Merde. Okay. Thank you for saying it to my face. The reference will be written tonight. With adjectives." }, { set: { u6_ines_ref: true, u6_track: 'hunt' } }, { go: 'u6_hunt' }] }
    ], q: "Lumen AI's changes" },
    { go: 'u6_hcoffee' }
  ],

  u6_h_tech: [
    { place: 'office' },
    { c: 'hana', t: "Hiring freeze. Your offer is honoured, but the team you matched with was dissolved last week. In February there's a team-matching day: product teams pitch to interns, interns pitch back, everyone pretends it isn't speed dating." },
    { c: 'hana', t: "The best teams pick first. The others get 'Ads Measurement Infrastructure'. It's important. It's also a spreadsheet." },
    { choice: [
      { t: "Research every team's product and prepare a one-page pitch for each.", add: { grades: 1, energy: -4 }, inc: ['c6p', 'c6p'], set: { u6_tech_plan: 'research' } },
      { t: "Ask Hana which team she'd join, if she were you.", add: { career: 1 }, inc: 'c6p', set: { u6_tech_plan: 'ask' },
        then: [{ c: 'hana', t: "Mobility for older riders. Small, unglamorous, and it changes people's days. Don't tell anyone I said so." }] },
      { t: "Go in open-minded. Matching days reward curiosity, not scripts.", add: { energy: 3 }, set: { u6_tech_plan: 'open' } }
    ], q: "Tessera's changes" },
    { go: 'u6_hcoffee' }
  ],

  u6_h_hawkr: [
    { place: 'startup_loft' },
    { c: 'bee', t: "Three investor meetings in February. If one says yes, we raise S$1.2 million and everyone gets paid this summer, including you. If not, we keep going on fumes. Fumes are not a business model." },
    { c: 'bee', t: "I need you in the room. Not to talk. To catch me when I freeze. You've done it before." },
    { if: "S.flags.c5_demo==='straight' || S.flags.c5_demo==='numbers'", then: [{ c: 'alex', e: 'smile', t: "The linen-blazer investor from October asked if 'the one who made Bee answer straight' is still around. Apparently that's you. Apparently that's a selling point." }, { inc: 'u6s' }] },
    { choice: [
      { t: "Rebuild the cohort table so every number survives a hostile question.", add: { grades: 1, career: 1 }, inc: ['c6p', 'u6s'], set: { u6_hk_plan: 'numbers' } },
      { t: "Rehearse Bee: play the meanest investor you can imagine, five times.", add: { 'alex.trust': 1 }, inc: 'c6p', set: { u6_hk_plan: 'rehearse' },
        then: [{ c: 'bee', t: "You were horrible. Thank you. I wanted to throw the kettle at you by round three. I didn't freeze once." }] },
      { t: "Call Nurul and ask what investors asked her when she was raising.", if: "S.flags.u5_founder_intro", add: { career: 2 }, inc: ['c6p', 'u6s'], set: { u6_hk_plan: 'nurul' },
        then: [{ c: 'nurul', t: "They'll ask what happens to your stalls when the money runs out. Have an answer that isn't 'it won't'." }] }
    ], q: "Hawkr's raise" },
    { go: 'u6_hcoffee' }
  ],

  u6_h_pp: [
    { place: 'bedroom' },
    { sms: 'tasha', t: "Hi! Marcus is upgrading your summer offer: S$14,000 a month (from S$12,000) plus a S$5,000 signing bonus paid on day one. New contract to follow. He'd like to walk you through it personally at lunch. (Honestly: read it first.)" },
    { th: "Fourteen thousand. For a summer. And a man who wants to 'walk me through it personally'." },
    { if: "S.flags.c5_pp_warned", then: [{ th: "Priya, in October: read every page. Every page." }] },
    { c: 'priya', t: "(on the phone) I'm not telling you to quit. I'm saying: hedge. Interview somewhere else in the main round. If the new contract is fine, you've lost nothing. If it isn't, you'll have a choice instead of a trap." },
    { choice: [
      { t: "Hedge: enter one main-round audition while keeping Pinnacle's offer.", add: { energy: -3 }, set: { u6_track: 'hedge' }, inc: 'c6p',
        then: [{ th: "Is this a double commitment? Only if I pretend it isn't. I'll be honest with both, if it comes to that." }, { go: 'u6_hunt' }] },
      { t: "Commit to Pinnacle. Skip the main round and wait for the lunch.", add: { energy: 3 }, set: { u6_audition: 'pp:skip', u6_firm: 'pp' },
        then: [{ th: "One offer. One lunch. Eyes open." }, { go: 'u6_pp_visit' }] }
    ], q: "Pinnacle's upgrade" }
  ],

  u6_hunt: [
    { place: 'hall' },
    { if: "S.flags.u6_track!=='hedge' && S.flags.u6_track!=='hunt'", then: [{ set: { u6_track: 'hunt' } }] },
    { if: "S.flags.internship==='hold'", then: [{ c: 'wendy', t: "Your held offers lapsed in November. That happens more than people admit. But those firms remember you as someone they wanted. That's worth something." }, { th: "I held everything and kept nothing. Lesson learned. Expensively." }] },
    { if: "S.flags.u6_ai_deal==='walked'", then: [{ c: 'wendy', t: "You walked away from Lumen honestly. Inès's reference arrived before you did. It has adjectives. Use it." }] },
    { c: 'wendy', t: "The main round. Six hundred applications, forty seats. Every firm runs a live 'superday' in February: three rounds, one afternoon. You can do one properly or several badly. Pick one." },
    { if: "S.flags.c4_followup==='sample'", then: [{ c: 'wendy', t: "And attach that one-page work sample from October everywhere. It's better than most cover letters I see." }, { inc: 'c6p' }] },
    { choice: [
      { t: "Strand & Pike. Consulting.", if: "S.flags.internship!=='sp'", set: { u6_firm: 'sp' }, tag: "Consulting" },
      { t: "Crane Whitfield. Banking.", if: "S.flags.internship!=='ib'", set: { u6_firm: 'ib' }, tag: "Banking" },
      { t: "Lumen AI. Start-up strategy.", if: "S.flags.internship!=='ai'", set: { u6_firm: 'ai' }, tag: "AI" },
      { t: "Tessera. Product.", if: "S.flags.internship!=='tech'", set: { u6_firm: 'tech' }, tag: "Tech" },
      { t: "Harbourline Capital. Grace's summer class.", if: "S.flags.hl_call || S.flags.c4_hl_interest==='transparent' || S.flags.insight_week==='yes' || S.flags.insight_week==='maybe' || S.flags.u5_founder_intro", set: { u6_firm: 'hl' }, tag: "Investing" },
      { t: "Hawkr. Alex says Bee needs someone for the raise.", if: "S.flags.internship!=='hawkr' && S.rel.alex && S.rel.alex.friendship>=10", set: { u6_firm: 'hawkr' }, tag: "Start-up" }
    ], q: "Your one real shot" },
    { n: "Round zero: the screen. A recruiter you'll never meet spends ninety seconds on your application." },
    { choice: [
      { t: "Lead with the Case Cup story, numbers first, including what went wrong.", if: "S.flags.u5_cup_entered", set: { u6_letter: 'cup' },
        then: [{ th: "'Third place' with a clear lesson might be better than 'first place' with none. Let's find out." }] },
      { t: "Tailor it to the firm's latest annual report. Two hours of reading for one paragraph.", add: { energy: -3 }, inc: 'c6p', set: { u6_letter: 'tailored' } },
      { t: "Ask Wendy to pass on the founder's referral from the Tiffin Theory project.", if: "S.flags.u6_cup_referral", set: { u6_letter: 'referral' },
        then: [{ c: 'wendy', t: "A written referral from a founder you actually delivered for? That goes on top of the pile. Literally. I'll put it there myself." }] },
      { t: "Send the solid general version. Save your energy for the superday.", add: { energy: 3 }, set: { u6_letter: 'general' } }
    ], q: "Ninety seconds" },
    { run: "var F=S.flags, s=0; if(F.u6_letter==='referral') s+=2; if(F.u6_letter==='cup'||F.u6_letter==='tailored') s+=1; if(F.u6_cup_access==='earned'||F.u6_cup_access==='recovered') s+=1; if(F.c5_midterm==='top') s+=1; if(F.c4_followup==='sample') s+=1; if(F.u5_founder_intro) s+=1; if(F.internship==='hold') s+=1; if(F.u6_ines_ref) s+=1; F.u6_screen_score=s; F.u6_screen = s>=2 ? 'pass' : 'reject';" },
    { if: "S.flags.u6_screen==='reject'", go: 'u6_screen_no' },
    { n: "Four days later: 'We are pleased to invite you to our superday.' You read it standing up in the MRT and nearly miss your stop." },
    { go: 'u6_prep' }
  ],

  u6_screen_no: [
    { place: 'mrt' },
    { n: "Four days later, on the MRT: 'Thank you for your interest. On this occasion we will not be progressing your application.' Ninety seconds of a stranger's attention, and the door is shut." },
    { th: "That's it? Not even a superday? I didn't even get to lose properly." },
    { set: { u6_first_firm: '', u6_screen_lost: true } },
    { run: "S.flags.u6_first_firm = S.flags.u6_firm;" },
    { c: 'wendy', t: "(on the phone) Listen. Two firms just opened late superday slots because people withdrew. It's a second chance, not a consolation prize. You get one. Pick it fast." },
    { choice: [
      { t: "Tessera's late slot. Product.", if: "S.flags.u6_first_firm!=='tech' && S.flags.internship!=='tech'", set: { u6_firm: 'tech' } },
      { t: "Lumen AI's late slot. Start-up strategy.", if: "S.flags.u6_first_firm!=='ai' && S.flags.internship!=='ai'", set: { u6_firm: 'ai' } },
      { t: "Strand & Pike's late slot. Consulting.", if: "(S.flags.u6_first_firm==='tech' || S.flags.u6_first_firm==='ai' || S.flags.internship==='tech' || S.flags.internship==='ai') && S.flags.internship!=='sp'", set: { u6_firm: 'sp' } }
    ], q: "A second chance" },
    { th: "Same superday. Less sleep. More to prove." },
    { inc: 'u6s' },
    { go: 'u6_prep' }
  ],

  u6_prep: [
    { fade: "February|The night before the superday" },
    { place: 'bedroom' },
    { if: "S.flags.u6_track==='holder'", then: [{ th: "The offer is safe. What I do with it isn't. Tomorrow decides what my summer actually looks like." }], else: [{ th: "Tomorrow is the whole hunt in one afternoon." }] },
    { choice: [
      { t: "Mock interview with Kenji, who has prepared a scoring rubric for you.", if: "S.flags.u5_rival_offer==='joined' || S.flags.u5_rival_offer==='countered'", add: { energy: -3 }, inc: ['u6s', 'c6p'], set: { u6_prep: 'kenji' },
        then: [{ c: 'kenji', t: "You scored eighty-one percent. Your weakness is that you pause before numbers like you're apologising to them. Stop apologising to numbers." }] },
      { t: "Mock interview with Lena. Ward-style: calm, brutal, kind.", if: "S.flags.u5_cup_entered", add: { energy: -3 }, inc: ['u6s', 'c6p'], set: { u6_prep: 'lena' },
        then: [{ c: 'lena', t: "You talk too fast when you're right. Slow down when you're right. Speed up when you're wrong. Nobody notices." }] },
      { t: "Mock interview with Sophia, who is interviewing at the same superday cycle and will not go easy.", add: { energy: -4, 'sophia.trust': 1 }, inc: ['u6s', 'c6p'], set: { u6_prep: 'sophia' },
        then: [{ c: 'sophia', e: 'smirk', t: "That was good. Annoyingly good. I'm going to have to be better tomorrow, which is your fault." }] },
      { t: "Sleep nine hours. Arrive rested and a little bit dangerous.", add: { energy: 10 }, set: { u6_prep: 'sleep' },
        then: [{ n: "You sleep like you've been switched off at the wall. You wake before the alarm, which has never once happened in your life." }] },
      { t: "Cram the firm's recent news until 2 a.m.", add: { energy: -6, grades: 1 }, inc: 'c6p', set: { u6_prep: 'cram' },
        then: [{ n: "You now know the CEO's dog's name. You will not need this. You will mention it anyway, under pressure, and regret it." }] }
    ], q: "The night before" },
    { n: "The morning of. A reception area with a water feature that sounds exactly like someone trying not to cry. Twenty minutes to wait." },
    { choice: [
      { t: "Chat with the receptionist, who looks like they've had a long week.", add: { confidence: 1 }, set: { u6_wait: 'reception' },
        then: [{ n: "Her name is Mei. Her cat is called Dividend. She has been asked 'is it this floor?' forty times today. At the end of the day you'll learn she sends a one-line note on every candidate to the panel. Yours says: 'Kind. Asked about Dividend.'" }, { inc: 'u6s' }] },
      { t: "Reread your notes one last time.", add: { grades: 1 }, set: { u6_wait: 'notes' } },
      { t: "Close your eyes and breathe: four in, four hold, four out.", add: { energy: 3 }, set: { u6_wait: 'breathe' } }
    ], q: "Twenty minutes" },
    { if: "S.flags.u6_firm==='sp'", go: 'u6_a_sp' },
    { if: "S.flags.u6_firm==='ib'", go: 'u6_a_ib' },
    { if: "S.flags.u6_firm==='ai'", go: 'u6_a_ai' },
    { if: "S.flags.u6_firm==='tech'", go: 'u6_a_tech' },
    { if: "S.flags.u6_firm==='hl'", go: 'u6_a_hl' },
    { go: 'u6_a_hawkr' }
  ]
});
