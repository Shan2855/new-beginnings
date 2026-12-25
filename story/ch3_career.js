/* Chapter 3 — Part B: Monday (inspection, Menon, the career fair) and Tuesday coffee chats.
   Firm scores: f_sp (Strand & Pike, consulting), f_ib (Crane Whitfield, investment banking), f_ai (Lumen AI),
   f_tech (Tessera, global tech), f_hl (Harbourline), f_pp (Pinnacle Pay), f_hk (Hawkr, Alex's startup). */
STORY.scenes(3, {
  c3_monday: [
    { if: "S.flags.kitchen_deal && S.flags.inspection_help===true", then: [
      { fade: "Monday|Rosie's Kitchen · 7:00 a.m." },
      { place: 'kitchen' },
      { n: "Two hours, one borrowed ladder, a YouTube video in Tagalog and Rosie shouting instructions from a stool. At 8:51, the extractor finally stops sounding like a dying goose." },
      { n: "The inspector is a young woman with a clipboard and zero sense of humour. She checks everything twice. Then she pauses at the photo above the stove." },
      { c: 'rosie', t: "My husband. Thirty-one years, never fail inspection." },
      { n: "The inspector signs. 'Grade B. Good. Fix the drain cover.' Noah has to sit down on a sack of chillies." },
      { set: { kitchen_licence: true } }, { add: { 'noah.trust': 3 } }
    ] },
    { if: "S.flags.kitchen_deal && S.flags.inspection_help!==true", then: [
      { sms: 'noah', t: "inspection update: grade C. extractor 'concerning'. we passed. barely. rosie hit the inspector with a compliment and it worked." },
      { set: { kitchen_licence: 'barely' } }
    ] },
    { fade: "Monday|Strategy Core · 8:30 a.m." },
    { place: 'classroom' },
    { n: "Menon walks in holding a coffee and the expression of a man who has read every team submission and found most of them wanting." },
    { c: 'menon', t: "Career week. For the next five days, half of you will be in suits pretending you've always wanted to work in whatever industry is hiring." },
    { c: 'menon', t: "I'll give you one piece of advice, for free, which is more than the career fair will. Every firm in that hall is selling something. Find out what before you buy it." },
    { if: "S.flags.menon2==='star' || S.flags.menon_respect", then: [
      { c: 'menon', t: "{name}. A word after class." },
      { n: "After class, he hands you a card: an old colleague, now a partner at Strand & Pike. 'Daniel Ho works for her. Tell her I sent you. Don't make me regret it.'" },
      { set: { menon_card: true } }, { inc: 'f_sp' }
    ] },
    { if: "S.flags.menon2==='disaster' && !S.flags.menon_respect", then: [
      { c: 'menon', t: "And to those who struggled last Monday: the career fair is not a hiding place. I'll see you in office hours." },
      { th: "He's looking at me. He's definitely looking at me." }
    ] },
    { c: 'kenji', t: "(whispering) I've built a matrix of every firm at the fair by salary, hours and probability of happiness. Want a copy?" },
    { choice: [
      { t: "\"Kenji, yes. Obviously.\"", add: { career: 2 },
        then: [{ n: "The matrix is colour-coded. 'Probability of happiness' is highest for a column labelled 'NOT BANKING'. Kenji is applying to banking." }, { set: { kenji_matrix: true } }] },
      { t: "\"I'll trust my gut.\"", add: { confidence: 1 } }
    ] },
    { go: 'team_mtg' }
  ],

  c3_fair: [
    { fade: "Monday|Career fair · 1:00 p.m." },
    { place: 'fair' },
    { n: "The hall is a bazaar of logos, lanyards and free tote bags. Two hundred MBAs in suits that fit them a little too carefully. A string quartet plays near the bank booths. Someone is giving away branded power banks and a small stampede has formed." },
    { n: "Valentina is networking with everyone, including, briefly, a pillar. Kenji's cousin waves from the Harbourline booth like a hostage." },
    { th: "Three hours. Realistically, three proper conversations. Choose well." },
    { go: 'c3_booths' }
  ],

  c3_booths: [
    { if: "(S.flags.booth_n||0) >= 3", go: 'c3_fairend' },
    { choice: [
      { t: "Strand & Pike — strategy consulting.", if: "!S.flags.b_sp", set: { b_sp: true }, inc: 'booth_n', go: 'bo_sp', tag: "Consulting" },
      { t: "Crane Whitfield — investment banking.", if: "!S.flags.b_ib", set: { b_ib: true }, inc: 'booth_n', go: 'bo_ib', tag: "Banking" },
      { t: "Lumen AI — the hottest AI start-up in Asia.", if: "!S.flags.b_ai", set: { b_ai: true }, inc: 'booth_n', go: 'bo_ai', tag: "AI" },
      { t: "Tessera — global tech, product management.", if: "!S.flags.b_tech", set: { b_tech: true }, inc: 'booth_n', go: 'bo_tech', tag: "Tech" },
      { t: "Harbourline Capital — Grace Lee's booth.", if: "!S.flags.b_hl", set: { b_hl: true }, inc: 'booth_n', go: 'bo_hl', tag: "Harbourline" },
      { t: "Pinnacle Pay — the one with the gong.", if: "!S.flags.b_pp", set: { b_pp: true }, inc: 'booth_n', go: 'bo_pp' },
      { t: "Hawkr — a tiny food-tech start-up in the corner.", if: "!S.flags.b_hk", set: { b_hk: true }, inc: 'booth_n', go: 'bo_hk' }
    ], q: "Visit three booths" }
  ],

  bo_sp: [
    { n: "Strand & Pike's booth is the only one without merchandise. Just a table, two chairs, and Daniel Ho, looking exactly as tired as last week." },
    { if: "S.flags.strand_interest==='strong' || S.flags.menon_card", then: [{ c: 'daniel', t: "{name}! I was hoping you'd come. Sit. And if that's Menon's card in your hand, sit faster." }, { inc: 'f_sp' }], else: [{ c: 'daniel', t: "Hi. Want a live case? It's the only freebie we do. People hate it. People also get hired from it." }] },
    { c: 'daniel', t: "Quick one. A chain of 40 bubble-tea shops wants to double profits in two years. Where do you start?" },
    { choice: [
      { t: "\"Split it: grow revenue — more shops, higher prices, more cups — or cut costs. Then check which lever is cheapest.\"", add: { career: 2 }, inc: ['f_sp', 'f_sp'],
        then: [{ c: 'daniel', t: "Profit tree, out loud, under pressure. That's the job. Most people start with 'social media'." }] },
      { t: "\"Launch on social media. Viral flavours.\"",
        then: [{ c: 'daniel', t: "Ha. You'd be amazed how many partners say exactly that. Try structure first, then the clever flavour." }] },
      { t: "Ask him what he wishes he'd known before joining.", add: { 'confidence': 1 }, inc: 'f_sp',
        then: [{ c: 'daniel', t: "That I'd love it for three years and then want my weekends back. That's normal. Nobody says it at fairs." }] }
    ] },
    { c: 'daniel', t: "Summer associates are paid S$8,500 a month. Ten weeks. Travel. And you'll learn more in ten weeks than in a year anywhere else. Superday is Wednesday. I'll put your name down if you want it." },
    { set: { met_daniel: true } },
    { go: 'c3_booths' }
  ],

  bo_ib: [
    { n: "Crane Whitfield's booth has a marble-effect counter, a barista, and a managing director who looks like a watch advert: Victor Lim, crisp, smiling, timing you." },
    { c: 'victor', t: "Banking. Long hours, real money, real deals. I'll be honest: most MBAs who come to this booth can't do the maths. Can you?" },
    { c: 'victor', t: "A company earns S$50 million a year. Similar companies sell for 12 times earnings. What's it worth — and what would you pay for it?" },
    { choice: [
      { t: "\"Around S$600 million. I'd pay less — 10 or 11 times — and leave room for the buyer to make money.\"", add: { career: 3, grades: 1 }, inc: ['f_ib', 'f_ib'],
        then: [{ c: 'victor', t: "Six hundred, and you negotiated before I asked. Good instinct. Come to superday." }] },
      { t: "\"S$62 million. Fifty plus twelve.\"",
        then: [{ c: 'victor', t: "That's addition, not a multiple. Don't worry, you're the third person today. Come back when you've had more coffee." }, { add: { confidence: -2 } }] },
      { t: "\"Depends on growth and debt.\"", add: { grades: 1 }, inc: 'f_ib',
        then: [{ c: 'victor', t: "True and useless at a booth. Give me a number, then the caveat. Still — you're thinking." }] }
    ] },
    { c: 'victor', t: "Summer associates: S$10,500 a month, plus a S$3,000 signing bonus. You'll work ninety-hour weeks. You'll also be able to afford the taxi home at 4 a.m." },
    { if: "S.flags.kenji_matrix", then: [{ th: "Kenji's matrix: 'probability of happiness: low'. 'Probability of buying a nice watch: very high'." }] },
    { set: { met_victor: true } },
    { go: 'c3_booths' }
  ],

  bo_ai: [
    { n: "Lumen AI's booth is a black cube with a screen showing a model that writes contracts in eight languages. A crowd five deep. At the centre: Inès Moreau, co-founder, French, thirty-four, sneakers, an energy like a power plant." },
    { c: 'ines', t: "Everyone asks me if AI will replace them. Boring question. Ask me a better one." },
    { choice: [
      { t: "\"Who pays you, and why do they keep paying?\"", add: { career: 2 }, inc: ['f_ai', 'f_ai'],
        then: [{ c: 'ines', t: "Banks. Because we cut contract review from six weeks to six hours, and their lawyers hate us and their CFOs love us. Finally, a business question." }] },
      { t: "\"What's the thing your product is worst at?\"", req: { confidence: 52 }, inc: ['f_ai', 'f_ai'], add: { confidence: 1 },
        then: [{ c: 'ines', t: "Ha! Southeast Asian contract law. Seven countries, seven traditions. Which is why I need someone who isn't an engineer to sell it to people who aren't engineers." }] },
      { t: "\"Will AI replace MBAs?\"",
        then: [{ c: 'ines', t: "It will replace the ones who ask that question. Kidding. Partly." }] }
    ] },
    { c: 'ines', t: "Strategy intern, ten weeks. S$7,000 a month and stock options. Options might be worth nothing. They might buy you a flat. That's the deal with us." },
    { if: "S.flags.founder_dream", then: [{ c: 'ines', t: "You have founder eyes. I can always tell. It's a curse. Come to the superday." }, { inc: 'f_ai' }] },
    { set: { met_ines: true } },
    { go: 'c3_booths' }
  ],

  bo_tech: [
    { n: "Tessera's booth looks like a café designed by a committee of very happy people. Free kombucha. Bean bags. Hana Park, a product director who used to be a consultant, is running a design exercise on a whiteboard." },
    { c: 'hana', t: "Product question. Our ride-hailing app's cancellations went up 20% last month in Jakarta. You're the PM. First thing you do?" },
    { choice: [
      { t: "\"Look at who's cancelling — drivers or riders — and when. Then talk to five of them.\"", add: { career: 2 }, inc: ['f_tech', 'f_tech'],
        then: [{ c: 'hana', t: "Data, then humans. Good PMs do both. Most MBAs only do the slide." }] },
      { t: "\"Give riders a discount for not cancelling.\"", inc: 'f_tech',
        then: [{ c: 'hana', t: "Maybe! But you'd be paying people before you know why they leave. Diagnose first." }] },
      { t: "\"Rebuild the cancellation flow.\"",
        then: [{ c: 'hana', t: "Engineers will love you and hate you. Why rebuild something before you know it's broken?" }] }
    ] },
    { c: 'hana', t: "Product intern: S$9,000 a month, a S$2,000 relocation bonus, free lunch, a gym, and a desk with a view. The trade-off: big company, slower decisions." },
    { if: "S.flags.prep_sharp || (S.flags.wk_iprep||0) >= 1", then: [{ th: "Practised exactly this kind of question with Noah's café. Paid off." }, { inc: 'f_tech' }] },
    { set: { met_hana: true } },
    { go: 'c3_booths' }
  ],

  bo_hl: [
    { n: "The Harbourline booth is navy and silver and very quiet, the way serious money tends to be. Grace Lee is at the centre, a glass of red wine in hand that she never seems to drink, holding three conversations at once." },
    { c: 'grace', t: "{name}. I remember your answer about Pinnacle." },
    { if: "S.flags.grace_pinnacle_answer==='honest'", then: [{ c: 'grace', t: "Honest answers are rare at this booth. They're also inconvenient. I haven't decided which matters more yet." }] },
    { if: "S.flags.grace_pinnacle_answer==='diplomatic'", then: [{ c: 'grace', t: "Diplomatic. Arjun called it 'promising'. From him, that's a standing ovation." }, { inc: 'f_hl' }] },
    { if: "S.flags.insight_week==='yes'", then: [{ c: 'grace', t: "The insight week list is being finalised. You're on the long side of the short list. Keep it that way." }, { inc: 'f_hl' }] },
    { choice: [
      { t: "Ask her how she got to where she is.", add: { career: 2 }, inc: 'f_hl',
        then: [{ c: 'grace', t: "I was the only woman in my analyst class. I learned to be the most prepared person in every room. Then, eventually, I learned that preparation isn't the same as courage." }, { c: 'grace', t: "That second lesson took fifteen years. Learn it faster than I did." }] },
      { t: "Pitch yourself: thirty seconds, no notes.", req: { confidence: 55 }, add: { career: 2 }, inc: ['f_hl', 'f_hl'],
        then: [{ c: 'grace', t: "Twenty-six seconds. I timed you. Good. Most people need a minute and still say nothing." }] },
      { t: "Mention Kenji's cousin, who looks terrified.", add: { 'confidence': 1 },
        then: [{ c: 'grace', t: "Mr. Sato's cousin is doing very well. He is terrified because I am standing next to him. That is also doing very well." }] }
    ] },
    { go: 'c3_booths' }
  ],

  bo_pp: [
    { n: "Pinnacle Pay's booth is three times bigger than anyone else's. Neon logo. A DJ. A gong you hit if you 'commit to the future'. Marcus is there in person, which no other founder is." },
    { c: 'marcus', t: "{name}! Everyone — this one opened Menon's case on us. Brave. Brilliant. Hit the gong!" },
    { n: "Two hundred heads turn. From the far side of the hall, Sophia watches you standing next to Marcus Wee under a neon sign." },
    { choice: [
      { t: "Hit the gong. Why not.", add: { career: 1, 'sophia.trust': -3 }, inc: ['f_pp', 'f_pp'], set: { hit_gong: true },
        then: [{ n: "BONGGG. Applause. A photographer. By evening, the photo is on Pinnacle's LinkedIn with the caption 'The future is joining us'." }, { th: "I did not join anything. The internet disagrees." }] },
      { t: "Smile, shake his hand, and step away from the neon.", add: { confidence: 1 }, inc: 'f_pp',
        then: [{ c: 'marcus', t: "Shy. I like shy. Shy people keep secrets." }] },
      { t: "Ask him, loudly, about related-party revenue.", req: { flag: 'said_footnote11', why: 'Needs: footnote eleven' }, add: { confidence: 3, 'sophia.trust': 3 }, set: { gong_confront: true }, tag: "Bold",
        then: [{ n: "The DJ, sensing danger, turns the music up. Marcus laughs, too loudly, and says 'Ask me at breakfast.' Thirty people heard. Two of them are journalists' cousins. Everybody is someone's cousin here." }] }
    ] },
    { c: 'marcus', t: "Interns at Pinnacle get S$12,000 a month. The best in the city. Ask anyone." },
    { go: 'c3_booths' }
  ],

  bo_hk: [
    { n: "In the corner by the fire exit: a folding table, a hand-drawn sign — HAWKR: ORDER FROM ANY HAWKER, AT ANY HOUR — and two founders in matching T-shirts. One is Bee, ex-logistics. The other is Dev, ex-engineer. They have been ignored all day." },
    { if: "S.flags.startup_lead || S.flags.alex_team==='you'", then: [{ n: "And Alex, leaning on the table like he works there. Which, it turns out, he half does." }, { c: 'alex', e: 'smile', t: "Meet the future of laksa. I've been doing their pricing on weekends. Don't tell Sophia. Don't tell anyone." }, { set: { alex_hawkr: true } }] },
    { n: "Their pitch is chaotic and brilliant. 900 hawker stalls signed. Revenue: almost nothing. Runway: four months." },
    { choice: [
      { t: "Ask about unit economics: what do they earn per order?", add: { career: 2 }, inc: ['f_hk', 'f_hk'],
        then: [{ n: "Forty cents an order. They need 2 million orders a month to survive. They know it. You can see that they know it." }] },
      { t: "Offer to help with their investor deck, for free.", add: { 'alex.trust': 2 }, inc: ['f_hk', 'f_hk'], set: { hawkr_help: true },
        then: [{ n: "Bee nearly cries. Dev shakes your hand for an uncomfortably long time." }] },
      { t: "Wish them luck. Polite exit.", add: { energy: 2 } }
    ] },
    { n: "'We can't pay,' says Bee, 'but we can give 1% of the company to the right intern.'" },
    { go: 'c3_booths' }
  ],

  c3_fairend: [
    { n: "5 p.m. The quartet packs up. The tote bags are gone. Your feet hate you and your LinkedIn has seventeen new connection requests, one of them from the string quartet." },
    { if: "S.flags.alex_team==='sophia' && S.flags.b_pp", then: [{ sms: 'sophia', t: "Nice gong photo. I didn't know you'd already picked a side." }] },
    { if: "S.flags.b_pp && !S.flags.hit_gong", then: [{ sms: 'sophia', t: "Saw you with Marcus. Saw you step away. Noted." }] },
    { go: 'c3_tuesday' }
  ],

  c3_tuesday: [
    { fade: "Tuesday|Coffee chats" },
    { place: 'cafe' },
    { n: "Tuesday is for coffee chats: thirty minutes with someone who's where you want to be. You can fit in two before evening." },
    { go: 'c3_chats' }
  ],

  c3_chats: [
    { if: "(S.flags.chat_n||0) >= 2", go: 'c3_gamenight' },
    { choice: [
      { t: "Priya — \"Ready to talk. Not on campus.\"", if: "!S.flags.ch_priya && (S.flags.met_priya || S.flags.priya_ally || S.flags.priya_hint)", set: { ch_priya: true }, inc: 'chat_n', go: 'chat_priya' },
      { t: "Alumni drinks at Lau Pa Sat: senior bankers and tech executives.", if: "!S.flags.ch_alumni", set: { ch_alumni: true }, inc: 'chat_n', go: 'chat_alumni' },
      { t: "Noah's ex-manager, for Noah.", if: "!S.flags.ch_noah", set: { ch_noah: true }, inc: 'chat_n', go: 'chat_noah' },
      { t: "Arjun Rao, Harbourline VP: the salary reality check.", if: "!S.flags.ch_arjun && (S.flags.harbourline_interview || S.flags.b_hl)", set: { ch_arjun: true }, inc: 'chat_n', go: 'chat_arjun' },
      { t: "Inès Moreau has a free half-hour. In a lift.", if: "!S.flags.ch_ines && S.flags.met_ines", set: { ch_ines: true }, inc: 'chat_n', go: 'chat_ines' }
    ], q: "Two coffee chats" }
  ],

  chat_priya: [
    { place: 'prata' },
    { n: "Priya picks a prata shop in Jalan Besar where nobody from school would ever go. She orders for both of you, then puts her phone face-down and slides yours face-down too." },
    { c: 'priya', t: "Pinnacle Pay books revenue from a company in Vietnam. On paper it's a customer. In reality, its directors are Marcus's cousin and his former driver." },
    { c: 'priya', t: "Harbourline knew. I wrote a memo during my internship. The memo disappeared and so did my return offer. I have no proof. I just have the memory of writing it." },
    { if: "S.flags.marcus_deal==='named'", then: [
      { c: 'priya', e: 'sad', t: "And on Saturday, Marcus called me. By name. He's never called me before. Someone gave him my name." },
      { n: "She looks at you for a long second. You don't say anything. You don't have to; your face does it for you." },
      { c: 'priya', t: "...I see. Okay. Thank you for the prata." },
      { set: { priya_burned: true } }
    ], else: [
      { choice: [
        { t: "Tell her about the recording.", if: "S.flags.marcus_recording", add: { confidence: 2 }, set: { priya_secret: 'recording' },
          then: [{ c: 'priya', t: "You... recorded him?" }, { c: 'priya', t: "Okay. Don't send it to anyone. Don't put it in the cloud. Don't be a hero yet. Heroes in this city end up teaching in Perth." }] },
        { t: "\"Why are you telling me this?\"", add: { career: 1 }, set: { priya_secret: true },
          then: [{ c: 'priya', t: "Because you said footnote eleven out loud. Because nobody else will. And because I want someone to know, in case I'm wrong to stay quiet." }] },
        { t: "\"Maybe some things are better left alone.\"", set: { priya_secret: 'shelved' },
          then: [{ c: 'priya', t: "Maybe. That's what I told myself for a year. It hasn't helped my sleep." }] }
      ] }
    ] },
    { go: 'c3_chats' }
  ],

  chat_alumni: [
    { place: 'satay' },
    { n: "Alumni drinks: forty people at long tables under the Lau Pa Sat clock tower. Senior bankers, tech VPs, two founders who sold companies, and one man who keeps saying 'back when I was at the Firm—' before everyone shouts 'WE KNOW, PAUL.'" },
    { n: "Victor Lim from Crane Whitfield is here. So is Hana Park from Tessera. They are arguing, cheerfully, about which industry ruins your life more." },
    { c: 'victor', t: "Banking ruins your sleep. Tech ruins your attention span. Consulting ruins your weekends. Choose your ruin." },
    { c: 'hana', t: "He's been saying that line since 2019. He thinks it's charming." },
    { choice: [
      { t: "Ask both of them what they'd do differently at your age.", add: { career: 2, confidence: 1 }, inc: ['f_ib', 'f_tech'],
        then: [
          { c: 'hana', t: "Take the job that scares me a little. Not the one that impresses my parents." },
          { c: 'victor', t: "Save forty percent of my first bonus. I bought a car instead. I sold the car in a year. I still miss the forty percent." }
        ] },
      { t: "Buy a round of satay for the table.", cost: { money: 60 }, add: { confidence: 2 }, inc: ['f_ib', 'f_tech'],
        then: [{ n: "Sixty sticks arrive. The table cheers. Paul from the Firm tells you you're 'going places'. Victor writes your name on a napkin and puts it in his breast pocket." }] },
      { t: "Make friends with the founders who sold their companies.", add: { career: 2 }, set: { founder_contacts: true },
        then: [{ n: "One of them sold a logistics company for S$80 million and now mostly surfs. She gives you her number: 'If you ever start something, call me first. Not a bank.'" }] }
    ] },
    { if: "S.flags.dragon_boat", then: [{ n: "Someone notices your dragon-boat T-shirt. It turns out half the senior table paddled. You are suddenly very interesting." }, { inc: 'f_ib' }] },
    { go: 'c3_chats' }
  ],

  chat_noah: [
    { place: 'office' },
    { n: "Noah asked you, very casually, to 'grab a coffee' with his old manager at an engineering firm in Changi Business Park. It took him four drafts to ask." },
    { n: "The manager, Mr. Goh, is kind and tired and visibly relieved that someone asked." },
    { n: "'Noah was the best intern we had,' he says. 'The partner wanted to hire him. Then HR told us we had to cut one headcount. He was the newest. It wasn't about him. I should have told him myself.'" },
    { choice: [
      { t: "Tell Noah everything, tonight.", add: { 'noah.trust': 5 }, set: { noah_truth: 'told' },
        then: [{ n: "Noah listens without speaking, then goes very quiet, then laughs, then cries a little into a jar of chilli." }, { c: 'noah', e: 'sad', t: "A year. I've spent a year thinking I wasn't good enough. It was a spreadsheet." }, { c: 'noah', e: 'smile', t: "...You know what? Good. That means the chilli isn't a consolation prize. It's the plan." }] },
      { t: "Tell him gently: \"It wasn't about you.\" Leave out the details.", add: { 'noah.trust': 2, 'noah.friendship': 2 }, set: { noah_truth: 'gentle' } },
      { t: "Protect him. Say the manager didn't remember much.", set: { noah_truth: 'hidden' },
        then: [{ th: "He doesn't need another reason to doubt himself this week. Or that's what I'm telling myself." }] }
    ] },
    { go: 'c3_chats' }
  ],

  chat_arjun: [
    { place: 'boardroom' },
    { n: "Arjun gives you exactly twenty-two minutes in a glass room. He doesn't drink the coffee. He doesn't smile. Then, at minute four, he does, briefly, and you realise he's been testing whether you'd fill the silence." },
    { c: 'arjun', t: "Interns here: S$11,000 a month. Analysts: S$180,000 a year, plus bonus. Here's what nobody tells you: by year three you'll have a flat, a car and no friends outside this building." },
    { c: 'arjun', t: "It's a lifestyle you get used to very quickly. Getting un-used to it is harder." },
    { choice: [
      { t: "\"Why do you stay?\"", add: { career: 1, confidence: 1 }, inc: 'f_hl',
        then: [{ c: 'arjun', t: "Because I'm very good at it, and nobody pays you to be very good at being happy." }, { n: "He says it as a joke. It isn't, quite." }] },
      { t: "\"What do you really think of Pinnacle?\"", req: { flag: 'said_footnote11', why: 'Needs: footnote eleven' }, set: { arjun_hint: true },
        then: [{ c: 'arjun', t: "I think the number is too good. I think senior people like the number. I think you should never repeat this sentence." }] },
      { t: "\"What makes someone stand out on your insight week?\"", add: { career: 2 }, inc: 'f_hl',
        then: [{ c: 'arjun', t: "They ask the question everyone's thinking and nobody says. Then they shut up and listen to the answer." }] }
    ] },
    { go: 'c3_chats' }
  ],

  chat_ines: [
    { place: 'tower' },
    { n: "Inès's 'free half-hour' is a lift ride to the 52nd floor and a walk to her car. She talks the entire time and expects you to keep up." },
    { c: 'ines', t: "In five years, every bank in Asia will use something like us. The question is whether we're the ones they use, or the cheaper copy. So: how do we win?" },
    { choice: [
      { t: "\"Own the hardest market first — Southeast Asian law — so the copies can't follow.\"", add: { career: 3 }, inc: ['f_ai', 'f_ai'],
        then: [{ c: 'ines', t: "Yes! Moats made of pain. I'm stealing that. I'll credit you. Probably." }] },
      { t: "\"Be cheaper than the copies.\"", inc: 'f_ai',
        then: [{ c: 'ines', t: "Racing to the bottom with more money than everyone else. It works until it doesn't. Try again in the car park." }] }
    ] },
    { c: 'ines', t: "I'll be honest: you'd be my first MBA hire. Either you shape the company, or you learn very fast why MBAs annoy engineers. Either way, interesting." },
    { go: 'c3_chats' }
  ]
});
