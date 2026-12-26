/* Chapter 7 — Part B: ten workplace routes (by c7_job), each a first week plus a sector-specific business problem.
   Good reasoning increments c7_score, which drives the mid-point review. Every route returns to c7_week1. */
STORY.scenes(7, {
  /* ======================= Strand & Pike (consulting) ======================= */
  c7_w_sp: [
    { place: 'office' },
    { n: "Strand & Pike's Singapore office: glass, plants that are watered by a contractor, and forty people who all walk slightly faster than necessary." },
    { c: 'daniel', t: "Welcome. You're on Orchid Mart with me: a grocery chain, ninety stores, and a CEO who wants to open twelve small-format stores in HDB heartlands. Our job is to tell him whether that's smart. Not whether it's exciting." },
    { c: 'daniel', t: "First rule. Nobody reads your slide. They read your headline. Make the headline the answer." },
    { n: "Your desk is a 'hot desk', which means it belongs to whoever arrives first. Today that's you. Tomorrow it will be a partner who looks at you as if you're a misplaced umbrella." },
    { c: 'daniel', t: "Two more rules. Never send a client a number you haven't checked twice. And go home when the work is done, not when the room is empty. The room is never empty." },
    { choice: [
      { t: "Ask what the client is most afraid of.", add: { career: 2 }, inc: 'c7_score', set: { c7_sp_q: 'fear' },
        then: [{ c: 'daniel', t: "Good question. Cannibalisation. He thinks small stores will steal from his big ones. He's probably right. The question is by how much." }] },
        { t: "Ask where the data lives and who owns it.", add: { grades: 2 }, set: { c7_sp_q: 'data' },
        then: [{ c: 'daniel', t: "Practical. A data team in Tai Seng who hate consultants. Bring kueh." }] },
      { t: "Say you're excited and ready for anything.", add: { confidence: 1 }, set: { c7_sp_q: 'eager' },
        then: [{ c: 'daniel', t: "Everyone is. On Wednesday, everyone is tired. I'd rather you were curious." }] }
    ], q: 'Day one with Daniel' },
    { place: 'c7_client' },
    { n: "Tuesday. A borrowed meeting room at the client's head office, smelling of instant coffee and old carpet. Orchid Mart's data analyst, Mr. Seah, looks at you like you are here to automate him." },
    { choice: [
      { t: "Bring kueh. Ask him to show you how the data actually works.", cost: { money: 12 }, add: { career: 2, confidence: 1 }, set: { c7_sp_seah: true },
        then: [{ n: "Mr. Seah eats a kueh lapis, sighs, and shows you the column that everyone else misreads. It's worth a week of your time." }] },
      { t: "Ask politely for the extract and work on it yourself.", add: { grades: 1 },
        then: [{ n: "You get the extract. You don't get the explanation of column K. You'll discover column K the hard way." }] },
      { t: "Ask Daniel to request the data formally.", add: { career: 1 },
        then: [{ c: 'daniel', t: "Fine, but the formal route takes three days. The kueh route takes thirty minutes." }] }
    ], q: 'The data guardian' },
    { if: "S.flags.c4_team==='sophia'", then: [{ th: "Sophia's seven-tab spreadsheet trained me for this. I'll never tell her." }] },
    { go: 'c7_case_sp' }
  ],
  c7_case_sp: [
    { fade: 'Week one|Wednesday · The rollout question' },
    { n: "The pilot: three small stores, open six months. Sales per square foot are 30% higher than the big stores. The CEO wants to announce twelve more next quarter." },
    { n: "Two of the three pilot stores sit directly next to MRT exits. The third is in a quiet estate in Jurong." },
    { choice: [
      { t: "“The pilot sites aren't typical. Compare each to big stores with similar footfall before we extrapolate.”", add: { grades: 3, career: 2 }, inc: 'c7_score',
        then: [{ c: 'daniel', t: "Yes. Two MRT sites will flatter anything. What does the Jurong store say?" }, { n: "The Jurong store is 6% above comparable big stores. Not 30%. Still positive." }] },
      { t: "“Thirty percent is strong. Recommend the rollout.”",
        then: [{ c: 'daniel', t: "Strong compared to what? The MRT stores would sell sand. Check the third one." }, { n: "The Jurong store is 6% above comparable big stores. Not 30%." }] },
      { t: "“Six months is too short to tell. Recommend waiting a year.”", add: { grades: 1 },
        then: [{ c: 'daniel', t: "Safe, and the CEO will ignore it. What can we say now, with the data we have?" }, { n: "You split the stores by location. The Jurong one is 6% above comparable big stores." }] }
    ], q: 'Reading the pilot' },
    { if: "S.flags.c7_sp_seah", then: [{ n: "Mr. Seah's column K turns out to be the key: it flags which customers also shop at the nearest big store. You can measure cannibalisation directly." }, { inc: 'c7_score' }] },
    { n: "Next: of the small stores' sales, how much is new money, and how much was stolen from Orchid Mart's own big stores nearby?" },
    { choice: [
      { t: "Use loyalty-card data: track members who shopped at the big store before the small one opened.", add: { grades: 3, career: 2 }, inc: 'c7_score',
        then: [{ n: "Roughly 40% of small-store sales come from existing big-store customers. That still leaves 60% genuinely new. The answer isn't 'yes' or 'no'. It's 'where'." }] },
      { t: "Survey customers at the small stores.", add: { career: 1 },
        then: [{ n: "Useful, slow, and people say they'd 'definitely' have shopped elsewhere. Daniel nudges you to the loyalty data. Roughly 40% is cannibalised." }] },
      { t: "Assume cannibalisation is small. They're different formats.", add: { confidence: -1 },
        then: [{ c: 'daniel', t: "That's the assumption the CEO wants us to make. Which is exactly why we can't. Loyalty data, please." }, { n: "Roughly 40% is cannibalised." }] }
    ], q: 'New money or stolen money?' },
    { choice: [
      { t: "Recommend six stores in estates more than 1 km from a big Orchid Mart, with a stage gate before the next six.", add: { career: 3, grades: 1 }, inc: 'c7_score',
        then: [{ c: 'daniel', t: "That's a recommendation a CEO can say yes to and a CFO can sleep after. Good." }] },
      { t: "Recommend all twelve, but next to MRT stations only.", add: { career: 1 },
        then: [{ c: 'daniel', t: "Rents near MRT exits are double. Your margin just walked out of the station. Rework it." }] },
      { t: "Recommend no rollout at all.", add: { grades: 1 },
        then: [{ c: 'daniel', t: "60% new sales is real growth. 'No' leaves money on the table. Where would it work?" }] }
    ], q: 'The recommendation' },
    { n: "Friday. The client's head of strategy reads your headline, then frowns. 'Our CEO has already told the board twelve.'" },
    { choice: [
      { t: "“Then let's give him a path to twelve: six now, six when the first six hit the target.”", add: { career: 3, confidence: 2 }, inc: 'c7_score',
        then: [{ n: "The frown softens. 'He can live with that. He can announce that.' Daniel gives you a look that might be pride." }] },
      { t: "Defer to Daniel and let him handle it.", add: { career: 1 },
        then: [{ n: "Daniel handles it gracefully, and afterwards says, 'Next time, you take that one. You know the numbers better than I do.'" }] },
      { t: "Soften the headline to “up to twelve stores”.", add: { confidence: -1 },
        then: [{ c: 'daniel', t: "We don't change the answer because the audience is uncomfortable. We change how we get them there." }] }
    ], q: 'Pushback' },
    { go: 'c7_week1' }
  ],

  /* ======================= Crane Whitfield (bank) ======================= */
  c7_w_ib: [
    { place: 'office' },
    { n: "Crane Whitfield, Raffles Place, 32nd floor. Two monitors per desk, a third if you've earned it, and a silence so focused you can hear people blinking." },
    { c: 'rachel', t: "I'm Rachel. I'm your associate. My job is to make sure Victor never sees a number that's wrong. Your job is to make my job easy." },
    { c: 'rachel', t: "Rule one: hours are long. Rule two: long hours are not an excuse for a wrong number. Rule three: eat lunch. Actual lunch." },
    { n: "Onboarding is a 47-slide compliance deck, a password policy that requires a symbol, a number and a small sacrifice, and a tour of the pantry, which Rachel describes as 'the only room on this floor with no secrets'." },
    { n: "Two desks down, a first-year analyst hasn't looked up from his screen in ninety minutes. Rachel follows your gaze. 'Bryan. He's fine. He's always like that. He's also the best modeller on the floor. Ask him things.'" },
    { choice: [
      { t: "Ask what a great first-week intern did last year.", add: { career: 2 }, inc: 'c7_score',
        then: [{ c: 'rachel', t: "She asked one good question a day. Not ten. One. And she checked her own work before I did." }] },
      { t: "Ask how she wants files named and saved.", add: { grades: 1, career: 1 },
        then: [{ c: 'rachel', t: "You are already my favourite intern. I have a naming convention. It's beautiful. Nobody follows it." }] },
      { t: "Tell her you're used to long hours.", add: { confidence: 1 },
        then: [{ c: 'rachel', t: "Everybody is, in week one. Tell me again in week six." }] }
    ], q: 'Meeting Rachel' },
    { n: "Tuesday, 10:47 p.m. The floor is half-full. Victor walks past your desk, stops, and reads your screen over your shoulder for nine full seconds." },
    { c: 'victor', t: "Why is this cell hard-coded?" },
    { choice: [
      { t: "“It shouldn't be. I'll link it to the source and flag where it came from.”", add: { career: 2, grades: 1 }, inc: 'c7_score',
        then: [{ c: 'victor', t: "Good. Hard-coded numbers are how careers end quietly." }] },
      { t: "“Rachel told me to put it there.”", add: { confidence: -1 },
        then: [{ c: 'victor', t: "Then ask Rachel why. Don't pass it on. Own it." }, { c: 'rachel', t: "(later) For the record, I did tell you that. For the record, he's right." }] },
      { t: "“It's a placeholder for now.”", add: { grades: 1 },
        then: [{ c: 'victor', t: "Placeholders become facts at 3 a.m. Colour it red so nobody forgets." }] }
    ], q: 'Nine seconds of Victor' },
    { go: 'c7_case_ib' }
  ],
  c7_case_ib: [
    { fade: 'Week one|Wednesday · The credit memo' },
    { n: "The client: Selat Logistics, a family-owned shipping and warehousing group. It wants to borrow S$600 million to buy a rival. Crane Whitfield is arranging the loan. You're drafting the risk section of the credit memo." },
    { n: "EBITDA last year: S$150 million. Existing net debt: S$300 million. Management's deck uses 'adjusted EBITDA' of S$190 million." },
    { choice: [
      { t: "“Post-deal leverage is six times reported EBITDA. Nine hundred over one fifty.”", add: { grades: 3, career: 2 }, inc: 'c7_score',
        then: [{ c: 'rachel', t: "Six times. And on their adjusted number it's under five, which is why they like the adjusted number." }] },
      { t: "“About 3.2 times, on adjusted EBITDA.”",
        then: [{ c: 'rachel', t: "You used only the new debt and their friendliest number. Total net debt is nine hundred. Try again with reported." }, { n: "Six times. That's high for a shipping business." }] },
      { t: "“Four times. Six hundred over one fifty.”", add: { grades: 1 },
        then: [{ c: 'rachel', t: "Close, but you forgot the three hundred they already owe. Debt doesn't disappear because it's old." }] }
    ], q: 'Leverage' },
    { n: "The adjustments: S$25 million of 'one-off' restructuring costs, which have appeared three years in a row, and S$15 million of 'expected synergies' from the deal." },
    { choice: [
      { t: "Show both numbers, and explain that recurring 'one-offs' and unearned synergies shouldn't count.", add: { grades: 2, career: 3 }, inc: 'c7_score',
        then: [{ c: 'rachel', t: "Victor is going to like that. The client is going to hate it. That's the correct ratio." }] },
      { t: "Use the adjusted number. It's what the client gave us.", add: { career: -1 },
        then: [{ c: 'rachel', t: "The client also gave us a brochure with a sunset on it. We don't lend against the sunset." }] },
      { t: "Ask Rachel which number the bank usually uses.", add: { career: 1 },
        then: [{ c: 'rachel', t: "Good instinct to ask. Usually both, with the reasoning written out. Do that." }] }
    ], q: 'Adjusted EBITDA' },
    { n: "Buried in the customer list: 45% of Selat's revenue comes from one e-commerce platform. Its contract expires in fourteen months." },
    { choice: [
      { t: "Build a downside case: the contract renews at a lower price, or not at all. Show what happens to leverage.", add: { grades: 3, career: 2 }, inc: 'c7_score',
        then: [{ n: "If the contract goes, EBITDA falls to about S$95 million and leverage hits nine and a half times. The memo suddenly has a spine." }] },
      { t: "Mention it as a bullet under 'other risks'.", add: { grades: 1 },
        then: [{ c: 'rachel', t: "Forty-five percent of revenue is not an 'other'. It's the risk. Give it a page." }] },
      { t: "Assume it renews. It's been renewed twice before.",
        then: [{ c: 'rachel', t: "So had every contract that didn't renew, until it didn't. Downside case, please." }] }
    ], q: 'Concentration risk' },
    { n: "Thursday night. A VP from the client side calls. 'Can you make the customer section a little less... dramatic? Our CFO is sensitive about it.'" },
    { choice: [
      { t: "Stay polite. Say you'll pass the comment to Rachel, and don't change the facts.", add: { career: 3, confidence: 2 }, inc: 'c7_score',
        then: [{ c: 'rachel', t: "Perfect. We can make it less dramatic by making it more precise. Not by deleting it." }] },
      { t: "Soften a few words. It's only adjectives.", add: { career: -1 },
        then: [{ c: 'rachel', t: "(reading it) You changed 'material' to 'notable'. Change it back. In a memo, adjectives are numbers." }] },
      { t: "Tell him firmly that the risk is the risk.", add: { confidence: 2 },
        then: [{ c: 'rachel', t: "Right answer, wrong person to say it. Client conversations go through me or Victor. Next time, loop me in." }] }
    ], q: 'The friendly request' },
    { go: 'c7_week1' }
  ],

  /* ======================= Lumen AI ======================= */
  c7_w_ai: [
    { place: 'c7_lumen' },
    { n: "Lumen AI: a converted shophouse loft on Robinson Road. Exposed brick, one meeting room called 'The Room', and a fridge labelled 'GPU budget, do not drink'." },
    { c: 'ines', t: "Welcome! There is no onboarding. That was a joke. There is a little onboarding. It's a Notion page. Some of it is true." },
    { c: 'ines', t: "Our product reads contracts and invoices for small businesses. Customers love the demo. Too many of them leave after three months. I want to know why. That's your summer." },
    { n: "There are eleven employees, three dogs and a whiteboard covered in a diagram that is either the product architecture or someone's family tree. Nobody can say for sure." },
    { c: 'ines', t: "Here, everyone does everything. Yesterday I fixed the printer and pitched an investor. The printer was harder." },
    { choice: [
      { t: "Ask to sit in on three customer calls this week.", add: { career: 2 }, inc: 'c7_score',
        then: [{ c: 'ines', t: "Yes! Listening to customers is free and nobody does it. Bring a notebook, not opinions." }] },
      { t: "Ask for database access so you can start on the numbers.", add: { grades: 2 },
        then: [{ c: 'ines', t: "You'll get read access. Tomás guards it like a dragon. A polite dragon." }] },
      { t: "Ask what she thinks the reason is.", add: { confidence: 1 },
        then: [{ c: 'ines', t: "Price. Probably. Maybe. Please prove me right. Or wrong. Mostly right." }] }
    ], q: 'Day one at Lumen' },
    { c: 'tomas', t: "So you're the person who is going to tell us our model is why customers leave." },
    { choice: [
      { t: "“I'm here to find out, not to blame. Can you show me what 'good' looks like for a customer?”", add: { career: 2, confidence: 1 }, set: { c7_ai_tomas: true },
        then: [{ c: 'tomas', e: 'smile', t: "Okay. Okay. Good. Sit. I'll show you the accuracy dashboards. Then the ugly ones." }] },
      { t: "“Honestly, it might be.”", add: { confidence: 1 },
        then: [{ c: 'tomas', t: "Fine. Then you'd better prove it with data and not vibes." }] },
      { t: "Laugh it off and change the subject.", add: { energy: 1 } }
    ], q: 'Tomás' },
    { go: 'c7_case_ai' }
  ],
  c7_case_ai: [
    { fade: 'Week one|Wednesday · The churn analysis' },
    { n: "The headline number: 9% of small-business customers cancel every month. The board deck shows 'overall retention' at 82%, because the big enterprise customers rarely leave." },
    { choice: [
      { t: "Split it by cohort: sign-up month and customer size. The average is hiding the problem.", add: { grades: 3, career: 2 }, inc: 'c7_score',
        then: [{ n: "The picture sharpens: small customers who signed up after the January price change churn fastest. But only some of them." }] },
      { t: "Use the 82% retention figure. It's the official one.",
        then: [{ c: 'ines', t: "The 82% is why the board is calm and I am not. Split it." }] },
      { t: "Compare our churn to industry benchmarks first.", add: { grades: 1 },
        then: [{ n: "Benchmarks say 3–5% monthly is normal for small-business software. You're above it. Useful context, not an answer. You split it by cohort next." }] }
    ], q: 'The right cut' },
    { n: "A second pattern: customers who never connect their accounting software in the first fourteen days churn at three times the rate of those who do." },
    { choice: [
      { t: "“That's correlation. Check whether connection causes retention, or whether committed customers just do both.”", add: { grades: 3 }, inc: 'c7_score',
        then: [{ n: "You find a natural experiment: a two-week bug in March blocked connection for some new users. Their churn spiked. Connection matters." }] },
      { t: "“So the fix is onboarding.” Write it up.", add: { career: 1 },
        then: [{ c: 'tomas', t: "Maybe. Or the customers who connect were always the serious ones. How do you know?" }] },
      { t: "“So it's the price after all.”",
        then: [{ c: 'ines', t: "I want it to be price. That's precisely why I'm suspicious. Look again." }] }
    ], q: 'Why do they leave?' },
    { if: "S.flags.c7_ai_tomas", then: [{ c: 'tomas', t: "I can build an in-app nudge for the connection step in two days. If you help me write the copy so it doesn't sound like a robot." }, { inc: 'c7_score' }] },
    { choice: [
      { t: "Recommend a two-week onboarding fix, tested on half of new sign-ups, before touching price.", add: { career: 3, grades: 1 }, inc: 'c7_score',
        then: [{ c: 'ines', t: "Cheaper than a price cut, measurable in a month. I hate that it's sensible. Do it." }] },
      { t: "Recommend cutting the small-business price by 20%.", add: { career: -1 },
        then: [{ c: 'ines', t: "That cuts revenue by 20% to maybe fix a problem that isn't about price. No." }] },
      { t: "Recommend both at once to move fast.", add: { career: 1 },
        then: [{ c: 'tomas', t: "Then we'll never know which one worked. One at a time, please." }] }
    ], q: 'The recommendation' },
    { n: "Friday. Inès asks you to present to the whole team: eleven people, three dogs, one very blunt sales lead." },
    { choice: [
      { t: "Credit Tomás's data work by name, then say plainly what you don't know yet.", add: { career: 2, confidence: 2 }, inc: 'c7_score',
        then: [{ c: 'tomas', e: 'surprised', t: "(after) You didn't have to say my name. ...Thank you." }] },
      { t: "Present it as your discovery. You did most of it.", add: { confidence: 2 },
        then: [{ n: "It lands well. Tomás claps a beat later than everyone else." }] },
      { t: "Keep it short and let Inès take questions.", add: { energy: 1 } }
    ], q: 'Show and tell' },
    { go: 'c7_week1' }
  ],

  /* ======================= Tessera (big tech) ======================= */
  c7_w_tech: [
    { place: 'c7_tessera' },
    { n: "Tessera's campus at one-north: free breakfast, a slide nobody uses, and meeting rooms named after Singapore islands. You get lost between Pulau Ubin and Sentosa." },
    { c: 'weiling', t: "I'm Wei Ling. I'm your PM. We're testing a new price for 'Tessera Plus' across Southeast Asia. You'll own the analysis. Everyone else owns an opinion." },
    { n: "Your laptop arrives in a box with a welcome card, a branded water bottle, a hoodie in a size nobody is, and nineteen mandatory e-learning modules, one of which warns against suspicious links and contains a suspicious link." },
    { c: 'weiling', t: "The modules can wait until Friday. Everyone does them on Friday. That's the real culture." },
    { choice: [
      { t: "Ask how the experiment was designed before it started.", add: { grades: 2, career: 1 }, inc: 'c7_score',
        then: [{ c: 'weiling', t: "Oh, I like you. Most people ask what the result is. Design comes first." }] },
      { t: "Ask which metric leadership cares about.", add: { career: 2 },
        then: [{ c: 'weiling', t: "Revenue. Officially, 'long-term value'. Unofficially, whatever's in Hana's slide." }] },
      { t: "Ask where the free breakfast is.", add: { energy: 3 },
        then: [{ c: 'weiling', t: "Level two. The laksa is Thursday only. Plan your life accordingly." }] }
    ], q: 'Day one at Tessera' },
    { n: "Tuesday. The team stand-up has twelve people and a dashboard showing the new price winning by 18%. A senior engineer says, 'Ship it.'" },
    { choice: [
      { t: "Quietly ask Wei Ling afterwards how many days of data that is.", add: { career: 2 }, set: { c7_tech_ask: true },
        then: [{ c: 'weiling', t: "Three. We planned for twenty-one. Thank you for asking me privately and not in front of everyone." }] },
      { t: "Ask, in front of everyone, whether it's statistically significant.", add: { confidence: 2 },
        then: [{ n: "A pause. The engineer looks annoyed. Wei Ling says, 'Good question. Let's take it offline.' You can't tell if you helped or embarrassed her." }] },
      { t: "Say nothing. You're the intern.", add: { energy: 1 } }
    ], q: 'Ship it?' },
    { go: 'c7_case_tech' }
  ],
  c7_case_tech: [
    { fade: 'Week one|Wednesday · The pricing test' },
    { n: "The test: current price S$12.90 a month (A) versus S$9.90 (B). After three days, B has 18% more sign-ups. The test was planned for twenty-one days." },
    { choice: [
      { t: "“Three days is peeking. Early results swing. We run the full test.”", add: { grades: 3, career: 1 }, inc: 'c7_score',
        then: [{ c: 'weiling', t: "Yes. If we stop every time we like the number, we'll always like the number." }] },
      { t: "“18% is huge. It won't flip.”",
        then: [{ c: 'weiling', t: "It flipped in our last test on day nine. Run the plan." }] },
      { t: "“Let's extend to thirty days to be safe.”", add: { grades: 1 },
        then: [{ c: 'weiling', t: "The plan was twenty-one for a reason. Changing it now is also peeking, just more politely." }] }
    ], q: 'Day three' },
    { n: "Day twenty-one. B has 14% more sign-ups. But each B subscriber pays S$3 less." },
    { choice: [
      { t: "“Revenue per visitor: A earns 12.90 times conversion, B earns 9.90 times 1.14 conversion. B makes less money.”", add: { grades: 3, career: 2 }, inc: 'c7_score',
        then: [{ n: "B brings in about 12% less revenue per visitor. More customers, less money. The cheering stops." }] },
      { t: "“More sign-ups means more growth. B wins.”",
        then: [{ c: 'weiling', t: "More sign-ups, less revenue. Do the multiplication." }, { n: "B brings in about 12% less revenue per visitor." }] },
      { t: "“We need to know if cheaper subscribers stay longer.”", add: { grades: 2 }, inc: 'c7_score',
        then: [{ c: 'weiling', t: "Good, that's the right second question. First, though: per visitor, B makes about 12% less today." }] }
    ], q: 'Who won?' },
    { n: "Split by country, the story changes. In Indonesia and Vietnam, B nearly doubles sign-ups. In Singapore, it barely moves them." },
    { choice: [
      { t: "Recommend local pricing: keep S$12.90 in Singapore, test the lower price where it changes behaviour.", add: { career: 3, grades: 1 }, inc: 'c7_score',
        then: [{ c: 'weiling', t: "That's a real product recommendation. With a test plan. Hana's going to steal it. In a good way." }] },
      { t: "Recommend S$9.90 everywhere. Simpler.", add: { career: 1 },
        then: [{ c: 'weiling', t: "Simpler, and it gives away revenue in Singapore for nothing. Look at the split again." }] },
      { t: "Recommend keeping S$12.90 everywhere.", add: { grades: 1 },
        then: [{ c: 'weiling', t: "Safe, but you're ignoring the markets where price clearly matters." }] }
    ], q: 'One price or many?' },
    { if: "S.flags.c7_tech_ask", then: [{ n: "Wei Ling adds a line to the write-up: 'Analysis: {name}'. She didn't have to." }, { add: { career: 1 } }] },
    { choice: [
      { t: "Put the confidence intervals on the main slide, not in the appendix.", add: { grades: 2, career: 1 }, inc: 'c7_score',
        then: [{ c: 'weiling', t: "Brave. Leadership will ask about them. Good. That means they'll read them." }] },
      { t: "Keep the slide clean. Intervals go in the appendix.", add: { career: 1 } },
      { t: "Ask Wei Ling how Hana prefers to see uncertainty.", add: { career: 2 },
        then: [{ c: 'weiling', t: "As a range in the headline. 'Between 8 and 15 percent less revenue.' She hates false precision." }] }
    ], q: 'Showing uncertainty' },
    { go: 'c7_week1' }
  ],

  /* ======================= Pinnacle Pay (fintech) ======================= */
  c7_w_pp: [
    { place: 'c7_pinnacle' },
    { n: "Pinnacle Pay, Tanjong Pagar. A wall of screens showing payments moving across the region in glowing arcs. It looks like a film about money. It is, in a way." },
    { c: 'marcus', t: "The critical thinker! Welcome to the rocket ship. You'll sit with Finance. Farah will show you the ropes. Don't let her scare you. She's very... thorough." },
    { if: "S.flags.c6_marcus==='confronted'", then: [{ c: 'marcus', t: "And I hope we can leave our earlier disagreement where it belongs. In the past. Everyone here starts fresh." }] },
    { if: "S.flags.c6_marcus==='engaged'", then: [{ c: 'marcus', t: "I'm glad you asked all those questions in spring. Keep asking. Just ask me first." }] },
    { choice: [
      { t: "Thank him, professionally, and ask what success looks like this summer.", add: { career: 2 }, set: { c7_pp_tone: 'pro' },
        then: [{ c: 'marcus', t: "A dashboard the board loves. Make the numbers sing." }, { th: "Numbers don't sing. They either add up or they don't." }] },
      { t: "Keep it brief and go find Farah.", add: { confidence: 1 }, set: { c7_pp_tone: 'brief' } },
      { t: "Match his energy. Rocket ship!", add: { confidence: 1, career: 1 }, set: { c7_pp_tone: 'warm' },
        then: [{ c: 'marcus', t: "THAT's the spirit. Farah, you see? Spirit." }] }
    ], q: 'Marcus' },
    { place: 'c7_pinnacle' },
    { c: 'farah', t: "I'm Farah. I've been here four years. You'll build the monthly collections dashboard. Revenue, cash received, receivables. It goes into the board pack." },
    { c: 'farah', t: "One rule. Everything stays on the company laptop. Don't email anything to yourself. Not because we're hiding things. Because it's the rule, and rules protect you too." },
    { n: "Farah's desk is the only one with paper on it: printed reconciliations, tabbed and highlighted, beside a mug that says WORLD'S OKAYEST ACCOUNTANT." },
    { c: 'farah', t: "My daughter gave me that. She thinks it's a joke. It's a professional standard." },
    { choice: [
      { t: "“Understood. I'll keep my own notes about my work, not company data.”", add: { career: 2, confidence: 1 }, inc: 'c7_score', set: { c7_pp_rules: true },
        then: [{ c: 'farah', t: "Good. You'd be surprised how many people don't understand the difference." }] },
      { t: "Ask why the rule needs saying out loud.", add: { confidence: 1 },
        then: [{ c: 'farah', t: "(a pause) Because a lot of people are interested in our numbers at the moment. That's all." }] },
      { t: "Nod and get started.", add: { grades: 1 } }
    ], q: 'Farah' },
    { go: 'c7_case_pp' }
  ],
  c7_case_pp: [
    { fade: 'Week one|Wednesday · The collections dashboard' },
    { n: "The data: reported revenue up 35% year on year. Cash actually collected from customers: up 4%. Receivables, the money customers owe and haven't paid, have nearly doubled." },
    { choice: [
      { t: "Add days sales outstanding: how long, on average, customers take to pay. Show it by customer.", add: { grades: 3, career: 2 }, inc: 'c7_score',
        then: [{ n: "Most customers pay within 30 days. Two don't. Their invoices are 170 days old and still growing." }] },
      { t: "Show revenue growth front and centre. It's what the board wants.",
        then: [{ c: 'farah', t: "The board wants revenue. The board needs cash. Put both on the page, please." }, { n: "Side by side, the gap is impossible to miss. Two customers explain most of it." }] },
      { t: "Ask Farah which metric she thinks matters.", add: { career: 1 },
        then: [{ c: 'farah', t: "Days sales outstanding. By customer. I've been asking for it for a year." }, { n: "You build it. Two customers explain most of the gap." }] }
    ], q: 'Revenue versus cash' },
    { n: "Both slow-paying customers are in Vietnam. Both were signed last year on 180-day payment terms, when every other customer gets 30." },
    { if: "S.flags.c6_evidence>=2", then: [{ th: "I know those names. From the public filings. Directors in common with people close to Pinnacle. I knew it as a pattern on paper. Now it's a row in a spreadsheet." }] },
    { if: "S.flags.c6_evidence===1", then: [{ th: "One of those names sounds familiar. Something from the filings. I'm not sure. Not sure is important." }] },
    { choice: [
      { t: "Ask Farah a neutral question: why do these two have 180-day terms?", add: { career: 2, confidence: 1 }, inc: 'c7_score', set: { c7_pp_note: 'asked' },
        then: [{ c: 'farah', t: "(very quietly) That's a good question. I asked it too. I was told they're 'strategic partners'. You're allowed to write that down in the dashboard notes. Exactly as I said it." }] },
      { t: "Write down, in your own notebook and your own words, what you observed and the date. Nothing copied.", add: { grades: 2, confidence: 1 }, inc: 'c7_score', set: { c7_pp_note: 'noted' },
        then: [{ th: "'Two customers, 180-day terms, receivables ~170 days, 15 June.' Facts. Dates. No adjectives. Priya would approve." }] },
      { t: "Photograph the screen. Just in case.", add: { confidence: -1 }, set: { c7_pp_note: 'photo' },
        then: [{ n: "Your thumb hovers over the button. Then you think about Farah's rule, about what a company laptop photo looks like in an investigation, and about who it would hurt first. You put the phone away." }, { th: "Not like this. If it's real, it deserves to be done properly." }] },
      { t: "Build the dashboard as asked and stay out of it.", add: { energy: 2 }, set: { c7_pp_note: 'left' } }
    ], q: 'What you saw' },
    { n: "Thursday. Farah's manager, the head of finance, stops by. 'For the board version, let's group receivables into one line. Simpler.'" },
    { choice: [
      { t: "Keep the by-customer view in the appendix, clearly labelled, and the grouped line in the summary.", add: { career: 2, grades: 1 }, inc: 'c7_score',
        then: [{ c: 'farah', t: "(after he leaves) That was very elegant. Simple for him. Honest for anyone who reads to the end." }] },
      { t: "Group it as asked. He's the head of finance.", add: { career: 1 },
        then: [{ n: "It's simpler. It's also quieter. You feel the quiet." }] },
      { t: "Push back openly: hiding customer detail isn't simpler, it's less accurate.", add: { confidence: 2, career: -1 },
        then: [{ n: "He looks at you for a long moment. 'Noted.' Farah exhales very slowly." }] }
    ], q: 'One line or two?' },
    { if: "S.flags.c6_marcus!=='distance'", then: [
      { c: 'marcus', t: "(passing, cheerful) How's my dashboard? Singing yet?" },
      { choice: [
        { t: "“It's accurate. That's the tune.”", add: { confidence: 2 },
          then: [{ c: 'marcus', t: "(laughing, not quite with his eyes) Accuracy. Very Menon. Very nice." }] },
        { t: "“Getting there!” and keep working.", add: { energy: 1 } }
      ], q: 'Marcus drops by' }
    ] },
    { go: 'c7_week1' }
  ],

  /* ======================= Hawkr (start-up) ======================= */
  c7_w_hawkr: [
    { place: 'c7_hawkr' },
    { n: "Hawkr's 'office': six desks in a shared space in Lavender, above a car workshop. Every hour, on the hour, someone downstairs revs an engine for no reason." },
    { c: 'bee', t: "Welcome to Hawkr. We have three things: a product people love, a payments flow people tolerate, and about seven months of money. You're here to help with the third one." },
    { n: "The six desks are shared with a two-person drone start-up and a man who sells luxury pet food and takes every call on speaker. The wifi password is 'payrent2024'. Nobody has changed it in two years." },
    { if: "S.flags.c7_partner==='alex'", then: [
      { c: 'alex', e: 'smile', t: "Hi, colleague. For the record: at work, I'm your colleague. At dinner, I'm your... me. Bee made us sign a very short document. It says 'be normal'." }
    ] },
    { if: "S.flags.c7_partner!=='alex'", then: [
      { c: 'alex', e: 'smile', t: "You came! You actually came! I made you a desk sign. It's laminated. Hawkr has one laminator and we are not afraid to use it." }
    ] },
    { if: "!(S.flags.c7_pay>0)", then: [{ th: "No salary. Equity and experience. I chose this with my eyes open. My eyes are open. My bank app is also open." }] },
    { choice: [
      { t: "Ask Bee to walk you through the actual numbers, warts and all.", add: { career: 2, grades: 1 }, inc: 'c7_score',
        then: [{ c: 'bee', t: "Finally. Everyone asks about the vision. Nobody asks about the warts. I have a spreadsheet called 'Warts'." }] },
      { t: "Ask Dev what breaks most often.", add: { grades: 1, career: 1 }, set: { c7_hawkr_dev: true },
        then: [{ c: 'dev', t: "The payments flow at 12:15 p.m. Every day. Lunch peak. It's like the system has a nap at exactly the wrong time." }] },
      { t: "Ask Alex how he's really doing.", add: { 'alex.trust': 3 },
        then: [{ c: 'alex', t: "Good! Great! ...Tired. But good-tired. Mostly. Ask me again in July." }] }
    ], q: 'Day one at Hawkr' },
    { n: "Tuesday at 12:15, the payment flow falls over. Four hawkers call at once. Bee is in a meeting. Dev is on a train." },
    { choice: [
      { t: "Answer the calls, apologise, take orders by hand, and log every failed payment.", add: { career: 2, energy: -4 }, inc: 'c7_score',
        then: [{ n: "Uncle Lim of the chicken rice stall says 'you very calm for a young person'. You're thirty minutes from hyperventilating. But calm, apparently." }] },
      { t: "Post in the team chat and wait for Dev.", add: { energy: 1 },
        then: [{ n: "Dev fixes it from the train in nine minutes. Two hawkers stopped taking Hawkr orders for the day." }] },
      { t: "Try to fix the bug yourself.", add: { confidence: 1 },
        then: [{ c: 'dev', t: "(arriving, sweating) Please. Never. Touch. The payments folder. Thank you for caring. Never touch it." }] }
    ], q: '12:15 p.m.' },
    { go: 'c7_case_hawkr' }
  ],
  c7_case_hawkr: [
    { fade: 'Week one|Wednesday · Unit economics' },
    { n: "Average order: S$14. Hawkr's commission: 15%, so S$2.10. Delivery fee charged to the customer: S$2.50. Rider cost per order: S$4.80. Payment processing: S$0.60." },
    { choice: [
      { t: "“We lose S$0.80 on every order. 2.10 plus 2.50 in, 4.80 plus 0.60 out.”", add: { grades: 3, career: 2 }, inc: 'c7_score',
        then: [{ c: 'bee', t: "Eighty cents. Every order. And we celebrate when orders go up. Do you see why I don't sleep?" }] },
      { t: "“We make S$2.10 an order. That's the commission.”",
        then: [{ c: 'bee', t: "That's revenue, not profit. Add the rider and the payment fee." }, { n: "You redo it. Minus eighty cents an order." }] },
      { t: "“We lose about S$2 an order.”", add: { grades: 1 },
        then: [{ c: 'bee', t: "You forgot the delivery fee coming in. It's bad, but it's eighty cents bad, not two dollars bad." }] }
    ], q: 'Per order' },
    { n: "Split by time of day: lunch orders are small and spread out. Late-night supper orders, after 10 p.m., are bigger (S$26 on average) and riders do two or three in one trip." },
    { choice: [
      { t: "Recompute late-night: S$3.90 commission plus S$2.50 fee, rider cost shared across trips. It's profitable.", add: { grades: 3, career: 1 }, inc: 'c7_score',
        then: [{ n: "Late-night orders earn roughly S$1.70 each. The business isn't broken. It's two businesses, and one of them works." }] },
      { t: "Late-night orders are a small share. Ignore them.",
        then: [{ c: 'alex', t: "Small share, but they're the ones that make money. That's the opposite of ignorable." }] },
      { t: "Ask Dev for rider routing data first.", add: { career: 1 }, inc: 'c7_score',
        then: [{ c: 'dev', t: "Here. Three orders per trip after ten. One per trip at lunch. Lunch is a charity, basically." }] }
    ], q: 'Where it works' },
    { choice: [
      { t: "Recommend a S$15 minimum basket at lunch and doubling down on supper, with a four-week test.", add: { career: 3 }, inc: 'c7_score',
        then: [{ c: 'bee', t: "Some lunch customers will leave. The ones who stay will be worth having. Test it." }] },
      { t: "Recommend raising the delivery fee to S$4 everywhere.", add: { career: 1 },
        then: [{ c: 'bee', t: "That fixes the maths and kills lunch. Our hawkers will riot. Gently. With cleavers." }] },
      { t: "Recommend raising money to cover losses while growing.", add: { confidence: 1 },
        then: [{ c: 'bee', t: "Investors fund losses that shrink. Not losses that grow with every order." }] }
    ], q: 'The fix' },
    { n: "Bee drafts the investor update. The first line says: 'Strong momentum: orders up 40%.'" },
    { choice: [
      { t: "Suggest she lead with the honest unit economics and the plan to fix them.", add: { career: 2, 'alex.trust': 2 }, inc: 'c7_score',
        then: [{ c: 'bee', t: "(long pause) My old boss would have fired me for that. Okay. The truth, and the plan. Write it with me." }] },
      { t: "Leave it. It's her company and her investors.", add: { energy: 1 } },
      { t: "Suggest adding a footnote with the per-order loss.", add: { career: 1 },
        then: [{ c: 'bee', t: "A footnote is where you hide things you hope nobody reads. Either it's important or it isn't." }] }
    ], q: 'The investor update' },
    { go: 'c7_week1' }
  ],

  /* ======================= Harbourline Capital ======================= */
  c7_w_hl: [
    { place: 'boardroom' },
    { n: "Harbourline Capital, 40th floor. Carpet thick enough to lose a pen in. Art that cost more than your degree. A reception desk that says good morning to you by name on day one." },
    { c: 'grace', t: "Welcome, {name}. You'll be on Arjun's deal team. A few things: everything you see on a live deal is confidential. You'll get access to your deals and only your deals. That's for your protection." },
    { n: "Your access card opens exactly three doors: the lift, the floor and the pantry. Your laptop has a sticker that says CONFIDENTIAL in four languages. Your chair cost more than your first car." },
    { if: "S.flags.grace_condition || S.flags.c4_hl_interest==='transparent'", then: [{ c: 'grace', t: "And thank you for being transparent with us all year. It matters more here than people think." }] },
    { choice: [
      { t: "Ask what the best interns here did differently.", add: { career: 2 }, inc: 'c7_score',
        then: [{ c: 'grace', t: "They said 'I don't know, I'll find out' without embarrassment. And they found out." }] },
      { t: "Ask how the firm handles conflicts and concerns.", add: { confidence: 1, career: 1 }, set: { c7_hl_compliance: true },
        then: [{ c: 'grace', t: "(a short, measured look) There's a compliance team and a confidential line. It's on the intranet. I'm glad you asked. Most don't." }] },
      { t: "Say you're grateful to be here.", add: { confidence: 1 },
        then: [{ c: 'grace', t: "Good. Gratitude lasts about a week. Curiosity lasts a career." }] }
    ], q: 'Grace' },
    { c: 'arjun', t: "We're looking at ColdLink, a cold-chain logistics company in Vietnam. Refrigerated warehouses and trucks for seafood and vaccines. Management says 40% annual growth for five years. We're deciding whether to invest." },
    { n: "On your second day, the shared drive shows you a folder you didn't expect to see: 'Pinnacle Pay — Board pack'. You weren't given access to it. It's just... visible." },
    { choice: [
      { t: "Don't open it. Tell IT the permissions look wrong.", add: { career: 2, confidence: 1 }, inc: 'c7_score', set: { c7_hl_folder: 'reported' },
        then: [{ n: "IT fixes it in ten minutes and thanks you. Arjun hears about it and says only, 'Good.'" }] },
      { t: "Don't open it. Say nothing.", add: { energy: 1 }, set: { c7_hl_folder: 'ignored' } },
      { t: "Open it. Just to look.", add: { confidence: -2 }, set: { c7_hl_folder: 'tempted' },
        then: [{ n: "Your cursor is on it. Then you imagine explaining, later, why you opened a file you had no business opening. Even if you found something, how would you ever use it? You close the window." }, { th: "If there's something there, it has to be found the right way, by the right people." }] }
    ], q: 'A folder you should not see' },
    { go: 'c7_case_hl' }
  ],
  c7_case_hl: [
    { fade: 'Week one|Wednesday · The ColdLink memo' },
    { n: "Management's plan: revenue grows from US$40 million to US$215 million in five years. That's 40% a year." },
    { choice: [
      { t: "Size the market bottom-up: refrigerated volume in Vietnam, ColdLink's realistic share, price per pallet.", add: { grades: 3, career: 2 }, inc: 'c7_score',
        then: [{ n: "Bottom-up, US$215 million would mean ColdLink holding 35% of the whole market. Today it holds 9%. Possible. Very ambitious." }] },
      { t: "Compare to how fast similar companies grew.", add: { grades: 2 },
        then: [{ n: "Comparable companies grew 15–25% a year. Forty percent is an outlier. You size the market to see if it's even possible: it would need a 35% share." }] },
      { t: "Accept management's plan. They know the business.",
        then: [{ c: 'arjun', t: "Management always knows the business. They also always forecast a hockey stick. Size the market." }] }
    ], q: 'Is 40% possible?' },
    { n: "You join three customer calls with Arjun. Two seafood exporters love ColdLink. A vaccine distributor says they're moving to a competitor next year: 'Better temperature monitoring.'" },
    { choice: [
      { t: "Flag that vaccines are the high-margin segment, and losing one big customer there matters more than two happy seafood ones.", add: { career: 3, grades: 1 }, inc: 'c7_score',
        then: [{ c: 'arjun', t: "Exactly. Margin beats volume. That's the paragraph the partner will read twice." }] },
      { t: "Two out of three customers are happy. That's a good sign.", add: { career: 1 },
        then: [{ c: 'arjun', t: "Two of three by count. What about by revenue and margin?" }] },
      { t: "Ask to do five more calls before concluding anything.", add: { grades: 1 }, inc: 'c7_score',
        then: [{ c: 'arjun', t: "Yes, and while you set them up, write down what you'd expect to hear. Then we'll see if you were right." }] }
    ], q: 'Customer calls' },
    { choice: [
      { t: "Build three cases: management (40%), base (20%), downside (10% and losing vaccines). Value the company under each.", add: { grades: 2, career: 3 }, inc: 'c7_score',
        then: [{ n: "At the price ColdLink wants, the deal only works in management's case. In the base case, Harbourline overpays by about a third." }] },
      { t: "Use the base case only. Simple is better.", add: { grades: 1 },
        then: [{ c: 'arjun', t: "One case is a guess. Three cases is a decision." }] },
      { t: "Use management's case, with a discount for risk.", add: { career: 1 },
        then: [{ c: 'arjun', t: "Discounting a fantasy still gives you a smaller fantasy. Build the cases." }] }
    ], q: 'Valuation' },
    { n: "Late Thursday, Arjun asks: 'If you were the partner, would you do this deal?'" },
    { choice: [
      { t: "“At this price, no. At 30% lower, with a vaccine-monitoring upgrade plan, yes.”", add: { career: 3, confidence: 2 }, inc: 'c7_score',
        then: [{ c: 'arjun', t: "A 'no, but' with a number. That's what investors actually say. Well done." }] },
      { t: "“Yes. Vietnam is growing fast.”", add: { confidence: 1 },
        then: [{ c: 'arjun', t: "The country growing isn't the same as this company being worth this price." }] },
      { t: "“I'm not senior enough to say.”",
        then: [{ c: 'arjun', t: "I asked what you'd do, not whether you're allowed to. Always have a view. Hold it loosely." }] }
    ], q: 'Your call' },
    { go: 'c7_week1' }
  ],

  /* ======================= Research assistant (Menon) ======================= */
  c7_w_research: [
    { place: 'c7_lab' },
    { n: "SMU in June: quiet corridors, the aircon set to 'arctic', and the occasional undergraduate wandering past looking lost in a summer course." },
    { c: 'menon', t: "Welcome. You will be coding related-party transactions in the annual reports of forty listed small and mid-sized companies. Public documents only. It is unglamorous. It is also how real knowledge is made." },
    { c: 'menon', t: "And let me be clear: this is research, not a vehicle for anyone's private suspicions. Pinnacle Pay is not listed and is not in our sample. We study patterns, not people." },
    { n: "Your office is a shared room with two desks, a dying plant and a window onto a corridor. Menon's door is across the hall and always open. You will learn that this is not an invitation. It is surveillance." },
    { if: "S.flags.c5_midterm==='struggle'", then: [{ c: 'menon', t: "You struggled in October. You recovered. I hire people who recover. It is a more useful skill than never falling." }] },
    { if: "S.flags.c5_midterm==='top'", then: [{ c: 'menon', t: "Your midterm was among the best. Do not let that make you careless. Excellent students make confident errors." }] },
    { choice: [
      { t: "Ask for his coding rules in writing before you start.", add: { grades: 2, career: 1 }, inc: 'c7_score',
        then: [{ c: 'menon', t: "Version six. Mei has version seven. Ask her. And yes, the fact that you asked first is the point." }] },
      { t: "Ask what question the research is trying to answer.", add: { grades: 2 },
        then: [{ c: 'menon', t: "Whether firms with more related-party revenue see more audit qualifications later. A simple question. A very hard answer." }] },
      { t: "Promise you'll be fast.", add: { confidence: 1 },
        then: [{ c: 'menon', t: "I did not ask for fast. I asked for consistent. Fast and inconsistent is merely efficient nonsense." }] }
    ], q: 'Day one with Menon' },
    { c: 'mei', t: "Hi. I'm Mei. I'm doing the PhD side of this. If you see a footnote that says 'entities under common control', call me. Those are the fun ones. I have a very sad definition of fun." },
    { choice: [
      { t: "Ask her to code the first five reports alongside you so you can compare.", add: { grades: 2 }, set: { c7_research_pair: true }, inc: 'c7_score',
        then: [{ n: "You disagree on two of five. Both times, you discover the rules were ambiguous, not that one of you was wrong. Mei writes version eight." }] },
      { t: "Get started on your own. You'll ask if stuck.", add: { energy: 1 } },
      { t: "Ask about her research, not yours.", add: { confidence: 1 },
        then: [{ c: 'mei', t: "Nobody ever asks. It's about auditors who stay too long with one client. Can I show you a chart? I have forty charts." }] }
    ], q: 'Mei' },
    { go: 'c7_case_research' }
  ],
  c7_case_research: [
    { fade: 'Week one|Wednesday · The dataset' },
    { n: "Company 17 reports 'sales to an associated company' as related-party. Company 23 reports almost identical sales to a firm owned by the CEO's brother-in-law, but calls them 'third party'." },
    { choice: [
      { t: "Code by substance, not label: check the ownership notes, and document the reasoning in a comments column.", add: { grades: 3, career: 1 }, inc: 'c7_score',
        then: [{ c: 'menon', t: "Substance over form. The first principle of accounting and the last one people remember." }] },
      { t: "Code what each company says. We can't second-guess them.", add: { grades: 1 },
        then: [{ c: 'menon', t: "Then you are measuring what companies choose to disclose, not what they do. Sometimes that's interesting. Today it's the wrong measure." }] },
      { t: "Leave company 23 out. Too ambiguous.",
        then: [{ c: 'menon', t: "Dropping the awkward cases is how studies end up proving what they hoped. Keep it. Flag it." }] }
    ], q: 'Label or substance?' },
    { n: "One company in the sample had related-party sales of 60% of revenue and then a qualified audit opinion two years later. It's a striking story." },
    { choice: [
      { t: "Note it, but warn that one striking case proves nothing about the pattern. Run the full sample first.", add: { grades: 3 }, inc: 'c7_score',
        then: [{ c: 'menon', t: "Yes. Anecdotes are where hypotheses come from, not where they end." }] },
      { t: "Draft a paragraph about it. It's the most interesting thing in the data.", add: { confidence: 1 },
        then: [{ c: 'menon', t: "It is interesting. It is also one company. Be careful how much a single story wants to be the whole truth." }] },
      { t: "Exclude it as an outlier.", add: { grades: 1 },
        then: [{ c: 'menon', t: "An outlier is not a nuisance. Sometimes it is the point. Keep it, flagged." }] }
    ], q: 'The striking case' },
    { n: "Early results: companies with more related-party revenue do get more audit qualifications. The correlation is 0.31." },
    { choice: [
      { t: "“It's a correlation. Smaller, family-run firms might have both. Control for size and ownership.”", add: { grades: 3, career: 1 }, inc: 'c7_score',
        then: [{ n: "With controls, the effect shrinks but survives. Menon says nothing for six seconds, which Mei later tells you is his highest compliment." }] },
      { t: "“So related-party revenue causes audit problems.”",
        then: [{ c: 'menon', t: "Causes? Do they? Or do the same kinds of firms have both? Control for size." }] },
      { t: "“0.31 is weak. There's nothing here.”", add: { grades: 1 },
        then: [{ c: 'menon', t: "In social science, 0.31 is a headline. The question is whether it survives controls. Check." }] }
    ], q: 'What does it mean?' },
    { choice: [
      { t: "Write a one-page methods note: rules, edge cases, every judgement call.", add: { grades: 2, career: 2 }, inc: 'c7_score',
        then: [{ c: 'menon', t: "This is what will let someone in Melbourne trust a number you typed in Singapore. Thank you." }] },
      { t: "Keep the notes in your head. You'll remember.", add: { energy: 1 } },
      { t: "Ask Mei to review your edge cases.", add: { grades: 1 }, inc: 'c7_score',
        then: [{ c: 'mei', t: "Two disagreements, both your fault, both small. This is the most fun I've had all month. I need more friends." }] }
    ], q: 'Documenting the work' },
    { go: 'c7_week1' }
  ],

  /* ======================= Noah's chilli business ======================= */
  c7_w_noah: [
    { place: 'kitchen' },
    { n: "Rosie's Kitchen at 6 a.m.: the shutter half up, three woks warming, the radio playing Teresa Teng, and Aunty Rosie already annoyed at the shallots." },
    { c: 'rosie', t: "You. MBA. You want to run the business, first you learn the business. Today you peel shallots. Tomorrow, maybe garlic. Promotion is earned." },
    { c: 'noah', e: 'laugh', t: "She made me peel for a month. You're on the fast track." },
    { n: "The shared kitchen is four stainless-steel stations rented by the hour. At the next one, a Malay auntie is making two hundred kuih for a wedding. At the other, a young couple is making vegan cheese with the grim focus of bomb-disposal experts." },
    { choice: [
      { t: "Peel shallots without complaint, and ask her how she learned the recipe.", add: { energy: -3, 'noah.friendship': 2 }, inc: 'c7_score', set: { c7_rosie_story: true },
        then: [{ c: 'rosie', t: "My mother. Tiong Bahru, 1971. No measurements. 'Until it smells right.' Your spreadsheets cannot smell. Remember this." }] },
      { t: "Peel, and quietly time how long each batch takes.", add: { grades: 2 }, inc: 'c7_score',
        then: [{ n: "Forty minutes per batch of sixty jars, most of it waiting for the oil to cool. Capacity is about four hundred jars a month. You'll need that number." }] },
      { t: "Suggest buying pre-peeled shallots.", add: { confidence: 1 },
        then: [{ c: 'rosie', t: "Pre-peeled. PRE-PEELED. Noah, your friend is a criminal." }] }
    ], q: 'Six in the morning' },
    { n: "Tuesday: the café chain Brew & Bao wants to stock the chilli oil in eighteen outlets. Their buyer emails a term sheet." },
    { choice: [
      { t: "Read the whole term sheet before anyone celebrates.", add: { grades: 2, career: 1 }, set: { c7_noah_terms: true },
        then: [{ n: "S$7 a jar wholesale. Six hundred jars a month. Payment 60 days after delivery. Returns of unsold jars allowed. Each line changes the maths." }] },
      { t: "Celebrate with Noah and Rosie first. Then read it.", add: { 'noah.friendship': 3, energy: 2 },
        then: [{ n: "Rosie opens a bottle of Yeo's chrysanthemum tea like it's champagne. Then you read it: S$7 a jar, six hundred a month, paid 60 days after delivery." }] },
      { t: "Let Noah handle the business side. You're there to help.", add: { energy: 2 },
        then: [{ c: 'noah', t: "No, no. You're the MBA. That's literally why you're here. Sit. Read. I'll make kopi." }] }
    ], q: 'The big order' },
    { go: 'c7_case_noah' }
  ],
  c7_case_noah: [
    { fade: 'Week one|Wednesday · Six hundred jars' },
    { n: "Ingredients, jar and label: S$4 a jar. Retail at the market: S$12. Brew & Bao wholesale: S$7." },
    { choice: [
      { t: "“S$3 margin a jar wholesale, against S$8 at retail. Volume has to make up for it.”", add: { grades: 3 }, inc: 'c7_score',
        then: [{ c: 'noah', t: "Six hundred times three is eighteen hundred a month. Retail we sell maybe two hundred at eight. Sixteen hundred. So it's more money. Barely." }] },
      { t: "“S$7 a jar profit. Fantastic.”",
        then: [{ c: 'rosie', t: "Seven dollar they pay. Four dollar we spend. Your profit is three. Who taught you maths?" }] },
      { t: "“Wholesale is always worse. Say no.”", add: { grades: 1 },
        then: [{ c: 'noah', t: "Worse per jar. But eighteen outlets is a lot of people tasting it. Let's do the numbers before we decide." }] }
    ], q: 'Margin' },
    { n: "Capacity: the shared kitchen slot gives you about four hundred jars a month. Brew & Bao want six hundred, on top of the market." },
    { choice: [
      { t: "Price a second kitchen slot (S$600 a month) and check it still pays: yes, at S$3 a jar it does, just.", add: { grades: 2, career: 2 }, inc: 'c7_score',
        then: [{ n: "Eighteen hundred minus six hundred is twelve hundred extra a month. Positive, but thin. One bad batch and it's gone." }] },
      { t: "Just work faster.", add: { energy: -2 },
        then: [{ c: 'rosie', t: "Faster chilli is burnt chilli. The oil needs time. Like people." }] },
      { t: "Ask Brew & Bao to start with four hundred.", add: { career: 2 }, inc: 'c7_score',
        then: [{ c: 'noah', t: "Start small, prove it, scale later. That's very sensible and I hate it. Okay." }] }
    ], q: 'Capacity' },
    { n: "Then the line nobody read: payment 60 days after delivery. You'd pay for ingredients now and get paid two months later." },
    { choice: [
      { t: "“That's a cash gap of two months of costs, about S$4,800. Ask for 30 days, or a deposit.”", add: { grades: 3, career: 2 }, inc: 'c7_score',
        then: [{ c: 'noah', e: 'surprised', t: "We'd have run out of money while being successful. That's... that's the Menon thing, isn't it? Revenue isn't cash." }, { th: "Same lesson, smaller scale, much better smell." }] },
      { t: "“Sixty days is normal. Accept it.”",
        then: [{ c: 'rosie', t: "Normal for big company. We are two people and one auntie. We cannot wait two months. Ask." }] },
      { t: "“Ask Rosie to lend the business the money.”", add: { confidence: 1 },
        then: [{ c: 'rosie', t: "I lend, but I don't like. Better the café pays faster. Ask them first." }] }
    ], q: 'The 60-day line' },
    { n: "Brew & Bao's buyer also wants to 'adjust the recipe slightly for the mass market'. Less chilli. More sugar." },
    { choice: [
      { t: "Offer a milder second product with Rosie's approval, keeping the original intact.", add: { career: 2, 'noah.trust': 2 }, inc: 'c7_score',
        then: [{ c: 'rosie', t: "A mild one. Okay. I make it properly. Not sugar water. And my name stays only on the real one." }] },
      { t: "Refuse. The recipe is the business.", add: { confidence: 2, 'noah.friendship': 1 },
        then: [{ c: 'rosie', t: "Good. My mother would come back to haunt us." }] },
      { t: "Agree. The customer is always right.", add: { career: 1 },
        then: [{ c: 'rosie', t: "(silence, then, very quietly) The customer is not always right. Sometimes the customer is just loud." }, { add: { 'noah.trust': -2 } }] }
    ], q: 'The recipe' },
    { go: 'c7_week1' }
  ],

  /* ======================= No internship: a summer of searching ======================= */
  c7_w_none: [
    { place: 'hall' },
    { n: "The career office in June is a different place: no queues, no panic, just Wendy, a fan, and a whiteboard that says 'SUMMER ≠ FAILURE' in her handwriting." },
    { c: 'wendy', t: "Here's the plan. Three things. One: applications for autumn roles and off-cycle internships, five good ones a week, not fifty bad ones. Two: paid work to cover your rent. Three: one real project you can talk about in an interview." },
    { n: "On Wendy's desk is a jar of sweets labelled FOR APPLICANTS WHO HAVE BEEN GHOSTED. It's half empty. You take one. She nods, as if you've signed something." },
    { if: "S.flags.c6_withdrew", then: [{ c: 'wendy', t: "And for what it's worth, withdrawing from that offer the way you did, cleanly, honestly, is something I'll mention when employers call me. They do call me." }] },
    { choice: [
      { t: "Ask Wendy for the employers who hire off-cycle in autumn.", add: { career: 3 }, inc: 'c7_score',
        then: [{ c: 'wendy', t: "A list. With names of humans, not just job portals. I've been waiting all year for someone to ask for this." }] },
      { t: "Ask her to be honest about what's missing from your CV.", add: { career: 2, confidence: -1 }, inc: 'c7_score',
        then: [{ c: 'wendy', t: "Proof you can do the job. A real project, with a real client and a real result. Which brings me to Mdm Koh." }] },
      { t: "Admit you feel behind everyone else.", add: { confidence: 1 },
        then: [{ c: 'wendy', t: "Most people who feel behind are just on a different timeline. Feel it, then do the list." }] }
    ], q: 'The summer plan' },
    { place: 'kitchen' },
    { c: 'rosie', t: "Wendy says you need a project. My friend Mdm Koh has three bakeries and two sons who want to raise prices. She doesn't trust her sons. She trusts me. I trust you. Don't make me look stupid." },
    { c: 'mdmkoh', t: "One week. One page. Should I raise the kaya croissant from S$3.20 to S$3.80? S$400 for the work, paid when I like the answer. Or when I don't like it but it's correct." },
    { choice: [
      { t: "Accept, and ask for her sales data from the last time prices rose.", add: { career: 2, grades: 1 }, inc: 'c7_score',
        then: [{ c: 'mdmkoh', t: "2022. Thirty cents up. I have it in a book. A real book. You can read handwriting?" }] },
      { t: "Accept, and ask to stand at the counter for a morning to watch customers.", add: { career: 2, energy: -3 }, set: { c7_koh_counter: true },
        then: [{ n: "Saturday at the Tiong Bahru outlet. You learn that regulars buy two croissants and a kopi, every day, at exactly 7:40. You learn the name of the cat." }] },
      { t: "Ask whether S$400 is negotiable.", add: { confidence: 1 },
        then: [{ c: 'mdmkoh', t: "Yes. Downwards. S$400 is fair. Do good work, I tell my friends. My friends have money." }] }
    ], q: 'Your first client' },
    { n: "Meanwhile: Rosie's Kitchen lunch shifts on Tuesday and Thursday, and five applications that you actually rewrite for each company." },
    { choice: [
      { t: "Write five tailored applications and ask Omar to review them.", add: { career: 2, energy: -3 },
        then: [{ c: 'omar', t: "Your cover letters are better than mine. I'm going to steal your second sentence. With love." }] },
      { t: "Email three alumni at companies you admire for twenty-minute calls.", add: { career: 3, confidence: 1 }, inc: 'c7_score',
        then: [{ n: "Two reply. One says, 'I was job-searching the summer after first year too. Let's talk.' You read it twice." }] },
      { t: "Take an extra Rosie shift instead. Rent first.", add: { money: 84, energy: -4 },
        then: [{ c: 'rosie', t: "Good. Practical. Money first, dreams after lunch." }] }
    ], q: 'The search' },
    { go: 'c7_case_none' }
  ],
  c7_case_none: [
    { fade: 'Week one|Wednesday · The kaya croissant question' },
    { n: "The 2022 book: when the croissant went from S$2.90 to S$3.20 (up 10%), weekly sales dropped from 2,000 to 1,900 (down 5%)." },
    { choice: [
      { t: "“Demand fell half as much as price rose. Revenue went up. Customers aren't very price-sensitive.”", add: { grades: 3, career: 1 }, inc: 'c7_score',
        then: [{ n: "S$5,800 a week became S$6,080. Same croissants, more money. A good sign for another rise, but this one is bigger: 19%." }] },
      { t: "“Sales fell. Raising prices loses customers.”",
        then: [{ c: 'mdmkoh', t: "Lost one hundred croissants. Made more money. My sons said that already. Tell me something they don't know." }] },
      { t: "“We can't tell anything from one price change.”", add: { grades: 1 },
        then: [{ c: 'mdmkoh', t: "One is better than zero. You are supposed to be clever. Use the one." }] }
    ], q: 'The 2022 lesson' },
    { if: "S.flags.c7_koh_counter", then: [{ n: "And from the counter: the 7:40 regulars buy croissant-and-kopi sets. They notice the set price, not the croissant price." }, { inc: 'c7_score' }] },
    { n: "S$3.80 is a 19% rise. Bigger rises often lose more customers than small ones. And a new chain bakery has opened two doors down from the Tiong Bahru outlet." },
    { choice: [
      { t: "Recommend S$3.50 for the croissant alone, and keep the croissant-and-kopi set price almost flat for regulars.", add: { career: 3, grades: 1 }, inc: 'c7_score',
        then: [{ n: "Most of the extra revenue, without giving the regulars a reason to try the chain next door." }] },
      { t: "Recommend S$3.80. The 2022 data says customers will accept it.", add: { career: 1 },
        then: [{ th: "But it's twice the rise, with a competitor next door. The 2022 data can't promise that." }] },
      { t: "Recommend no change until the competitor settles.", add: { grades: 1 },
        then: [{ th: "Safe. But her costs went up 15% this year. 'Wait' is a decision too." }] }
    ], q: 'The price' },
    { choice: [
      { t: "Propose a four-week test at one outlet before changing all three.", add: { career: 2 }, inc: 'c7_score',
        then: [{ n: "Small, cheap, reversible. Exactly what a careful owner can say yes to." }] },
      { t: "Change all three outlets at once to keep it simple.", add: { confidence: 1 } },
      { t: "Ask the sons what they'd want to see to be convinced.", add: { career: 1, confidence: 1 }, inc: 'c7_score',
        then: [{ n: "Her elder son, surprised to be asked, says: 'Weekly sales by outlet.' You build the test around it." }] }
    ], q: 'How to decide' },
    { c: 'mdmkoh', t: "One page. Remember. I don't read page two. Nobody reads page two." },
    { choice: [
      { t: "Put the answer in the first line, the evidence in three bullets, the risk in one.", add: { career: 2, grades: 1 }, inc: 'c7_score',
        then: [{ c: 'mdmkoh', t: "(reading the draft) Hm. First line, I understand. Okay. Finish it next week." }] },
      { t: "Include the charts. Charts are convincing.", add: { grades: 1 },
        then: [{ c: 'mdmkoh', t: "Charts are page two." }] },
      { t: "Write it like a school essay: background first.", add: { grades: 1 },
        then: [{ c: 'mdmkoh', t: "I know my background. I was there. Answer first." }] }
    ], q: 'One page' },
    { go: 'c7_week1' }
  ]
});
