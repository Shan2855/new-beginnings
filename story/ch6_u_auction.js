/* Chapter 6 stakes upgrade — Part C: Rosie's reunion dinner (the result arrives mid-lo-hei; mahjong for real money;
   Alex repays his loan once; the relationship surprise u6_heart), Valentine's for those with a date, Marcus's
   hidden-terms offer (u6_terms), the waitlist second chance, and the summer decision (c6_job, honest withdrawals). */
STORY.scenes(6, {
  u6_cny: [
    { fade: "Chinese New Year's Eve|Block 14 · Rosie's Kitchen · 7:00 p.m." },
    { place: 'reunion' },
    { n: "Aunty Rosie's annual reunion dinner for 'everyone too far from home or too stubborn to go'. Two tables pushed together in the corridor outside her kitchen, a steamboat bubbling like a volcano, a whole steamed fish nobody is allowed to flip, and Rosie in red from head to slipper." },
    { n: "Guests: Noah, Maya, Alex, Kenji in a tie, Lena, Thao (her first reunion dinner outside Vietnam), Valentina with a speaker, and Jun Hao, who has brought a whiteboard 'for the lo hei choreography'." },
    { c: 'rosie', t: "Shoes off. Phones away. Anybody who talks about work, I give them the fish head. Kenji, I'm looking at you." },
    { choice: [
      { t: "Bring the traditional pair of mandarin oranges: S$8.", cost: { money: 8 }, add: { 'noah.friendship': 1 }, set: { u6_gift: 'oranges' },
        then: [{ c: 'rosie', t: "Two oranges. Correct. Somebody's mother taught them properly." }] },
      { t: "Bring a proper hamper: abalone, bird's nest, the works. S$38.", cost: { money: 38 }, add: { confidence: 1, 'noah.trust': 1 }, set: { u6_gift: 'hamper' },
        then: [{ c: 'rosie', t: "Wah. Abalone. Okay. You're allowed to sit near the prawns." }] },
      { t: "Bring nothing, but turn up at three to help her cook.", add: { energy: -3, 'noah.trust': 2 }, set: { u6_gift: 'help' },
        then: [{ n: "Four hours of chopping under Rosie's supervision. She corrects your knife grip six times, then hands you the good cleaver. You understand this is the highest honour Block 14 can bestow." }] }
    ], q: "Never arrive empty-handed" },
    { c: 'rosie', t: "Before we eat, somebody new gives a toast. Tradition. I invented it this year. You. Stand up." },
    { choice: [
      { t: "Toast Rosie: “To the woman who feeds everyone too far from home.”", add: { 'noah.trust': 2 }, set: { u6_toast: 'rosie' },
        then: [{ n: "Rosie waves her hand as if swatting a fly and says 'aiyah, sit down'. Then she goes into the kitchen for four minutes. Noah whispers: 'She's crying into the fish. That's a ten out of ten.'" }] },
      { t: "Toast the year: “To everyone who lost something this term and turned up anyway.”", add: { confidence: 2 }, set: { u6_toast: 'losers' },
        then: [{ n: "A pause, then the loudest 'yam seng' Block 14 has heard in years. Lena raises her glass highest. Kenji, who insists he has never lost anything, raises his anyway 'in solidarity'." }] },
      { t: "Keep it short and funny: “To Kenji's tie. May it survive lo hei.”", add: { 'noah.friendship': 1 }, set: { u6_toast: 'kenji' },
        then: [{ c: 'kenji', t: "My tie and I accept this toast. We also accept the challenge." }] }
    ], q: "The toast" },
    { if: "S.flags.alex_loan && !S.flags.c6_loan_back", then: [
      { c: 'alex', e: 'shy', t: "Before anything: red packet. For you. Don't open it here, it's rude. ...Okay, open it, I need to see your face." },
      { n: "Inside: every dollar you lent him in term one, and a note in Dev's handwriting: 'Hawkr pays its debts. Eventually. With interest in the form of free char kway teow forever.'" },
      { run: "var F=S.flags; S.stats.money += Math.max(0, Number(F.alex_loan)||0); F.c6_loan_back = true;" },
      { add: { 'alex.trust': 3 } },
      { memory: { id: 'u6_loan_back', t: 'A red packet from Alex', d: "The loan, repaid in full at Chinese New Year, with a lifetime supply of char kway teow." } }
    ] },
    { if: "S.flags.u5_collision==='promise' && S.flags.u5_p==='noah'", then: [{ c: 'noah', e: 'smile', t: "Toast! To the Chief Margin Officer, who came to the bazaar when it counted. The café deal is why there's abalone on this table." }] },
    { if: "S.flags.u5_collision==='promise' && S.flags.u5_p==='maya'", then: [{ c: 'maya', e: 'smile', t: "Riya's sangeet is in two weeks and my speech is perfect because someone told me the truth in October. Raise your glass, everyone, to my honest friend." }] },
    { if: "S.flags.u5_collision==='promise' && S.flags.u5_p==='alex'", then: [{ c: 'alex', t: "And to the human who broke our checkout before an investor could. Dev still has your variable name in the code. It's load-bearing now." }] },
    { if: "S.flags.u5_collision==='promise' && S.flags.u5_p==='sophia'", then: [{ n: "Your phone buzzes. Sophia, from her own family's dinner: 'My father says hello. He's walking upright. He says you hold a tray like a professional. Happy New Year.'" }] },
    { if: "S.flags.u5_misread && !S.flags.u5_misread_fixed && S.flags.u5_misread!=='sophia'", then: [
      { n: "Halfway through the steamboat you end up beside the person from that October message. The one you never quite fixed. They pass you the soup ladle without looking." },
      { choice: [
        { t: "Clear the air now, quietly, while everyone else argues about the fish.", add: { confidence: 1 }, set: { u6_air: 'cleared' },
          run: "var k=S.flags.u5_misread; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+2); }",
          then: [{ n: "Two sentences from you, one from them, and a small laugh at the end. Not everything. Enough for a New Year." }] },
        { t: "Not tonight. It's a celebration. Let it be one.", set: { u6_air: 'left' },
          then: [{ th: "Some conversations keep. I hope this one does." }] }
      ], q: "Unfinished business" }
    ] },
    { n: "Jun Hao uncaps his marker. 'Lo hei. The higher you toss, the better your year. On my count. Shout something auspicious.' He has, unbelievably, drawn a diagram." },
    { choice: [
      { t: "Toss the highest anyone has ever tossed.", add: { confidence: 2, energy: -1 }, set: { u6_lohei: 'high' },
        then: [{ n: "A shredded radish arc of historic height. Most of it lands on the table. A significant portion lands on Kenji. 'Prosperity,' he says, picking carrot from his tie. 'Received.'" }] },
      { t: "Shout the most ambitious wish at the table.", add: { confidence: 1 }, set: { u6_lohei: 'wish' },
        then: [{ n: "Your wish echoes down the corridor. Two neighbours shout 'HUAT!' from behind closed doors. Rosie nods. 'Good. Big wish, big toss.'" }] },
      { t: "Let Rosie lead, and follow her rhythm exactly.", add: { 'noah.friendship': 1 }, set: { u6_lohei: 'rosie' },
        then: [{ c: 'rosie', t: "See? Respect the elders, the yusheng stays on the plate. Kenji, learn." }] }
    ], q: "Lo hei" },
    { n: "Mid-toss, your phone buzzes against the table. Then again. Everyone sees. Rosie raises one eyebrow, which is legally a warning." },
    { th: "The results. During lo hei. Of course." },
    { if: "S.flags.u6_audition==='pp:skip'", then: [{ sms: 'tasha', t: "Happy New Year! Marcus confirms lunch, Friday 27 Feb, Tanglin, 12:30. He's bringing the new contract. (Please read it before Friday.)" }] },
    { if: "S.flags.u6_firm==='sp' && S.flags.u6_result==='star'", then: [{ sms: 'daniel', t: "You're on the flagship. Meera picked you second. She said 'that one asks for the split before they guess'. Happy New Year." }] },
    { if: "S.flags.u6_firm==='sp' && S.flags.u6_result==='solid'", then: [{ sms: 'daniel', t: "Not the flagship, I'm sorry. Procurement benchmarking. You'll know the price of every stapler in Asia. You were fifth. Fifth of twelve is not nothing." }] },
    { if: "S.flags.u6_firm==='sp' && S.flags.u6_result==='shaky'", then: [{ sms: 'daniel', t: "Rough day, I hear. You're on the bench for two weeks, then procurement. It's a reset, not a verdict. I've been there." }] },
    { if: "S.flags.u6_firm==='ib' && S.flags.u6_result==='star'", then: [{ sms: 'victor', t: "Singapore desk. My deal team. Don't make me regret it." }] },
    { if: "S.flags.u6_firm==='ib' && S.flags.u6_result==='solid'", then: [{ sms: 'victor', t: "Singapore desk, generalist pool. Earn a deal team by July." }] },
    { if: "S.flags.u6_firm==='ib' && S.flags.u6_result==='shaky'", then: [{ sms: 'victor', t: "Hong Kong for June. It's a good office. Learn fast. Come back sharper." }] },
    { if: "S.flags.u6_firm==='ai' && S.flags.u6_result==='star'", then: [{ sms: 'ines', t: "The hospital pilot is yours. You lead it. I'm nervous. You should be too. Bonne année!" }] },
    { if: "S.flags.u6_firm==='ai' && S.flags.u6_result==='solid'", then: [{ sms: 'ines', t: "You're on the hospital pilot team. Not leading. Yet." }] },
    { if: "S.flags.u6_firm==='ai' && S.flags.u6_result==='shaky'", then: [{ sms: 'ines', t: "You'll start on sales materials. Not glamorous. Prove me wrong by July." }] },
    { if: "S.flags.u6_firm==='tech' && S.flags.u6_result==='star'", then: [{ sms: 'hana', t: "Mobility for older riders picked you first. So did two other teams. You get to choose. Happy New Year." }] },
    { if: "S.flags.u6_firm==='tech' && S.flags.u6_result==='solid'", then: [{ sms: 'hana', t: "Matched with your second-choice team. Payments onboarding. Solid. Good people." }] },
    { if: "S.flags.u6_firm==='tech' && S.flags.u6_result==='shaky'", then: [{ sms: 'hana', t: "Ads Measurement Infrastructure. It's a spreadsheet. It's an important spreadsheet. I'm sorry." }] },
    { if: "S.flags.u6_track!=='holder' && S.flags.u6_firm!=='hawkr' && S.flags.u6_result==='offer'", then: [{ n: "The subject line says CONGRATULATIONS in capitals. An offer. An actual, written offer, with a number on it, arriving in the middle of a shower of raw fish and crackers." }, { set: { u6_offer_firm: true } }] },
    { if: "S.flags.u6_track!=='holder' && S.flags.u6_firm!=='hawkr' && S.flags.u6_result==='waitlist'", then: [{ n: "'We were impressed and would like to place you on our reserve list. We'll be in touch by mid-March.' A waitlist. Not a yes. Not a no. A held breath with a deadline." }] },
    { if: "S.flags.u6_track!=='holder' && S.flags.u6_firm!=='hawkr' && S.flags.u6_result==='reject'", then: [{ n: "'After careful consideration...' You don't need to read the rest. You read the rest anyway. Twice. Under the table." }] },
    { if: "S.flags.u6_firm==='hawkr' && S.flags.c6_hawkr_raised", then: [{ sms: 'bee', t: "THE MONEY LANDED. Dev refreshed the bank app eleven times. Stipends from June: S$1,500 a month. Including you. HUAT!!!" }] },
    { if: "S.flags.u6_firm==='hawkr' && !S.flags.c6_hawkr_raised", then: [{ sms: 'bee', t: "No round. 'Come back in six months with more data.' I'm so sorry. No stipends this summer unless something changes." }] },
    { if: "S.flags.u6_result==='reject' || S.flags.u6_result==='shaky' || (S.flags.u6_firm==='hawkr' && !S.flags.c6_hawkr_raised)", then: [
      { n: "You put the phone face down. Across the table, Noah has seen your face. He doesn't say anything. He just moves the best prawn onto your plate." },
      { c: 'rosie', t: "Bad news? Okay. Eat first. Bad news is smaller after prawns. This is science." }
    ] },
    { if: "S.flags.u6_result==='offer' || S.flags.u6_result==='star'", then: [{ n: "You don't mean to make a sound. You make a sound. The whole corridor cheers without knowing why, because it's New Year and cheering is free." }, { add: { confidence: 3 } }] },
    { n: "After dinner, the mahjong table comes out. Rosie cracks her knuckles. Noah whispers: 'She hasn't lost since 1994. Stakes are two dollars a point. Nobody has ever left with their dignity.'" },
    { choice: [
      { t: "Sit down and play to win.", set: { u6_mj: 'play' },
        then: [{ check: { stat: 'confidence', dc: 60, label: 'Confidence',
          pass: [{ n: "Three hours later you win a hand so outrageous that Rosie stands up, walks around the table, inspects your tiles, and shakes your hand. Forty dollars and a legend." }, { add: { money: 40 } }, { set: { u6_mj: 'won' } }, { memory: { id: 'u6_mahjong', t: 'Beat Aunty Rosie at mahjong', d: "First time since 1994. She inspected the tiles personally." } }],
          fail: [{ n: "Rosie takes you apart with the serenity of a monk. You lose twenty-five dollars and learn four new Hokkien words, at least two of which are about you." }, { add: { money: -25 } }, { set: { u6_mj: 'lost' } }] } }] },
      { t: "Play cautiously, fold early, and keep your losses small.", set: { u6_mj: 'safe' },
        then: [{ n: "You win one small hand, lose two small hands, and leave exactly ten dollars up. Rosie respects you slightly less and likes you slightly more." }, { add: { money: 10 } }] },
      { t: "Don't play. Sit behind Kenji and 'advise' him.", add: { 'noah.friendship': 1 }, set: { u6_mj: 'watch' },
        then: [{ n: "Your advice is terrible. Kenji follows all of it. He loses forty dollars and thanks you sincerely for 'the learning'." }] }
    ], q: "Mahjong with Aunty Rosie" },
    { n: "Near midnight, six children from along the corridor appear in a hopeful line, in matching red, chanting 'Gong xi fa cai' with the precision of a choir that has rehearsed for profit." },
    { c: 'rosie', t: "You're working now, almost. Working people give ang bao. That's the rule. I also invented this one." },
    { choice: [
      { t: "Give each child a proper red packet: S$8 each, S$48 in total.", cost: { money: 48 }, add: { confidence: 1, 'noah.friendship': 1 }, set: { u6_angbao: 'generous' },
        then: [{ n: "The smallest child opens hers on the spot, which is very rude, and shouts 'EIGHT!', which is very auspicious. Rosie pretends not to approve and absolutely approves." }] },
      { t: "Give each child S$2 and a very serious blessing for their exams: S$12.", cost: { money: 12 }, set: { u6_angbao: 'modest' },
        then: [{ n: "Six solemn nods. One child asks what an 'internship' is. You explain. She says 'so you work for free?' You say 'not this time'. She seems unimpressed either way." }] },
      { t: "No cash. Teach them a card trick instead.", add: { 'noah.friendship': 1 }, set: { u6_angbao: 'trick' },
        then: [{ n: "The trick fails twice and works on the third try. The children are unimpressed by the trick and delighted by the failures. Noah films it. It becomes the flat's most-watched video." }] }
    ], q: "Ang bao" },
    { if: "S.flags.u6_partner", go: 'u6_heart_partner' },
    { if: "((S.flags.u5_heart_who && !S.flags.u5_crush_off) || S.flags.u5_spark) && ['dating','slow'].indexOf(S.flags.relationship)<0 && (S.flags.u5_lights_who || S.flags.u5_heart_who)", go: 'u6_heart_crush' },
    { go: 'u6_heart_single' }
  ],

  u6_heart_partner: [
    { if: "S.flags.u6_partner==='sophia'", then: [
      { n: "At ten, the lift opens. Mr. and Mrs. Tan step out carrying a three-tier tiffin, because it turns out Rosie and Mrs. Tan have known each other through the hawker grapevine for twenty years. Sophia, behind them, mouths: 'I'm so sorry. I had no control over this.'" },
      { c: 'mrstan', t: "So. You are the one. Hold this." }
    ] },
    { if: "S.flags.u6_partner==='maya'", then: [
      { n: "Maya's phone rings. Delhi. Her parents, in their best clothes, holding the phone far too close." },
      { if: "S.flags.u5_met_parents==='maya'", then: [{ c: 'maya', e: 'shy', t: "They want you at Riya's wedding. In Delhi. In March. As my plus-one. Officially. My mother has already told the caterer." }], else: [{ c: 'maya', e: 'shy', t: "Surprise. They wanted to meet you tonight. I said maybe. My mother heard 'now'." }] }
    ] },
    { if: "S.flags.u6_partner==='alex'", then: [{ n: "Alex hands you a second red packet. Inside: a hand-drawn IOU. 'One proper Valentine's date. No phones. No pitch decks. No Dev.' He's drawn a very bad heart. He's drawn it three times, because the first two were worse." }] },
    { choice: [
      { t: "Hold the tray perfectly, and answer every one of Mrs. Tan's questions honestly.", if: "S.flags.u6_partner==='sophia'", set: { u6_heart: 'surprise' }, run: "var r=S.rel.sophia; if(r){ r.trust=Math.min(100,r.trust+3); r.romance=Math.min(100,r.romance+2); }",
        then: [{ n: "Eleven questions. One about your salary, which Sophia tries to block with her whole body. At the end, Mrs. Tan takes the tray back, looks at it, and says 'Steady hands.' Mr. Tan, walking upright, gives you a thumbs-up when she isn't looking." }, { memory: { id: 'u6_tans', t: 'Steady hands', d: "Mrs. Tan's verdict, delivered at Rosie's reunion dinner over a three-tier tiffin." } }] },
      { t: "Admit you're terrified and ask Mrs. Tan to teach you the tray thing properly.", if: "S.flags.u6_partner==='sophia'", set: { u6_heart: 'surprise' }, run: "var r=S.rel.sophia; if(r){ r.trust=Math.min(100,r.trust+2); r.friendship=Math.min(100,r.friendship+2); }",
        then: [{ c: 'mrstan', t: "Terrified is honest. Honest is good. Elbow in. There. Now you know." }, { c: 'sophia', e: 'laugh', t: "She's never taught anyone that. Not even me. I'm jealous of my own partner." }] },
      { t: "Say yes to Delhi. You'll find the flight money somehow.", if: "S.flags.u6_partner==='maya'", set: { u6_heart: 'surprise', u6_delhi: true }, run: "var r=S.rel.maya; if(r){ r.romance=Math.min(100,r.romance+3); r.trust=Math.min(100,r.trust+2); }",
        then: [{ n: "Maya's mother claps. Her father nods slowly, the nod of a man adding you to a spreadsheet. Maya just looks at you like you've handed her something heavy and precious." }, { memory: { id: 'u6_delhi_yes', t: 'A plus-one to Delhi', d: "Said yes to Riya's wedding on a reunion-dinner video call." } }] },
      { t: "Greet them warmly, and say you'd love to come once the hunt season is over.", if: "S.flags.u6_partner==='maya'", set: { u6_heart: 'surprise' }, run: "var r=S.rel.maya; if(r){ r.trust=Math.min(100,r.trust+2); }",
        then: [{ n: "'Once the season is over,' her father repeats, as if testing the sentence for structural weakness. Then, unexpectedly: 'Sensible.' Maya exhales for the first time in four minutes." }] },
      { t: "Accept the IOU. Valentine's: no phones, no pitch decks, no Dev.", if: "S.flags.u6_partner==='alex'", set: { u6_heart: 'date' }, run: "var r=S.rel.alex; if(r){ r.romance=Math.min(100,r.romance+3); }" },
      { t: "Counter-offer: a group Valentine's hotpot, then the two of you on the roof after.", if: "S.flags.u6_partner==='alex'", set: { u6_heart: 'friends' }, run: "var r=S.rel.alex; if(r){ r.trust=Math.min(100,r.trust+2); }",
        then: [{ c: 'alex', e: 'laugh', t: "You negotiated my Valentine's. You've been in Negotiation Lab, haven't you. Fine. Deal. The roof part is non-negotiable." }] }
    ], q: "A surprise at the reunion" },
    { if: "S.flags.u6_heart==='date'", go: 'u6_valentine' },
    { go: 'u6_terms' }
  ],

  u6_heart_crush: [
    { run: "var F=S.flags; F.u6_crush = F.u5_lights_who || F.u5_heart_who;" },
    { c: 'valentina', t: "New rule! Everyone says their Valentine's wish out loud. The universe is listening. I'm also listening. I'm the universe's assistant." },
    { if: "S.flags.u6_crush==='maya'", then: [{ c: 'maya', e: 'shy', t: "My wish? A Valentine's dinner where nobody mentions a single job. With someone who'd make me laugh." }, { n: "She doesn't look at you when she says it. Very deliberately doesn't look at you." }] },
    { if: "S.flags.u6_crush==='alex'", then: [{ c: 'alex', e: 'shy', t: "A Valentine's where I don't do a bit. Just... an evening. With someone who sees through the bits." }, { n: "He glances at you, then very hard at the steamboat." }] },
    { if: "S.flags.u6_crush==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "A Valentine's evening I haven't scheduled. Someone else plans it. I just show up. That would be... novel." }, { n: "She's looking at her bowl. Her ears have gone pink." }] },
    { choice: [
      { t: "Answer the wish: ask them to Valentine's dinner, just the two of you.", set: { u6_heart_ask: true },
        then: [{ if: "(S.rel[S.flags.u6_crush]||{}).romance >= 6 || S.flags.u5_spark || S.flags.u5_talk==='yes' || S.flags.u5_talk==='slow'", then: [
          { n: "The corridor goes so quiet you can hear the steamboat. Then: 'Yes.' Valentina screams. Rosie shushes her. Rosie is smiling." },
          { set: { u6_heart: 'date' } },
          { run: "var F=S.flags, k=F.u6_crush; if(['single','friends'].indexOf(F.relationship)>=0 || !F.relationship){ F.relationship='slow'; F.date_with=k; } if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+3); }" }
        ], else: [
          { n: "They smile, kind and a little careful. 'Can we start with a coffee after the madness? I don't want our first real date to be the night everyone's watching.' It's not a no. It's a yes with a better timing." },
          { set: { u6_heart: 'friends', u6_coffee_later: true } }
        ] }] },
      { t: "Make your own wish instead: that the whole table is still here next New Year.", add: { 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1, 'noah.friendship': 1 }, set: { u6_heart: 'friends' },
        then: [{ n: "A chorus of 'aww' that is only twenty percent sarcastic. Rosie wipes her eye and blames the chilli." }] },
      { t: "Pass. Your wish is private, and you're keeping it.", add: { confidence: 1 }, set: { u6_heart: 'solo' },
        then: [{ c: 'valentina', t: "Mysterious! I respect it. I will find out. I always find out." }] }
    ], q: "Valentine's wishes" },
    { if: "S.flags.u6_heart==='date'", go: 'u6_valentine' },
    { go: 'u6_terms' }
  ],

  u6_heart_single: [
    { n: "At ten, the lift opens and a small, formidable woman steps out holding a box of Penang tau sar piah. Noah drops his chopsticks. 'Ma?'" },
    { n: "Noah's mother has flown in, unannounced, to 'see the chilli business with my own eyes'. Noah turns the colour of the sambal." },
    { c: 'valentina', t: "Also, announcement! Valentine's night: my Anti-Valentine's Palentine Hotpot. Singles, couples, confused people, all welcome. Dress code: emotionally available." },
    { choice: [
      { t: "Help Noah: walk his mother through the café numbers while he breathes into a paper bag.", add: { 'noah.trust': 4, career: 1 }, set: { u6_heart: 'surprise' },
        then: [{ n: "You show her the reorders from the Tembusu Lane cafés, the costing, the margin per jar. She listens without blinking, then turns to Noah and says one sentence in Hokkien. Noah sits down very suddenly." }, { c: 'noah', e: 'surprised', t: "She said: 'Then do it properly.' That's... that's a blessing. In my family, that's basically a parade." }, { memory: { id: 'u6_noah_ma', t: '“Then do it properly”', d: "Noah's mother, a box of tau sar piah, and a blessing delivered in one sentence." } }] },
      { t: "Sign up for Valentina's hotpot. Being single with friends is its own holiday.", add: { 'maya.friendship': 1, confidence: 1 }, set: { u6_heart: 'friends' },
        then: [{ n: "On Valentine's night, eleven people around a split-pot hotpot play a game called 'Rank Your Worst Date'. Kenji wins with a story involving a sales funnel. Nobody has ever laughed so hard in a Bugis hotpot restaurant." }] },
      { t: "Plan a perfect solo Valentine's: a late film, laksa, and nobody to share the laksa with.", add: { energy: 5, confidence: 1 }, set: { u6_heart: 'solo' },
        then: [{ n: "The film is mediocre. The laksa is transcendent. You walk home along the canal humming, and realise you haven't checked your email in five hours. Bliss." }] },
      { t: "At Valentina's hotpot, flirt with someone you've been noticing. See if it's mutual.", if: "['dating','slow'].indexOf(S.flags.relationship)<0", set: { u6_heart: 'friends' },
        then: [
          { run: "var best=null, v=-1; ['maya','alex','sophia'].forEach(function(k){ var x=(S.rel[k]&&S.rel[k].romance)||0; if(x>v){ v=x; best=k; } }); S.flags.u6_flirt=best; S.flags.u6_flirt_mutual = v>=6;" },
          { if: "S.flags.u6_flirt_mutual", then: [
            { n: "It is mutual. Very. Across the hotpot divide, a dumpling gets passed with unnecessary eye contact. By the end of the night you've agreed to dinner, just the two of you, next week." },
            { set: { u6_heart: 'date' } },
            { run: "var F=S.flags, k=F.u6_flirt; if(['single','friends'].indexOf(F.relationship)>=0 || !F.relationship){ F.relationship='slow'; F.date_with=k; F.u6_crush=k; } if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+3);" }
          ], else: [
            { n: "They laugh at your lines, warmly, and then very kindly steer the conversation to 'what everyone's doing this summer'. Message received. No harm done. Kenji, watching, gives you a sympathetic nod you did not ask for." }
          ] }
        ] }
    ], q: "Valentine's season" },
    { if: "S.flags.u6_heart==='date'", go: 'u6_valentine' },
    { go: 'u6_terms' }
  ],

  u6_valentine: [
    { fade: "February 14|Valentine's Day" },
    { run: "var F=S.flags; F.u6_val_with = F.u6_partner || F.u6_crush || F.date_with;" },
    { if: "S.flags.u6_val_with==='maya'", then: [{ n: "Maya arrives in a dress the colour of marigolds and announces, before hello, that she has banned the words 'internship', 'offer' and 'Kenji' for the evening." }] },
    { if: "S.flags.u6_val_with==='alex'", then: [{ n: "Alex arrives without his phone. He keeps reaching for the empty pocket, like a phantom limb. 'This is terrifying,' he says. 'Let's do it more often.'" }] },
    { if: "S.flags.u6_val_with==='sophia'", then: [{ n: "Sophia arrives exactly on time and says, with visible effort, 'I have not made a plan. You have made the plan. I'm just here.' She is vibrating slightly." }] },
    { choice: [
      { t: "A rooftop restaurant over the bay: S$70 for two, and worth it.", cost: { money: 70 }, set: { u6_val: 'rooftop' },
        then: [{ place: 'rooftop' }, { n: "The city spread out below like a circuit board. Candles that keep blowing out. You give up on the candles and just talk until the staff start stacking chairs." }] },
      { t: "Satay by the river, then a long walk round the bay. Free-ish and perfect.", add: { energy: 2 }, set: { u6_val: 'satay' },
        then: [{ place: 'satay' }, { n: "Twenty sticks, two sugarcane juices, and a walk so long you end up somewhere neither of you recognises. Neither of you minds." }] },
      { t: "Cook together at your flat while Noah is out. Badly. On purpose.", add: { energy: 1 }, set: { u6_val: 'cook' },
        then: [{ place: 'room' }, { n: "The recipe says forty minutes. It takes two hours, four arguments about garlic and one small fire. It is the best meal of the year." }] }
    ], q: "Valentine's Day" },
    { choice: [
      { t: "At the end of the night, ask if you can kiss them.", set: { u6_val_end: 'kiss' }, run: "var k=S.flags.u6_val_with; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+3); }",
        then: [{ n: "They say yes by kissing you first. The city does its usual thing of continuing to exist. You don't notice." }] },
      { t: "Tell them, plainly, that you'd like to keep doing this.", set: { u6_val_end: 'words' }, run: "var k=S.flags.u6_val_with; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+3); }",
        then: [{ n: "'Good,' they say. 'Me too. That was easier than I thought.' It was. It really was." }] },
      { t: "Walk them home and say goodnight at the door. Leave it glowing.", set: { u6_val_end: 'door' }, run: "var k=S.flags.u6_val_with; if(S.rel[k]){ S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2); }" }
    ], q: "The end of the evening" },
    { memory: { id: 'u6_valentine', t: "Valentine's, no pitch decks", d: "One evening in the middle of the hunt where nobody mentioned a job." } },
    { go: 'u6_terms' }
  ],

  u6_terms: [
    { fade: "Friday, 27 February|Tanglin · 12:30 p.m." },
    { place: 'club' },
    { run: "var F=S.flags; F.u6_has_offer = F.u6_track==='holder' || F.internship==='pp' || F.u6_result==='offer' || (F.u6_firm==='hawkr' && F.c6_hawkr_raised);" },
    { n: "Marcus has already ordered for both of you. Eggs Benedict. At lunchtime. Of course." },
    { c: 'marcus', t: "In October I asked your career office about you. Wendy wouldn't tell me anything, which told me everything. You ask questions. I'd rather you asked them inside my building than outside it." },
    { if: "S.flags.internship==='pp'", then: [{ c: 'marcus', t: "So: fourteen thousand a month, up from twelve. Five thousand signing bonus, paid on day one. Vietnam expansion workstream. The most important project in the company." }], else: [{ c: 'marcus', t: "Summer associate, Vietnam expansion. Thirteen and a half thousand a month. Five thousand signing bonus, paid on day one. More than any bank. More than Harbourline. The offer expires next Friday at six. Exploding offers explode. That's the point." }] },
    { choice: [
      { t: "“Why me, really?”", add: { confidence: 1 }, set: { u6_mq: 'why' },
        then: [{ c: 'marcus', t: "Because you're good. And because good people who ask awkward questions are much less awkward when they're on the payroll. I'm being honest. You should find that reassuring." }, { th: "I don't." }] },
      { t: "“Your receivables keep growing faster than your cash. Why?”", if: "S.flags.c5_priya==='ally' || S.flags.c4_evidence==='public' || S.flags.c6_elective==='forensic'", add: { confidence: 2 }, set: { u6_mq: 'receivables' },
        then: [{ c: 'marcus', t: "Ninety-day terms for small merchants. That's how you win a market. Every great company looks scary on paper for a while." }, { c: 'marcus', t: "You've been reading our accounts. Good. Keep reading them. From inside, they make more sense." }] },
      { t: "Eat the eggs. Listen. Give nothing away.", set: { u6_mq: 'listen' },
        then: [{ n: "He talks for twenty minutes about his mother's provision shop and his first investor. He's funny. He's generous. You leave a little too charmed, which is exactly the point." }] }
    ], q: "Lunch with Marcus" },
    { n: "Tasha emails the contract at 3:04 p.m. Thirty-eight pages." },
    { choice: [
      { t: "Read every page tonight, with a pen.", add: { energy: -4, grades: 1 }, set: { u6_read: 'full' }, inc: 'c6p' },
      { t: "Take it to Wendy and the law school's free advice clinic before you sign anything.", add: { energy: -2 }, set: { u6_read: 'clinic' }, inc: ['c6p', 'c6p'],
        then: [{ n: "A volunteer law student and a supervising lawyer read it twice. They give general information, not formal legal advice, and are careful to say so." }] },
      { t: "Skim it. Salary, start date, signature. It's a standard contract.", add: { energy: 2 }, set: { u6_read: 'skim' } }
    ], q: "Thirty-eight pages" },
    { if: "S.flags.u6_read==='full' || S.flags.u6_read==='clinic'", then: [
      { n: "Page 12, Clause 7, Confidentiality: you may not disclose information about the Company 'to any person, authority, regulator or body', including 'information obtained prior to the commencement of employment'." },
      { n: "Page 19, Clause 9, Non-compete: for twelve months after the internship ends, you may not work in 'payments, financial technology, investment or financial advisory' anywhere in ASEAN." },
      { n: "Page 23, Clause 11, Clawback: the S$5,000 bonus is repayable in full if you decline a return offer, or make 'any statement that may reasonably be regarded as disparaging' about the Company within twenty-four months." },
      { if: "S.flags.u6_read==='clinic'", then: [{ n: "The lawyer taps Clause 7. 'Protecting genuine business secrets is normal. Wording that tries to stop someone raising concerns with the authorities, or that reaches back to everything you knew before you joined, is much broader than usual. Ask them to narrow it, in writing.'" }] },
      { th: "Twelve months out of every bank, fund and fintech in Southeast Asia. A bonus that becomes a loan the moment I say no. And a gag that reaches back to October." }
    ], else: [
      { n: "Salary: correct. Start date: correct. Bonus: S$5,000. Somewhere on page 19 there's a paragraph about 'restrictions'. You skim it. It looks like every contract you've ever skimmed." }
    ] },
    { if: "S.flags.c6_elective==='negotiation'", then: [{ th: "Negotiation Lab: the first draft is written by the person who benefits from it." }] },
    { if: "S.flags.u6_result==='waitlist'", then: [{ th: "And my waitlist answer comes 'by mid-March'. This offer explodes next Friday. Of course it does." }] },
    { choice: [
      { t: "Sign it as it is. It's the most money anyone has ever offered you.", set: { u6_terms: 'accepted', u6_pp_signed: true }, add: { career: 1, confidence: -1 },
        then: [{ c: 'marcus', t: "(by text, eleven minutes later) Welcome to the family." }, { if: "S.flags.u6_read==='skim'", then: [{ th: "Done. Easy. Why does my stomach feel like it just signed something too?" }], else: [{ th: "I read it. I signed it anyway. I'll have to live with exactly what I agreed to." }] }] },
      { t: "Renegotiate, in writing: strike the pre-employment and regulator language, narrow the non-compete, drop the 'disparaging' clawback trigger.", if: "S.flags.u6_read!=='skim'", add: { confidence: 2 }, set: { u6_reneg: true },
        then: [
          { me: "(email) I'm keen on the role. Before signing, I'd ask for three changes: Clause 7 limited to confidential information obtained during employment, with an explicit carve-out for disclosures the law permits or protects; Clause 9 limited to six months and direct competitors; Clause 11 triggered only by leaving early, not by statements.", e: 'neutral' },
          { run: "var F=S.flags; F.u6_leverage = !!(F.u6_has_offer || F.u6_cup_referral || F.c6_elective==='negotiation');" },
          { if: "S.flags.u6_leverage", then: [{ sms: 'tasha', t: "Marcus agreed to all three. (I've never seen that happen. Revised contract attached. Honestly: respect.)" }, { set: { u6_reneg_result: 'all' } }], else: [{ sms: 'tasha', t: "Marcus agreed to Clause 7 and Clause 9 as you asked. Clause 11 stays as written: 'the bonus is a bonus, not a gift'. Revised contract attached." }, { set: { u6_reneg_result: 'partial' } }] },
          { choice: [
            { t: "Sign the improved version.", set: { u6_terms: 'renegotiated', u6_pp_signed: true }, add: { career: 1 },
              then: [{ th: "Better than the first draft. Not perfect. Signed with my eyes open." }] },
            { t: "Decline anyway. Being right about the contract doesn't make it the right job.", set: { u6_terms: 'refused' }, add: { confidence: 2 },
              then: [{ c: 'marcus', t: "(by text) You negotiated hard for something you didn't want. Interesting. I'll remember that." }] }
          ], q: "The revised contract" }
        ] },
      { t: "Ask for a week's extension, until your waitlist answer comes.", if: "S.flags.u6_result==='waitlist'", set: { u6_ext: true },
        then: [
          { c: 'marcus', t: "(by phone) No. I don't compete with a waitlist. Either you want to be here or you don't. Friday, six p.m." },
          { choice: [
            { t: "Sign before Friday. A bird in the hand.", set: { u6_terms: 'accepted', u6_pp_signed: true },
              then: [{ th: "The bird has a contract with a non-compete clause. But it's a bird." }] },
            { t: "Let it explode. Bet on the waitlist and yourself.", set: { u6_terms: 'refused' }, add: { confidence: 2 },
              then: [{ n: "Friday, 6:01 p.m. The offer expires. You're on your sofa staring at the clock like it owes you money. Noah brings you a beer and says nothing, perfectly." }] }
          ], q: "Friday, six p.m." }
        ] },
      { t: "Decline the upgrade and keep your original Pinnacle contract.", if: "S.flags.internship==='pp'", set: { u6_terms: 'refused' }, add: { confidence: 1 },
        then: [{ c: 'marcus', t: "You'd rather have less money and fewer strings. That's either very wise or very suspicious. I'll decide which in June." }] },
      { t: "Withdraw from Pinnacle Pay altogether. Clearly, politely, today.", if: "S.flags.internship==='pp'", set: { u6_terms: 'refused', u6_pp_out: true, c6_withdrew: true, c6_withdrew_from: 'pp' }, add: { confidence: 3 },
        then: [{ me: "I appreciate the offer, Marcus. I don't think I'm the right person for this role. I'm withdrawing, and I'll confirm by email today.", e: 'neutral' }, { c: 'marcus', t: "That's a big decision over eggs. I hope you know what you're walking away from. Most people don't, until later." }, { memory: { id: 'u6_withdraw_pp', t: 'Walking away over eggs', d: "You withdrew from Pinnacle Pay, clearly and politely, in person and in writing." } }] },
      { t: "Decline. No amount of money is worth those clauses.", if: "S.flags.internship!=='pp'", set: { u6_terms: 'refused' }, add: { confidence: 2 },
        then: [{ c: 'marcus', t: "(by text) Pity. The door's closing, not closed. Doors in this city have long memories." }] }
    ], q: "Marcus's offer" },
    { run: "var F=S.flags; F.u6_clause7 = !!F.u6_pp_signed && !(F.u6_terms==='renegotiated');" },
    { if: "S.flags.u6_result==='waitlist' && S.flags.u6_track!=='holder'", go: 'u6_second' },
    { go: 'u6_decide' }
  ],

  u6_second: [
    { fade: "Early March|The waitlist" },
    { place: 'library' },
    { run: "S.flags.u6_s_before = S.flags.u6s || 0;" },
    { n: "An email from the firm: 'Before final decisions, we invite reserve candidates to submit a one-page note: what would you do in your first two weeks?' Due Monday, 9 a.m." },
    { choice: [
      { t: "Write it properly: specific, humble, and built on what you heard in the superday.", add: { energy: -5, career: 1 }, inc: ['u6s', 'u6s'], set: { u6_second: 'memo' } },
      { t: "Ask Nurul Rahman for a short reference about the work you actually delivered.", if: "S.flags.u5_founder_intro || S.flags.u6_cup_project==='strong' || S.flags.u6_cup_project==='solid'", inc: ['u6s', 'u6s'], set: { u6_second: 'nurul' },
        then: [{ sms: 'nurul', t: "Done. I told them you saved me from a hospital contract that would have bankrupted me, which is true and also very good marketing for both of us." }] },
      { t: "Get Kenji to mock-grade your note with his rubric.", if: "S.flags.u5_rival_offer==='joined' || S.flags.u5_rival_offer==='countered'", inc: 'u6s', add: { energy: -2 }, set: { u6_second: 'kenji' },
        then: [{ c: 'kenji', t: "Seventy-four percent. Paragraph two apologises to a number again. Fixed. Now eighty-eight." }] },
      { t: "Send something short. You've already shown them who you are.", add: { energy: 2 }, set: { u6_second: 'short' } }
    ], q: "One more page" },
    { run: "var F=S.flags, s=(F.u6_score||0) + ((F.u6s||0) - (F.u6_s_before||0)); F.u6_second_result = s >= 7 ? 'offer' : 'reject'; if(F.u6_second_result==='offer'){ F.u6_audition = F.u6_firm + ':offer'; F.u6_result='offer'; F.u6_from_waitlist=true; }" },
    { if: "S.flags.u6_second_result==='offer'", then: [{ n: "Monday, 4:12 p.m.: 'We're delighted to move you from our reserve list to an offer.' You read it four times, then call your mother, who screams, then calls your father into the room so he can also scream." }, { add: { confidence: 3 } }, { memory: { id: 'u6_waitlist_win', t: 'Off the waitlist', d: 'One more page turned a held breath into an offer.' } }], else: [{ n: "Monday, 4:12 p.m.: 'We have now filled all positions.' The reserve list was a polite door, and it's closed." }, { if: "S.flags.u6_terms==='refused' && S.flags.u6_ext", then: [{ th: "And I let Marcus's offer explode for this. I'd do it again. I think. Ask me in June." }] }] },
    { go: 'u6_decide' }
  ],

  u6_decide: [
    { fade: "March|Your summer" },
    { place: 'room' },
    { n: "Time to decide what your summer actually is. The spreadsheet Sophia would approve of has one row left to fill." },
    { if: "S.flags.u6_pp_signed && S.flags.internship!=='pp' && (S.flags.u6_track==='holder' || S.flags.u6_result==='offer')", then: [{ th: "Two signed contracts, or one contract and one offer. One of them gets an honest phone call this week. That's what makes it a choice and not a trick." }] },
    { choice: [
      { t: "Keep your Strand & Pike offer.", if: "S.flags.internship==='sp' && S.flags.u6_track==='holder'", set: { c6_job: 'sp' }, tag: "Keep" },
      { t: "Keep your Crane Whitfield offer.", if: "S.flags.internship==='ib' && S.flags.u6_track==='holder'", set: { c6_job: 'ib' }, tag: "Keep" },
      { t: "Keep your Lumen AI offer, on the new terms.", if: "S.flags.internship==='ai' && S.flags.u6_track==='holder'", set: { c6_job: 'ai' }, tag: "Keep" },
      { t: "Keep your Tessera offer.", if: "S.flags.internship==='tech' && S.flags.u6_track==='holder'", set: { c6_job: 'tech' }, tag: "Keep" },
      { t: "Stay with Hawkr, stipend or not.", if: "S.flags.internship==='hawkr' && S.flags.u6_track==='holder'", set: { c6_job: 'hawkr' }, add: { 'alex.trust': 2 }, tag: "Keep" },
      { t: "Stay with Pinnacle Pay.", if: "S.flags.internship==='pp' && !S.flags.u6_pp_out", set: { c6_job: 'pp' }, tag: "Pinnacle" },
      { t: "Accept Strand & Pike's offer.", if: "S.flags.u6_firm==='sp' && S.flags.u6_result==='offer'", set: { c6_job: 'sp' }, add: { career: 3 }, tag: "S$8,500/mo",
        then: [{ sms: 'daniel', t: "YES. Terrible coffee on day one. Non-negotiable." }] },
      { t: "Accept Crane Whitfield's offer.", if: "S.flags.u6_firm==='ib' && S.flags.u6_result==='offer'", set: { c6_job: 'ib' }, add: { career: 3 }, tag: "S$10,500/mo",
        then: [{ sms: 'victor', t: "Good. Buy a second shirt. Then a third." }] },
      { t: "Accept Lumen AI's offer.", if: "S.flags.u6_firm==='ai' && S.flags.u6_result==='offer'", set: { c6_job: 'ai' }, add: { career: 3 }, tag: "S$7,000/mo + options",
        then: [{ sms: 'ines', t: "Parfait. The new espresso machine is called Due Diligence. You'll understand why in week two." }] },
      { t: "Accept Tessera's offer.", if: "S.flags.u6_firm==='tech' && S.flags.u6_result==='offer'", set: { c6_job: 'tech' }, add: { career: 3 }, tag: "S$9,000/mo",
        then: [{ sms: 'hana', t: "Welcome! The free lunch is a dangerous lifestyle. You've been warned." }] },
      { t: "Accept Harbourline's summer place.", if: "S.flags.u6_firm==='hl' && S.flags.u6_result==='offer'", set: { c6_job: 'hl' }, add: { career: 4 }, tag: "S$10,500/mo",
        then: [{ sms: 'grace', t: "Wonderful. Our first conversation in June will be about why you said yes. Have a real answer." }] },
      { t: "Join Hawkr for the summer: the round closed, so there's a stipend.", if: "S.flags.u6_firm==='hawkr' && S.flags.internship!=='hawkr' && S.flags.c6_hawkr_raised", set: { c6_job: 'hawkr' }, add: { 'alex.trust': 3 }, tag: "S$1,500/mo",
        then: [{ c: 'alex', e: 'laugh', t: "You absolute lunatic. Welcome. There's a kettle called Series A and we can finally boil it." }] },
      { t: "Take Pinnacle Pay: the contract you signed.", if: "S.flags.u6_pp_signed && S.flags.internship!=='pp'", set: { c6_job: 'pp' }, add: { career: 1 }, tag: "S$13,500/mo",
        then: [{ sms: 'tasha', t: "Confirmed! Start date 2 June. (Welcome. Really.)" }] },
      { t: "Prof. Menon's research assistant role: S$2,200 a month, corporate governance.", if: "S.flags.c5_midterm==='top' || S.flags.c5_ta || S.flags.c5_office || S.flags.c5_recovery || S.stats.grades>=55", set: { c6_job: 'research' }, add: { grades: 2 }, inc: 'c6p', tag: "S$2,200/mo",
        then: [{ c: 'menon', t: "Good. Ten weeks of annual reports. Bring a highlighter, and your scepticism." }] },
      { t: "Go in full-time with Noah and Rosie: about S$1,800 a month as your share.", set: { c6_job: 'noah' }, add: { 'noah.trust': 3 }, inc: 'c6p', tag: "≈S$1,800/mo",
        then: [{ c: 'noah', e: 'laugh', t: "PARTNERS. Rosie! We have a partner! ...She says 'finally, someone who can count'." }] },
      { t: "Join Hawkr with Alex: a stipend if the round closes, equity and noodles if not.", if: "S.flags.internship!=='hawkr' && S.flags.u6_firm!=='hawkr' && S.rel.alex && S.rel.alex.friendship>=12", set: { c6_job: 'hawkr' }, add: { 'alex.trust': 3 }, tag: "Stipend if they raise",
        then: [{ c: 'alex', e: 'smile', t: "Welcome to the loft. Bee's raise decides the stipend. Either way, there's a kettle." }] },
      { t: "No job this summer: rest, study, and search properly for full-time.", set: { c6_job: 'none' }, add: { energy: 6 },
        then: [{ c: 'wendy', t: "A summer to search properly is a plan, not a failure. I'll put you at the top of the full-time list." }] }
    ], q: "Your summer" },
    { run: "var F=S.flags, o=F.c6_ch3_job, j=F.c6_job, held=['sp','ib','ai','tech','pp','hawkr']; F.u6_withdraw_from=null; if(held.indexOf(o)>=0 && j!==o && F.c6_withdrew_from!==o){ var b=({sp:1500,ib:3000,tech:2000}[o]||0) + (['sp','ib','tech','ai'].indexOf(o)>=0 ? (F.bonus_extra||0) : 0); var p=Math.min(S.stats.money,b); S.stats.money-=p; F.c6_bonus_owed=b-p; F.c6_bonus_repaid=p; F.c6_withdrew=true; F.c6_withdrew_from=o; F.u6_withdraw_from=o; } if(F.u6_pp_signed && o!=='pp' && j!=='pp'){ F.c6_withdrew=true; F.u6_pp_withdrew=true; if(!F.c6_withdrew_from) F.c6_withdrew_from='pp'; } if(j!==o){ F.internship=j; } if(!F.c6_withdrew) F.c6_withdrew=false;" },
    { if: "S.flags.u6_withdraw_from", then: [
      { n: "The call is the hardest twelve minutes of your year. You don't invent an excuse. You say what happened, apologise for the inconvenience, and offer to return the signing bonus." },
      { if: "S.flags.c6_bonus_repaid>0", then: [{ n: "You transfer what you received. It stings. It's honest." }] },
      { if: "S.flags.c6_bonus_owed>0", then: [{ n: "You agree a written schedule for the rest from your summer pay. They accept. It isn't comfortable. It's clean." }] },
      { if: "S.flags.u6_withdraw_from==='sp'", then: [{ sms: 'daniel', t: "Disappointed, not angry. You called instead of emailing. That counts. Good luck." }] },
      { if: "S.flags.u6_withdraw_from==='ib'", then: [{ sms: 'victor', t: "Noted. You called. Most people send a two-line email at midnight. I won't forget either thing." }] },
      { if: "S.flags.u6_withdraw_from==='ai'", then: [{ sms: 'ines', t: "Merde. Okay. Thank you for telling me yourself. Come back and build with me one day." }] },
      { if: "S.flags.u6_withdraw_from==='tech'", then: [{ sms: 'hana', t: "Thank you for the honest call. It's our loss." }] },
      { if: "S.flags.u6_withdraw_from==='hawkr'", then: [{ c: 'bee', t: "That's the most grown-up thing anyone's said in this loft. Your equity stays yours for the work you've done. Come to our launch party." }] },
      { if: "S.flags.u6_withdraw_from==='pp'", then: [{ sms: 'tasha', t: "Understood. Best of luck. (Privately: respect.)" }] }
    ] },
    { if: "S.flags.u6_pp_withdrew", then: [{ n: "You call Tasha before you call anyone else. 'I signed in good faith and I'm withdrawing in good faith, before any bonus or work.' Marcus doesn't reply. Tasha does: 'Understood. (Privately: good for you.)'" }] },
    { n: "That night you open the banking app and, for the first time this year, actually look at it for longer than three seconds." },
    { choice: [
      { t: "Buy two proper work outfits for the summer: S$120.", cost: { money: 120 }, add: { confidence: 2 }, set: { u6_budget: 'clothes' },
        then: [{ n: "Sophia comes shopping and vetoes nine items in forty minutes. The two survivors make you look like someone who knows where the meeting room is." }] },
      { t: "Book an early-bird flight home for the August break: S$280.", if: "S.flags.u6_dec!=='home'", cost: { money: 280 }, add: { energy: 2 }, set: { u6_budget: 'flight' },
        then: [{ sms: 'mum', t: "Papa has already cleaned your room. Twice. He says it was 'already dirty'. It wasn't." }] },
      { t: "Build a buffer: no big spending until the first salary actually lands.", add: { grades: 1 }, set: { u6_budget: 'buffer' },
        then: [{ th: "Money promised in June isn't money in March. Noted, highlighted, underlined." }] },
      { t: "Borrow Noah's blazer, Alex's laptop bag and Maya's shoes. Spend nothing.", add: { 'maya.friendship': 1, 'noah.friendship': 1 }, set: { u6_budget: 'borrow' },
        then: [{ n: "Your summer wardrobe is now a group project. Maya's shoes are half a size too big. You stuff tissue in the toes and decide this is character." }] }
    ], q: "The banking app" },
    { go: 'u6_holi' }
  ]
});
