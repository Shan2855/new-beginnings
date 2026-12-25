/* Chapter 3 — Part E: Friday. The first real date (or a friends' night), and the call that ends the chapter.
   Intimacy is opt-in, consensual and fades to black. Flags: date_with, date_venue, relationship, ch3_kiss, intimate. */
STORY.scenes(3, {
  c3_friday: [
    { fade: "Friday|The end of career week" },
    { place: 'campus' },
    { run: "var F=S.flags, r=S.rel, best=null, v=11; ['maya','alex','sophia'].forEach(function(k){ var x=(r[k]&&r[k].romance)||0; if(k===F.c3_love) x+=4; if(k==='sophia'&&F.dive_invite) x+=3; if(x>v){v=x; best=k;} }); F.date_with = best;" },
    { n: "Friday afternoon. The fair is over, the offers are in (or not), and the whole cohort has the slightly hysterical energy of people who survived something." },
    { if: "S.flags.date_with==='maya'", then: [{ sms: 'maya', t: "So. Tonight. You and me. Not a group thing. Not a study thing. A thing-thing. Unless you say no, in which case I was joking and also I'm moving to Mongolia." }] },
    { if: "S.flags.date_with==='alex'", then: [{ sms: 'alex', t: "ok. no jokes. would you like to go on a date with me tonight. an actual date. i will wear a shirt with buttons." }] },
    { if: "S.flags.date_with==='sophia'", then: [{ sms: 'sophia', t: "I've cleared my evening. I never clear my evening. Don't make it weird. Make it... good." }] },
    { if: "!S.flags.date_with", go: 'friends_night' },
    { choice: [
      { t: "Say yes. Obviously.", add: { confidence: 2 }, go: 'date_plan' },
      { t: "Say yes, but keep it light — as friends, for now.", set: { relationship: 'friends' }, go: 'date_plan' },
      { t: "Say no kindly. Spend the night with Noah instead.", run: "var k=S.flags.date_with; if(S.rel[k]) S.rel[k].trust += 2; S.flags.declined_date=k; S.flags.date_with=null;", go: 'friends_night' }
    ] }
  ],

  date_plan: [
    { place: 'room' },
    { n: "Noah watches you change shirts four times from the doorway with the expression of a nature documentary narrator." },
    { c: 'noah', e: 'smirk', t: "Where are you taking them? Please don't say the café. You can't take a date to the place where you did two truths and a lie on day one." },
    { choice: [
      { t: "Hawker crawl at Maxwell. Six stalls, one rule: share everything.", cost: { money: 30 }, set: { date_venue: 'hawker' }, tag: "Fun · S$30" },
      { t: "Rooftop cocktails over Marina Bay.", cost: { money: 140 }, set: { date_venue: 'rooftop' }, tag: "Glam · S$140" },
      { t: "Night dive class at a pool. Page 41.", if: "S.flags.date_with==='sophia'", cost: { money: 90 }, set: { date_venue: 'dive' }, tag: "Meaningful · S$90" },
      { t: "Night cycling along East Coast, then satay.", cost: { money: 25 }, set: { date_venue: 'cycle' }, tag: "Active · S$25" },
      { t: "Cook together at Rosie's Kitchen.", if: "S.flags.kitchen_deal", cost: { money: 15 }, set: { date_venue: 'kitchen' }, tag: "Intimate · S$15" }
    ], q: "Plan the date" },
    { run: "var F=S.flags, k=F.date_with, fit={maya:['hawker','rooftop','cycle'],alex:['hawker','cycle','kitchen'],sophia:['dive','rooftop','kitchen']}; F.venue_fit = (fit[k]||[]).indexOf(F.date_venue)>=0; if(F.venue_fit && S.rel[k]) S.rel[k].romance += 3;" },
    { if: "S.flags.date_with==='maya'", go: 'date_maya' },
    { if: "S.flags.date_with==='alex'", go: 'date_alex' },
    { go: 'date_sophia' }
  ],

  date_maya: [
    { if: "S.flags.date_venue==='hawker'", then: [{ place: 'maxwell' }, { n: "Maxwell at 8 p.m.: steam, queues, uncles shouting orders, and Maya in a yellow dress declaring war on six stalls." }] },
    { if: "S.flags.date_venue==='rooftop'", then: [{ place: 'rooftop' }, { n: "A rooftop bar on the 57th floor. The bay below like a jewellery box. Maya in a dress she has clearly been saving for an occasion that deserved it." }] },
    { if: "S.flags.date_venue==='cycle' || S.flags.date_venue==='kitchen'", then: [{ place: 'eastcoast' }, { n: "Maya laughs the whole time, at everything: at the plan, at you, at herself for laughing so much." }] },
    { c: 'maya', e: 'laugh', t: "Okay. Rules. No talking about school. No talking about offers. No talking about Sophia's spreadsheet. We're two people who just met. Hi, I'm Maya. I have a black belt and a sister who's getting married." },
    { choice: [
      { t: "Play along: invent a ridiculous fake life story.", add: { 'maya.romance': 3, 'maya.friendship': 2 },
        then: [{ me: "Hi. I'm a retired circus knife-thrower. I'm here because of a parrot-related scandal.", e: 'smirk' }, { c: 'maya', e: 'laugh', t: "The PARROT. You're never living that down. I'm going to tell it at our — at someone's wedding." }] },
      { t: "Ask her something real: what would she do if nobody was watching?", add: { 'maya.trust': 4 },
        then: [{ c: 'maya', e: 'shy', t: "Start an events company. Weddings for people who don't want the big fat version. I've never said that to anyone. My mother would faint into a samosa." }] }
    ] },
    { n: "Her phone buzzes. Then again. Then a call. RIYA. Then MUMMY. Then RIYA again." },
    { c: 'maya', e: 'sad', t: "Sorry — it's — the wedding's been moved up. February 14th. Which is midterms. Which means I either go home and fail Menon, or stay and miss my sister's wedding." },
    { choice: [
      { t: "\"Go. I'll take notes for you. All of them. Colour-coded.\"", add: { 'maya.trust': 5, 'maya.romance': 2 }, set: { maya_wedding_help: true },
        then: [{ c: 'maya', e: 'surprised', t: "You'd do that? Menon's notes? Those are war crimes in handwriting." }, { me: "I'd do it.", e: 'smile' }] },
      { t: "\"Talk to Menon. He's scary, but he's fair.\"", add: { 'maya.trust': 3 },
        then: [{ c: 'maya', e: 'neutral', t: "Fair. He did let Kenji keep the laser pointer. Okay. I'll ask." }] },
      { t: "Hold her hand and just listen.", add: { 'maya.romance': 3 } }
    ] },
    { go: 'date_end' }
  ],

  date_alex: [
    { if: "S.flags.date_venue==='hawker'", then: [{ place: 'maxwell' }, { n: "Maxwell. Alex has a printed map. Of course he does. Six stalls, colour-coded, each with a two-line review he wrote himself." }] },
    { if: "S.flags.date_venue==='rooftop'", then: [{ place: 'rooftop' }, { n: "A rooftop bar. Alex is wearing the shirt with buttons, as promised. He orders the cheapest cocktail and pretends it was a considered choice." }] },
    { if: "S.flags.date_venue==='cycle'", then: [{ place: 'eastcoast' }, { n: "East Coast at night: sea breeze, cargo ship lights, and Alex on a rented bike, ringing the bell at every single person he passes." }] },
    { if: "S.flags.date_venue==='kitchen'", then: [{ place: 'kitchen' }, { n: "Rosie's Kitchen after hours. Alex is unbearable about knife skills. Rosie appears at 9:40 'to check the gas', looks at you both, says 'hmm', and leaves." }] },
    { c: 'alex', e: 'smile', t: "Okay. Honest moment, early, so I can't chicken out. I have never been on a date I didn't turn into a performance. So if I start doing a bit, just — tap the table. I'll stop." },
    { choice: [
      { t: "Tap the table immediately, grinning.", add: { 'alex.romance': 3 },
        then: [{ c: 'alex', e: 'laugh', t: "I hadn't even started! ...Okay, I'd started a little. I was going to do a voice." }] },
      { t: "\"I like the performance. I just like the guy under it more.\"", req: { 'alex.trust': 14 }, add: { 'alex.romance': 4, 'alex.trust': 3 }, tag: "Trust",
        then: [{ c: 'alex', e: 'shy', t: "...Okay, that was a cheap shot, and I'm going to think about it for a year." }] }
    ] },
    { n: "His phone buzzes on the table. He looks, and his face goes very still. A banking app. 'Severance — final payment: REJECTED. Please contact HR.'" },
    { c: 'alex', e: 'sad', t: "So that's the second half of my severance gone. I have about S$4,000 and a lot of confidence." },
    { choice: [
      { t: "\"We'll figure it out. Hawkr, the internship, whatever. Together.\"", add: { 'alex.trust': 5, 'alex.romance': 2 }, set: { alex_backed: true },
        then: [{ c: 'alex', e: 'surprised', t: "Together. You keep saying words like that like they're easy." }] },
      { t: "Offer to lend him S$1,000. No strings.", cost: { money: 1000 }, add: { 'alex.trust': 6 }, set: { alex_loan: 1000 },
        then: [{ c: 'alex', e: 'neutral', t: "No. I can't — okay. Okay. With interest. In satay. I'm writing it down." }] },
      { t: "Make him laugh until he forgets the email, for tonight.", add: { 'alex.romance': 3 } }
    ] },
    { go: 'date_end' }
  ],

  date_sophia: [
    { if: "S.flags.date_venue==='dive'", then: [
      { place: 'pool' },
      { n: "An indoor dive pool at 8 p.m., blue and echoing. Sophia, in a wetsuit, is reading the safety card like it's an exam paper." },
      { c: 'sophia', e: 'shy', t: "Page 41. Learn to dive. I wrote it when I was nineteen. I've never told anyone. And now you're here, in a wetsuit, which is a sentence I didn't plan." },
      { n: "Underwater, everything goes quiet. No plans, no rankings, no Harbourline. Just two people breathing slowly, three metres down, holding onto the same rope." },
      { run: "S.rel.sophia.romance += 3;" },
      { memory: { id: 'dive', t: "Three metres down", d: "Page 41. No plans. Just breathing." } }
    ] },
    { if: "S.flags.date_venue==='rooftop'", then: [{ place: 'rooftop' }, { n: "A rooftop bar. Sophia has researched the cocktail menu and has opinions about three of them. She arrived eleven minutes early." }] },
    { if: "S.flags.date_venue==='hawker' || S.flags.date_venue==='cycle'", then: [{ place: 'maxwell' }, { n: "Sophia, it turns out, knows every hawker uncle in Singapore by their stall number. She orders for both of you, in Hokkien, and wins a free fishball from someone who used to know her father." }] },
    { if: "S.flags.date_venue==='kitchen'", then: [{ place: 'kitchen' }, { n: "Rosie's Kitchen. Sophia cooks the way her mother does: fast, precise, criticising the wok. You're allowed to chop the spring onions. Badly." }] },
    { c: 'sophia', e: 'neutral', t: "I want to be clear about something. I'm still going to try to beat you at everything. The project, the grades, the recruiting. That's not going to stop because of tonight." },
    { choice: [
      { t: "\"Good. I'd be bored otherwise.\"", add: { 'sophia.romance': 3 },
        then: [{ c: 'sophia', e: 'smirk', t: "Finally. Someone who understands that competition is a love language." }] },
      { t: "\"Can tonight be the one place you don't compete?\"", add: { 'sophia.trust': 4 },
        then: [{ c: 'sophia', e: 'sad', t: "...I don't know how. But I'd like to learn. Teach me?" }] }
    ] },
    { n: "Her phone rings. MA. She lets it ring twice, then answers, then turns away. You hear 'Ba's back again' and 'hospital?' and 'no, I'll come'." },
    { c: 'sophia', e: 'sad', t: "Dad. His back. He's fine. He's not fine. He lifted the rice pot again. I have to go to Toa Payoh." },
    { choice: [
      { t: "\"I'll come with you.\"", add: { 'sophia.trust': 6, 'sophia.romance': 2 }, set: { sophia_hospital: true },
        then: [
          { n: "You sit in a taxi with her hand in yours. At the clinic, Mr. Tan is grumpy and embarrassed and fine. Mrs. Tan brings you a tiffin box of leftovers without asking." },
          { if: "S.flags.mr_tan_words", then: [{ th: "'She works too hard because of us. Tell her to stop.' Not tonight. But one day." }] }
        ] },
      { t: "\"Go. Text me when you're there.\"", add: { 'sophia.trust': 3 },
        then: [{ sms: 'sophia', t: "He's okay. Ma says thank you for 'letting me go'. She thinks you're my boyfriend or girlfriend. I didn't correct her. Goodnight." }] }
    ] },
    { go: 'date_end' }
  ],

  date_end: [
    { place: 'corridor' },
    { run: "var k=S.flags.date_with; S.flags.d_rom = (S.rel[k]&&S.rel[k].romance)||0;" },
    { n: "Later. The night has that soft, late quality where the city goes quiet and everything feels possible. You end up outside your block, under the corridor lights, not quite ready to say goodnight." },
    { if: "S.flags.relationship==='friends'", then: [
      { n: "You hug. It's a good hug. A friends hug, as agreed. Maybe a second too long. Neither of you mentions it." },
      { set: { ch3_end_love: 'friends' } },
      { go: 'c3_call' }
    ] },
    { choice: [
      { t: "Kiss them goodnight.", req: { confidence: 48 }, run: "S.flags.ch3_kiss = S.flags.date_with; S.rel[S.flags.date_with].romance += 4;", tag: "Romance",
        then: [{ n: "It's slow and certain, the opposite of a first kiss at a party. When you pull back, they're smiling with their eyes closed." }] },
      { t: "\"I had a really good time.\" Leave it there for now.", run: "S.rel[S.flags.date_with].trust += 3;", set: { relationship: 'slow' } },
      { t: "\"I like you. I want to see where this goes — properly.\"", req: { confidence: 52 }, run: "S.flags.ch3_kiss = S.flags.date_with; S.rel[S.flags.date_with].romance += 3; S.rel[S.flags.date_with].trust += 3;", set: { relationship: 'dating' }, tag: "Commit",
        then: [{ n: "A pause. Then a smile so wide it's almost silly. 'Yes,' they say. 'Yes. Properly.'" }, { memory: { id: 'properly', t: "\"Yes. Properly.\"", d: "The first night of something real." } }] }
    ] },
    { if: "S.flags.ch3_kiss && S.flags.d_rom >= 20 && !S.flags.sophia_hospital", then: [
      { n: "They look at the door behind you, then back at you. The question doesn't need words, but they ask anyway." },
      { if: "S.flags.date_with==='maya'", then: [{ c: 'maya', e: 'shy', t: "Do you want me to come in? You can say no. I'll still like you tomorrow. I'll just like you from further away." }] },
      { if: "S.flags.date_with==='alex'", then: [{ c: 'alex', e: 'flirty', t: "So. Coffee? And by coffee I mean — I'm asking if you want me to stay. No bit. Just asking." }] },
      { if: "S.flags.date_with==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I'm going to be direct, because that's who I am. I'd like to stay. If you would. If not, I'll go, and it changes nothing." }] },
      { choice: [
        { t: "\"Yes. Stay.\"", set: { intimate: true, relationship: 'dating' }, tag: "Together",
          then: [
            { me: "Stay.", e: 'smile' },
            { fade: "Later|" },
            { place: 'bedroom' },
            { n: "Morning comes in slowly through the blinds. Somewhere a kopitiam uncle is shouting, a bus is sighing, and the city is starting another day. You stay exactly where you are." },
            { if: "S.flags.date_with==='maya'", then: [{ c: 'maya', e: 'laugh', t: "Good morning. I'm going to need to borrow a T-shirt and you're going to need to explain to Noah why I'm wearing it." }] },
            { if: "S.flags.date_with==='alex'", then: [{ c: 'alex', e: 'smile', t: "I want you to know I've never stayed for breakfast before. I'm also starving. Can we talk about feelings over roti prata?" }] },
            { if: "S.flags.date_with==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I've already made a list of things we should talk about. Item one: this. Item two: also this. I'll stop making lists. I won't." }] },
            { c: 'noah', e: 'smirk', t: "(from the kitchen) I'M MAKING EGGS FOR THREE AND NOT ASKING ANY QUESTIONS." },
            { memory: { id: 'morning', t: "Eggs for three", d: "Noah asked no questions. Loudly." } }
          ] },
        { t: "\"Not tonight. But soon.\" Kiss them goodnight.", set: { relationship: 'dating' }, run: "S.rel[S.flags.date_with].trust += 4;",
          then: [{ n: "They smile, and it's not disappointment; it's something better. A promise with a date on it." }] }
      ] }
    ] },
    { go: 'c3_call' }
  ],

  friends_night: [
    { fade: "Friday night|A comedy club in Bugis" },
    { place: 'nightclub' },
    { c: 'noah', e: 'shy', t: "Okay, don't freak out. I signed up for an open mic. Five minutes. About chilli. Mostly about chilli. Also about my ex. Mostly about chilli." },
    { n: "The club has twenty-five people, a sticky floor and a host who mispronounces Noah's name three different ways." },
    { n: "Noah's first joke dies. His second joke dies harder. You can see him start to drown." },
    { choice: [
      { t: "Heckle helpfully: \"Tell them about the durian on the MRT!\"", add: { 'noah.friendship': 4, confidence: 2 },
        then: [{ n: "He tells them about the durian on the MRT. It kills. Then Rosie's wardrobe. It kills again. He leaves the stage to real applause and a free beer from the bartender." }, { c: 'noah', e: 'laugh', t: "You saved me. You absolute legend. I'm putting you in my next set. As the hero. A short hero." }] },
      { t: "Laugh louder than anyone at every joke.", add: { 'noah.friendship': 3 },
        then: [{ n: "Your laugh is so committed that strangers start laughing at your laugh. By the end it doesn't matter what Noah says. The room is his." }] }
    ] },
    { if: "S.flags.declined_date", then: [{ th: "And somewhere, someone I said no to tonight is probably also out. I hope they're having fun. I mostly mean it." }] },
    { n: "After the show, Valentina drags everyone to a rooftop bar two streets away 'for one drink', which in Valentina means four." },
    { place: 'rooftop' },
    { n: "Warm wind, string lights, a DJ playing old R&B. The bartender — sharp, funny, tattoo of a compass on one wrist — slides you a drink you didn't order. 'On the house. You laughed louder than anyone at that open mic. Brave.'" },
    { choice: [
      { t: "Flirt back. Why not? You're single and it's Friday.", add: { confidence: 3 }, set: { bartender: true },
        then: [{ n: "Twenty minutes of very good banter between orders. At closing, a napkin with a number and a compass drawn on it. 'In case you get lost in the city.'" }, { th: "Not everything has to be a storyline. Some things can just be a nice night." }, { memory: { id: 'compass', t: "A compass on a napkin", d: "In case you get lost in the city." } }] },
      { t: "Wingman for Noah instead.", add: { 'noah.friendship': 3 },
        then: [{ n: "You talk Noah up so shamelessly that the bartender ends up giving him free chips and a phone number. Noah stares at the number like it's an offer letter." }, { c: 'noah', e: 'surprised', t: "Is this — did I just — Clara who? CLARA WHO?" }] },
      { t: "Dance with Valentina until the lights come on.", add: { confidence: 2, energy: -4 },
        then: [{ n: "Valentina teaches you salsa. You are bad at salsa. She says you're 'bad with commitment', which is the nicest way anyone has ever insulted you." }] }
    ] },
    { n: "1 a.m. You and Noah walk home through Bugis, sharing a bag of chips, arguing about whether the open mic was a triumph or a 'learning experience'. It was both. Most good things are." },
    { set: { relationship: 'single' } },
    { go: 'c3_call' }
  ],

  c3_call: [
    { fade: "Friday|11:48 p.m." },
    { place: 'bedroom' },
    { run: "var F=S.flags; F.hl_call = F.insight_week==='yes' || F.insight_week==='maybe' || (F.f_hl||0) >= 2;" },
    { n: "Your phone lights up. A number you've saved under one name." },
    { if: "S.flags.hl_call", then: [
      { c: 'grace', t: "{name}. Grace Lee. Sorry for the hour; I've just left the office. You're on the insight week list. And if the week goes well, a summer offer: S$11,000 a month." },
      { c: 'grace', t: "One thing. Our partner Marcus Wee mentioned you've been asking questions about Pinnacle Pay. Harbourline is a significant shareholder." },
      { c: 'grace', t: "I'd consider whether that's the reputation you want to start your career with. That's all. Goodnight." },
      { if: "S.flags.internship && S.flags.internship!=='hold' && S.flags.internship!=='none'", then: [{ th: "And I've already accepted another offer. Harbourline doesn't know. Or does it?" }] },
      { choice: [
        { t: "\"Understood.\"", set: { grace_condition: 'accepted' }, add: { career: 3, confidence: -2 } },
        { t: "\"I'll think about it.\"", set: { grace_condition: 'thinking' } },
        { t: "\"With respect, I think someone should be asking.\"", req: { confidence: 55 }, set: { grace_condition: 'refused' }, add: { confidence: 4 }, tag: "Integrity",
          then: [{ n: "A pause on the line. Long enough to hear traffic in Raffles Place." }, { c: 'grace', t: "...Yes. Someone should. Goodnight, {name}." }, { th: "Was that... approval?" }] }
      ] }
    ], else: [
      { if: "S.flags.internship==='pp'", then: [
        { c: 'marcus', t: "Welcome aboard, officially. One small housekeeping thing: our interns sign a confidentiality agreement. Covers everything. Past conversations too. You understand." }
      ], else: [
        { c: 'marcus', t: "{name}. Harbourline won't take you. I hear things. But I will. S$12,000 a month, and nobody asks you to forget anything. Except maybe one footnote." }
      ] },
      { choice: [
        { t: "\"Send me the paperwork.\"", set: { grace_condition: 'marcus_yes' }, add: { career: 2 } },
        { t: "\"I'll think about it.\"", set: { grace_condition: 'thinking' } },
        { t: "\"No thanks, Marcus.\"", set: { grace_condition: 'marcus_no' }, add: { confidence: 3 } }
      ] }
    ] },
    { run: "S.flags.ch3_end = S.flags.grace_condition || 'thinking';" },
    { if: "S.flags.priya_secret==='recording' || S.flags.marcus_recording", then: [
      { sms: 'priya', t: "Grace called you, didn't she. She called me too, last year. Meet me tomorrow. Bring whatever you have." }
    ], else: [
      { if: "S.flags.priya_burned", then: [
        { n: "A new email arrives at 11:59. From Priya. No subject. One line: 'I know it was you. I'm not angry. I'm careful now. You should be too.'" }
      ], else: [
        { n: "A new email arrives at 11:59. Prof. R. Menon. 'My office. Monday, 8 a.m. Close the door when you come in.'" }
      ] }
    ] },
    { if: "S.flags.relationship==='dating'", then: [{ n: "Beside your phone, a second message waits, from someone who is very much on your mind. Just a heart. You fall asleep before you decide which message matters more." }] },
    { n: "Outside, the city glows, the way it does every night, as if it hasn't noticed that your whole life just changed shape." },
    { end: true }
  ]
});
