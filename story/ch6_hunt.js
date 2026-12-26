/* Chapter 6 — Part C: the January hunt for players whose internship is hold/none/missing. Strategy sets how many
   applications you can make (c6_apps_max) and a bonus (c6_hs); each interview adds f6_<firm>. Contingencies first,
   offers in March, then the decision. Harbourline only appears if the history supports it. */
STORY.scenes(6, {
  c6_hunt: [
    { fade: "January|Career office · The main round" },
    { place: 'hall' },
    { if: "S.flags.internship==='hold'", then: [
      { c: 'wendy', t: "Your held offers lapsed in November when the deadlines passed. That happens more than people admit. But those firms remember you as someone they wanted. That's worth something." },
      { th: "I held everything and kept nothing. Lesson learned. Expensively." }
    ], else: [
      { c: 'wendy', t: "The main round. More firms, more roles, more competition. This is where most people in your cohort actually get their summer. You're not behind. You're on schedule." }
    ] },
    { if: "S.flags.c4_followup==='sample'", then: [{ c: 'wendy', t: "And that one-page work sample you wrote in October? Attach it everywhere. It's better than most cover letters I see." }, { inc: 'c6p' }] },
    { if: "S.flags.c4_followup==='dates'", then: [{ c: 'wendy', t: "You're the one who booked a calendar appointment in October. I've already blocked your interview clashes. You're welcome." }] },
    { c: 'wendy', t: "Strategy question. You can't do everything well. What's yours?" },
    { choice: [
      { t: "Two targeted applications, each researched and tailored properly.", add: { energy: -4 }, inc: 'c6p', set: { c6_strategy: 'targeted', c6_apps_max: 2, c6_hs: 1 },
        then: [{ c: 'wendy', t: "Quality over quantity. My favourite sentence. Say it again, slower." }] },
      { t: "Three applications, broadly written, to keep options open.", add: { energy: -2 }, set: { c6_strategy: 'broad', c6_apps_max: 3, c6_hs: 0 },
        then: [{ c: 'wendy', t: "More shots, less aim. It can work. Make sure each one at least spells the firm's name right." }] },
      { t: "One dream application, with everything you've got.", add: { confidence: 1 }, inc: 'c6p', set: { c6_strategy: 'dream', c6_apps_max: 1, c6_hs: 2 },
        then: [{ c: 'wendy', t: "Brave. Make sure your plan B is real, then go all in." }] }
    ], q: "Your application strategy" },
    { go: 'c6_apps' }
  ],

  c6_apps: [
    { if: "(S.flags.c6_apps||0) >= (S.flags.c6_apps_max||2)", go: 'c6_backup' },
    { place: 'library' },
    { n: "Your application tracker: a spreadsheet with conditional formatting that Sophia would approve of, if she weren't too busy with her own." },
    { choice: [
      { t: "Strand & Pike, main round. Consulting.", if: "!S.flags.c6_a_sp", set: { c6_a_sp: true }, inc: 'c6_apps', go: 'c6_iv_sp', tag: "Consulting" },
      { t: "Crane Whitfield, spring intake. Banking.", if: "!S.flags.c6_a_ib", set: { c6_a_ib: true }, inc: 'c6_apps', go: 'c6_iv_ib', tag: "Banking" },
      { t: "Lumen AI. Start-up strategy.", if: "!S.flags.c6_a_ai", set: { c6_a_ai: true }, inc: 'c6_apps', go: 'c6_iv_ai', tag: "AI" },
      { t: "Tessera. Product internship.", if: "!S.flags.c6_a_tech", set: { c6_a_tech: true }, inc: 'c6_apps', go: 'c6_iv_tech', tag: "Tech" },
      { t: "Harbourline Capital. Grace's summer class.", if: "!S.flags.c6_a_hl && (S.flags.hl_call || S.flags.c4_hl_interest==='transparent' || S.flags.insight_week==='yes' || S.flags.insight_week==='maybe')", set: { c6_a_hl: true }, inc: 'c6_apps', go: 'c6_iv_hl', tag: "Investing" },
      { t: "Reply to Marcus. He says Pinnacle Pay 'always has a seat' for you.", if: "!S.flags.c6_a_pp", set: { c6_a_pp: true }, inc: 'c6_apps', go: 'c6_iv_pp', tag: "Fintech" },
      { t: "That's enough. Stop applying and spend the time on a plan B.", if: "(S.flags.c6_apps||0) >= 1", add: { energy: 3 }, go: 'c6_backup' }
    ], q: "Where do you apply?" }
  ],

  c6_iv_sp: [
    { fade: "January|Strand & Pike · Interview" },
    { place: 'office' },
    { if: "S.flags.sp_later", then: [{ c: 'daniel', t: "Meera asked to see you again. She said, quote, 'that one was close'. Don't waste it." }] },
    { c: 'meera', t: "A Thai bubble-tea chain wants to open thirty outlets in Singapore. Their CEO thinks Singaporeans will queue for anything. Should they?" },
    { choice: [
      { t: "Structure: how crowded is the market, what's their edge, what does one outlet earn after rent, and what's the cheapest way to test it. Then a clear 'yes, if'.", add: { career: 1 }, inc: ['f6_sp', 'f6_sp'],
        then: [{ c: 'meera', t: "'Yes, if' and a cheap test. You'd be surprised how many people pick yes or no and then defend it to the death." }] },
      { t: "“Yes. Singaporeans really do queue for anything.”",
        then: [{ c: 'meera', t: "They queued for a doughnut brand in 2014. Where is it now? Think about why the queue ends." }] },
      { t: "Jump to a detailed rent calculation for one outlet in Orchard Road.", inc: 'f6_sp',
        then: [{ c: 'meera', t: "Good maths. But you've decided where they open before deciding whether. Step back." }] }
    ], q: "The bubble-tea case" },
    { c: 'meera', t: "Tell me about a time you failed." },
    { choice: [
      { t: "The midterm C-minus, the memo, and what you learned about panicking.", if: "S.flags.c5_recovery", inc: ['f6_sp', 'f6_sp'], add: { confidence: 1 },
        then: [{ c: 'meera', t: "You failed, said so, and fixed the habit rather than the grade. That's the answer I wanted." }] },
      { t: "The fight with a friend in exam week, and how you made it right.", if: "S.flags.c5_rift_fixed", inc: ['f6_sp', 'f6_sp'],
        then: [{ c: 'meera', t: "Most people pick a work story. You picked a person. Clients are people. Good." }] },
      { t: "A work project that missed its deadline, and what you changed afterwards.", inc: 'f6_sp' },
      { t: "“Honestly, I don't really fail. I just learn.”",
        then: [{ c: 'meera', t: "Everybody fails. People who say they don't worry me." }] }
    ], q: "Failure" },
    { go: 'c6_apps' }
  ],

  c6_iv_ib: [
    { fade: "January|Crane Whitfield · Interview" },
    { place: 'office' },
    { c: 'victor', t: "EBITDA. What is it, why do bankers love it, and why shouldn't they? Sixty seconds." },
    { choice: [
      { t: "“Earnings before interest, tax, depreciation and amortisation. A rough proxy for operating cash. Bankers love it because it's comparable. It ignores capital spending and working capital, so a business can have great EBITDA and no cash.”", add: { grades: 1 }, inc: ['f6_ib', 'f6_ib'],
        then: [{ c: 'victor', t: "Fifty-two seconds, and you said 'working capital' without being asked. Someone's been reading." }] },
      { t: "“It's basically profit.”",
        then: [{ c: 'victor', t: "It's basically not. Read three annual reports and come back." }] },
      { t: "Define it correctly, but run out of time before the 'why not'.", inc: 'f6_ib',
        then: [{ c: 'victor', t: "Correct and incomplete. Like most first-year models." }] }
    ], q: "Victor's sixty seconds" },
    { c: 'victor', t: "Why banking? And don't say 'learning curve'. Everyone says 'learning curve'." },
    { choice: [
      { t: "Honest: you want to understand how deals really get done, and you know the hours are the price.", inc: ['f6_ib', 'f6_ib'],
        then: [{ c: 'victor', t: "You said the hours out loud. Good. People who pretend they won't mind are the first to quit." }] },
      { t: "“The money. I'd rather be honest.”", inc: 'f6_ib',
        then: [{ c: 'victor', t: "Honest. Insufficient on its own at 3 a.m. But honest." }] },
      { t: "“The steep learning curve.”",
        then: [{ c: 'victor', t: "...I asked you not to." }] }
    ], q: "Why banking?" },
    { go: 'c6_apps' }
  ],

  c6_iv_ai: [
    { fade: "January|Lumen AI · Interview" },
    { place: 'startup_loft' },
    { c: 'ines', t: "Real problem. A Vietnamese logistics firm loves our route-planning pilot. Their drivers hate the app and switch it off. What do you do?" },
    { choice: [
      { t: "“Ride with the drivers for a day. Find out why they switch it off. Then fix the thing they hate, not the thing we love.”", add: { career: 1 }, inc: ['f6_ai', 'f6_ai'],
        then: [{ c: 'ines', t: "Yes. Every AI company forgets the human holding the phone. You'd remind us." }] },
      { t: "“Make the app mandatory. Their managers can enforce it.”",
        then: [{ c: 'ines', t: "And the drivers find a hundred ways to make it fail. Forced adoption is fake adoption." }] },
      { t: "“Add a reward: bonuses for drivers who use it.”", inc: 'f6_ai',
        then: [{ c: 'ines', t: "Sometimes. But if the app is wrong, you're paying people to follow wrong directions." }] }
    ], q: "The drivers" },
    { c: 'ines', t: "Last question. Why a start-up, when banks pay more?" },
    { choice: [
      { t: "“Because I want to build something and see who it helps.”", inc: ['f6_ai', 'f6_ai'] },
      { t: "“Honestly? The options. If you win, I win.”", inc: 'f6_ai',
        then: [{ c: 'ines', t: "Honest and greedy. My favourite combination, still." }] },
      { t: "“I'm not sure it is. I'm testing whether I'm brave enough.”", req: { confidence: 50 }, inc: ['f6_ai', 'f6_ai'], add: { confidence: 1 },
        then: [{ c: 'ines', t: "Me too, every single day. That's the job description." }] }
    ], q: "Why a start-up?" },
    { go: 'c6_apps' }
  ],

  c6_iv_tech: [
    { fade: "January|Tessera · Interview" },
    { place: 'office' },
    { c: 'hana', t: "Product sense. Design something to make MRT journeys easier for riders over seventy. Who exactly, and what's version one?" },
    { choice: [
      { t: "“Riders who travel alone to medical appointments. Version one: a large-text journey card that shows the next lift, not just the next train.”", add: { career: 1 }, inc: ['f6_tech', 'f6_tech'],
        then: [{ c: 'hana', t: "The next lift, not the next train. That's someone who has watched an old person at a station. Lovely." }] },
      { t: "“Everyone over seventy. Version one: a voice assistant with AI navigation, health tracking and family alerts.”",
        then: [{ c: 'hana', t: "That's version nine and a regulatory review. What's the smallest useful thing?" }] },
      { t: "“A help button that calls station staff.”", inc: 'f6_tech',
        then: [{ c: 'hana', t: "Useful. Who presses it, and when? Get specific about the moment." }] }
    ], q: "MRT for older riders" },
    { c: 'hana', t: "How would you know it worked?" },
    { choice: [
      { t: "“The same riders use it again for their next appointment.”", inc: ['f6_tech', 'f6_tech'] },
      { t: "“App store rating.”",
        then: [{ c: 'hana', t: "Ratings tell you about people who rate things. Your users mostly don't." }] },
      { t: "“Fewer calls to station staff for directions.”", inc: 'f6_tech',
        then: [{ c: 'hana', t: "Good supporting metric. Be careful it doesn't just mean people gave up asking." }] }
    ], q: "How you'd know" },
    { go: 'c6_apps' }
  ],

  c6_iv_hl: [
    { fade: "February|Harbourline Capital · 40th floor" },
    { place: 'boardroom' },
    { n: "Grace Lee and her VP, Arjun Rao. A view of the whole harbour. A glass of water you're afraid to drink in case your hand shakes." },
    { if: "S.flags.grace_condition==='refused'", then: [{ c: 'grace', t: "You told me on the phone, in September, that someone should be asking. I haven't forgotten." }] },
    { c: 'arjun', t: "A payments company. Revenue up forty percent a year. Receivables growing much faster than revenue. Management says it's generous payment terms. Would you invest?" },
    { choice: [
      { t: "“Not yet. I'd want customer concentration, related parties, payment terms by customer, and cash collected. If the bridge from revenue to cash holds, maybe. If it doesn't, no price is cheap enough.”", add: { grades: 1 }, inc: ['f6_hl', 'f6_hl'],
        then: [{ n: "Arjun glances at Grace. Grace doesn't glance back. She writes something down." }] },
      { t: "“Yes. Growth is what matters at this stage.”",
        then: [{ c: 'arjun', t: "Growth in what, though? Invoices or cash?" }] },
      { t: "“I'd avoid fintech entirely. It's too risky.”", inc: 'f6_hl',
        then: [{ c: 'arjun', t: "Avoiding a sector isn't analysis. It's a preference." }] }
    ], q: "Arjun's case" },
    { c: 'grace', t: "A direct question. Are you still asking questions about Pinnacle Pay?" },
    { choice: [
      { t: "“Only about public filings, only with facts, and only through proper channels.”", add: { confidence: 2 }, inc: ['f6_hl', 'f6_hl'],
        then: [{ c: 'grace', t: "...That's a better answer than most of my colleagues would give." }, { th: "Was that approval? Again? I can never tell with her." }] },
      { t: "“No. I've let it go.”", inc: 'f6_hl',
        then: [{ c: 'grace', t: "Alright." }, { th: "Her face doesn't move at all. I can't tell if that was the right answer or the disappointing one." }] },
      { t: "Dodge: “I'm focused on my studies.”",
        then: [{ c: 'grace', t: "That's not what I asked." }] }
    ], q: "Grace's question" },
    { go: 'c6_apps' }
  ],

  c6_iv_pp: [
    { fade: "January|Pinnacle Pay · A phone call" },
    { place: 'mrt' },
    { c: 'marcus', t: "No interview. No case. You're hired if you want it. S$12,000 a month, the best in the city. I don't play recruiting games with people I like." },
    { if: "S.flags.marcus_deal==='declined' || S.flags.grace_condition==='marcus_no'", then: [{ c: 'marcus', t: "You said no to me once. I don't hold grudges. Grudges are bad for business." }] },
    { th: "Twelve thousand a month. From the man whose revenue Priya can't stop staring at." },
    { choice: [
      { t: "“Thank you. Let me keep it on the table until March.”", set: { c6_pp_offer: true },
        then: [{ c: 'marcus', t: "March. Fine. Don't make me wait past March. I'm patient with people, not with calendars." }] },
      { t: "“Thank you, but no.”", add: { confidence: 2 }, set: { c6_pp_offer: false },
        then: [{ c: 'marcus', t: "Your loss. Genuinely. I mean that kindly." }] }
    ], q: "Marcus's seat" },
    { go: 'c6_apps' }
  ],

  c6_backup: [
    { fade: "Late January|Your plan B" },
    { place: 'kopitiam' },
    { c: 'wendy', t: "(on the phone) Applications are in. Now the bit nobody does: plan B. Not because you'll need it. Because you'll sleep better." },
    { choice: [
      { t: "Ask Prof. Menon about summer research assistant work.", inc: 'c6p', set: { c6_backup: 'research' },
        then: [
          { place: 'menon_office' },
          { if: "S.flags.c5_midterm==='top' || S.flags.c5_ta || S.flags.c5_office || S.flags.c5_recovery", then: [{ c: 'menon', t: "Yes, if nothing better comes along. And I mean better for you, not shinier. Tell me by March." }], else: [{ c: 'menon', t: "Send me a one-page memo on a governance question of your choice. If it's honest, there's a place. Tell me by March." }, { add: { grades: 1 } }] }
        ] },
      { t: "Tell Noah you'd go in on the chilli business with him if nothing else comes through.", add: { 'noah.trust': 3 }, set: { c6_backup: 'noah' },
        then: [{ c: 'noah', e: 'surprised', t: "As a backup? I'll take it. I'll take being anyone's backup. Rosie, we have a plan B! I'm somebody's plan B!" }] },
      { t: "Ask Alex whether Hawkr will need someone this summer.", if: "S.rel.alex && S.rel.alex.friendship>=10", add: { 'alex.friendship': 2 }, set: { c6_backup: 'hawkr' },
        then: [{ c: 'alex', e: 'smile', t: "Always. A stipend if Bee's raise closes, equity and noodles if it doesn't. Either way, you'd have a desk and a kettle named 'Series A'." }] },
      { t: "No plan B. All your energy on the applications.", add: { confidence: 1, energy: 2 }, set: { c6_backup: 'none' },
        then: [{ c: 'wendy', t: "Bold. If March is quiet, my door is open. I'm not saying that because I think it will be. I'm saying it because I say it to everyone." }] }
    ], q: "Plan B" },
    { go: 'c6_cny' }
  ],

  c6_offers: [
    { fade: "March|Offer week" },
    { place: 'room' },
    { run: "var F=S.flags, base=(F.c6_hs||0) + (F.internship==='hold'?1:0) + (F.c5_midterm==='top'?1:0); ['sp','ib','ai','tech','hl'].forEach(function(k){ var s=(F['f6_'+k]||0) + base; if(k==='sp' && F.sp_later) s+=1; if(k==='hl' && F.grace_condition==='refused') s+=1; F['o6_'+k] = !!F['c6_a_'+k] && s>=4; }); F.c6_offers_n=['sp','ib','ai','tech','hl'].filter(function(k){ return F['o6_'+k]; }).length;" },
    { n: "Offer week. Your phone vibrates on the desk like it's trying to escape." },
    { if: "S.flags.o6_sp", then: [{ sms: 'daniel', t: "Congratulations! Strand & Pike would like you as a summer associate. S$8,500 a month. Meera said 'told you so' to nobody in particular." }] },
    { if: "S.flags.c6_a_sp && !S.flags.o6_sp", then: [{ sms: 'daniel', t: "Not this time, I'm afraid. Meera says your structure was good and your follow-ups thin. That's very fixable. Stay in touch." }] },
    { if: "S.flags.o6_ib", then: [{ sms: 'victor', t: "Offer attached. S$10,500 a month. Decision in a week. We still don't wait for people." }] },
    { if: "S.flags.c6_a_ib && !S.flags.o6_ib", then: [{ sms: 'victor', t: "No. Learn the cash flow statement in your sleep and come back for full-time." }] },
    { if: "S.flags.o6_ai", then: [{ sms: 'ines', t: "You're hired!!! S$7,000 a month and options. You still have to name something. We bought a second espresso machine." }] },
    { if: "S.flags.c6_a_ai && !S.flags.o6_ai", then: [{ sms: 'ines', t: "Not this time. I hired a logistics person. But I remember founder eyes. Always." }] },
    { if: "S.flags.o6_tech", then: [{ sms: 'hana', t: "Offer! Product intern, S$9,000 a month, start in June. The lift idea is now on two whiteboards." }] },
    { if: "S.flags.c6_a_tech && !S.flags.o6_tech", then: [{ sms: 'hana', t: "We went with someone with more product experience. I hope you keep thinking about the lifts. Someone should." }] },
    { if: "S.flags.o6_hl", then: [{ sms: 'grace', t: "Harbourline would like to offer you a place in the summer class. S$10,500 a month. Welcome. I mean that." }] },
    { if: "S.flags.c6_a_hl && !S.flags.o6_hl", then: [{ sms: 'grace', t: "Not this year. It was closer than you think. Come and see me about full-time." }] },
    { if: "S.flags.c6_offers_n===0", then: [
      { th: "Nothing. Not one. Everyone in the group chat is posting screenshots, and I'm posting a gif of a cat falling off a sofa." },
      { c: 'noah', e: 'smile', t: "Listen to a man who graduates in two months without a job. Offers are weather. Today it's raining. You have a plan B and a roommate with chilli. That's a lot more than nothing." },
      { add: { 'noah.trust': 2 } }
    ] },
    { if: "S.flags.c6_offers_n >= 1", then: [{ th: "Someone wants me. In writing. With a number." }, { add: { confidence: 3 } }] },
    { go: 'c6_decide' }
  ],

  c6_decide: [
    { n: "Time to decide what your summer actually is." },
    { if: "S.flags.c6_pp_offer && S.flags.c5_priya==='ally'", then: [{ th: "Pinnacle pays the most. Priya would never say 'don't'. She'd just look at me." }] },
    { choice: [
      { t: "Accept Strand & Pike.", if: "S.flags.o6_sp", add: { career: 4 }, set: { internship: 'sp', c6_job: 'sp' }, tag: "S$8,500/mo",
        then: [{ sms: 'daniel', t: "YES. Terrible coffee on day one. Non-negotiable." }, { memory: { id: 'c6_offer_sp', t: "Strand & Pike, second time lucky", d: "Meera said 'told you so'." } }] },
      { t: "Accept Crane Whitfield.", if: "S.flags.o6_ib", add: { career: 4, energy: -2 }, set: { internship: 'ib', c6_job: 'ib' }, tag: "S$10,500/mo",
        then: [{ sms: 'victor', t: "Good. Buy a second shirt. Then a third." }, { memory: { id: 'c6_offer_ib', t: "Crane Whitfield", d: "Victor said: buy a third shirt." } }] },
      { t: "Accept Lumen AI.", if: "S.flags.o6_ai", add: { career: 3, confidence: 2 }, set: { internship: 'ai', c6_job: 'ai' }, tag: "S$7,000/mo + options",
        then: [{ sms: 'ines', t: "Parfait. The new machine is called 'Due Diligence'. You'll understand why in week two." }, { memory: { id: 'c6_offer_ai', t: "Lumen AI", d: "Two espresso machines and a lot of bean bags." } }] },
      { t: "Accept Tessera.", if: "S.flags.o6_tech", add: { career: 3, energy: 3 }, set: { internship: 'tech', c6_job: 'tech' }, tag: "S$9,000/mo",
        then: [{ sms: 'hana', t: "Welcome! The free lunch is a dangerous lifestyle. You've been warned twice now." }, { memory: { id: 'c6_offer_tech', t: "Tessera", d: "The lift idea made it onto two whiteboards." } }] },
      { t: "Accept Harbourline Capital.", if: "S.flags.o6_hl", add: { career: 5 }, set: { internship: 'hl', c6_job: 'hl' }, tag: "S$10,500/mo",
        then: [{ sms: 'grace', t: "Wonderful. Our first conversation in June will be about why you said yes. Have a real answer." }, { memory: { id: 'c6_offer_hl', t: "Harbourline Capital", d: "The internship everyone wanted in week one." } }] },
      { t: "Accept Pinnacle Pay. S$12,000, and Marcus's 'seat'.", if: "S.flags.c6_pp_offer", add: { career: 2, confidence: -1 }, set: { internship: 'pp', c6_job: 'pp' }, tag: "S$12,000/mo",
        then: [{ sms: 'marcus', t: "Welcome to the family. I knew you were smart. Tasha will send the paperwork." }, { go: 'c6_pp' }] },
      { t: "Menon's research assistant role: S$2,200 a month, governance research.", if: "S.flags.c6_backup==='research' || S.stats.grades >= 55", add: { grades: 2 }, inc: 'c6p', set: { internship: 'research', c6_job: 'research' }, tag: "S$2,200/mo",
        then: [{ c: 'menon', t: "Good. Ten weeks of annual reports. Bring a highlighter, and your scepticism." }] },
      { t: "Go in full-time with Noah and Rosie: about S$1,800 a month as your share.", add: { 'noah.trust': 3 }, inc: 'c6p', set: { internship: 'noah', c6_job: 'noah' }, tag: "≈S$1,800/mo",
        then: [{ c: 'noah', e: 'laugh', t: "PARTNERS. Rosie! We have a partner! ...She says 'finally, someone who can count'." }] },
      { t: "Join Hawkr with Alex for the summer.", if: "S.flags.c6_backup==='hawkr' || (S.rel.alex && S.rel.alex.friendship>=12)", add: { 'alex.trust': 3 }, set: { internship: 'hawkr', c6_job: 'hawkr' }, tag: "Stipend if they raise",
        then: [{ c: 'alex', e: 'smile', t: "You absolute lunatic. Welcome. Bee's raise decides the stipend. Either way, there's a kettle." }] },
      { t: "No job this summer: rest, study, and search for full-time.", add: { energy: 6 }, set: { internship: 'none', c6_job: 'none' },
        then: [{ c: 'wendy', t: "A summer to search properly is a plan. I'll keep you at the top of the full-time list." }] }
    ], q: "Your summer" },
    { go: 'c6_thread' }
  ]
});
