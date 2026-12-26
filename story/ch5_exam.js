/* Chapter 5 — Part B: Priya's filing, Marcus's gathering, Tuesday's study group (where the misunderstanding starts),
   the night before, the midterm itself (four reasoning questions, scored by flags m5/m5_lost) and the walk out. */
STORY.scenes(5, {
  c5_priya: [
    { fade: "Monday|Bugis kopitiam · 4:30 p.m." },
    { place: 'kopitiam' },
    { if: "S.flags.c4_evidence==='distance'", then: [
      { n: "Last week you told Priya you were stepping away from all this. So it's a surprise when she slides into the seat across from you, holding two kopi peng." },
      { c: 'priya', t: "I'm not here to recruit you. I just think you'd rather hear something from me than a worse version from the group chat." }
    ], else: [
      { n: "Priya is already at the corner table: two kopi peng sweating in front of her, and a printout folded into quarters so nobody can read it." }
    ] },
    { if: "S.flags.priya_burned && !S.flags.c5_priya_apology", then: [{ c: 'priya', t: "I'll be honest. After what happened with Marcus, part of me didn't want to message you. Another part thinks people deserve a second conversation." }] },
    { c: 'priya', t: "Pinnacle Pay filed its annual accounts last week. Public. Anyone can download them. Revenue up forty-one percent. Cash collected from customers up six." },
    { c: 'priya', t: "That proves nothing on its own. Fast-growing companies get paid late all the time. But it's the same shape as last year. And last year, nobody wanted to hear it." },
    { if: "S.flags.c4_case==='strong'", then: [{ th: "Revenue up twenty, cash up two: Menon's cold call. It's the same bridge. Receivables, recognition, who the customers actually are." }] },
    { if: "S.flags.c4_menon==='people'", then: [{ th: "I told Menon the people who raise concerns deserve protection. Here's one of them, buying me kopi." }] },
    { choice: [
      { t: "“Show me how you read a filing. Facts in one column, assumptions in another.”", add: { grades: 2, career: 1 }, set: { c5_priya: 'ally', c5_priya_how: 'method' },
        then: [
          { n: "She unfolds the printout. Two columns in neat pencil. FACT: receivables tripled in two years. FACT: three of the top customers were registered in the same year as each other. ASSUMPTION: nothing about who owns them. Yet." },
          { c: 'priya', t: "Company filings in Singapore list directors. Anyone can pay a few dollars and look. I haven't, because if I'm the one who looks, it's 'Priya again'. That's the part that makes me tired." }
        ] },
      { t: "“I believe you're asking a fair question. What would actually help?”", add: { confidence: 1 }, set: { c5_priya: 'ally', c5_priya_how: 'support' },
        then: [{ c: 'priya', t: "Nothing dramatic. Don't repeat the rumour version. And if someone calls me difficult in front of you, say I asked a question. That's all I did." }] },
      { t: "Apologise properly for giving Marcus her name.", if: "S.flags.priya_burned", add: { confidence: 2 }, set: { c5_priya: 'ally', c5_priya_how: 'apology', c5_priya_apology: true },
        then: [
          { me: "I gave him your name because it was easy and I was scared of losing an offer. That's not an excuse. I'm sorry.", e: 'sad' },
          { n: "She looks at you for a long moment, then pushes the second kopi across the table." },
          { c: 'priya', t: "Thank you. Most people explain. You just apologised. That's rarer than you'd think." }
        ] },
      { t: "“I'm sorry. I can't take this on during midterms.”", add: { energy: 2 }, set: { c5_priya: 'distant' },
        then: [{ c: 'priya', t: "Fair. Honestly. If you change your mind, the filings will still be there. That's the nice thing about public records. They wait." }] }
    ], q: "Priya's filing" },
    { if: "S.flags.marcus_recording", then: [
      { c: 'priya', t: "And the recording. From the breakfast. Do you still have it?" },
      { choice: [
        { t: "“It's backed up, private, and I haven't shared it with anyone.”", add: { confidence: 1 }, set: { c5_recording: 'kept' },
          then: [{ c: 'priya', t: "Good. Keep it that way. A recording of a man being smug at breakfast isn't proof of anything in the accounts. The filings are what matter. If it's ever needed, it goes to a proper channel, not a group chat." }] },
        { t: "“I'm going to delete it. I don't want it hanging over me.”", set: { c5_recording: 'deleted' },
          then: [{ c: 'priya', t: "Your call, and a reasonable one. Write down the date and what he said, from memory, and keep the note. Then you can sleep." }] },
        { t: "“Should I post it? People deserve to hear him.”", add: { confidence: -1 }, set: { c5_recording: 'kept' },
          then: [{ c: 'priya', t: "No. Please. Posting it makes you the story and him the victim. And it proves nothing about revenue. Promise me." }, { me: "...I promise.", e: 'neutral' }] }
      ], q: "The recording" }
    ], else: [
      { n: "At the next table, two first-years are talking loudly about 'that second-year who got blacklisted for being difficult'. Priya's jaw tightens. She keeps looking at her kopi." },
      { choice: [
        { t: "Turn around: “She asked a question about revenue. That's literally the job.”", req: { confidence: 45 }, add: { confidence: 2 }, set: { c5_defended: true },
          then: [{ n: "The first-years go red and suddenly remember a class. Priya doesn't say anything. But when she leaves, she squeezes your shoulder once." }, { if: "S.flags.c5_priya==='distant'", then: [{ th: "I said I couldn't help. Then I helped anyway. Maybe that's how it starts." }] }] },
        { t: "Ask Priya quietly if she'd like to move tables.", set: { c5_defended: 'quiet' },
          then: [{ c: 'priya', t: "No. I'm not moving for them. But thank you for asking instead of pretending you didn't hear." }] },
        { t: "Say nothing. It isn't your fight.", set: { c5_defended: false },
          then: [{ n: "The first-years laugh about something else. Priya finishes her kopi in three long swallows and says she has to go." }] }
      ], q: "Overheard" }
    ] },
    { if: "S.flags.internship==='pp'", then: [
      { c: 'priya', t: "One more thing. You accepted their internship. I'm not telling you to quit. I'm telling you to read every page they ask you to sign. Every page." },
      { set: { c5_pp_warned: true } }
    ] },
    { if: "S.flags.c4_marcus_event==='yes' || S.flags.c4_marcus_event==='open' || S.flags.internship==='pp'", go: 'c5_marcus' },
    { go: 'c5_group' }
  ],

  c5_marcus: [
    { place: 'mrt' },
    { sms: 'marcus', t: "Small alumni gathering tonight, 7 p.m., Tanglin. Two fund partners, three founders, very good satay. Your name's on the list. Midterms are temporary. Networks are forever." },
    { if: "S.flags.c4_marcus_event==='open'", then: [{ th: "He did open it to everyone through the career office. Wendy's newsletter has the sign-up link. Credit where it's due." }] },
    { if: "S.flags.internship==='pp'", then: [{ th: "My future boss. Saying no costs more when he signs the offer letter." }] },
    { choice: [
      { t: "Go for one hour, then leave.", add: { career: 2, energy: -5 }, set: { c5_marcus_event: 'went' }, go: 'c5_marcus_party' },
      { t: "Decline: “Exam week. Another time.”", add: { energy: 2 }, set: { c5_marcus_event: 'declined' },
        then: [{ sms: 'marcus', t: "Discipline. I respect it. I'll remember you said 'another time'." }, { th: "That was either a compliment or a note in a file. With Marcus, it's usually both." }] }
    ], q: "Marcus's gathering" },
    { go: 'c5_group' }
  ],

  c5_marcus_party: [
    { place: 'club' },
    { n: "Tanglin again. Ceiling fans, white tablecloths, a man explaining crypto to another man who owns a port. The satay genuinely is very good. That's the problem with Marcus: the satay is always very good." },
    { c: 'marcus', t: "There you are. Try the chicken, not the mutton. Trust me." },
    { c: 'marcus', t: "So. I hear you've been having kopi with Priya. Lovely person. Very... thorough." },
    { choice: [
      { t: "“We're classmates. We talk about lots of things.”", add: { confidence: 1 }, set: { c5_marcus_q: 'deflect' },
        then: [{ c: 'marcus', t: "Of course you do. Of course." }, { n: "He smiles and changes the subject so smoothly you don't notice it happened until you're on the MRT." }] },
      { t: "“She says your receivables are growing much faster than your cash. Are they?”", req: { confidence: 50 }, add: { confidence: 2 }, set: { c5_marcus_q: 'asked' }, tag: "Direct",
        then: [
          { c: 'marcus', t: "They are. We give small businesses ninety-day payment terms. That's how you win a market. Every great company looks scary on paper for a while." },
          { c: 'marcus', t: "I like that you asked me instead of whispering about it. Most people whisper." },
          { th: "A good answer. Maybe even a true one. It just doesn't explain who the customers are." }
        ] },
      { t: "Ask him how he started the company instead.", add: { career: 1 }, set: { c5_marcus_q: 'charm' },
        then: [{ n: "For twenty minutes he tells you about sleeping in his car, his mother's provision shop, the first investor who laughed at him. He's funny. He's generous. You find yourself liking him, which is the unsettling part." }] }
    ], q: "Marcus asks a question" },
    { n: "At 8:05 you leave. Marcus waves from across the room, already talking to someone else, already somewhere else." },
    { go: 'c5_group' }
  ],

  c5_group: [
    { fade: "Tuesday|Maya's flat · 3:00 p.m." },
    { place: 'gamenight' },
    { n: "Group revision at Maya's. Maya has sorted the snacks by colour. Sophia has brought her own chair. Alex has brought a speaker and been told to put it away. Lena and Kenji share the sofa with three highlighters each." },
    { n: "And Valentina has arrived with a ring light 'for the cohort vlog', which nobody asked for and everybody secretly wants to be in." },
    { c: 'maya', e: 'smile', t: "Rules. Phones in the bowl. Forty minutes on, ten off. Anyone who says 'it depends' without saying on what does the dishes." },
    { if: "S.flags.relationship==='dating' && S.flags.date_with && S.flags.date_with!==S.flags.c5_rift", then: [{ n: "Across the table, your partner bumps your foot once under the table, then pretends to be very interested in a regression output. You are both terrible at pretending." }] },
    { choice: [
      { t: "Teach the statistics section out loud, with examples.", add: { grades: 2, energy: -2, career: 1 }, set: { c5_group_role: 'teach', c5_drill_stats: true },
        then: [{ c: 'lena', t: "Wait. So the cohort table is just... following each class of customers over time? Like following patients after discharge? Okay. That I understand." }] },
      { t: "Run a flashcard quiz and keep score.", add: { grades: 1, 'maya.friendship': 1, 'alex.friendship': 1 }, set: { c5_group_role: 'quiz' },
        then: [{ n: "It gets competitive within four minutes. Sophia wins. Kenji demands a recount. Alex answers every question with 'synergies' and is somehow right twice." }] },
      { t: "Keep morale up: snacks, stretching breaks, terrible puns.", add: { energy: 2, confidence: 1, 'maya.friendship': 2 }, set: { c5_group_role: 'morale' },
        then: [{ c: 'maya', e: 'laugh', t: "If you make one more 'standard deviation' joke I'm putting you in the bowl with the phones." }] }
    ], q: "Your role in the group" },
    { if: "S.flags.c5_rift==='maya'", then: [
      { n: "Valentina swings the ring light towards you. 'Quick! Tell the cohort about Maya's legendary study group!'" },
      { choice: [
        { t: "Joke: “Maya runs this like a wedding planner. Seating charts, colour codes, emotional blackmail.”", set: { c5_seed_own: true },
          then: [{ n: "Everyone laughs, Maya included, throwing a cushion at you. In the room, it's affectionate. You don't think about it again." }] },
        { t: "Sincere: “She's relentless. Honestly, she's the only reason half of us will pass.”", set: { c5_seed_own: false },
          then: [{ c: 'maya', e: 'shy', t: "Stop. Stop it. Okay, continue." }] },
        { t: "“No cameras, Val. We're studying.”", set: { c5_seed_own: false },
          then: [{ n: "Valentina pouts and films the snacks instead. Behind her, Alex does a Maya impression with a ladle. You laugh. You can't help it. The camera is still running." }] }
      ], q: "On camera" }
    ] },
    { if: "S.flags.c5_rift==='alex'", then: [
      { n: "During a break, Sophia joins you at the window, out of everyone's earshot. 'How's Hawkr doing? Really. Alex only ever says it's great.'" },
      { choice: [
        { t: "“Honestly? Tight. A few months of cash, maybe. Don't repeat that.”", set: { c5_seed_own: true },
          then: [{ c: 'sophia', e: 'neutral', t: "Of course not. ...Thank you for telling me. I worry about him. Don't tell him that either." }] },
        { t: "“They've got a demo Thursday. Ask Alex.”", set: { c5_seed_own: false },
          then: [{ c: 'sophia', e: 'smirk', t: "That's a very careful answer. Careful answers usually mean bad news." }, { th: "I didn't say anything. But my face might have." }] },
        { t: "Turn it round: ask how her own recruiting is going.", set: { c5_seed_own: false },
          then: [{ c: 'sophia', e: 'neutral', t: "Smooth. Fine. I'll find out myself. I always do." }] }
      ], q: "Sophia's question" }
    ] },
    { if: "S.flags.c5_rift==='sophia'", then: [
      { n: "Kenji leans over. 'Could I look at the formula sheet? Or Sophia's revision summary? Just to check mine. For feedback. I'm very respectful of intellectual property.'" },
      { if: "S.flags.c5_promise==='sophia' && !S.flags.c5_kept", then: [{ th: "The formula sheet. I still haven't written my half. Sophia's half is sitting in my inbox, perfect, waiting for mine." }] },
      { choice: [
        { t: "Send it to him. It's only for feedback.", set: { c5_seed_own: true },
          then: [{ c: 'kenji', t: "Thank you. I will treat it like a museum piece. Look, but don't touch." }] },
        { t: "“Let me ask Sophia first.”", set: { c5_seed_own: false },
          then: [{ n: "You text Sophia. No reply. You go to refill your water. When you come back, your laptop is open where you left it, and Kenji is looking very innocent." }] },
        { t: "“Make your own, Kenji. That's how you learn it.”", set: { c5_seed_own: false },
          then: [{ c: 'kenji', t: "Harsh. Fair. Harsh." }, { n: "Your laptop stays open on the table while you make tea. Kenji is a fast photographer." }] }
      ], q: "Kenji's request" }
    ] },
    { if: "S.flags.c5_rift==='noah'", then: [
      { n: "Your phone buzzes in the bowl. Aunty Rosie. She never calls you. You fish it out." },
      { c: 'rosie', t: "Noah's mother called me from Penang. Asking whether the chilli is real business or just hobby. Noah won't say. You tell me. Is it serious?" },
      { choice: [
        { t: "“Honestly, Aunty? It's a side project until he finds a proper job.”", set: { c5_seed_own: true },
          then: [{ c: 'rosie', t: "Hmm. Okay. Side project. I tell her." }] },
        { t: "“It's real. But what happens next is his decision to share.”", set: { c5_seed_own: false },
          then: [{ c: 'rosie', t: "His decision. So he hasn't decided. Okay. I understand." }, { th: "That's not quite what I said." }] },
        { t: "“You should really ask Noah, Aunty.”", set: { c5_seed_own: false },
          then: [{ c: 'rosie', t: "I ask him, he talks about margins. I ask you, you talk about asking him. Young people!" }] }
      ], q: "Rosie's question" }
    ] },
    { n: "Around seven, the group hits the wall. Kenji is explaining standard errors to a cushion. Lena is asleep sitting up, highlighter still uncapped in her hand. Alex has quietly put the speaker back on." },
    { c: 'alex', e: 'smirk', t: "Okay, emergency morale intervention. Everybody say one thing you're sure you'll get right on Wednesday." },
    { c: 'sophia', e: 'neutral', t: "All of it." },
    { c: 'kenji', t: "The cohort table. I've dreamt about it. In my dream it was a building and I lived on the third floor, month three, forty percent retention." },
    { c: 'lena', t: "(waking up) Correlation is not causation. Also, I need a coffee, and that's definitely causal." },
    { n: "Even Sophia laughs at that. It comes out of her like a sneeze, surprised and unstoppable." },
    { n: "By 9 p.m. the snacks are gone, the whiteboard is full, and Maya announces that anyone still studying after midnight is legally a ghost." },
    { go: 'c5_eve' }
  ],

  c5_eve: [
    { fade: "Tuesday|11:05 p.m. · The night before" },
    { place: 'bedroom' },
    { n: "Your notes are spread across the bed in a pattern that made sense two hours ago. The exam starts in ten hours." },
    { if: "S.flags.c5_promise==='sophia' && !S.flags.c5_kept", then: [{ sms: 'sophia', t: "It's 9:47. Your half of the formula sheet was due at 9. I'll assume something came up. I've done the statistics myself." }, { th: "Something did come up. Everything else did." }] },
    { choice: [
      { t: "One last pass through your notes, then lights out by midnight.", add: { grades: 1, energy: 4 }, set: { c5_eve: 'sleep' },
        then: [{ n: "You write five lines on an index card: margin not revenue; segment before you multiply; what else changed; compare like with like; read the footnote. Then you sleep." }] },
      { t: "Pull an all-nighter. There's still so much to cover.", add: { grades: 3, energy: -15 }, set: { c5_eve: 'allnighter' },
        then: [{ n: "2 a.m.: confident. 4 a.m.: the formulas start to look like a language you used to speak. 6 a.m.: the birds outside are mocking you personally." }] },
      { t: "Supper at the 24-hour prata shop with Noah, then early bed.", cost: { money: 6 }, add: { energy: 6, 'noah.friendship': 2 }, set: { c5_eve: 'supper' },
        then: [{ place: 'prata' }, { c: 'noah', e: 'smile', t: "Coin prata, teh halia, and one rule: no exam talk. Tell me something stupid instead." }, { n: "You talk about nothing for an hour. It's the best revision you've done all week." }] }
    ], q: "The night before" },
    { place: 'bedroom' },
    { if: "['dating','slow'].includes(S.flags.relationship) && ['maya','alex','sophia'].includes(S.flags.date_with)", then: [
      { if: "S.flags.date_with==='maya'", then: [{ sms: 'maya', t: "Do you want me to come over and quiz you, or leave you alone? Both answers are correct. Unlike tomorrow." }] },
      { if: "S.flags.date_with==='alex'", then: [{ sms: 'alex', t: "i can come over with snacks and flashcards or i can disappear like a ninja. your call. both are romantic in their way" }] },
      { if: "S.flags.date_with==='sophia'", then: [{ sms: 'sophia', t: "I could come over and we revise in silence together. Or I leave you alone. I'm asking, not assuming. I'm working on that." }] },
      { choice: [
        { t: "“Come over. Twenty minutes, then I'm kicking you out.”", add: { energy: -2, confidence: 1 }, run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+2); S.rel[k].friendship=Math.min(100,S.rel[k].friendship+1); }", set: { c5_eve_partner: 'visit' },
          then: [{ n: "Twenty minutes becomes thirty. They quiz you on cohort analysis, kiss you once on the forehead like a blessing, and leave exactly when they said they would." }] },
        { t: "“Leave me alone, kindly. I'll call you after.”", run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+2); }", set: { c5_eve_partner: 'space' },
          then: [{ n: "A heart comes back. Then: 'Proud of you already. Go to sleep.' You don't, quite. But you smile at the ceiling." }] }
      ], q: "A message the night before" }
    ], else: [
      { sms: 'mum', t: "All the best for tomorrow beta. Eat almonds in the morning. Soaked ones. Papa says don't overthink. Papa overthinks everything." },
      { choice: [
        { t: "Send a voice note back, and a photo of your ridiculous notes.", add: { confidence: 2 }, set: { c5_mum_warm: true },
          then: [{ sms: 'mum', t: "So many colours! You were like this in Class 5 also. Sleep now. Love you." }] },
        { t: "Reply with a quick thumbs-up and go back to work.", add: { grades: 1 },
          then: [{ th: "I'll call her properly after the exam. I will." }] }
      ], q: "Mum's text" }
    ] },
    { go: 'c5_exam' }
  ],

  c5_exam: [
    { fade: "Wednesday|Examination hall · 8:58 a.m." },
    { place: 'exam_hall' },
    { n: "Ninety desks in rows. An invigilator with the energy of a prison warden and the cardigan of a grandmother. The aircon is set to 'Antarctic research station'." },
    { if: "S.flags.c5_eve==='allnighter'", then: [{ th: "I've been awake for twenty-six hours. The numbers on the page are breathing." }] },
    { if: "S.flags.c5_laptop==='loaner'", then: [{ th: "At least it's on paper. The loaner laptop would have needed a prayer and a priest." }] },
    { if: "S.flags.c5_sunday==='run' || S.flags.c5_eve==='sleep'", then: [{ th: "Rested enough. Steady hands. Okay. Go." }] },
    { n: "Question one." },
    { n: "“Kopi Club sells a coffee subscription: S$20 a month at a 40% gross margin. Monthly churn is 10%. Acquiring a subscriber through social ads costs S$100. The founder wants to double her ad budget. Advise her.”" },
    { th: "Margin per month. Churn tells me how long they stay. Then compare with the cost of getting them." },
    { choice: [
      { t: "“Each subscriber earns S$8 of margin a month and stays about ten months, so is worth roughly S$80. That's below the S$100 it costs to acquire them. Doubling ads doubles the losses. Fix churn or acquisition cost first.”", inc: ['m5', 'm5'], set: { c5_q1: 'right' } },
      { t: "Same logic, plus payback: S$100 ÷ S$8 is 12.5 months, longer than the average subscriber stays. Test referrals and an annual plan before scaling.", req: { flag: 'c5_drill_fin', why: 'Needs: finance revision practice' }, inc: ['m5', 'm5'], add: { grades: 1 }, set: { c5_q1: 'great' }, tag: "Revised" },
      { t: "“S$20 × 12 months is S$240 a year per subscriber, well above S$100. Double the budget.”", set: { c5_q1: 'revenue' } },
      { t: "“Ads are expensive. Grow through word of mouth instead.”", inc: 'm5', set: { c5_q1: 'vague' } }
    ], q: "Q1 · Unit economics" },
    { n: "Somewhere behind you, someone's pen runs out. You hear the tiny, desperate click-click-click of a person shaking a pen as if it owes them money." },
    { th: "Two rows ahead, Sophia is already on page three. Don't look at Sophia. Sophia is not the exam. The exam is the exam." },
    { n: "Question two." },
    { n: "“A start-up wants to offer laundry pickup and delivery to Singapore households. Estimate the annual market and state what would change your estimate.”" },
    { choice: [
      { t: "“About 1.4 million resident households. Perhaps a fifth are busy dual-income or expat households who'd pay: ~280,000. If 5% adopt at about S$60 a month, that's roughly S$10 million a year. Adoption is the biggest uncertainty; I'd test it with a pilot in two estates.”", inc: ['m5', 'm5'], set: { c5_q2: 'right' } },
      { t: "The same top-down estimate, cross-checked bottom-up: one van does ~40 pickups a day, so 14,000 weekly customers needs about 70 vans. Plausible for a mature player.", req: { flag: 'c5_drill_size', why: 'Needs: strategy revision practice' }, inc: ['m5', 'm5'], add: { grades: 1 }, set: { c5_q2: 'great' }, tag: "Revised" },
      { t: "“5.9 million people × S$15 a week × 52 weeks ≈ S$4.6 billion.”", set: { c5_q2: 'everyone' } },
      { t: "“It's impossible to estimate without survey data.”", set: { c5_q2: 'refuse' } }
    ], q: "Q2 · Market sizing" },
    { n: "You look up at the clock. Seventy minutes gone. Two questions left, and question four looks long." },
    { choice: [
      { t: "Move on now. Come back to polish if there's time.", add: { confidence: 1 }, set: { c5_pace: 'disciplined' } },
      { t: "Perfect question two first. Precision matters.", set: { c5_pace: 'perfect' },
        then: [{ th: "Better. Much better. And now there's less clock." }] }
    ], q: "The clock" },
    { n: "Question three." },
    { n: "“RetailCo installed self-checkout in 20 of its 100 stores. Those 20 stores' sales rose 12% this year; the other 80 rose 3%. The COO wants self-checkout everywhere. Advise her.”" },
    { n: "Footnote 4, in tiny print: “Pilot stores were chosen by regional managers. Most are newer stores in malls near recently opened MRT stations.”" },
    { choice: [
      { t: "“Not yet. The pilot stores weren't chosen at random, and new MRT stations bring footfall. Compare each pilot store with a similar non-pilot store, before and after, or randomise the next rollout.”", inc: ['m5', 'm5'], set: { c5_q3: 'right' } },
      { t: "Same, plus a mechanism test: did queue-abandonment fall and transactions per hour rise in pilot stores, beyond the footfall trend?", req: { flag: 'c5_drill_stats', why: 'Needs: statistics practice or teaching it' }, inc: ['m5', 'm5'], add: { grades: 1 }, set: { c5_q3: 'great' }, tag: "Revised" },
      { t: "“Twelve percent against three is a huge gap. Roll it out.”", set: { c5_q3: 'naive' } },
      { t: "“Older customers dislike self-checkout. Don't do it.”", set: { c5_q3: 'anecdote' } }
    ], q: "Q3 · Correlation and causation" },
    { th: "Footnote four. He actually put the answer in a footnote. He's been telling us for six weeks. Read. The. Footnotes." },
    { n: "The invigilator walks past your desk, slowly, the way a shark passes a boat. You become extremely interested in your own handwriting." },
    { if: "S.flags.c5_pace==='perfect' || S.flags.c5_eve==='allnighter'", then: [
      { n: "Your hand is cramping. The clock seems to have sped up out of spite." },
      { check: { stat: 'energy', dc: 40, label: 'Energy',
        pass: [{ th: "Breathe. I've got enough left. Twenty-five minutes for the last one. That's fine. That's fine." }],
        fail: [{ n: "You're slower than you should be. The last paragraph of question four ends up as three rushed bullet points and an arrow." }, { inc: 'm5_lost' }] } }
    ] },
    { n: "Question four." },
    { n: "“A meal-kit app reports that customers who joined in January kept 40% of subscriptions after three months; customers who joined in March kept 55%. The app changed its onboarding in February. Did the new onboarding work?”" },
    { choice: [
      { t: "“Possibly, but check what else changed. Did the March cohort come from a different channel or promotion? Is January–February seasonal, with festive spending? Compare retention by channel within each cohort, or A/B test the onboarding.”", inc: ['m5', 'm5'], set: { c5_q4: 'right' } },
      { t: "“Yes. Retention rose fifteen points after the change.”", set: { c5_q4: 'naive' } },
      { t: "“Two cohorts are too few to conclude anything.”", inc: 'm5', set: { c5_q4: 'caution' } }
    ], q: "Q4 · Cohort retention" },
    { n: "“Pens down.” The invigilator says it like a judge passing sentence. Ninety people exhale at once." },
    { run: "var F=S.flags; var s=(F.m5||0)-(F.m5_lost||0); var st=F.c5_week||0; if(st>=3) s+=1; if(st>=6) s+=1; if(F.c5_eve==='sleep') s+=1; if(F.c4_case==='strong') s+=1; F.c5_score=s; F.c5_midterm = s>=8 ? 'top' : (s>=4 ? 'pass' : 'struggle');" },
    { go: 'c5_post' }
  ],

  c5_post: [
    { place: 'campus' },
    { n: "Outside, the sun is outrageous. You blink like someone emerging from a cave. The cohort clusters on the steps in small, loud groups, already dissecting every question." },
    { c: 'kenji', t: "Question one: I got eighty dollars of lifetime value. Who got eighty? Raise your hand if you got eighty. Why is nobody raising their hand?" },
    { choice: [
      { t: "Join the post-mortem and compare answers.", add: { energy: -2 }, set: { c5_postmortem: 'compare' },
        then: [
          { if: "S.flags.c5_q1==='right' || S.flags.c5_q1==='great'", then: [{ th: "Eighty. I got eighty. Okay. Okay!" }, { add: { confidence: 1 } }], else: [{ th: "Eighty. Margin times lifetime. I used revenue. Oh no." }, { add: { confidence: -2 } }] }
        ] },
      { t: "Refuse to discuss it. It's done. It's out of your hands.", add: { energy: 3, confidence: 1 }, set: { c5_postmortem: 'refuse' },
        then: [{ me: "I'm not doing this. Whatever I wrote is written. I'm going to eat chicken rice and think about nothing.", e: 'smile' }, { c: 'alex', e: 'laugh', t: "Most emotionally mature thing anyone's said today. I'm coming with you." }] },
      { t: "Go straight home and sleep.", add: { energy: 8 }, set: { c5_postmortem: 'sleep' },
        then: [{ n: "You're asleep on top of the covers by 2 p.m., still wearing your shoes, like a fallen soldier." }] }
    ], q: "After the exam" },
    { if: "S.stats.energy < 30", go: 'c5_sick' },
    { go: 'c5_rift' }
  ],

  c5_sick: [
    { fade: "Wednesday night|Bugis · 2:10 a.m." },
    { place: 'bedroom' },
    { n: "You wake up shivering in thirty-degree heat. Your head is full of wet cotton. Your throat has sandpaper ambitions." },
    { c: 'noah', e: 'surprised', t: "(through the door) You sound like a haunted fridge. Are you okay? That's rhetorical. You're not okay." },
    { choice: [
      { t: "Go to the student health clinic in the morning. It's covered by your fees.", add: { energy: 6 }, set: { c5_sick: 'clinic' },
        then: [{ place: 'clinic' }, { n: "A forty-minute wait, a kind doctor, a viral fever, two days of medical leave and a stern lecture about sleep. 'You MBA students,' she says, 'think rest is optional. It's not a module you can drop.'" }] },
      { t: "See the GP in Bugis tonight: faster, S$45.", cost: { money: 45 }, add: { energy: 8 }, set: { c5_sick: 'gp' },
        then: [{ place: 'clinic' }, { n: "A 24-hour clinic, fluorescent lights, a doctor who has clearly seen a hundred students this month. Medicine, a medical certificate, and instructions to sleep." }] },
      { t: "Panadol, water, and tough it out.", add: { energy: 2 }, set: { c5_sick: 'tough' },
        then: [{ n: "Noah leaves a bowl of porridge outside your door with a note: 'Not optional. Signed, the management.' You eat it at 4 a.m. and cry slightly, for no reason, or every reason." }] }
    ], q: "A fever" },
    { add: { 'noah.trust': 2 } },
    { go: 'c5_rift' }
  ]
});
