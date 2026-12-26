/* Chapter 9 — Part B: sector-specific final cases. Each case is judged on reasoning; every good call adds to c9_case.
   All companies here are fictional. Every case ends at c9_present. */
STORY.scenes(9, {
  /* Strand & Pike — consulting */
  c9_case_sp: [
    { n: "Lotus Health: 140 pharmacies across Malaysia and Singapore. Revenue flat for three years. The CEO has told his board that Vietnam is the future. Entry would cost about S$40 million." },
    { c: 'daniel', t: "Where do you start? And don't say 'with a framework'. Kenji says that and I have to lie down." },
    { choice: [
      { t: "Build a profit tree: is this a revenue problem or a cost problem?", inc: 'c9_case', add: { grades: 2 },
        then: [{ c: 'daniel', t: "Good. Before we go to Vietnam, let's find out what's broken at home." }] },
      { t: "Size the Vietnam pharmacy market first.", add: { career: 1 },
        then: [{ c: 'daniel', t: "Big numbers make CEOs happy and tell us almost nothing about this company." }] },
      { t: "Spend two days in stores talking to pharmacists and managers.", inc: 'c9_case', add: { career: 2, energy: -3 },
        then: [{ n: "A pharmacist in Johor tells you more in twenty minutes than the data room did in a week: thirty stores are in malls that customers stopped visiting." }] }
    ], q: "Where to start" },
    { n: "The data comes back. Thirty stores lose money. Fixing or closing them would lift profit by about S$9 million a year. The Vietnam plan breaks even in year six, if everything goes right." },
    { choice: [
      { t: "Fix the core first, then pilot five stores in Ho Chi Minh City with clear go/no-go metrics.", inc: 'c9_case', add: { grades: 1, career: 2 },
        then: [{ c: 'daniel', t: "That's a recommendation a board can actually say yes to. And measure." }] },
      { t: "Recommend Vietnam. Growth is the story the board wants.",
        then: [{ c: 'daniel', t: "Is it the story the numbers want, though?" }] },
      { t: "Recommend closing all thirty stores immediately.", add: { confidence: 1 },
        then: [{ c: 'daniel', t: "Some of those stores are a lease negotiation away from profit. Careful with the axe." }] }
    ], q: "The analysis" },
    { n: "Meera calls you in. \"The CEO has strong feelings about Vietnam. Can the headline say 'Vietnam: a strong yes, subject to detail'?\"" },
    { choice: [
      { t: "Keep the evidence, and add a slide showing exactly what would turn Vietnam into a yes.", inc: 'c9_case', add: { confidence: 2 },
        then: [{ n: "Meera reads it twice. \"That's better. He gets a path, not a no.\"" }] },
      { t: "Ask Daniel privately how to disagree with a partner well.", add: { career: 1, grades: 1 },
        then: [{ c: 'daniel', t: "Disagree with data, in private, early. You just did the first two. Go do the third." }] },
      { t: "Change the headline. She's the partner.", add: { career: 1, confidence: -1 } }
    ], q: "The partner" },
    { choice: [
      { t: "One page: answer first, three reasons, one chart each. The rest goes in the appendix.", inc: 'c9_case', add: { career: 1 } },
      { t: "Forty slides. Show them how hard you worked.", add: { energy: -3 } }
    ], q: "Building the deck" },
    { go: 'c9_midweek' }
  ],

  /* Crane Whitfield — investment banking */
  c9_case_ib: [
    { n: "Meridian Logistics, a listed freight company, wants to buy PortLink, a smaller freight-software business. Management says the deal saves S$30 million a year. Your job is to check whether that's true." },
    { choice: [
      { t: "Triangulate: a DCF, trading comparables and precedent deals, then compare the ranges.", inc: 'c9_case', add: { grades: 2, energy: -3 },
        then: [{ c: 'victor', t: "Three methods, one story. If they disagree, that disagreement is your first finding." }] },
      { t: "Use the highest multiple from last year's hottest software deal.", add: { career: 1 },
        then: [{ c: 'victor', t: "That deal was a bubble with a press release. Try again." }] },
      { t: "Ask the analyst team which approach they normally use, then do that.", add: { career: 1 } }
    ], q: "The valuation" },
    { n: "At 11 p.m. you notice it. The same warehouse consolidation appears twice: once as a cost saving, and again as 'revenue uplift from faster delivery'. Take it out and the synergies drop to about S$19 million." },
    { choice: [
      { t: "Flag the double count, rebuild the synergy schedule and footnote every source.", inc: 'c9_case', add: { grades: 2, career: 2, energy: -4 },
        then: [{ n: "Your model gets less exciting and a great deal more true." }] },
      { t: "Leave it. Management provided the numbers.",
        then: [{ th: "If this is wrong, it's wrong in a deck with our logo on it." }] },
      { t: "Cut every synergy by half, to be safe.", add: { confidence: 1 },
        then: [{ c: 'victor', t: "Haircuts without reasons are just a different kind of guess." }] }
    ], q: "The model" },
    { n: "2 a.m. A VP leans over your desk. \"Client wants to pay S$1.2 billion. Bump the discount rate down a notch so we land there.\"" },
    { choice: [
      { t: "Build a sensitivity table across discount rates, so the price and its assumptions sit side by side.", inc: 'c9_case', add: { career: 2 },
        then: [{ n: "The VP squints at it, then nods. \"Fine. Let them see the trade-off themselves.\"" }] },
      { t: "Ask Victor in the morning before changing anything.", inc: 'c9_case', add: { confidence: 1 },
        then: [{ c: 'victor', t: "Good. We don't back into numbers here. Not on my deals." }] },
      { t: "Change it. It's 2 a.m.", add: { energy: 2, confidence: -2 } }
    ], q: "2 a.m." },
    { choice: [
      { t: "A football-field chart with every range labelled and every assumption footnoted.", inc: 'c9_case' },
      { t: "One big number on one big slide.", add: { confidence: 1 } }
    ], q: "The output" },
    { go: 'c9_midweek' }
  ],

  /* Lumen AI — start-up pricing */
  c9_case_ai: [
    { n: "Lumen Assist is used by twelve companies. Some pay per seat. Some negotiated odd deals in a bar. The data says 8% of users generate 70% of computing costs." },
    { choice: [
      { t: "Segment customers by how they actually use the product.", inc: 'c9_case', add: { grades: 2 },
        then: [{ n: "Three clear groups: light users, steady teams, and a handful of power users quietly costing Lumen a fortune." }] },
      { t: "Copy the biggest competitor's price list.",
        then: [{ c: 'ines', t: "Their costs are not our costs. Their customers are not our customers. Their founder is not as charming." }] },
      { t: "Interview six customers about what they'd pay and why.", inc: 'c9_case', add: { career: 2, energy: -3 },
        then: [{ n: "A procurement manager tells you the truth: 'I can approve a fixed price. I can't approve a surprise.'" }] }
    ], q: "Where to start" },
    { choice: [
      { t: "Hybrid: a seat price for predictability, plus usage tiers above a fair limit.", inc: 'c9_case', add: { grades: 1, career: 2 },
        then: [{ c: 'ines', e: 'smile', t: "Predictable for procurement, fair for us. Okay. Okay okay okay." }] },
      { t: "Pure usage pricing. Pay for what you use.",
        then: [{ n: "Elegant, and it makes every procurement team on earth reach for a stress ball." }] },
      { t: "Flat seat pricing for everyone.",
        then: [{ n: "Simple, and it means losing money on your most enthusiastic customers. Every month." }] }
    ], q: "The model" },
    { c: 'ines', t: "I'm speaking at a conference next week. I want to announce the new pricing on stage. Big moment. Yes?" },
    { choice: [
      { t: "Suggest a ten-customer pilot first, and announce the results instead.", inc: 'c9_case', add: { confidence: 1 },
        then: [{ c: 'ines', t: "Results are a better headline than promises. Fine. You're annoying. Correctly annoying." }] },
      { t: "Announce it as 'early-access pricing' with clear terms that can change.", inc: 'c9_case', add: { career: 1 } },
      { t: "Yes. Big moment.", add: { confidence: 1 } }
    ], q: "The announcement" },
    { choice: [
      { t: "Track net revenue retention by customer cohort.", inc: 'c9_case', add: { grades: 1 } },
      { t: "Track total sign-ups.", then: [{ c: 'ines', t: "Sign-ups are a party. Retention is the marriage." }] }
    ], q: "How you'll know it works" },
    { go: 'c9_midweek' }
  ],

  /* Tessera — big tech product */
  c9_case_tech: [
    { n: "Split ran for four weeks in Jakarta. Week one: engagement up 18%. Week four: up 3%. Leadership has seen only the week-one slide." },
    { choice: [
      { t: "Define success as repeat use after week four: groups splitting a second bill.", inc: 'c9_case', add: { grades: 2 },
        then: [{ c: 'hana', t: "That's the metric you told me about in your interview. Nice to see you still believe it." }] },
      { t: "Lead with the 18%. It's the best number.", add: { confidence: 1 },
        then: [{ c: 'hana', t: "It's the best number. Is it the true number?" }] },
      { t: "Look at revenue per user.", add: { career: 1 },
        then: [{ n: "Split doesn't make money directly. It's the wrong lens for this question." }] }
    ], q: "The metric" },
    { choice: [
      { t: "Plot cohort curves to separate novelty from real habit.", inc: 'c9_case', add: { grades: 1, career: 1 },
        then: [{ n: "The curve flattens at week three instead of falling to zero. A smaller habit, but a real one." }] },
      { t: "Extend the experiment two more weeks before deciding.", inc: 'c9_case',
        then: [{ c: 'hana', t: "Patience is underrated in product. Leadership won't love it, but they'll respect it." }] },
      { t: "Call it a success and move on.", add: { energy: 2 } }
    ], q: "The novelty effect" },
    { n: "An engineer mentions, almost in passing, that the test excluded users on older Android phones. In Jakarta, that's a lot of people." },
    { choice: [
      { t: "Flag the sampling gap and recommend including those users in the next test.", inc: 'c9_case', add: { career: 2 },
        then: [{ n: "The engineer looks relieved. She'd mentioned it twice before. You're the first person who wrote it down." }] },
      { t: "Mention it in a footnote.", add: { grades: 1 } },
      { t: "Ignore it. The deadline is Friday." }
    ], q: "The gap" },
    { choice: [
      { t: "A staged rollout with guardrail metrics and a clear stop rule.", inc: 'c9_case', add: { career: 1 } },
      { t: "Full launch across Indonesia.", add: { confidence: 1 } },
      { t: "Kill it. Too uncertain." }
    ], q: "The recommendation" },
    { go: 'c9_midweek' }
  ],

  /* Harbourline Capital — investment */
  c9_case_hl: [
    { n: "Sunda Learning: revenue up 60% last year. Cash collected up 15%. The investment committee loves the growth chart." },
    { if: "S.flags.c4_case==='strong'", then: [{ th: "Revenue and cash telling different stories. Menon asked me about exactly this in first year." }] },
    { choice: [
      { t: "Start with cash conversion: receivables, payment terms and how revenue is recognised.", inc: 'c9_case', add: { grades: 2 },
        then: [{ c: 'arjun', t: "Good instinct. Growth is a claim. Cash is evidence." }] },
      { t: "Start with the size of the Indonesian education market.", add: { career: 1 } },
      { t: "Ask management to explain the gap.", add: { career: 1 },
        then: [{ n: "Management explains it in a very confident paragraph that contains no numbers." }] }
    ], q: "Where to start" },
    { n: "Buried in a note: Sunda's largest customer, 22% of revenue, is a company whose director is the founder's brother-in-law. It isn't hidden. It just isn't highlighted." },
    { choice: [
      { t: "Flag the related-party concentration and ask for full disclosure and audited terms.", inc: 'c9_case', add: { grades: 1, career: 2 }, set: { c9_hl_pattern: true },
        then: [{ n: "Arjun goes quiet, then forwards your note to two partners with one line: 'Read this before Thursday.'" }] },
      { t: "Put it in the appendix. Related parties aren't automatically wrong.", add: { grades: 1 } },
      { t: "Leave it out. The committee already likes the deal." }
    ], q: "The note" },
    { c: 'arjun', t: "Partners like this company. Can you shorten the risk section?" },
    { choice: [
      { t: "Make it shorter and sharper, but keep every risk in it.", inc: 'c9_case', add: { career: 1 } },
      { t: "Propose conditions: invest only after audited related-party disclosures.", inc: 'c9_case', add: { career: 2, confidence: 1 } },
      { t: "Cut it to one bullet.", add: { confidence: -1 } }
    ], q: "The risk section" },
    { if: "S.flags.c9_hl_pattern", then: [
      { place: 'boardroom' },
      { c: 'grace', t: "I read your memo, {name}. Revenue running ahead of cash, and a customer connected to an insider. You know where else that pattern has been mentioned." },
      { th: "Pinnacle Pay. She isn't saying the name. She doesn't need to." }
    ] },
    { choice: [
      { t: "Recommend a conditional yes, with the conditions spelled out in plain English.", inc: 'c9_case' },
      { t: "Recommend a strong yes. It's what the room wants.", add: { career: 1 } }
    ], q: "The recommendation" },
    { go: 'c9_midweek' }
  ],

  /* Pinnacle Pay — fintech (inside the company under question) */
  c9_case_pp: [
    { n: "Marcus wants Thailand. Your deck needs a market size, an entry plan and a growth story. The office has a cold-brew tap and a wall that says MOVE FAST." },
    { choice: [
      { t: "Size the market bottom-up: merchants, transaction volumes and realistic fees.", inc: 'c9_case', add: { grades: 2 },
        then: [{ n: "Your number is a third of the one in Marcus's last press release. It's also one you can defend." }] },
      { t: "Use the S$2 billion figure from the press release.", add: { career: 1 } }
    ], q: "Market size" },
    { n: "On the internal sales dashboard, you see that three customers account for 41% of revenue, all on 180-day payment terms. Nobody else gets more than 30 days." },
    { choice: [
      { t: "Ask your manager, through normal channels, why those terms are so different.", inc: 'c9_case', add: { confidence: 2 }, set: { c9_pp_asked: true },
        then: [{ n: "Your manager says, \"Strategic accounts. Marcus handles those personally.\" Then she changes the subject a little too quickly." }] },
      { t: "Screenshot the dashboard to show Priya.", add: { confidence: 1 }, set: { c9_breach: true },
        then: [{ th: "My hands feel cold as I do it. That's confidential company data. I know that. I did it anyway." }] },
      { t: "Say nothing and focus on your deck.", add: { energy: 2 } }
    ], q: "The dashboard" },
    { c: 'marcus', t: "Lead with our growth. Leave out the concentration stuff. It's internal noise." },
    { choice: [
      { t: "Keep one honest line on customer concentration as a risk for Thailand.", inc: 'c9_case', add: { confidence: 2 } },
      { t: "Remove it. It's his company.", add: { career: 1, confidence: -2 } }
    ], q: "Marcus's edit" },
    { choice: [
      { t: "Recommend Thailand only with a target for a broad, independent merchant base.", inc: 'c9_case', add: { career: 1 } },
      { t: "Recommend going big, fast.", add: { confidence: 1 } }
    ], q: "The recommendation" },
    { go: 'c9_midweek' }
  ],

  /* Menon's research assistantship */
  c9_case_research: [
    { n: "Sixty hawker stalls surveyed about QR payments. Stalls that use them report 20% higher revenue. It's a lovely headline. Menon hates lovely headlines." },
    { choice: [
      { t: "Narrow the question: what makes older stall owners adopt, or reject, digital payments?", inc: 'c9_case', add: { grades: 2 },
        then: [{ c: 'menon', t: "A question small enough to answer. Students will thank you, eventually, after hating you." }] },
      { t: "Keep it broad: the future of hawker culture.",
        then: [{ c: 'menon', t: "That is a documentary, not a case." }] }
    ], q: "The question" },
    { n: "You notice that the stalls that agreed to be surveyed were mostly the ones already using apps. The others simply didn't answer." },
    { choice: [
      { t: "Name the selection bias and visit ten non-responding stalls in person.", inc: 'c9_case', add: { grades: 1, energy: -4 },
        then: [{ n: "An uncle in Tiong Bahru explains that he refuses QR codes because his son set one up and then moved to Perth. You will never forget that interview." }] },
      { t: "Mention it as a limitation and move on.", add: { grades: 1 } }
    ], q: "Who answered" },
    { choice: [
      { t: "Treat the 20% as a correlation and look for before-and-after data with comparison stalls.", inc: 'c9_case', add: { grades: 2 } },
      { t: "Headline the 20%. It's what people will remember.", add: { confidence: 1 } }
    ], q: "The headline number" },
    { choice: [
      { t: "Write a teaching note with discussion questions and an honest limitations section.", inc: 'c9_case' },
      { t: "Polish the narrative and leave the method in an appendix.", add: { energy: 2 } }
    ], q: "The write-up" },
    { go: 'c9_midweek' }
  ],

  /* Noah and Rosie's chilli business */
  c9_case_noah: [
    { n: "GreenLeaf Mart wants Rosie's chilli in forty stores. Shelf price S$12. The supermarket keeps 35%. A S$8,000 listing fee. Payment 90 days after delivery. Each jar costs S$4.50 to make." },
    { choice: [
      { t: "Work it through: S$7.80 to us per jar, S$3.30 contribution, so about 2,425 jars just to recover the listing fee.", inc: 'c9_case', add: { grades: 2 },
        then: [{ c: 'noah', e: 'surprised', t: "Two thousand jars before we make a cent. I had a spreadsheet that said 'profit' in a nice green font." }] },
      { t: "\"We get S$7.80 a jar. That's great!\"",
        then: [{ c: 'rosie', t: "And the chilli, the jar, the gas, they free? Aiyoh." }] }
    ], q: "Unit economics" },
    { choice: [
      { t: "Model the cash gap: suppliers want paying in 30 days, the supermarket pays in 90.", inc: 'c9_case', add: { career: 2 },
        then: [{ n: "The spreadsheet shows a hole of about S$14,000 in month three. Better to find it now than in month three." }] },
      { t: "Assume the cash will work itself out.", add: { energy: 1 } }
    ], q: "Cash" },
    { n: "Rosie's kitchen makes about 600 jars a month. Forty stores would need roughly 2,000." },
    { choice: [
      { t: "Propose a ten-store pilot and negotiate the listing fee down for a trial.", inc: 'c9_case', add: { career: 1 } },
      { t: "Find a contract manufacturer to scale fast.", add: { career: 1 },
        then: [{ c: 'rosie', t: "Factory chilli? Then it is not my chilli. Then it is just chilli." }] },
      { t: "Say yes to all forty. Work it out later.", add: { confidence: 1 } }
    ], q: "Capacity" },
    { choice: [
      { t: "Sit down with Rosie and decide together, with the recipe staying hers.", inc: 'c9_case', add: { 'noah.trust': 2 } },
      { t: "Let Noah decide. It's his business plan.", add: { 'noah.friendship': 1 } }
    ], q: "Whose decision" },
    { go: 'c9_midweek' }
  ],

  /* Hawkr — start-up unit economics */
  c9_case_hawkr: [
    { n: "Hawkr's numbers: average order S$14, Hawkr keeps 8%, payment fees cost 40 cents an order. Each new customer costs S$22 in promotions. Only a quarter are still ordering after three months." },
    { choice: [
      { t: "Work out contribution per order: S$1.12 minus 40 cents is 72 cents.", inc: 'c9_case', add: { grades: 2 },
        then: [{ c: 'bee', t: "Seventy-two cents. I knew it was small. I didn't know it was that small." }] },
      { t: "Report the S$14 order value as revenue.",
        then: [{ c: 'alex', t: "Adaeze will eat that slide alive. And then us." }] }
    ], q: "Per order" },
    { choice: [
      { t: "Show that, with this retention, promotions never pay back. Shift money from promotions to keeping customers.", inc: 'c9_case', add: { career: 2 },
        then: [{ c: 'alex', e: 'neutral', t: "So the free-delivery codes I love are... the problem. Cool. Cool cool cool." }] },
      { t: "Spend more on promotions to grow faster.", add: { confidence: 1 } }
    ], q: "Customer acquisition" },
    { c: 'bee', t: "Can we lead with GMV, though? It's a big number. Investors like big numbers." },
    { choice: [
      { t: "Show GMV, but lead with contribution and retention, honestly.", inc: 'c9_case', add: { confidence: 1 } },
      { t: "Lead with GMV only.", add: { career: 1 } }
    ], q: "The pitch" },
    { choice: [
      { t: "Win one neighbourhood first: Toa Payoh, dense and loyal.", inc: 'c9_case', add: { 'alex.trust': 1 },
        then: [{ if: "S.flags.c8_truth==='sophia' || S.flags.sophia_hospital", then: [{ th: "Toa Payoh. Mrs. Tan would approve. Mrs. Tan might also become our first enforcer." }] }] },
      { t: "Go island-wide at once.", add: { confidence: 1 } }
    ], q: "Where to grow" },
    { go: 'c9_midweek' }
  ],

  /* No internship: career-office practicum with the Tans' stall */
  c9_case_none: [
    { place: 'stall' },
    { n: "The client: an economic-rice stall in Toa Payoh. Mr. Tan's back is worse. Delivery apps take a 30% commission. The rent went up in March." },
    { if: "S.flags.c8_truth==='sophia' || S.flags.sophia_hospital || S.flags.date_with==='sophia'", then: [
      { c: 'mrstan', t: "Sophia asked the school to send someone good. I said, 'Good at what? Talking?' Prove me wrong, hor." }
    ], else: [{ c: 'mrstan', t: "School send you? Okay. You hold the tray properly or not? ...Okay. Can." }] },
    { choice: [
      { t: "Spend a full day at the stall timing sales by hour and noting which dishes make money.", inc: 'c9_case', add: { grades: 1, energy: -4 },
        then: [{ n: "By 2 p.m. you know that the curry chicken is the stall's heart and the steamed fish is losing money on every plate." }] },
      { t: "Suggest raising every price by a dollar.",
        then: [{ c: 'mrstan', t: "Then the aunties go to the next stall. You think they don't count?" }] }
    ], q: "Understanding the stall" },
    { choice: [
      { t: "Keep delivery only for higher-margin set meals, where 30% commission still leaves profit.", inc: 'c9_case', add: { career: 2 } },
      { t: "Drop delivery altogether.", add: { grades: 1 },
        then: [{ n: "It saves the commission and loses the office workers who order every weekday." }] }
    ], q: "Delivery apps" },
    { choice: [
      { t: "Redesign the morning prep so Mr. Tan never lifts the rice pot, and show what shorter hours cost.", inc: 'c9_case', add: { career: 1 },
        then: [{ c: 'mrtan', t: "Trolley? For rice? ...Hm. My back says thank you. My pride says nothing." }] },
      { t: "Leave the operations to them. Stick to pricing.", add: { energy: 2 } }
    ], q: "Mr. Tan's back" },
    { choice: [
      { t: "A one-page plan in English and Chinese, taped beside the till.", inc: 'c9_case', add: { confidence: 1 } },
      { t: "A twenty-slide deck emailed as a PDF.",
        then: [{ c: 'mrstan', t: "Email? Print. Big font." }] }
    ], q: "The deliverable" },
    { go: 'c9_midweek' }
  ]
});
