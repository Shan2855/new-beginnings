/* Chapter 8 (stakes upgrade) — Part B: four genuinely different weekends.
   home (free): Rosie's wedding order, the Block 14 vs Block 12 Void Deck Olympics, a livestream, a one-day-only call
                from a venture partner (u8_surprise 'adaeze_call'; u8_adaeze met/video/missed).
   daytrip (S$20): the Ubin Challenge rally, a monkey, a pink bicycle, a storm that cancels the last boat
                (u8_surprise 'boat_cancelled').
   staycation (S$150–260): an overbooked hotel (u8_surprise 'booking_cancelled'), the Beach Iron Team games, a bathrobe
                in a wedding photo.
   regional (S$320–460): a passport scare, Noah's mother's market challenge, a cancelled flight home
                (u8_surprise 'flight_change'; u8_flight paid/bus/free_rebook), Penang Hill.
   Saturday scenes end at u8_night; Sunday-morning scenes (…4) go to u8_repair. Competition result: u8_comp won/lost.
   Romance moments exist on every budget; nothing romantic or social is locked behind the expensive trip. */
STORY.scenes(8, {
  /* ======================= Block 14 at home (free) ======================= */
  u8_home1: [
    { fade: 'Saturday|Rosie’s kitchen · 7:40 a.m.' },
    { place: 'kitchen' },
    { n: "At 7:40 a.m. someone bangs on your door with the rhythm of a person who has never once been told to wait. Aunty Rosie, in an apron, holding a tray." },
    { c: 'rosie', t: "Noah is in Penang. I have a wedding order. Three hundred curry puffs by noon. You are Noah today. Wash your hands. Not like that. Like a surgeon." },
    { choice: [
      { t: "Fold. Slowly, carefully, the way she shows you. Ask about the recipe.", add: { energy: -3, confidence: 1 }, set: { u8_puff: 'fold' },
        then: [{ c: 'rosie', t: "(folding without looking) My husband folded like you. Slow. Careful. He said a curry puff is a promise you can eat. He was a romantic. Also a terrible businessman. I did the money." }] },
      { t: "Volunteer for the frying. How hard can hot oil be?", set: { u8_puff: 'fry' },
        then: [
          { check: { stat: ['energy', 'confidence'], dc: 45, label: 'Energy + Confidence',
            pass: [{ n: "You find the rhythm: in, turn, out, rest. By the fortieth batch Rosie stops watching you. By the hundredth she hums. That's a promotion." }, { add: { confidence: 2 } }],
            fail: [{ n: "The first batch comes out the colour of a tyre. Rosie looks at it for a long time. “Those ones are for you,” she says. You eat six. They're delicious. They're also carbon." }, { add: { energy: -2 } }] } }
        ] },
      { t: "Negotiate first: “Three hundred puffs is a shift. What's the rate, Aunty?”", set: { u8_puff: 'wage' },
        then: [{ c: 'rosie', t: "(a slow, impressed squint) Negotiating with Rosie. Noah never dared. Okay. Forty dollars and all the broken ones. You fold like a banker, but you ask like a businessman." }, { add: { money: 40, energy: -3 } }, { toast: "Rosie's wedding order · +S$40" }] }
    ], q: '300 curry puffs' },
    { if: "S.flags.c8_with==='friends'", then: [
      { n: "By nine, the group arrives, summoned by your panicked text. Valentina is given the clipboard. Alex is banned from the fryer after one look. Sophia folds with frightening precision. Maya talks to Rosie about the wedding like they're old colleagues." },
      { if: "S.flags.c8_rivalwho==='kenji'", then: [{ n: "Kenji arrives with a laminated folding guide he made overnight from a YouTube video. Rosie reads it, says “wrong”, and throws it away. He is devastated and then, ten minutes later, excellent." }] }
    ] },
    { if: "S.flags.c8_with==='partner'", then: [
      { n: "Your partner turns up at nine with kopi, and Rosie looks them up and down like a customs officer." },
      { c: 'rosie', t: "You. Are you serious about this one? This one doesn't eat vegetables. I see the rubbish. I see everything." }
    ] },
    { if: "S.flags.c8_with==='solo'", then: [
      { c: 'rosie', t: "Why are you alone on a Saturday? Young people. Always alone with a phone. Here. Fold. Folding is company." }
    ] },
    { choice: [
      { t: "Make the kitchen a game: whoever folds the ugliest puff has to sing at the void deck tonight.", add: { confidence: 1, 'maya.friendship': 1, 'alex.friendship': 1 }, set: { u8_kitchen: 'game' },
        then: [{ n: "The ugliest puff, by unanimous verdict, is yours. It looks like a small, angry hat. Rosie keeps it on the windowsill “as a warning”." }] },
      { t: "Ask Rosie how she started. Properly. You've never asked.", set: { u8_kitchen: 'story' },
        then: [{ c: 'rosie', t: "1979. A cart. A borrowed wok. My mother-in-law said I would fail in a month. She said it every month for eleven years. Then she died and I cried, because who was I going to prove wrong?" }, { add: { confidence: 1 } }] },
      { t: "Work in silence and let the radio do the talking.", add: { energy: 2 }, set: { u8_kitchen: 'quiet' },
        then: [{ n: "Teresa Teng, the hiss of oil, the slap of dough. It's the most peaceful three hours of your summer and you are being shouted at for half of it." }] }
    ], q: 'The kitchen' },
    { go: 'u8_home2' }
  ],
  u8_home2: [
    { fade: 'Saturday|Block 14 void deck · 2:00 p.m.' },
    { place: 'c8_voiddeck' },
    { n: "The Residents' Committee has declared it: the annual Void Deck Olympics, Block 14 versus Block 12. A banner. Plastic chairs. A trophy that is a durian husk spray-painted gold." },
    { c: 'unclelim', t: "(from the Block 12 side, in a singlet and slippers) Block 14 again? Last year you lost so badly your aunties moved to Block 12. Who is this? New blood? Thin blood." },
    { c: 'rosie', t: "This one is Noah's replacement. Very clever. Very slow at folding. Be afraid." },
    { n: "Stakes: the winning block gets the barbecue pit tonight. The losing block sweeps the void deck on Sunday morning. In front of everyone. With the RC aunty livestreaming." },
    { choice: [
      { t: "Carrom. You versus Uncle Lim, undefeated since 1998.", set: { u8_event: 'carrom' }, tag: 'Carrom' },
      { t: "The chapteh relay. Speed, chaos, a feathered shuttlecock and your dignity.", set: { u8_event: 'chapteh' }, tag: 'Chapteh' },
      { t: "The karaoke round. Rosie's personal favourite. Judged by the aunties.", set: { u8_event: 'karaoke' }, tag: 'Karaoke' }
    ], q: 'Pick your event' },
    { if: "S.flags.u8_event==='carrom'", then: [
      { n: "Uncle Lim breaks like a man who's been breaking since before you were born. Three pieces in. He offers you a sweet. It's psychological warfare." },
      { choice: [
        { t: "Go for the double-rebound queen shot. All or nothing.", then: [{ check: { stat: ['grades', 'confidence'], dc: 50, label: 'Academics + Confidence',
          pass: [{ n: "Angle, force, prayer. The striker kisses two cushions and nudges the queen in like it's apologising. Uncle Lim stares at the board. Then at you. Then he laughs, a huge laugh, and slaps the table." }, { inc: ['u8_cp', 'u8_cp'] }],
          fail: [{ n: "The striker kisses two cushions, then a third, then flies off the board and hits the RC aunty's phone. The livestream gets a close-up of the ceiling. Uncle Lim wins with grace and one more sweet." }] } }] },
        { t: "Play safe. Defend. Make him earn every piece.", inc: 'u8_cp', add: { energy: -2 },
          then: [{ n: "It takes forty minutes. It's the slowest carrom game in the history of Block 14. You lose by one piece, but Uncle Lim is sweating, and the Block 12 aunties are worried. Moral victory, and a point for nerve." }] },
        { t: "Ask him, mid-game, for one tip. Honestly.", add: { confidence: 1 },
          then: [{ c: 'unclelim', t: "(surprised; then, quietly) Your wrist is stiff. Like a banker. Loose wrist. Like this." }, { n: "You loosen your wrist. You sink two in a row. He nods, as if he's just lost and won at the same time." }, { inc: 'u8_cp' }] }
      ], q: 'Uncle Lim breaks' }
    ] },
    { if: "S.flags.u8_event==='chapteh'", then: [
      { n: "Four players a side, one feathered chapteh, kick it to the next person without it touching the ground. Block 12 has a retired PE teacher. Block 14 has you." },
      { choice: [
        { t: "Take the anchor leg. Big kick, high arc, total commitment.", then: [{ check: { stat: ['energy', 'confidence'], dc: 48, label: 'Energy + Confidence',
          pass: [{ n: "You catch it on your instep, flick it up, and send it soaring over the finish line in an arc that a teenager films in slow motion. The aunties lose their minds." }, { inc: ['u8_cp', 'u8_cp'] }],
          fail: [{ n: "Big kick. High arc. Wrong direction. It lands in a drain. A small boy retrieves it with tremendous seriousness. Block 12 wins the heat." }] } }] },
        { t: "Organise the team: short passes, no heroics, pass to the auntie who's secretly brilliant.", inc: 'u8_cp', add: { career: 1 },
          then: [{ n: "The secretly brilliant auntie turns out to be terrifyingly brilliant. Block 14 wins the heat on teamwork. You get a high five from a woman in her seventies that bruises." }] },
        { t: "Play for laughs. Spin before every kick.", add: { 'maya.friendship': 1, 'alex.friendship': 1, energy: -1 },
          then: [{ n: "You lose the heat. You win the crowd. The RC aunty's livestream comment section is just the word “SPIN” forty times." }] }
      ], q: 'The chapteh relay' }
    ] },
    { if: "S.flags.u8_event==='karaoke'", then: [
      { n: "A karaoke speaker with a disco light, a microphone with a frayed cable, twelve aunties on plastic chairs with scorecards made from the backs of calendars." },
      { choice: [
        { t: "Teresa Teng. Rosie's favourite. Sing it straight and mean it.", then: [{ check: { stat: 'confidence', dc: 46, label: 'Confidence',
          pass: [{ n: "You sing it straight. Halfway through, Rosie joins in from her chair, and then three aunties, and then Uncle Lim, grudgingly, from the Block 12 side. The scorecards all say 10." }, { inc: ['u8_cp', 'u8_cp'] }],
          fail: [{ n: "You forget the second verse and hum it with confidence. The aunties give you a 6 for effort and a 9 for “nice face”. Average: respectable." }, { inc: 'u8_cp' }] } }] },
        { t: "Duet with Rosie. She'll pretend to refuse.", add: { confidence: 1 },
          then: [{ n: "She refuses twice, then takes the mic like a woman who used to sing at weddings in 1982, which she did. You are her backing vocalist. You are honoured." }, { inc: 'u8_cp' }] },
        { t: "Something with a rap verse. Shock the aunties.", then: [{ check: { stat: ['confidence', 'energy'], dc: 52, label: 'Confidence + Energy',
          pass: [{ n: "The aunties are shocked. Then delighted. One of them does a hand gesture she must have learned from a grandchild. Scorecards: 10, 10, “WAH”." }, { inc: ['u8_cp', 'u8_cp'] }],
          fail: [{ n: "The aunties are shocked. They stay shocked. One gives you a 2 and a sympathetic pat. Rosie pretends not to know you." }] } }] }
      ], q: 'The karaoke round' }
    ] },
    { n: "Somewhere in the middle of it, you realise the RC aunty has been livestreaming the entire Olympics to the Block 14 Residents' Facebook page. It has 3,000 views. Your face is in most of them." },
    { choice: [
      { t: "Own it. Wave at the camera, do a victory dance, shout hello to Mum.", add: { confidence: 2 }, set: { u8_funny: 'wave' },
        then: [{ sms: 'mum', t: "Why are you on your aunty's Facebook dancing at a void deck?? Your aunty shared it. Your aunty's whole church has seen it. Your father says your dancing has not improved since 2004." }] },
      { t: "Dive behind a pillar. Too late. The pillar is also on camera.", add: { energy: -1 }, set: { u8_funny: 'pillar' },
        then: [{ n: "The clip of you diving behind a pillar becomes the most-watched moment of the stream. Someone adds a dramatic sound effect. You are, briefly, a Block 14 meme." }] },
      { t: "Grab the phone and interview Uncle Lim live, like a sports reporter.", add: { confidence: 1, career: 1 }, set: { u8_funny: 'reporter' },
        then: [{ c: 'unclelim', t: "(to the camera) This one? Good wrist now. Last year Block 14 had nobody. This year Block 14 has one clever idiot. Next year, maybe two." }] }
    ], q: 'Going viral (in Block 14)' },
    { fade: 'Saturday|3:50 p.m.' },
    { n: "3:50 p.m. The final round is about to start when your phone rings. Unknown number. You nearly decline it. You don't." },
    { c: 'adaeze', t: "Is this {name}? Adaeze Okafor, Tidewater Ventures. Wendy gave me your number. I'm in Singapore for one day, my four-thirty cancelled, and someone told me you were the person who fixed a real problem this summer instead of just describing it. Coffee at Tanjong Pagar, forty minutes from now? Yes or no. I don't do maybe." },
    { if: "S.flags.u5_founder_intro", then: [{ th: "The Case Cup founder introduction. This is where that thread was always going." }] },
    { choice: [
      { t: "Yes. Leave the final, grab a cab, go.", cost: { money: 15 }, set: { u8_surprise: 'adaeze_call', u8_adaeze: 'met', u8_left_final: true }, tag: 'Taxi S$15',
        then: [
          { n: "You apologise to Rosie, who waves you off with a spatula. Forty minutes later you're opposite a woman in a blazer with a laugh that turns heads, and she asks you three questions that are harder than any interview you've ever had." },
          { c: 'adaeze', t: "Good. You don't pretend to know things. I'm going to remember your name, which is rarer than you'd think. Send me one page on what you'd build. No deadline. People who need a deadline aren't who I'm looking for." },
          { add: { career: 3, confidence: 2 } }
        ] },
      { t: "Ask for a video call tomorrow instead: “I'm captaining my block in the Void Deck Olympics.”", set: { u8_surprise: 'adaeze_call' },
        then: [{ check: { stat: ['confidence', 'career'], dc: 48, label: 'Confidence + Career',
          pass: [{ c: 'adaeze', t: "(a big laugh) The Void Deck Olympics. Fine. That's the most Singaporean sentence I've heard all year. Sunday, eight a.m. Win your thing." }, { set: { u8_adaeze: 'video' } }, { add: { career: 1, confidence: 1 } }],
          fail: [{ c: 'adaeze', t: "I'm on a plane tomorrow at seven. It was today or another year. No hard feelings. Good luck with your... Olympics." }, { set: { u8_adaeze: 'missed' } }] } }] },
      { t: "“I'm sorry, I can't today.” Stay with your block.", set: { u8_surprise: 'adaeze_call', u8_adaeze: 'missed' },
        then: [{ c: 'adaeze', t: "Understood. Today was today. Maybe another year." }, { th: "A venture partner, one day only, and I said no for a durian husk spray-painted gold. I hope it was the right call. I don't know that it was." }] }
    ], q: 'Forty minutes from now' },
    { if: "S.flags.u8_left_final", then: [
      { n: "Without you, Block 14 loses the final by a single point. Rosie reports it by voice note in a tone of operatic grief. “We sweep tomorrow. You sweep the most.”" },
      { set: { u8_comp: 'lost' } }
    ], else: [
      { if: "(S.flags.u8_cp||0) >= 2", then: [
        { n: "The final scores are read from the back of an RC calendar. Block 14 wins by two. Rosie lifts the gold durian husk above her head like the World Cup. Uncle Lim shakes your hand and says, “Next year, I destroy you.” It's the warmest threat you've ever received." },
        { set: { u8_comp: 'won' } }, { add: { confidence: 2 } }
      ], else: [
        { n: "The final scores are read from the back of an RC calendar. Block 12 wins by one. Uncle Lim does a slow victory lap in his slippers. Block 14 sweeps tomorrow. Rosie blames the chapteh, the weather and “the young people's knees”." },
        { set: { u8_comp: 'lost' } }
      ] }
    ] },
    { go: 'u8_home3' }
  ],
  u8_home3: [
    { fade: 'Saturday|Block 14 · 7:30 p.m.' },
    { place: 'c8_voiddeck' },
    { if: "S.flags.u8_comp==='won'", then: [{ n: "The barbecue pit is yours. Satay, chicken wings, corn and a pot of Rosie's curry. Block 12 is invited, because Rosie is a gracious winner, which means she'll mention it for a year." }] },
    { if: "S.flags.u8_comp!=='won'", then: [{ n: "Block 12 has the barbecue pit, but Uncle Lim, magnanimous in victory, invites Block 14 over “so you can watch how winners eat”. Nobody says no to free satay." }] },
    { choice: [
      { t: "Bring something to the table: buy a tub of satay for everyone.", cost: { money: 20 }, add: { confidence: 1, 'maya.friendship': 1 }, set: { u8_bbq: 'satay' },
        then: [{ n: "Twenty dollars of satay disappears in four minutes. Uncle Lim takes three sticks and says you're “not bad for a banker”. You're not a banker. You don't correct him." }] },
      { t: "Bring the broken curry puffs. Rosie's leftovers are better than most restaurants.", add: { energy: 2 }, set: { u8_bbq: 'puffs' },
        then: [{ n: "The broken puffs are the hit of the night. Rosie pretends she didn't make them. Everyone knows she made them." }] },
      { t: "Man the grill so the uncles can rest. Smoke in your eyes, compliments in your ears.", add: { energy: -2, career: 1 }, set: { u8_bbq: 'grill' },
        then: [{ n: "You burn exactly one wing and get yelled at by exactly four uncles. By the end of the night you've been given grilling advice in three languages and one of them has offered you his daughter's number. You decline politely." }] }
    ], q: 'The barbecue' },
    { if: "S.flags.c8_with==='partner'", then: [{ n: "Later, your partner steals a plastic chair next to yours under the void deck lights, and you share a plate, and nobody's watching except four aunties, who are definitely watching." }, { run: "var k=S.flags.c8_partner;if(S.rel[k])S.rel[k].romance=Math.min(100,S.rel[k].romance+2);" }] },
    { n: "An auntie from Block 12 corners you by the satay. Her nephew is “also an intern” and “also very clever” and she would like you to “give him some tips” right now, by phone, at a barbecue." },
    { choice: [
      { t: "Take the call. Ten minutes of honest advice for a nervous stranger.", add: { career: 1, confidence: 1, energy: -1 }, set: { u8_nephew: 'call' },
        then: [{ n: "The nephew is nineteen and terrified. You tell him the three things you wish someone had told you in January. He says “thank you” four times. His auntie gives you a whole tub of achar." }] },
      { t: "Give her your email and promise a proper chat next week.", set: { u8_nephew: 'email' },
        then: [{ n: "She writes your email on a satay stick wrapper and puts it in her bra for safekeeping. You'll never be sure it arrived." }] },
      { t: "“Aunty, tonight I'm off duty.” Smile, and offer her a chicken wing instead.", add: { energy: 1 }, set: { u8_nephew: 'wing' },
        then: [{ n: "She takes the wing, considers you, and says, “Good. Young people must rest.” Then she corners someone else." }] }
    ], q: 'The nephew' },
    { go: 'u8_night' }
  ],
  u8_home4: [
    { fade: 'Sunday|Block 14 · 9:00 a.m.' },
    { place: 'c8_voiddeck' },
    { if: "S.flags.u8_comp==='lost'", then: [
      { n: "Sunday, nine a.m. Block 14 sweeps the void deck. The RC aunty livestreams it. Uncle Lim supervises from a plastic chair with a kopi, offering notes." },
      { choice: [
        { t: "Sweep like a champion. Turn it into a show.", add: { confidence: 2 }, set: { u8_sweep: 'show' },
          then: [{ n: "You sweep with flourishes. You sweep with a dance. The livestream gets more views than the Olympics did. Uncle Lim, defeated by entertainment, joins in." }] },
        { t: "Challenge Uncle Lim to a rematch: if you win, Block 12 sweeps.", then: [{ check: { stat: ['grades', 'confidence'], dc: 52, label: 'Academics + Confidence',
          pass: [{ n: "Loose wrist. Queen, first shot. Uncle Lim drops his kopi. Block 12 sweeps. History is made. The RC aunty is crying." }, { set: { u8_rematch: 'won' } }, { add: { confidence: 3 } }],
          fail: [{ n: "He beats you in seven minutes and then helps you sweep anyway, which is somehow worse and better." }, { set: { u8_rematch: 'lost' } }] } }] }
      ], q: 'Losers sweep' }
    ], else: [
      { n: "Sunday, nine a.m. Block 12 sweeps. Uncle Lim does it in his singlet with the dignity of a man who knows he'll be back." },
      { choice: [
        { t: "Grab a broom and help. Winners can sweep too.", add: { confidence: 1, career: 1 }, set: { u8_sweep: 'help' },
          then: [{ c: 'unclelim', t: "(squinting) A winner who sweeps. Hm. Okay. Next year I only destroy you a little." }] },
        { t: "Bring Uncle Lim a kopi and talk carrom strategy.", cost: { money: 2 }, set: { u8_sweep: 'kopi' },
          then: [{ c: 'unclelim', t: "Strategy? Strategy is: practise forty years. That's all. No MBA. Forty years." }] }
      ], q: 'Winners watch' }
    ] },
    { if: "S.flags.u8_adaeze==='video'", then: [
      { n: "At eight, before any of it, you took Adaeze's video call on the stairwell in a T-shirt. She asked two questions and laughed at your answer to the second." },
      { c: 'adaeze', t: "Send me one page. What you'd build, why you, why now. People who need a deadline aren't who I'm looking for." }
    ] },
    { go: 'u8_repair' }
  ],

  /* ======================= Pulau Ubin day trip (S$20) ======================= */
  u8_ubin1: [
    { fade: 'Saturday|Changi Point jetty · 8:10 a.m.' },
    { place: 'c8_jetty' },
    { n: "The bumboat leaves when it has twelve passengers. Not eleven. Not eleven and a very persuasive MBA student. Twelve. It has nine." },
    { c: 'boatman', t: "Twelve. Then go. Eleven, wait. Nine, sit down, drink kopi, enjoy life." },
    { choice: [
      { t: "Pay for the three empty seats so everyone can just go.", cost: { money: 13 }, add: { 'maya.friendship': 1 }, set: { u8_boat: 'paid' },
        then: [{ n: "S$13.50 for three ghosts. The uncle accepts the money with the expression of a man who has seen this exact impatience every Saturday for thirty years." }] },
      { t: "Buy a kopi and wait like a local.", cost: { money: 2 }, add: { energy: 3 }, set: { u8_boat: 'wait' },
        then: [{ n: "Twenty minutes of sea breeze and kopi-o. Three cyclists arrive. The boat leaves. You've learned something about patience you'll forget by Monday." }] },
      { t: "Recruit three strangers from the queue for the next boat.", set: { u8_boat: 'recruit' },
        then: [{ check: { stat: 'confidence', dc: 42, label: 'Confidence',
          pass: [{ n: "A German couple and a very old man with a fishing rod. The boat leaves. The old man tells you the best fishing spot on Ubin. You'll never use it. You'll remember it forever." }, { add: { confidence: 2 } }],
          fail: [{ n: "You approach a family who turn out to be waiting for a different boat to a different island. Awkward. Then three cyclists arrive anyway. The boat leaves. Your dignity stays at the jetty." }] } }] }
    ], q: 'Twelve passengers' },
    { place: 'c8_ubin' },
    { n: "Ubin: red earth, wooden houses on stilts, rental bikes in every colour of rust, and a silence so complete after the city that it rings." },
    { if: "S.flags.c8_with==='friends'", then: [{ c: 'valentina', t: "THE UBIN CHALLENGE. Four checkpoints. Teams of two. Photo at each one. First team back to the jetty eats free tonight; last team buys the chilli crab. I've made laminated cards. Yes, I own a laminator now." }] },
    { if: "S.flags.c8_with!=='friends'", then: [{ c: 'boatman', t: "(at the bike shop, which he also owns) Ubin Challenge card. Four checkpoints, photo each. Back in three hours, free coconut. Nobody does it in three hours. Tourists cry. Good luck." }] },
    { choice: [
      { t: "The coastal route. Long, flat, beautiful. Pace yourself.", add: { energy: -3 }, set: { u8_route: 'coast' }, inc: 'u8_cp',
        then: [{ n: "Mangroves, herons, a wild boar that looks at you like you owe it money. You make steady time. Steady wins rallies, apparently." }] },
      { t: "Straight over Puaka Hill. Short, steep, brutal.", set: { u8_route: 'hill' },
        then: [{ check: { stat: 'energy', dc: 45, label: 'Energy',
          pass: [{ n: "Your thighs file a formal complaint halfway up. You ignore it. At the top, the whole island spreads out green and gold, and you're twenty minutes ahead." }, { inc: ['u8_cp', 'u8_cp'] }],
          fail: [{ n: "You push the bike up the last two hundred metres, sweating like a confession. You're ahead on distance. You're behind on oxygen." }, { add: { energy: -4 } }] } }] },
      { t: "Ask the bike-rental uncle for his shortcut. Every island has one.", add: { confidence: 1 }, set: { u8_route: 'shortcut' },
        then: [{ c: 'boatman', t: "(lowering his voice) Behind the temple. Left at the dog. Not the black dog. The brown dog. If the brown dog is sleeping, wait." }, { n: "The brown dog is sleeping. You wait. It works. You arrive at checkpoint two twelve minutes ahead of everyone, with a story nobody believes." }, { inc: 'u8_cp' }] }
    ], q: 'Which way?' },
    { go: 'u8_ubin2' }
  ],
  u8_ubin2: [
    { fade: 'Saturday|Chek Jawa · 12:40 p.m.' },
    { place: 'c8_ubin' },
    { n: "Checkpoint three, the Chek Jawa boardwalk. You lean your bike against a railing for one photograph. When you turn around, a long-tailed macaque is sitting in your basket, holding your bag of snacks and your laminated challenge card." },
    { choice: [
      { t: "Chase it. Those snacks were expensive. That card is laminated.", add: { energy: -3 }, set: { u8_monkey: 'chase' },
        then: [{ n: "You chase a monkey down a boardwalk past a school group and a wedding photographer. The monkey wins. The school group cheers for the monkey. The photographer gets a once-in-a-career shot of you mid-lunge." }] },
      { t: "Negotiate: offer it the banana in exchange for the card.", set: { u8_monkey: 'trade' },
        then: [{ check: { stat: 'confidence', dc: 40, label: 'Confidence',
          pass: [{ n: "It considers the banana. It considers the card. It takes the banana and drops the card, like a hostage exchange in a very small film. You get your card back. You lose your banana. Fair." }, { inc: 'u8_cp' }],
          fail: [{ n: "It takes the banana. It keeps the card. It looks at you as if to say, “You thought this was a negotiation?” You photograph the checkpoint with your phone instead and hope Valentina accepts digital." }] } }] },
      { t: "Let it go. It's the monkey's island. You're just visiting.", add: { energy: 2 }, set: { u8_monkey: 'zen' },
        then: [{ n: "The monkey eats your crackers with great delicacy, one by one, while making eye contact. It's the most expensive nature documentary you've ever watched." }] }
    ], q: 'The heist' },
    { n: "Lunch is a zinc-roofed stall at the crossroads: one auntie, two dishes, a dog asleep under the counter and a hand-written sign that says “NO WIFI. TALK TO EACH OTHER.”" },
    { choice: [
      { t: "Nasi lemak and an iced Milo. Fuel for the final leg.", cost: { money: 6 }, add: { energy: 4 }, set: { u8_ubin_lunch: 'eat' },
        then: [{ n: "The sambal is so good you ask for the recipe. The auntie says, “Come back and I teach.” She says it like she means it and like nobody ever comes back." }] },
      { t: "Skip lunch and push on while the others eat. Every minute counts.", add: { energy: -2 }, inc: 'u8_cp', set: { u8_ubin_lunch: 'skip' },
        then: [{ n: "You eat a squashed cereal bar on the bike. Your stomach makes a noise like an argument. You're ten minutes ahead." }] },
      { t: "Share one plate and the table with a family of strangers. Obey the sign.", cost: { money: 3 }, add: { confidence: 1, energy: 2 }, set: { u8_ubin_lunch: 'share' },
        then: [{ n: "The family's grandfather was born on Ubin. He tells you where the quarry swimming spot used to be and which house was the old cinema. You leave knowing an island instead of just riding through it." }] }
    ], q: 'NO WIFI' },
    { n: "Final leg. Two kilometres from the jetty, your bike chain snaps with a sound like a small gunshot. Ahead, abandoned outside a kampong house, a child's bicycle: pink, with streamers, and a bell shaped like a cat." },
    { choice: [
      { t: "Ride the pink bike to the finish with total dignity.", add: { confidence: 2 }, set: { u8_pink: 'ride' },
        then: [{ n: "Knees at your ears, streamers flying, cat bell ringing at every bump. You cross the finish line to a standing ovation from a coach of Malaysian tourists. Later you return the bike and leave S$5 and a note of thanks in the basket." }, { add: { money: -5 } }, { inc: 'u8_cp' }] },
      { t: "Carry your broken bike the whole way. Honour demands it.", add: { energy: -5 }, set: { u8_pink: 'carry' },
        then: [{ n: "Two kilometres. A bicycle on your shoulder like a cross. Halfway, an uncle on a motorbike offers you a lift. You refuse. He shakes his head at the folly of youth and rides alongside you anyway for company." }] },
      { t: "Flag down the bike-rental uncle's van. Is it cheating? It's adapting.", set: { u8_pink: 'van' },
        then: [{ n: "The van gets you there first. Valentina inspects the van's tyre tracks on your photograph and disqualifies you with the face of a referee who has seen it all. You laugh so hard you have to sit on the jetty." }, { run: "S.flags.u8_cp=0;" }] }
    ], q: 'The pink bicycle' },
    { if: "(S.flags.u8_cp||0) >= 2", then: [
      { n: "You're first back to the jetty. First! Out of everyone! The uncle hands over a coconut with a straw and the faint respect of a man who has seen ten thousand tourists cry." },
      { set: { u8_comp: 'won' } }, { add: { confidence: 2 } }
    ], else: [
      { n: "You're last back to the jetty, or close enough that it doesn't matter. The uncle hands you a coconut anyway “for suffering”. Valentina announces the losers. You are among them. The chilli crab is on you." },
      { set: { u8_comp: 'lost' } }
    ] },
    { go: 'u8_ubin3' }
  ],
  u8_ubin3: [
    { fade: 'Saturday|Pulau Ubin · 5:10 p.m.' },
    { place: 'c8_ubin' },
    { n: "At ten past five the sky over the strait goes the colour of a bruise. At quarter past, the first drops hit the red earth like coins. At twenty past, the bumboat uncle closes the jetty gate." },
    { c: 'boatman', t: "No more boat. Lightning. Maybe ten o'clock, maybe tomorrow. The sea decides. Not me. Not you. Definitely not you." },
    { set: { u8_surprise: 'boat_cancelled' } },
    { th: "Stranded. On an island. With no plan, sand in my shoes, and the people I came with. Okay. Okay. This is either a disaster or a story." },
    { c: 'mdmyeo', t: "(appearing under an umbrella like a fairy godmother with opinions) City people. Every storm. Every time. I have rooms. Thirty-five dollars, with breakfast. Or the porch for free, if you help me clean prawns." },
    { choice: [
      { t: "A real room. S$35, with breakfast. You've earned a bed.", cost: { money: 35 }, add: { energy: 6 }, set: { u8_stay: 'room' },
        then: [{ n: "A small room with a fan, a mosquito net and a window full of rain. It's the most luxurious thing you've ever paid thirty-five dollars for." }] },
      { t: "The porch, and the prawns. Free, and Mdm Yeo will tell stories.", add: { energy: -2, confidence: 1 }, set: { u8_stay: 'porch' },
        then: [{ c: 'mdmyeo', t: "(handing you a bucket and a knife) Head off. Vein out. Not like that. Aiyo. Like this. In 1975 the whole island did this every night. Now everyone has a phone. Phones cannot clean prawns." }] },
      { t: "The bus-shelter by the jetty. Free, miserable, technically shelter.", add: { energy: -6 }, set: { u8_stay: 'shelter' },
        then: [{ n: "You last forty minutes in the shelter before Mdm Yeo walks past, looks at you, sighs, and points at her porch. You're too wet to argue." }] }
    ], q: 'The last boat' },
    { if: "S.flags.c8_with==='friends'", then: [
      { if: "S.flags.u8_comp==='lost'", then: [
        { n: "Mdm Yeo's neighbour runs a seafood kitchen out of his front room, and the rally's losers owe the winners chilli crab." },
        { if: "S.flags.u8_hero", then: [{ c: 'valentina', t: "The Hero does not pay. The Tribunal has ruled. Sit down and crack a claw." }] },
        { if: "!S.flags.u8_hero", then: [
          { choice: [
            { t: "Pay up. Chilli crab for the winners, with fried mantou.", cost: { money: 38 }, add: { energy: 3, 'maya.friendship': 1 }, set: { u8_crab: 'paid' },
              then: [{ n: "The crab is enormous. The sauce is a religious experience. You pay S$38 and feel like a philanthropist." }] },
            { t: "Plead poverty. Offer to do every winner's dishes instead.", add: { energy: -2, 'alex.friendship': 1 }, set: { u8_crab: 'dishes' },
              then: [{ n: "Valentina accepts the plea under the hardship clause. You wash plates by torchlight in a kampong kitchen while the others eat crab and narrate your suffering. It's the best you've laughed all month." }] }
          ], q: 'Losers buy the crab' }
        ] }
      ] }
    ] },
    { if: "S.flags.c8_with==='partner'", then: [{ n: "You and your partner share a plate of Mdm Yeo's prawn noodles on the porch, rain hammering the zinc roof, knees touching under a table built for children. It's not the weekend you planned. It's better." }, { run: "var k=S.flags.c8_partner;if(S.rel[k])S.rel[k].romance=Math.min(100,S.rel[k].romance+3);" }] },
    { if: "S.flags.c8_with==='solo'", then: [{ n: "Mdm Yeo feeds you prawn noodles and tells you about the island in 1975: the quarries, the dances, the boy she nearly married. You listen until the rain stops. You've never felt less alone on your own." }] },
    { fade: 'Saturday|9:30 p.m.' },
    { n: "The storm passes. Mdm Yeo points into the mangroves. “Fireflies. Only after rain. Go. Quietly.”" },
    { choice: [
      { t: "Go. Quietly.", add: { energy: 2, confidence: 1 }, set: { u8_fireflies: 'go' },
        then: [{ n: "A whole tree, pulsing with tiny lights, in the dark. Nobody speaks. Nobody films. It's the first thing all summer that no one has tried to photograph." }] },
      { t: "Stay on the porch and learn Mdm Yeo's card game.", add: { grades: 1 }, set: { u8_fireflies: 'cards' },
        then: [{ c: 'mdmyeo', t: "This game, my grandmother taught me. You lose. You will always lose. That is the game." }] }
    ], q: 'After the rain' },
    { go: 'u8_night' }
  ],
  u8_ubin4: [
    { fade: 'Sunday|Pulau Ubin · 7:10 a.m.' },
    { place: 'c8_jetty' },
    { n: "The first boat back leaves at seven-ten. The sea is glass. Mdm Yeo stands on the jetty and waves you off like you're family, which, after a night of prawns, you sort of are." },
    { choice: [
      { t: "Promise to come back and help with the prawns. Mean it.", add: { confidence: 1 }, set: { u8_ubin_bye: 'promise' },
        then: [{ c: 'mdmyeo', t: "Everybody says. Nobody comes. ...You, maybe. You cleaned prawns badly but with feeling." }] },
      { t: "Buy a jar of her sambal for the flat.", cost: { money: 8 }, set: { u8_ubin_bye: 'sambal' },
        then: [{ n: "Eight dollars. Noah will say it's better than his. Noah will be lying, but kindly." }] }
    ], q: 'The first boat' },
    { go: 'u8_repair' }
  ],

  /* ======================= Sentosa staycation (S$150–260) ======================= */
  u8_stay1: [
    { fade: 'Saturday|Sentosa · 11:20 a.m.' },
    { place: 'c8_sentosa' },
    { n: "The hotel lobby: marble, a fountain, a smell of lemongrass that costs extra. You arrive sweaty, holding a confirmation email like a passport." },
    { c: 'clerk', t: "I'm so sorry. We have... a situation. The hotel is overbooked. Your room has been released. We can offer a refund, or a room at our partner hotel for a small top-up, or..." },
    { set: { u8_surprise: 'booking_cancelled' } },
    { if: "S.flags.u7_spend==='buffer'", then: [{ th: "This is literally what the buffer is for. My heart rate doesn't even change. June me, I owe you a drink." }, { add: { energy: 2 } }] },
    { choice: [
      { t: "Charm and calm: explain, smile, ask what's possible “if anything opens up”.", set: { u8_book: 'charm' },
        then: [{ check: { stat: 'confidence', dc: 48, label: 'Confidence',
          pass: [{ n: "You're kind to her, which she is clearly not used to today. She types for a long time. “A sea-view room just came back. No extra charge. Please don't tell anyone.” You won't. You'll tell everyone." }, { set: { u8_book: 'upgrade' } }, { add: { confidence: 2 } }],
          fail: [{ n: "She's sorry. She's very sorry. She's been sorry to forty people today. Then, a small mercy: “I can comp breakfast.” You take the partner hotel, and breakfast." }, { set: { u8_book: 'partner_free' } }] } }] },
      { t: "Take the partner hotel. Pay the S$60 top-up and stop thinking about it.", cost: { money: 60 }, set: { u8_book: 'partner' },
        then: [{ n: "The partner hotel is fine. The view is of a carpark and a sliver of sea between two buildings. You call it “the sea view” for the rest of the weekend, defiantly." }] },
      { t: "Take the refund and book the capsule hostel down the road. Pocket the difference.", add: { money: 70 }, set: { u8_book: 'capsule' }, tag: '+S$70 back',
        then: [{ n: "A capsule: a tube with a curtain, a reading light and the soundtrack of a stranger's snoring. S$70 back in your account. You feel like a very small astronaut who has won." }] }
    ], q: 'Overbooked' },
    { choice: [
      { t: "The luge. Twice. Because once is never enough.", cost: { money: 27 }, add: { confidence: 2, energy: -1 }, set: { u8_stay_day: 'luge' },
        then: [{ n: "The second run, you take the hairpin too fast and scream a word that echoes off the hill. A family behind you applauds." }] },
      { t: "The free beach. Swim, sleep, repeat.", add: { energy: 6 }, set: { u8_stay_day: 'beach' },
        then: [{ n: "You fall asleep on the sand and wake up with a hat-shaped tan line and the deep peace of someone with nowhere to be." }] },
      { t: "The pool, a book, and a cocktail you'll regret on the receipt.", cost: { money: 18 }, add: { energy: 4 }, set: { u8_stay_day: 'pool' },
        then: [{ n: "S$18 for a drink with a paper umbrella. The umbrella is the best part. You keep it." }] }
    ], q: 'Until three' },
    { go: 'u8_stay2' }
  ],
  u8_stay2: [
    { fade: 'Saturday|Siloso Beach · 3:30 p.m.' },
    { place: 'c8_sentosa' },
    { n: "The hotel's Beach Iron Team games: tug-of-war, a sandcastle engineering contest and a relay that involves carrying water in your cupped hands. The prize: a free dinner for the winning team at the beach club." },
    { if: "S.flags.c8_with==='friends'", then: [{ c: 'sophia', e: 'smirk', t: "(already captaining) Teams of four. I'm drafting. I've watched you all play games for a year. I have data." }] },
    { if: "S.flags.c8_with==='partner'", then: [{ n: "It's teams of two for couples. Your opponents include a honeymooning pair from Seoul who are terrifyingly coordinated and a retired couple from Ipoh who have clearly done this before." }] },
    { if: "S.flags.c8_with==='solo'", then: [{ n: "You're drafted onto a team of three retirees from Ipoh who need a fourth. They call you “the young one”. They have a strategy. It's ruthless." }] },
    { choice: [
      { t: "Sandcastle engineering. Foundations, drainage, a moat with an overflow channel.", set: { u8_iron: 'castle' },
        then: [{ check: { stat: ['grades', 'career'], dc: 46, label: 'Academics + Career',
          pass: [{ n: "Your castle survives the judge's bucket of water. The others collapse. The judge, a lifeguard of nineteen, says “structurally sound” like it's the highest praise in the world. It is." }, { inc: ['u8_cp', 'u8_cp'] }],
          fail: [{ n: "Your moat floods the foundations. The tower tilts, then lies down, like it's tired. Everyone saw it happen in slow motion." }] } }] },
      { t: "Anchor the tug-of-war. Dig in. Refuse to let go.", set: { u8_iron: 'tug' },
        then: [{ check: { stat: ['energy', 'confidence'], dc: 48, label: 'Energy + Confidence',
          pass: [{ n: "You lean back, dig your heels into the sand, and refuse. The other team goes over like dominoes. You lie on the sand afterwards, wheezing, victorious, covered in beach." }, { inc: ['u8_cp', 'u8_cp'] }],
          fail: [{ n: "You dig in. The sand doesn't. You slide forward like a sledge and end up face-first at the line. The retirees from Ipoh are disappointed in you." }] } }] },
      { t: "The water relay. Strategy: walk, don't run. Spill nothing.", inc: 'u8_cp', add: { confidence: 1 }, set: { u8_iron: 'relay' },
        then: [{ n: "Everyone else runs and spills. You walk like a waiter in a fancy restaurant. You don't win the relay but you win the points for volume. Slow, steady, smug." }] }
    ], q: 'Beach Iron Team' },
    { if: "(S.flags.u8_cp||0) >= 2", then: [{ n: "Your team wins on aggregate. A lifeguard hangs a plastic medal around your neck. Free dinner at the beach club tonight." }, { set: { u8_comp: 'won' } }, { add: { confidence: 2 } }],
      else: [{ n: "The honeymooners from Seoul win. They bow. You bow. Everyone bows. Second place gets a voucher for a drink you'll never redeem." }, { set: { u8_comp: 'lost' } }] },
    { fade: 'Saturday|5:40 p.m.' },
    { n: "Back at the hotel, you step out to grab ice in the hotel bathrobe. The door clicks shut behind you. The keycard is inside. The ice machine is in the lobby. The lobby is hosting a wedding photoshoot." },
    { choice: [
      { t: "Walk through the photoshoot with the confidence of a man in a tuxedo.", add: { confidence: 2 }, set: { u8_robe: 'confident' },
        then: [{ n: "The photographer, inspired, asks you to stand in the background of one shot “for texture”. You are in the bride and groom's wedding album forever, a figure in a bathrobe, holding an ice bucket, nodding approvingly." }] },
      { t: "Ask the bride, who looks friendly, to help.", add: { energy: 1 }, set: { u8_robe: 'bride' },
        then: [{ n: "She laughs so hard her mascara needs fixing. Her new husband calls reception for you. You get your keycard and a slice of wedding cake. It's the best-tasting embarrassment of your life." }] },
      { t: "Sprint for the lifts and hope.", add: { energy: -2 }, set: { u8_robe: 'sprint' },
        then: [{ n: "You sprint. The belt doesn't. The groom's grandmother sees more of you than anyone in your family ever has. She gives you a thumbs up. You will think about this in the shower for the rest of your life." }] }
    ], q: 'The bathrobe' },
    { go: 'u8_stay3' }
  ],
  u8_stay3: [
    { fade: 'Saturday|Sentosa · 8:00 p.m.' },
    { place: 'c8_sentosa' },
    { if: "S.flags.u8_comp==='won'", then: [{ n: "Dinner at the beach club, on the house. Feet in the sand, candles in jars, the sea doing its best impression of a postcard. You didn't pay for any of it. That makes it taste better." }] },
    { if: "S.flags.u8_comp!=='won'", then: [
      { choice: [
        { t: "Food court: chicken rice and a lime juice.", cost: { money: 15 }, add: { energy: 3 }, set: { u8_dinner: 'foodcourt' },
          then: [{ n: "The best chicken rice on Sentosa costs exactly what chicken rice costs everywhere. You feel like you've beaten the system." }] },
        { t: "Beach club dinner, feet in the sand.", if: "S.flags.u8_cap!=='tight' && !(S.flags.u8_hero && S.flags.c8_with==='friends')", cost: { money: 70 }, add: { energy: 3, confidence: 2 }, set: { u8_dinner: 'club' },
          then: [{ n: "Seventy dollars, candles in jars, a sunset the colour of a mango. You'll remember this one. Your bank will too." }] },
        { t: "Group dinner at the beach club. The Tribunal's Hero eats free.", if: "S.flags.u8_hero && S.flags.c8_with==='friends'", add: { energy: 3, confidence: 2 }, set: { u8_dinner: 'hero' },
          then: [{ c: 'valentina', t: "Hero, sit. Everyone else, wallets out. This is called accountability." }] },
        { t: "Supermarket picnic on the hotel balcony. Crisps, fruit, the view.", cost: { money: 8 }, add: { energy: 2 }, set: { u8_dinner: 'picnic' },
          then: [{ n: "Crisps, mangoes and a bottle of something fizzy on a balcony that faces a carpark. It's perfect. You have no notes." }] }
      ], q: 'Dinner' }
    ] },
    { n: "On the walk back, a busker on the boardwalk is playing a ukulele cover of a song you all pretend not to know. He spots you and points: “You! Request!”" },
    { choice: [
      { t: "Request something ridiculous and sing along, badly, with full commitment.", add: { confidence: 2, energy: -1 }, set: { u8_busker: 'sing' },
        then: [{ n: "A ukulele power ballad. Strangers join in. A child dances. You tip S$2 and feel like you've bought the whole night." }, { add: { money: -2 } }] },
      { t: "Tip him and keep walking. Some nights are for listening.", cost: { money: 5 }, set: { u8_busker: 'tip' },
        then: [{ n: "He plays you a slow one as you walk away. The sea joins in, sort of." }] },
      { t: "Smile, shake your head, and walk on.", add: { energy: 1 }, set: { u8_busker: 'pass' } }
    ], q: 'The busker' },
    { if: "S.flags.c8_with==='partner'", then: [{ n: "Later, your partner reaches across the table and steals the last bite of yours, and then, instead of eating it, feeds it to you. It's disgusting. It's lovely. You both pretend not to notice the waiter noticing." }, { run: "var k=S.flags.c8_partner;if(S.rel[k])S.rel[k].romance=Math.min(100,S.rel[k].romance+3);" }] },
    { go: 'u8_night' }
  ],
  u8_stay4: [
    { fade: 'Sunday|Sentosa · 8:30 a.m.' },
    { place: 'c8_sentosa' },
    { n: "Hotel breakfast: a buffet with eleven kinds of bread and one sad pot of kaya. Everyone eats like they're trying to get their money's worth, which they are." },
    { choice: [
      { t: "Smuggle two croissants out for Noah. It's tradition now.", add: { 'noah.friendship': 1 }, set: { u8_brekkie: 'smuggle' },
        then: [{ n: "You wrap them in a napkin with the guilt of a jewel thief. They'll be squashed by the time Noah sees them. He'll eat them like trophies." }] },
      { t: "Leave a proper note for the clerk who dealt with the overbooking. She had a terrible day.", add: { confidence: 1, career: 1 }, set: { u8_brekkie: 'note' },
        then: [{ n: "Four lines, her name, the word “kind”. On your way out she sees it and does a tiny, private fist-pump behind the desk." }] }
    ], q: 'Sunday breakfast' },
    { n: "Checkout is at eleven. The front desk offers a late checkout until two for S$40, “subject to availability”, which after yesterday sounds like a joke." },
    { choice: [
      { t: "Pay for the late checkout and have one more slow, air-conditioned morning.", if: "S.flags.u8_book!=='capsule'", cost: { money: 40 }, add: { energy: 4 }, set: { u8_checkout: 'late' },
        then: [{ n: "Three extra hours of a bed you didn't have to make. You spend them mostly lying diagonally across it, as a statement." }] },
      { t: "Leave the bags with the concierge and spend the morning on the free beach.", add: { energy: 2, confidence: 1 }, set: { u8_checkout: 'beach' },
        then: [{ n: "The beach on a Sunday morning belongs to joggers, dog walkers and you. The sea is flat. You float on your back and think about absolutely nothing for twenty glorious minutes." }] },
      { t: "Check out early and get home to prep for Monday.", add: { career: 1 }, set: { u8_checkout: 'early' },
        then: [{ th: "The responsible choice. I hate it slightly. Tuesday me will be grateful." }] }
    ], q: 'Checkout' },
    { go: 'u8_repair' }
  ],

  /* ======================= Penang (S$320–460) ======================= */
  u8_pen1: [
    { fade: 'Friday|Changi Terminal 4 · 9:30 p.m.' },
    { place: 'c8_airport' },
    { n: "Terminal 4 at night: clean, quiet, a giant digital screen playing an animation of a Peranakan shophouse that you watch for far too long. Noah is at the check-in counter, holding the cooler box like a newborn." },
    { n: "You reach into your bag for your passport. It is not in the pocket where you put it. It is not in the other pocket. It is not in the pocket you didn't put it in." },
    { choice: [
      { t: "Stop. Breathe. Empty the bag on the floor, item by item.", add: { energy: -1, confidence: 1 }, set: { u8_passport: 'search' },
        then: [{ n: "Charger, socks, a novel, three receipts, a single loose curry puff from Rosie (why?), and, in the laptop sleeve, the passport, looking innocent. You put everything back. A cleaner who watched the whole thing gives you a slow clap." }] },
      { t: "Call Noah from three metres away in total panic.", add: { 'noah.friendship': 2 }, set: { u8_passport: 'noah' },
        then: [{ c: 'noah', e: 'laugh', t: "(on the phone, looking at you) I can see you. Check the laptop sleeve. It's always the laptop sleeve. My mother has a saying about the laptop sleeve. She has never owned a laptop." }] },
      { t: "Sprint for a taxi home to look for it. S$30, no time to think.", cost: { money: 30 }, set: { u8_passport: 'taxi' },
        then: [{ n: "Halfway down the taxi rank you put your hand in your laptop sleeve to check your phone and find the passport. You pay the uncle for the ninety seconds he drove. He has seen this before. Everyone has seen this before." }] }
    ], q: 'The passport' },
    { c: 'officer', t: "(at immigration, looking at your sweaty face and your passport) Holiday?" },
    { n: "You say “yes” in a voice so high it sounds like a question. The officer stamps your passport with a thud that you feel in your soul. “Enjoy,” he says, flatly, like a threat." },
    { fade: 'Saturday|George Town · 9:00 a.m.' },
    { place: 'c8_kopitiam' },
    { n: "George Town in the morning: pastel shophouses, trishaws, the smell of coffee and charcoal. Noah's family kopitiam is three tables, a counter, a ceiling fan older than Noah and, behind the counter, a woman who has been waiting for you since Tuesday." },
    { c: 'noahma', t: "You are the Singapore friend. You are thinner than in the photos. Sit. Eat. Then talk. Never the other way." },
    { choice: [
      { t: "Hand her a proper gift: a box of Singapore pineapple tarts from the airport.", if: "S.flags.c8_with!=='solo'", cost: { money: 40 }, add: { 'noah.friendship': 1 }, set: { u8_gift: 'tarts' },
        then: [{ c: 'noahma', t: "Pineapple tarts. From the airport. Expensive. Silly. Very good. You can come back." }] },
      { t: "Give her the gift you budgeted for: a hand-painted tile from a Joo Chiat shop.", if: "S.flags.c8_with==='solo'", add: { 'noah.trust': 1 }, set: { u8_gift: 'tile' },
        then: [{ c: 'noahma', t: "(turning it over in her hands) Joo Chiat. My mother was from Joo Chiat. Did Noah tell you that? He didn't tell you. You just... knew. Hm." }] },
      { t: "Bring a jar of Rosie's chilli. To a chilli family. Bold.", set: { u8_gift: 'chilli' },
        then: [{ n: "A silence falls over the kopitiam. Noah's mother opens the jar, sniffs, tastes it on a spoon, and says nothing for six seconds. Then: “Rosie. Tiong Bahru Rosie? Tell her I want the recipe.” Noah hides his face." }] }
    ], q: 'The gift' },
    { go: 'u8_pen2' }
  ],
  u8_pen2: [
    { fade: 'Saturday|Chowrasta market · 10:30 a.m.' },
    { place: 'u8_market' },
    { c: 'noahma', t: "Challenge. Every guest, every year. Pairs. Buy everything for my char kway teow. Under forty ringgit. No English if you can help it. Winners eat first. Losers wash the wok. The wok is very big." },
    { choice: [
      { t: "Pair with Noah. He knows the stalls. It's practically cheating.", add: { 'noah.friendship': 2 }, set: { u8_pair: 'noah' }, inc: 'u8_cp',
        then: [{ c: 'noah', t: "I'm not allowed to talk. My mother's rule for me specifically. I will point. I'm a very good pointer." }] },
      { t: "Pair with your partner. Romance at a wet market.", if: "S.flags.c8_with==='partner'", set: { u8_pair: 'partner' },
        run: "var k=S.flags.c8_partner;if(S.rel[k])S.rel[k].romance=Math.min(100,S.rel[k].romance+2);",
        then: [{ n: "Holding hands past the fish stall is surprisingly romantic, until a fish flaps and you both scream." }] },
      { t: "Pair with whoever looks most lost.", if: "S.flags.c8_with==='friends'", add: { 'alex.friendship': 1, 'maya.friendship': 1 }, set: { u8_pair: 'friend' },
        then: [{ n: "It's Alex, holding a bunch of chives like a bouquet. He has already spent eleven ringgit on chives. “They looked important,” he says." }] },
      { t: "Go alone. You against the market.", if: "S.flags.c8_with==='solo'", add: { confidence: 1 }, set: { u8_pair: 'solo' } }
    ], q: 'Pick your partner' },
    { n: "Flat rice noodles, prawns, cockles, chives, bean sprouts, eggs, lap cheong, and the one thing Noah's mother refuses to name. Forty ringgit. Go." },
    { choice: [
      { t: "Haggle with numbers on your phone calculator and a lot of smiling.", set: { u8_haggle: 'calc' },
        then: [{ check: { stat: ['confidence', 'grades'], dc: 46, label: 'Confidence + Academics',
          pass: [{ n: "You show the prawn auntie “15” on your phone. She shows you “22”. You show “18” and a sad face. She laughs and shows “18” and adds a handful of cockles for the sad face. Thirty-eight ringgit total. Victory." }, { inc: ['u8_cp', 'u8_cp'] }],
          fail: [{ n: "You type the wrong number. You offer to pay 81 ringgit for prawns. The auntie, being honest, refuses to accept more than 25. You're under budget by accident and over-confident on purpose." }, { inc: 'u8_cp' }] } }] },
      { t: "Ask the stallholders what Noah's mother usually buys. They'll know.", add: { 'noah.trust': 1 }, set: { u8_haggle: 'ask' },
        then: [{ n: "They know. Of course they know. Every stall gives you exactly her order, at her prices, and the fishmonger adds the unnamed ingredient with a wink. You've basically been given the answers to the exam." }, { inc: ['u8_cp', 'u8_cp'] }] },
      { t: "Buy the best of everything and blow the budget. Flavour first.", set: { u8_haggle: 'splurge' },
        then: [{ n: "Fifty-two ringgit. Magnificent prawns. Disqualified. Noah's mother looks at the prawns, then at you, then at the prawns. “Losers wash the wok. But I keep the prawns.”" }] }
    ], q: 'Forty ringgit' },
    { if: "(S.flags.u8_cp||0) >= 2", then: [{ n: "Winners. You eat first, at the family table, the char kway teow smoky and perfect. Noah's dad nods at you once, which Noah later explains is the equivalent of a medal." }, { set: { u8_comp: 'won' } }, { add: { confidence: 2 } }],
      else: [{ n: "Losers. The wok is very big. You wash it in the back kitchen, the one with the new tiles and the new exhaust fan, and realise as you scrub that this is the room Noah's father built for his son." }, { set: { u8_comp: 'lost' } }] },
    { n: "Lunch is loud: uncles, a cousin's baby, Noah's mother cooking for twenty as if it's a light snack. Noah's father, a retired engineer of few words, sits next to you and says, apropos of nothing: “The car was fine.”" },
    { choice: [
      { t: "“I'm sure the car was fine, uncle.”", add: { 'noah.friendship': 1 }, set: { u8_car: 'fine' },
        then: [{ n: "Four uncles turn to you in horror. “The car was NOT fine.” A forty-minute debate about a 1994 Proton begins. Noah's father looks at you like you're the only person who has ever understood him." }] },
      { t: "“What happened to the car?”", set: { u8_car: 'ask' },
        then: [{ c: 'noahpa', t: "(after a long pause) I bought it because my wife said don't. It broke down on the bridge. My son was six. He held my hand and said “Papa, the car is resting.” ...The car was not fine. My son was." }, { add: { 'noah.trust': 2 } }] },
      { t: "Say nothing and pass him the chilli. Some men just want the chilli.", add: { energy: 1 }, set: { u8_car: 'chilli' },
        then: [{ n: "He takes the chilli. He nods. You have communicated more in that moment than in some entire MBA seminars." }] }
    ], q: 'The car' },
    { go: 'u8_pen3' }
  ],
  u8_pen3: [
    { fade: 'Saturday|George Town · 4:40 p.m.' },
    { place: 'c8_penang' },
    { n: "4:40 p.m. Your phone buzzes on the five-foot way. An airline email with the subject line “Important changes to your booking”, which is never good news in the history of email." },
    { n: "Your Sunday 8 p.m. flight home is cancelled. The free rebooking: Monday, 11:45 a.m. Landing 1:05 p.m. You're due at work at nine." },
    { set: { u8_surprise: 'flight_change' } },
    { if: "S.flags.u7_manager==='doubt'", then: [{ th: "Not this Monday. Not when my manager already has doubts. Of all the Mondays." }] },
    { choice: [
      { t: "Pay S$140 for a Sunday-night seat on another airline. Be at your desk on time.", cost: { money: 140 }, set: { u8_flight: 'paid' }, tag: 'S$140',
        then: [{ th: "A hundred and forty dollars to be on time. It's the most expensive punctuality of my life. It's also the cheapest kind of reputation." }] },
      { t: "Take the overnight bus. S$45, eight hours, arrive at 6 a.m. wrecked but present.", cost: { money: 45 }, add: { energy: -8 }, set: { u8_flight: 'bus' }, tag: 'S$45',
        then: [{ n: "You book the 10 p.m. bus. Noah's mother packs you enough food for a family of four and a blanket that smells of mothballs and love." }] },
      { t: "Take the free rebooking. Message your manager now, honestly: in by 2 p.m., working from the plane.", set: { u8_flight: 'free_rebook' }, tag: 'Free',
        then: [
          { if: "S.flags.u7_manager==='trust'", then: [{ n: "The reply comes in four minutes: “No problem. Airlines happen. See you at two.” Trust, it turns out, is a currency you can spend." }] },
          { if: "S.flags.u7_manager==='neutral'", then: [{ n: "The reply comes after an hour: “OK. Let's make sure the week still works.” Not angry. Not nothing. A note being made somewhere." }] },
          { if: "S.flags.u7_manager!=='trust' && S.flags.u7_manager!=='neutral'", then: [{ n: "The reply comes the next morning: “Understood.” One word. You read it nine times. It means nothing. It means everything." }] }
        ] }
    ], q: 'Important changes to your booking' },
    { fade: 'Saturday|Penang Hill · 6:20 p.m.' },
    { place: 'c8_hill' },
    { n: "Noah insists: nobody leaves Penang without seeing the sunset from the hill. The funicular costs about S$9. The Heritage Trail takes three hours if you're fit and four if you're you." },
    { choice: [
      { t: "The funicular. You've done enough suffering for one weekend.", cost: { money: 9 }, set: { u8_hill: 'train' },
        then: [{ n: "The funicular climbs at an angle that seems legally questionable. At the top, the whole strait opens up: the bridge, the city, the sea going gold." }] },
      { t: "Hike the trail with Noah. He wants to talk, and hills are good for talking.", add: { energy: -6, 'noah.trust': 3 }, set: { u8_hill: 'hike' },
        then: [{ n: "Three and a half hours, two water bottles, one monkey (smaller and better-behaved than Singapore's), and the longest real conversation you and Noah have had all year. You arrive at the top just as the sun touches the sea." }] }
    ], q: 'Up the hill' },
    { if: "S.flags.c8_with==='partner'", then: [{ n: "Your partner finds your hand without looking as the sun goes down. Neither of you says “this is beautiful”, because it obviously is, and saying it would make it smaller." }, { run: "var k=S.flags.c8_partner;if(S.rel[k])S.rel[k].romance=Math.min(100,S.rel[k].romance+3);" }] },
    { go: 'u8_night' }
  ],
  u8_pen4: [
    { fade: 'Sunday|George Town · 9:00 a.m.' },
    { place: 'c8_kopitiam' },
    { n: "Sunday morning at the kopitiam. Noah's mother has made roti canai for an army. Noah's father reads the newspaper upside down so he can watch his son over the top of it." },
    { choice: [
      { t: "Help Noah's mother in the kitchen. Learn one dish properly.", add: { energy: -2, 'noah.friendship': 2 }, set: { u8_pen_morning: 'kitchen' },
        then: [{ c: 'noahma', t: "Flip. No. Flip with love. You flip like you are angry at the roti. The roti did nothing to you." }] },
      { t: "Sit with Noah's father and ask him about the back kitchen he built.", add: { 'noah.trust': 2 }, set: { u8_pen_morning: 'dad' },
        then: [{ c: 'noahpa', t: "(folding the newspaper, slowly) New exhaust fan. Industrial. Twelve hundred cubic metres per hour. For chilli, you need air. ...He doesn't have to come. I just wanted there to be air, if he does." }] }
    ], q: 'Sunday at the kopitiam' },
    { go: 'u8_repair' }
  ]
});
