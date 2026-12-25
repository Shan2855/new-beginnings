/* Chapter 2 — Cold Call. Part A: Sunday (four openings that follow Chapter 1's night), Sunday texts, the weekly schedule.
   Parts: ch2.js (A) · ch2_week.js (B: Menon's case, Marcus, the spreadsheet, recruiting, the kitchen)
          ch2_karaoke.js (C: Valentina's birthday, Thursday interviews) · ch2_friday.js (D: the vote, the deadline, the cliffhanger)
   Outline: docs/story/CHAPTER_2.md. Flags: docs/GAME_DESIGN.md. */
STORY.add(2, {
  start: 'sunday',
  scenes: {
    sunday: [
      /* normalise saves from earlier Chapter 1 versions */
      { run: "var F=S.flags; if(F.ch1_kiss===true) F.ch1_kiss=F.ch1_night; if(!F.sophia_credit){ if(F.sophia_confronted) F.sophia_credit='confronted'; else if(F.sophia_private) F.sophia_credit='private'; } if(!F.ch1_night) F.ch1_night='noah';" },
      { fade: "Sunday|Bugis · 9:40 a.m." },
      { place: 'bedroom' },
      { n: "You wake up to eleven notifications, a dry mouth, and the slow realisation that Menon's email was not a dream." },
      { th: "Monday, 8:30. Opening the case. On Marcus Wee's company. And by Friday, a team that can beat Sophia's." },
      { th: "Okay. Coffee first. Panic second." },
      { if: "S.flags.ch1_night==='maya'", go: 'sun_maya' },
      { if: "S.flags.ch1_night==='alex'", go: 'sun_alex' },
      { if: "S.flags.ch1_night==='sophia'", go: 'sun_sophia' },
      { go: 'sun_noah' }
    ],

    sun_maya: [
      { place: 'kopitiam' },
      { n: "Maya has claimed a corner table at the kopitiam with two kopis, a plate of roti john, and the face of someone who has rehearsed a speech." },
      { if: "S.flags.ch1_kiss==='maya'", then: [
        { c: 'maya', e: 'shy', t: "Okay. So. Last night. The moon. The satay. The — you know." },
        { c: 'maya', e: 'laugh', t: "I'm not usually like this. I'm usually the one who gives everyone else advice about this. I have a whole system. The system is on fire." },
        { choice: [
          { t: "\"It was a moment. A really good one. Let's not rush it.\"", add: { 'maya.trust': 4 }, set: { maya_status: 'moment' },
            then: [{ c: 'maya', e: 'smile', t: "A moment. Yes. Good. Moments are great. I love moments." }, { th: "She looks relieved and a tiny bit disappointed. Both are allowed." }] },
          { t: "\"I think it was a start.\"", req: { confidence: 52 }, add: { 'maya.romance': 6, 'maya.trust': 2 }, set: { maya_status: 'start' }, tag: "Romance",
            then: [{ c: 'maya', e: 'surprised', t: "A start." }, { c: 'maya', e: 'flirty', t: "...Okay. Then I'm going to need you to stop looking at me like that before I spill this kopi." }] },
          { t: "\"Let's see where it goes. No labels yet.\"", add: { 'maya.romance': 2, 'maya.friendship': 2 }, set: { maya_status: 'see' },
            then: [{ c: 'maya', e: 'smile', t: "No labels. Very modern. Mummy would faint. I love it." }] }
        ] }
      ], else: [
        { c: 'maya', e: 'laugh', t: "Sunday satay got upgraded to Sunday brunch because I am a professional and also starving." }
      ] },
      { n: "Her phone buzzes. And buzzes. RIYA: a poll. Four lehengas. 'WHICH ONE DIDI. URGENT. MUMMY SAYS GREEN.'" },
      { c: 'maya', e: 'smile', t: "Help me. Riya needs a decision by noon or she'll elope. She won't. But she'll threaten it." },
      { choice: [
        { t: "Pick the red one. Classic.", add: { 'maya.friendship': 2 },
          then: [{ sms: 'riya', t: "RED!!! Didi's friend has TASTE. Who is this person. Bring them to the wedding." }, { c: 'maya', e: 'shy', t: "She means that literally. She will add you to the guest list. She has the power." }] },
        { t: "Pick the green one. Side with Mummy.", add: { 'maya.friendship': 1 },
          then: [{ sms: 'riya', t: "TRAITOR. Mummy has gotten to you. Didi, who is this spy." }, { c: 'maya', e: 'laugh', t: "You've been in the family WhatsApp for one day and you've already started a civil war. I'm so proud." }] },
        { t: "Ask Maya which one SHE would wear.", add: { 'maya.trust': 3, 'maya.romance': 1 },
          then: [{ c: 'maya', e: 'surprised', t: "Me? Nobody asks — the gold one. With the mirror work." }, { c: 'maya', e: 'smile', t: "...I'll tell her gold. Thanks for asking what I like." }] }
      ] },
      { if: "S.flags.maya_wedding==='deferral'", then: [
        { c: 'maya', t: "Also. I wrote the deferral email to the programme office. At 4 a.m. It's either brilliant or a cry for help. Can you read it?" },
        { choice: [
          { t: "Edit it properly with her: tighter, clearer, one ask.", add: { 'maya.trust': 4, grades: 1, energy: -3 }, set: { deferral_email: 'strong' },
            then: [{ n: "You cut it from 900 words to 140. She sends it before she can change her mind, then puts her head on the table and screams quietly." }] },
          { t: "Tell her it's perfect and she should just send it.", add: { 'maya.friendship': 2 }, set: { deferral_email: 'sent' },
            then: [{ th: "It was not perfect. It had a paragraph about her childhood dog. But she's happy." }] }
        ] }
      ] },
      { c: 'maya', e: 'neutral', t: "Okay. Serious face. Menon's email. You and Sophia, team leads. Everyone's already picking sides in the group chat." },
      { c: 'maya', t: "I'm not picking a side. I'm picking a person. I'll tell you on Friday. Don't you dare try to bribe me with satay." },
      { th: "She absolutely wants to be bribed with satay." },
      { go: 'sun_admin' }
    ],

    sun_alex: [
      { place: 'laksa' },
      { if: "S.flags.alex_rematch || S.flags.ch1_kiss==='alex'", then: [
        { n: "Katong. Three laksa stalls in a row, three bowls in three hours, and Alex treating each one like a criminal trial." }
      ], else: [
        { n: "Alex texted at 8 a.m.: 'emergency laksa summit. katong. no excuses.' You are now on your second bowl." }
      ] },
      { if: "S.flags.ch1_kiss==='alex'", then: [
        { c: 'alex', e: 'smirk', t: "Before anything — yes, I remember last night, no, I'm not going to be weird about it, and also I may be slightly weird about it." },
        { c: 'alex', e: 'shy', t: "I don't usually do the 'next morning' part. I usually do the 'disappear charmingly' part." }
      ] },
      { c: 'alex', t: "Stall one: rich, coconut-heavy, the one the food blogs love. Stall two: spicier, thinner, the one the uncles love. Stall three: my secret. Rank them. Honestly." },
      { n: "He's genuinely nervous. You've never seen him nervous about anything." },
      { choice: [
        { t: "Rank stall three first. It really is the best.", add: { 'alex.friendship': 4, 'alex.trust': 2 }, set: { laksa_rank: 'honest' },
          then: [{ c: 'alex', e: 'laugh', t: "YES. Finally. Someone with a tongue. I knew you were special. Mostly I hoped." }] },
        { t: "Rank stall one first. You're a sucker for coconut.", add: { 'alex.friendship': 1 }, set: { laksa_rank: 'coconut' },
          then: [{ c: 'alex', e: 'sad', t: "The blogger one. Wow. I'm going to need a minute. Possibly a week." }, { c: 'alex', e: 'smile', t: "...No, I respect honesty. I'll convert you. Slowly. Over many dinners." }] },
        { t: "Tell him whatever he wants to hear.", add: { 'alex.romance': 1 }, set: { laksa_rank: 'flattered' },
          then: [{ c: 'alex', e: 'smirk', t: "You said three because I'm looking at you hopefully. I can tell. I'm a professional flatterer, you can't flatter me." }] }
      ] },
      { n: "His phone lights up on the table. A banking notification. He flips it face-down a second too late. You saw the number: a balance with far too few digits." },
      { choice: [
        { t: "\"Alex. Talk to me.\"", req: { 'alex.trust': 8 }, add: { 'alex.trust': 5 }, set: { alex_money_seen: 'talked' },
          then: [
            { c: 'alex', e: 'sad', t: "...Severance came in two parts. The second part is 'under review'. Which is corporate for 'we're trying not to pay you'." },
            { c: 'alex', t: "So I'm on a budget. A very elegant, laksa-shaped budget." },
            { if: "S.flags.alex_pact", then: [{ c: 'alex', e: 'smile', t: "You said we'd land me an internship together. I'm going to hold you to that. Very tightly." }] }
          ] },
        { t: "Pay for everything without making a thing of it.", cost: { money: 24 }, add: { 'alex.trust': 3, 'alex.friendship': 2 }, set: { alex_money_seen: 'covered' },
          then: [{ n: "By the time he notices, it's done. He opens his mouth, closes it, and just nods. It's the most honest thing he's said all morning." }] },
        { t: "Pretend you didn't see.", add: { 'alex.friendship': 1 }, set: { alex_money_seen: 'ignored' } }
      ] },
      { c: 'alex', e: 'smirk', t: "Okay. Business. You versus Sophia. The whole cohort is betting. The odds are 3 to 2. For her." },
      { c: 'alex', t: "Before you ask: I haven't decided. She'll ask me. You'll ask me. I'll probably disappoint someone. It's sort of my brand." },
      { go: 'sun_admin' }
    ],

    sun_sophia: [
      { if: "S.flags.offered_stall_visit", then: [
        { place: 'stall' },
        { n: "Toa Payoh, 7 a.m. The hawker centre is already roaring: aunties with trolleys, uncles reading the papers, and a queue twelve people deep at a stall called TAN FAMILY ECONOMIC RICE." },
        { n: "Behind the counter, Sophia in an apron, hair tied back, moving faster than you've ever seen anyone move. Beside her, a small woman with a ladle and the authority of a general." },
        { c: 'sophia', e: 'surprised', t: "You actually came." },
        { c: 'mrstan', t: "This one is your classmate? Can carry tray or not? Dad's back pain, we are short one person. Apron on." },
        { if: "S.flags.ch1_kiss==='sophia'", then: [
          { c: 'sophia', e: 'shy', t: "(to her mother) Ma, this is my... classmate." },
          { choice: [
            { t: "Let \"classmate\" stand. It's her family.", add: { 'sophia.trust': 4 }, set: { sophia_label: 'classmate' },
              then: [{ n: "Sophia's shoulders drop half an inch in relief. Mrs. Tan looks at both of you for a long, knowing second, and says nothing at all." }] },
            { t: "\"Close classmate, Aunty.\" With a smile.", req: { confidence: 55 }, add: { 'sophia.romance': 4, 'sophia.trust': -1 }, set: { sophia_label: 'close' },
              then: [{ c: 'mrstan', t: "Ohhh. Close. Okay." }, { c: 'sophia', e: 'angry', t: "(mouthing) I. Will. Kill. You." }, { n: "She's smiling while she mouths it." }] }
          ] }
        ] },
        { choice: [
          { t: "Work the stall properly. All morning.", add: { 'sophia.trust': 6, 'sophia.friendship': 4, energy: -15 }, set: { stall_helped: true, mrs_tan_approves: true },
            then: [
              { n: "You are terrible at portioning. You give an uncle three scoops of curry chicken. He looks at you like you're the second coming." },
              { c: 'mrstan', t: "Too much! Too much! ...Okay, he is regular, he deserves. Next time two scoops." },
              { n: "By ten, your feet are on fire and the aunties in the queue are calling you 'Sophia's friend' with suspicious emphasis." },
              { c: 'sophia', e: 'smile', t: "You're good at this. Don't tell my mother I said that. She'll offer you a job and I'll have to compete with you here too." },
              { memory: { id: 'tan_stall', t: "Three scoops at Tan Family Economic Rice", d: "Mrs. Tan approved. Mostly." } }
            ] },
          { t: "Bring kopi for everyone and help for an hour.", cost: { money: 12 }, add: { 'sophia.trust': 3, energy: -5 }, set: { stall_helped: 'hour' },
            then: [{ c: 'mrstan', t: "Kopi for everybody. Hmm. Polite. Okay. You can come back." }] }
        ] },
        { c: 'sophia', e: 'sad', t: "Dad keeps saying he's fine. He can't lift the rice pot anymore. I lifted it this morning. He watched me do it and didn't say anything. That's how I know." }
      ], else: [
        { place: 'library' },
        { n: "Sophia texts at 7:02 a.m.: 'Library. Level 4. I booked the good room. Bring the case.' You arrive at 9. She has been there since 7:15." },
        { if: "S.flags.ch1_kiss==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "We're not discussing page forty-two. We're discussing Pinnacle Pay. Sit." }] }
      ] },
      { c: 'sophia', t: "Menon's email. I'll be direct. We both want Harbourline. Only one team gets it. I've thought about it all night." },
      { choice: [
        { t: "\"Then let's be honest rivals. No dirty tricks.\"", add: { 'sophia.trust': 4, 'sophia.friendship': 2 }, set: { rivals_pact: 'clean' },
          then: [{ c: 'sophia', e: 'smile', t: "Honest rivals. Fine. I'll still destroy you. Respectfully." }] },
        { t: "\"Or we merge teams and win together.\"", req: { 'sophia.trust': 14 }, add: { 'sophia.trust': 3 }, set: { merge_floated: true }, tag: "Alliance",
          then: [{ c: 'sophia', e: 'surprised', t: "...Menon would hate it. Which is almost a reason." }, { c: 'sophia', t: "Ask me again on Friday. If your team is weak, the answer is no. If it's strong, maybe." }] },
        { t: "\"May the best team win.\" Leave it there.", add: { confidence: 1 }, set: { rivals_pact: 'cool' } }
      ] },
      { go: 'sun_admin' }
    ],

    sun_noah: [
      { if: "S.flags.rosie_kitchen", then: [
        { place: 'kitchen' },
        { n: "Rosie's Kitchen sits behind a rusting shutter on the ground floor of a block in Bugis. Inside: dust sheets, steel counters, three giant woks, and a photo of a laughing man in a singlet above the stove." },
        { c: 'rosie', t: "My husband. Thirty-one years he cooked here. Every morning four o'clock. He would like this, I think. Young people, noisy, cooking something too spicy." },
        { c: 'noah', e: 'shy', t: "Aunty, I'll look after it. I promise. I'll — I'll keep his photo there." },
        { c: 'rosie', t: "Of course you keep. Who said you can take down? Now. Rent." },
        { n: "She names a number: S$900 a month. Noah's face drains. He has S$600." },
        { choice: [
          { t: "Negotiate warmly: offer to clean and restore it yourselves.", add: { 'noah.trust': 3 },
            then: [
              { check: { stat: 'confidence', dc: 54, label: 'Confidence', bonus: 0,
                pass: [
                  { me: "Aunty, what if we clean it, fix the extractor, repaint — so it looks the way it did when Uncle cooked here? S$600, and you get first jar of every batch.", e: 'smile' },
                  { c: 'rosie', t: "...You are cheeky. Same like him." },
                  { c: 'rosie', t: "Six hundred. And I want chilli every week. And you come to my birthday. Both of you. Wear proper clothes." },
                  { set: { kitchen_deal: 'rosie', kitchen_rent: 600 } }
                ],
                fail: [
                  { c: 'rosie', t: "Clean? Of course you clean. Who else will clean? That is not a discount. That is manners." },
                  { c: 'rosie', t: "Eight hundred. Final. Because you carried the durian." },
                  { set: { kitchen_deal: 'rosie', kitchen_rent: 800 } }
                ] } }
            ] },
          { t: "Offer to cover the gap yourself: S$300 a month for three months.", cost: { money: 300 }, add: { 'noah.trust': 6, 'noah.friendship': 3 }, set: { kitchen_deal: 'rosie', kitchen_rent: 900, paid_kitchen_gap: true },
            then: [{ c: 'noah', e: 'surprised', t: "No. No way. That's — you can't—" }, { me: "I'm an investor now. Investors invest. Shut up and fix the extractor.", e: 'smile' }, { c: 'noah', e: 'laugh', t: "I'm writing this on the napkin. Next to the curry stain." }] },
          { t: "Accept S$900 and help Noah work out how to afford it.", add: { career: 2, 'noah.trust': 2 }, set: { kitchen_deal: 'rosie', kitchen_rent: 900 },
            then: [{ n: "You sit on an upturned crate and do the maths on your phone. At S$14 a jar, he needs 65 extra jars a month just for rent. The cafés would cover it. If they say yes." }] }
        ] },
        { memory: { id: 'rosie_kitchen_keys', t: "The keys to Rosie's Kitchen", d: "His photo stays above the stove." } }
      ], else: [
        { place: 'hawker' },
        { n: "Noah has a list of seven commercial kitchens in Bugis. By noon, you've seen four. One is S$2,400 a month. One is a cupboard. One is a cupboard that costs S$2,400 a month." },
        { c: 'noah', e: 'sad', t: "Maybe it's a sign. Maybe chilli is a hobby. Maybe Clara was right." },
        { if: "S.flags.ignored_rosie || !S.flags.met_rosie", then: [
          { n: "On the way back, at the void deck of your block, Aunty Rosie is wrestling a wardrobe-sized box out of a delivery van. Alone." },
          { choice: [
            { t: "Carry it up. All fourteen floors if you have to.", add: { energy: -10, confidence: 2 }, set: { rosie_forgave: true, helped_rosie: true },
              then: [
                { n: "The lift is out. Of course it is. Fourteen floors. Noah takes the other end. By floor nine you are both making noises you didn't know you could make." },
                { c: 'rosie', t: "...Okay. Okay. Staircase person, you are forgiven." },
                { c: 'rosie', t: "You two, looking for kitchen? Noah's whole face is 'looking for kitchen'. Come Wednesday. I show you something. No promise." },
                { set: { rosie_kitchen_later: true } }
              ] },
            { t: "Keep walking. Not today.", add: { energy: 2 } }
          ] }
        ], else: [
          { c: 'noah', e: 'smile', t: "...No. Forget I said that. Clara called the chilli cute. She also called my car 'brave'. Her judgement is not law." },
          { add: { 'noah.trust': 2 } }
        ] }
      ] },
      { c: 'noah', t: "By the way. Menon's email made the second-year chat. 'First-year opening on Pinnacle Pay.' People are placing bets on whether you cry." },
      { if: "S.flags.noah_secret_known", then: [{ c: 'noah', e: 'shy', t: "Also — I have a final-round interview Thursday. Food company. Operations. Don't tell anyone. If I don't get it, I'm officially the second-year with no job." }, { set: { noah_interview: true } }] },
      { go: 'sun_admin' }
    ],

    sun_texts: [
      { place: 'bedroom' },
      { n: "Back home by evening. Your phone has opinions." },
      { sms: 'mum', t: "Beta, photos of the room please. And of the friends. And of food. Mostly food." },
      { if: "S.flags.harbourline_interview", then: [{ sms: 'recruiter', t: "Grace Lee: confirming Thursday 4 p.m., Harbourline, 40th floor. You'll meet me and our VP, Arjun. Come as you are. Bring a calculator brain." }] },
      { if: "!S.flags.harbourline_interview && S.flags.recruiter_met", then: [{ sms: 'recruiter', t: "Grace Lee: coffee Thursday, 4 p.m., Raffles Place? 20 minutes." }] },
      { if: "S.flags.strand_contact", then: [{ sms: 'recruiter', t: "Strand & Pike: Daniel Ho from our Singapore office would love a chat Thursday. He'll bring a short case. Don't panic." }] },
      { if: "S.flags.marcus_fellowship==='interested' || S.flags.marcus_fellowship==='curious'", then: [{ sms: 'recruiter', t: "Marcus Wee: Fellowship case attached. Due week three. Also: heard you're opening Menon's class on my company tomorrow. Be kind. 😉" }, { set: { marcus_knows_monday: true } }] },
      { sms: 'valentina', t: "HOLA. Valentina here, from the cohort, the one in sequins. WEDNESDAY. KARAOKE. MY BIRTHDAY. You're coming. This is not a question. 🎤🎂" },
      { th: "A week with Menon, Marcus, Sophia, recruiting, money and a karaoke birthday. Something has to give." },
      { choice: [
        { t: "Reply yes to Valentina. Wednesday is sacred.", set: { karaoke: true },
          then: [{ sms: 'valentina', t: "PERFECT. I knew it. I have a playlist for you. You will not enjoy it. You will LOVE it." }] },
        { t: "Decline politely. You need every evening this week.", set: { karaoke: false }, add: { 'maya.friendship': -1 },
          then: [{ sms: 'valentina', t: "Booooo. Okay. I forgive you. I do not forget. 😘" }, { th: "Two more evenings for work. One fewer friend at the party everyone will talk about." }] }
      ] },
      { go: 'schedule' }
    ],

    schedule: [
      { c: 'noah', e: 'smile', t: "Welcome to the real MBA. Not the classes. The calendar. Every hour you spend somewhere is an hour you don't spend somewhere else." },
      { c: 'noah', t: "Pro tip: plan your week tonight, or the week plans you." },
      { if: "S.flags.karaoke", then: [
        { week: { q: "Plan your week", sub: "Monday to Friday. Wednesday night is Valentina's karaoke. Classes are fixed; everything else is your call.", slots: 8, options: [] } }
      ], else: [
        { week: { q: "Plan your week", sub: "Monday to Friday, every evening free. Classes are fixed; everything else is your call.", slots: 10, options: [] } }
      ] },
      { run: "S.flags.case_deep = (S.flags.wk_case||0) >= 2;" },
      { if: "!S.flags.wk_case", then: [{ th: "I didn't block any time for the Pinnacle Pay case. Menon is going to eat me alive." }] },
      { if: "(S.flags.wk_case||0) >= 2", then: [{ th: "Two full sessions on the case. Every footnote. I'm as ready as I'll ever be." }] },
      { if: "S.flags.wk_tutor", then: [{ th: "And some money coming in from tutoring. My bank account sends its regards." }] },
      { go: 'mon_am' }
    ]
  }
});

/* The weekly schedule options, shared by both versions of the week (8 or 10 slots). */
(function () {
  const OPTS = [
    { id: 'case', t: "Read the Pinnacle Pay case", desc: "One session gets you the basics. Two finds what's hidden in the footnotes.", add: { grades: 2 }, max: 3 },
    { id: 'recruit', t: "Recruit teammates", desc: "Coffee, lunches, corridor conversations. Each slot is one more person you can approach.", add: { career: 1 }, cost: { energy: 2 }, max: 3 },
    { id: 'iprep', t: "Interview prep", desc: "Practise cases and stories for Thursday.", add: { career: 2 }, cost: { energy: 2 }, max: 2, if: "S.flags.harbourline_interview || S.flags.recruiter_met || S.flags.strand_contact" },
    { id: 'office', t: "Menon's office hours", desc: "Twenty minutes with the man himself. Terrifying. Possibly useful.", add: { grades: 2 }, max: 1 },
    { id: 'kitchen', t: "Noah's kitchen", desc: "Clean, repaint, fix the extractor, cook the first big batch.", add: { 'noah.trust': 2, 'noah.friendship': 1 }, cost: { energy: 4 }, max: 2, if: "S.flags.kitchen_deal" },
    { id: 'fellow', t: "Marcus's fellowship case", desc: "Due week three. A payments-market sizing. Paid fellowships are rare.", add: { career: 2 }, cost: { energy: 3 }, max: 2, if: "S.flags.marcus_fellowship==='interested' || S.flags.marcus_fellowship==='curious'" },
    { id: 'tutor', t: "Paid tutoring: undergrad statistics", desc: "Wendy's list. S$80 a session. Undergrads ask a lot of questions.", add: { money: 80 }, cost: { energy: 5 }, max: 3 },
    { id: 'study', t: "Study group with Maya and Alex", desc: "Half studying, half snacks, all gossip.", add: { grades: 1, 'maya.friendship': 2, 'alex.friendship': 2 }, max: 2 },
    { id: 'gym', t: "Gym or a run along the river", desc: "Clears the head. Builds the nerve.", add: { confidence: 2 }, cost: { energy: 3 }, max: 2 },
    { id: 'home', t: "Video call home", desc: "Mum wants food photos. Dad wants the bathroom tour again.", add: { confidence: 2, energy: 3 }, max: 1 },
    { id: 'rest', t: "Rest. Actually rest.", desc: "Sleep, aircon, a terrible TV show. Recharge.", add: { energy: 8 }, max: 4 }
  ];
  window.NB.story.ch[2].scenes.schedule.forEach(s => { if (s.then) s.then.concat(s.else || []).forEach(x => { if (x.week) x.week.options = OPTS; }); });
})();
