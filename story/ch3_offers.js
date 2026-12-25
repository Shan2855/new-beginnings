/* Chapter 3 — Part D: Wednesday superday (up to two interviews), Thursday offers, negotiation and the decision.
   An offer needs firm score f_x >= 3 after the interview. Base monthly pay: Strand S$8,500 · Crane S$10,500 ·
   Lumen S$7,000 + options · Tessera S$9,000 · Pinnacle S$12,000 (exploding) · Hawkr 1% equity. */
STORY.scenes(3, {
  c3_wed: [
    { fade: "Wednesday|Superday · Raffles Place" },
    { place: 'tower' },
    { run: "var F=S.flags; F.sd_ok = ['sp','ib','ai','tech'].filter(function(k){return (F['f_'+k]||0)>=1;}).length;" },
    { if: "S.flags.sd_ok===0", go: 'sd_none' },
    { n: "Superday. A tower in Raffles Place has rented out three floors to the firms that are hiring. Lifts full of MBAs rehearsing their 'tell me about yourself' under their breath." },
    { n: "You have time for two interviews before your brain turns to soup." },
    { if: "(S.flags.wk_iprep||0) >= 1 || S.flags.prep_sharp", then: [{ th: "All that practice with Noah's imaginary café. Use it." }] },
    { go: 'sd_hub' }
  ],

  sd_hub: [
    { if: "(S.flags.sd_n||0) >= 2", go: 'sd_done' },
    { choice: [
      { t: "Strand & Pike — case interview with Daniel's partner.", if: "!S.flags.sd_sp && (S.flags.f_sp||0) >= 1", set: { sd_sp: true }, inc: 'sd_n', go: 'iv_sp', tag: "Consulting" },
      { t: "Crane Whitfield — Victor's technical grill.", if: "!S.flags.sd_ib && (S.flags.f_ib||0) >= 1", set: { sd_ib: true }, inc: 'sd_n', go: 'iv_ib', tag: "Banking" },
      { t: "Lumen AI — a whiteboard with Inès.", if: "!S.flags.sd_ai && (S.flags.f_ai||0) >= 1", set: { sd_ai: true }, inc: 'sd_n', go: 'iv_ai', tag: "AI" },
      { t: "Tessera — product sense with Hana.", if: "!S.flags.sd_tech && (S.flags.f_tech||0) >= 1", set: { sd_tech: true }, inc: 'sd_n', go: 'iv_tech', tag: "Tech" },
      { t: "That's enough. Save your energy.", if: "(S.flags.sd_n||0) >= 1", go: 'sd_done' }
    ], q: "Your interviews" }
  ],

  sd_none: [
    { n: "Superday. Everyone else in the cohort seems to have an interview slot. Your inbox has a newsletter about 'resilience'." },
    { th: "I spent the fair at the wrong booths. Or the right ones for the wrong reasons." },
    { c: 'wendy', t: "(calling) I've got one cancellation. Tessera, 2 p.m., product. Hana Park liked a note I sent about you. Can you be there in forty minutes?" },
    { choice: [
      { t: "Run. Literally.", add: { energy: -6 }, inc: ['f_tech', 'sd_n'], set: { sd_tech: true }, go: 'iv_tech' },
      { t: "Pass. Spend the day helping Hawkr with their deck instead.", inc: ['f_hk', 'f_hk'], set: { hawkr_help: true }, add: { career: 2 },
        then: [{ n: "Bee and Dev's deck goes from forty slides to twelve. By evening, they have a meeting with an investor. They want you in the room." }, { go: 'sd_done' }] }
    ] }
  ],

  iv_sp: [
    { n: "A small room, a whiteboard, and Daniel's partner: Meera, fifty, kind eyes, a stopwatch on the table that she never touches and you never stop looking at." },
    { c: 'daniel', t: "(at the door) Breathe. She's nicer than me. She just hides it better." },
    { n: "'Fit question first,' says Meera. 'Tell me about a time you changed someone's mind.'" },
    { choice: [
      { t: "Rosie and the kitchen rent: the cheeky negotiation.", if: "S.flags.kitchen_deal", inc: 'f_sp', add: { confidence: 1 },
        then: [{ n: "She laughs at 'you carried the durian'. Then she asks three follow-ups about what you'd do differently. You have answers." }] },
      { t: "Getting Sophia to sing at karaoke.", if: "S.flags.sophia_at_ktv", inc: 'f_sp',
        then: [{ n: "'You persuaded the most guarded person in your cohort to stand on a sofa,' Meera says. 'That's a stakeholder management story if I ever heard one.'" }] },
      { t: "A work story: winning over a sceptical boss with data.", inc: 'f_sp' },
      { t: "Freeze, then improvise something vague.", add: { confidence: -2 } }
    ] },
    { n: "'Case. A Malaysian palm-oil company wants to sell into Europe. EU rules are tightening. Should they?'" },
    { choice: [
      { t: "Structure it: market size, regulation cost, competitors, their capabilities — then a clear yes-if.", add: { career: 2 }, inc: ['f_sp', 'f_sp'],
        then: [{ n: "Meera nods twice. The stopwatch stays untouched. At the end she says, 'You'd be good on a team.' From a partner, that's a lot." }] },
      { t: "Lead with the ethics: deforestation, reputation, then the numbers.", req: { confidence: 52 }, inc: ['f_sp', 'f_sp'],
        then: [{ n: "'Most candidates hide from the sustainability question,' she says. 'You led with it. Clients will hate it. Clients need it.'" }] },
      { t: "\"Yes. Europe's a huge market.\"",
        then: [{ n: "'And the regulation?' A long silence. You recover halfway. Halfway is not quite enough." }] }
    ] },
    { go: 'sd_hub' }
  ],

  iv_ib: [
    { n: "Crane Whitfield's floor is silent except for the sound of very expensive keyboards. Victor interviews you himself, with an associate taking notes and a printer making ominous noises." },
    { c: 'victor', t: "Walk me through a DCF. Ninety seconds. Go." },
    { choice: [
      { t: "Forecast cash flows, pick a discount rate, add a terminal value, discount it all back. Then sanity-check against multiples.", add: { grades: 2 }, inc: ['f_ib', 'f_ib'],
        then: [{ c: 'victor', t: "Eighty-one seconds. And you mentioned the sanity check. Most people forget reality exists." }] },
      { t: "Bluff confidently through the parts you don't remember.",
        then: [{ check: { stat: 'confidence', dc: 60, label: 'Confidence',
          pass: [{ c: 'victor', t: "You skipped working capital and didn't blink. Bankers do that every day. Unfortunately, it works." }, { inc: 'f_ib' }],
          fail: [{ c: 'victor', t: "You just discounted the terminal value twice. Don't worry. I've seen worse. Not today, but I have." }] } }] },
      { t: "\"I'm not a finance person yet. Here's how I'd learn it in a week.\"", add: { confidence: 1 }, inc: 'f_ib',
        then: [{ c: 'victor', t: "Honest. Not enough on its own. But I remember honest people at 2 a.m., when the model breaks." }] }
    ] },
    { c: 'victor', t: "Curveball. It's 3 a.m. Your MD changes the whole deck for a 9 a.m. meeting. Your best friend's birthday dinner was at 8 p.m. You missed it. What do you do?" },
    { choice: [
      { t: "\"Finish the deck. Then call my friend at 9:05 and actually apologise.\"", inc: 'f_ib', add: { career: 1 },
        then: [{ c: 'victor', t: "Correct answer for this building. Sad answer for life. You understand the job." }] },
      { t: "\"I'd tell the MD in advance which nights I can't do.\"", add: { confidence: 2 },
        then: [{ c: 'victor', t: "...Bold. Nobody's ever said that to me in an interview. Interesting. Possibly not in a good way." }] }
    ] },
    { if: "S.flags.dragon_boat || S.flags.founder_contacts", then: [{ c: 'victor', t: "Also — I heard about you at alumni drinks. People talk. That helps." }, { inc: 'f_ib' }] },
    { go: 'sd_hub' }
  ],

  iv_ai: [
    { n: "Lumen AI has taken over a corner of the floor with bean bags, a whiteboard and an espresso machine that Inès refers to as 'the co-founder'." },
    { c: 'ines', t: "Forget interviews. Real problem. A Thai bank loves our pilot but won't sign. Their legal team is scared of us. You have one meeting. What do you say?" },
    { choice: [
      { t: "\"I'd make legal the hero: they approve every output, and their workload drops by 80%.\"", add: { career: 3 }, inc: ['f_ai', 'f_ai'],
        then: [{ c: 'ines', t: "Turn the enemy into the champion. That's sales. That's also politics. You'll be dangerous." }] },
      { t: "\"Offer a big discount for the first year.\"", inc: 'f_ai',
        then: [{ c: 'ines', t: "Money doesn't fix fear. It just makes cheap fear." }] },
      { t: "\"Go over their heads to the CEO.\"",
        then: [{ c: 'ines', t: "And then legal blocks us forever out of spite. I've done that. Don't do that." }] }
    ] },
    { c: 'ines', t: "Last thing. Why a start-up, when the banks downstairs pay more?" },
    { choice: [
      { t: "\"Because I want to build something, not polish it.\"", inc: 'f_ai', add: { confidence: 1 } },
      { t: "\"Honestly, the options. If you win, I win.\"", inc: 'f_ai',
        then: [{ c: 'ines', t: "Honest and greedy. My favourite combination in an employee." }] },
      { t: "\"I'm not sure it is. I'm testing whether I'm brave enough.\"", req: { confidence: 50 }, inc: ['f_ai', 'f_ai'],
        then: [{ c: 'ines', t: "Ha. Me too, every day. Welcome." }] }
    ] },
    { go: 'sd_hub' }
  ],

  iv_tech: [
    { n: "Tessera's interview room has a view of the whole bay and a bowl of fruit nobody eats. Hana Park smiles like she wants you to do well, which is somehow more terrifying." },
    { c: 'hana', t: "Product sense. Design a feature for Tessera's app that helps people split bills with friends. Who's it for and what does version one look like?" },
    { choice: [
      { t: "\"For groups of friends at hawker centres. Version one: snap the receipt, tap who had what, done.\"", add: { career: 2 }, inc: ['f_tech', 'f_tech'],
        then: [{ c: 'hana', t: "Specific user, specific moment, small first version. You'd be amazed how rare that is." }] },
      { t: "\"For everyone. Version one has split, budgets, investing and a social feed.\"",
        then: [{ c: 'hana', t: "That's version seven. And three teams. And two years. What's the smallest thing that's still useful?" }] },
      { t: "Tell the story of Valentina's declined card at karaoke.", if: "S.flags.karaoke", inc: ['f_tech', 'f_tech'], add: { confidence: 1 },
        then: [{ c: 'hana', t: "A S$480 bill, twelve people and a declined card. That's the best user story I've heard all day." }] }
    ] },
    { c: 'hana', t: "How would you know it worked?" },
    { choice: [
      { t: "\"Repeat use: do groups split a second bill within two weeks?\"", inc: 'f_tech', add: { grades: 1 } },
      { t: "\"Downloads.\"",
        then: [{ c: 'hana', t: "Downloads tell you about marketing. Coming back tells you about the product." }] }
    ] },
    { go: 'sd_hub' }
  ],

  sd_done: [
    { place: 'city' },
    { n: "You walk out of the tower into a wall of evening heat. Your shirt is stuck to your back. Your brain has been wrung out like a dishcloth." },
    { add: { energy: -8 } },
    { sms: 'maya', t: "SURVIVED?? I had banking. A man asked me to value a pencil. A PENCIL. I said 'priceless' and he didn't laugh." },
    { go: 'c3_wednight' }
  ],

  c3_offers: [
    { fade: "Thursday|Offer day" },
    { place: 'room' },
    { run: "var F=S.flags; F.o_sp=(F.sd_sp&&(F.f_sp||0)>=3); F.o_ib=(F.sd_ib&&(F.f_ib||0)>=3); F.o_ai=(F.sd_ai&&(F.f_ai||0)>=3); F.o_tech=(F.sd_tech&&(F.f_tech||0)>=3); F.o_pp=!!(F.b_pp||F.marcus_deal==='named'||F.marcus_deal==='quiet'); F.o_hk=(F.f_hk||0)>=2; F.offers_n=['o_sp','o_ib','o_ai','o_tech'].filter(function(k){return F[k];}).length; F.pay_sp=8500; F.pay_ib=10500; F.pay_ai=7000; F.pay_tech=9000; F.pay_pp=12000;" },
    { n: "Thursday morning. Your phone starts buzzing at 9:02 and doesn't stop." },
    { if: "S.flags.o_sp", then: [{ sms: 'daniel', t: "Daniel Ho: Congratulations! Strand & Pike would like to offer you a summer associate role. S$8,500/month, 10 weeks, S$1,500 signing bonus. Meera said 'obviously'. Call me?" }] },
    { if: "S.flags.sd_sp && !S.flags.o_sp", then: [{ sms: 'daniel', t: "Daniel Ho: It was close. Meera wants to see you again in January for the main round. That's not a no. It's a 'not yet'." }, { set: { sp_later: true } }] },
    { if: "S.flags.o_ib", then: [{ sms: 'victor', t: "Victor Lim: Offer attached. Summer associate, S$10,500/month, S$3,000 signing bonus. Decision by Monday. We don't wait for people." }] },
    { if: "S.flags.sd_ib && !S.flags.o_ib", then: [{ sms: 'victor', t: "Victor Lim: Not this round. Learn the DCF in your sleep and come back in spring. I mean that." }] },
    { if: "S.flags.o_ai", then: [{ sms: 'ines', t: "Inès: You're hired!!! S$7,000/month + 0.05% in options (could be nothing, could be a flat). Also you have to name the espresso machine. Non-negotiable." }] },
    { if: "S.flags.sd_ai && !S.flags.o_ai", then: [{ sms: 'ines', t: "Inès: Not this time. I hired an engineer who sells. But I'll remember you. I always remember founder eyes." }] },
    { if: "S.flags.o_tech", then: [{ sms: 'hana', t: "Hana Park: Offer! Product intern, S$9,000/month, S$2,000 relocation bonus, start in May. Lunch is free and the gym is genuinely good." }] },
    { if: "S.flags.sd_tech && !S.flags.o_tech", then: [{ sms: 'hana', t: "Hana Park: We went with someone with more product experience. Your hawker-receipt idea is on our whiteboard though. Stay in touch." }] },
    { if: "S.flags.o_pp", then: [{ sms: 'recruiter', t: "Pinnacle Pay HR: On behalf of Marcus Wee, an internship offer: S$12,000/month. This offer expires in 48 hours. Marcus says: 'The best in the city. As promised.'" }] },
    { if: "S.flags.o_hk", then: [{ sms: 'alex', t: "Bee and Dev want you. No salary. 1% of Hawkr. They say 'you're the adult in the room'. I say that's hilarious." }] },
    { if: "S.flags.offers_n===0 && !S.flags.o_pp && !S.flags.o_hk", then: [
      { th: "Nothing. No offers. Everyone in the group chat is posting screenshots and I'm posting a GIF of a dog in a raincoat." },
      { c: 'noah', e: 'smile', t: "Hey. Listen to a man who's been there. Week two offers are the 'early' round. Most people get theirs in January. Most of the best people get theirs in March. Including people who are better than they think." },
      { add: { 'noah.trust': 2 } }
    ] },
    { run: "var F=S.flags; F.total_offers = F.offers_n + (F.o_pp?1:0) + (F.o_hk?1:0); F.leverage = F.total_offers >= 2;" },
    { if: "S.flags.total_offers >= 2", then: [{ th: "More than one offer. Which means, for the first time in my life, I have leverage." }] },
    { if: "S.flags.offers_n >= 1", go: 'neg' },
    { go: 'decide' }
  ],

  neg: [
    { place: 'cafe' },
    { n: "You sit in the café downstairs with a flat white and three tabs open: the offers, a salary benchmark site, and a video called 'How to negotiate without sounding greedy'." },
    { c: 'noah', e: 'smirk', t: "(on the phone) Rule one: they expect you to negotiate. Rule two: be nice. Rule three: never lie about another offer. People talk. This city is a village with a skyline." },
    { choice: [
      { t: "Use a real competing offer as leverage.", req: { flag: 'leverage', why: 'Needs: two or more offers' }, go: 'neg_lev', tag: "Leverage" },
      { t: "Ask for a bigger signing bonus, politely.", go: 'neg_bonus' },
      { t: "Bluff: hint at an offer you don't have.", go: 'neg_bluff', tag: "Risky" },
      { t: "Don't negotiate. Be grateful.", go: 'decide' }
    ], q: "Negotiate?" }
  ],

  neg_lev: [
    { n: "You draft the email four times. The final version is three polite sentences and one number." },
    { check: { stat: 'career', dc: 34, label: 'Career',
      pass: [
        { n: "The reply comes in forty minutes. 'We've reviewed your package. We can add S$1,000 a month.' You read it six times. You did that. With an email." },
        { run: "var F=S.flags; ['sp','ib','ai','tech'].forEach(function(k){ if(F['o_'+k]) F['pay_'+k]+=1000; }); F.negotiated='raise';" },
        { add: { confidence: 3 } },
        { memory: { id: 'raise', t: "Three sentences and a number", d: "You negotiated S$1,000 a month more." } }
      ],
      fail: [
        { n: "'Thank you for sharing. Our offers are standardised for the summer class.' Polite. Firm. No harm done — and now they know you have options." },
        { set: { negotiated: 'held' } }
      ] } },
    { go: 'decide' }
  ],

  neg_bonus: [
    { check: { stat: 'confidence', dc: 54, label: 'Confidence',
      pass: [{ n: "'We can increase the signing bonus by S$1,000.' Not life-changing. Also, literally free money for one email." }, { set: { negotiated: 'bonus', bonus_extra: 1000 } }, { add: { confidence: 2 } }],
      fail: [{ n: "'The signing bonus is fixed, but we appreciate you asking.' You feel your face go hot. Then you remember: asking costs nothing." }, { set: { negotiated: 'held' } }] } },
    { go: 'decide' }
  ],

  neg_bluff: [
    { me: "(email) ...and I've received another offer with a stronger package, so I'd love to understand if there's flexibility.", e: 'neutral' },
    { check: { stat: 'confidence', dc: 62, label: 'Confidence',
      pass: [
        { n: "It works. 'We can add S$800 a month.' You feel brilliant for exactly one hour." },
        { run: "var F=S.flags; ['sp','ib','ai','tech'].forEach(function(k){ if(F['o_'+k]) F['pay_'+k]+=800; }); F.negotiated='bluff';" },
        { th: "Noah's rule three. Never lie. This city is a village. ...It'll be fine. Probably." },
        { set: { bluff_risk: true } }
      ],
      fail: [
        { n: "The reply: 'Which firm? We know most of the recruiters in Singapore, so happy to compare notes.'" },
        { th: "Oh no. Oh no, no." },
        { n: "You write back something vague. The offer stays on the table, but the warmth has gone out of every email since. You've learned rule three the hard way." },
        { set: { negotiated: 'caught' } }, { add: { confidence: -4 } }
      ] } },
    { go: 'decide' }
  ],

  decide: [
    { n: "Lunchtime. Time to decide what you're actually doing with your summer — and maybe your career." },
    { if: "S.flags.o_pp && S.flags.priya_secret", then: [{ th: "Pinnacle pays the most. Pinnacle is also the company Priya thinks is cooking its books." }] },
    { choice: [
      { t: "Accept Strand & Pike. Consulting: learn everything, everywhere.", if: "S.flags.o_sp", run: "S.flags.internship='sp'; S.flags.intern_pay=S.flags.pay_sp; S.stats.money += 1500 + (S.flags.bonus_extra||0);", add: { career: 5 }, tag: "S$8,500+/mo",
        then: [{ sms: 'daniel', t: "Daniel: YES. Welcome. I'll buy you a terrible coffee on your first day. Tradition." }, { memory: { id: 'offer_sp', t: "Strand & Pike", d: "Summer associate. Daniel buys the terrible coffee." } }] },
      { t: "Accept Crane Whitfield. Banking: the biggest pay cheque.", if: "S.flags.o_ib", run: "S.flags.internship='ib'; S.flags.intern_pay=S.flags.pay_ib; S.stats.money += 3000 + (S.flags.bonus_extra||0);", add: { career: 5, energy: -4 }, tag: "S$10,500+/mo",
        then: [{ sms: 'victor', t: "Victor: Good. Buy a second shirt. You'll need it at 4 a.m." }, { memory: { id: 'offer_ib', t: "Crane Whitfield", d: "Summer associate. Buy a second shirt." } }] },
      { t: "Accept Lumen AI. Start-up: lower pay, bigger upside.", if: "S.flags.o_ai", run: "S.flags.internship='ai'; S.flags.intern_pay=S.flags.pay_ai; S.flags.options=0.05; S.stats.money += (S.flags.bonus_extra||0);", add: { career: 4, confidence: 3 }, tag: "S$7,000+/mo + options",
        then: [{ sms: 'ines', t: "Inès: Perfect. The espresso machine is now called 'Footnote Eleven'. I don't know why. You'll tell me." }, { memory: { id: 'offer_ai', t: "Lumen AI", d: "Strategy intern and 0.05% in options." } }] },
      { t: "Accept Tessera. Big tech: product, perks, balance.", if: "S.flags.o_tech", run: "S.flags.internship='tech'; S.flags.intern_pay=S.flags.pay_tech; S.stats.money += 2000 + (S.flags.bonus_extra||0);", add: { career: 4, energy: 4 }, tag: "S$9,000+/mo",
        then: [{ sms: 'hana', t: "Hana: Welcome to Tessera! Bring an appetite. The free lunch is a dangerous lifestyle." }, { memory: { id: 'offer_tech', t: "Tessera", d: "Product intern. The free lunch is a dangerous lifestyle." } }] },
      { t: "Accept Pinnacle Pay. S$12,000, and Marcus owes you.", if: "S.flags.o_pp", set: { internship: 'pp', intern_pay: 12000 }, add: { career: 2, confidence: -2 }, tag: "S$12,000/mo",
        then: [{ sms: 'recruiter', t: "Marcus Wee: Welcome to the family. I knew you were smart." }, { th: "The best pay in the city. From the man with the footnote." }] },
      { t: "Join Hawkr with Alex: 1% equity, no salary.", if: "S.flags.o_hk", set: { internship: 'hawkr', intern_pay: 0 }, add: { confidence: 4, 'alex.trust': 4 }, tag: "1% equity",
        then: [{ sms: 'alex', t: "you absolute lunatic. welcome to being broke together. it's going to be amazing." }, { memory: { id: 'hawkr', t: "1% of Hawkr", d: "No salary. Order from any hawker, at any hour." } }] },
      { t: "Hold every offer until the end of the month. Keep options open.", if: "S.flags.total_offers >= 1", set: { internship: 'hold' }, add: { confidence: 1 },
        then: [{ th: "Victor won't wait. Others might. Harbourline hasn't said anything yet. Hold, think, decide properly." }] },
      { t: "No offer yet — focus on January's main round and the business with Noah.", if: "S.flags.offers_n===0", set: { internship: 'none' }, add: { grades: 2, 'noah.trust': 2 },
        then: [{ th: "Not this round. January, then. And in the meantime, a chilli company that actually makes money." }] }
    ], q: "Your summer" },
    { if: "S.flags.internship && S.flags.internship!=='hold' && S.flags.internship!=='none' && S.flags.internship!=='pp'", then: [
      { sms: 'mum', t: "BETA. Papa read your message out loud at the temple. Twice. The priest asked for your CV." }
    ] },
    { if: "S.flags.alex_team==='sophia' || S.flags.alex_team==='merged'", then: [
      { sms: 'sophia', t: "Heard you made a decision. Congratulations. Genuinely. I got Harbourline's insight week call this morning. Of course I did." }
    ] },
    { go: 'offer_lunch' }
  ]
});
