/* Chapter 7 (stakes upgrade) — Part C: Thursday night. Four promise events (Maya's sangeet, Alex's open mic,
   Mr. Tan's last service, Noah's market launch), each with playable fun and a relationship-aware ending, and the
   missed-promise morning where the other person answers as someone with their own life. All go to u7_fri.
   Arrival depends on u7_evening: kept / helped (on time) or negotiated (late). Flirting is offered only when there is
   no partner (c7_partner null); partners get their own moment. Sets u7_flirt, u7_ev_*, u7_missed_fix, c7_distributor. */
STORY.scenes(7, {
  /* ---------------- Maya's sangeet ---------------- */
  u7_ev_maya: [
    { fade: 'Thursday|Little India · Community club · 7:00 p.m.' },
    { place: 'c7_cc' },
    { n: "Marigolds on every surface, fairy lights strung like someone lost a bet, two hundred guests and a sound system that has opinions about bass. In the middle of it all, Maya, in a headset, with a clipboard, conducting chaos." },
    { if: "S.flags.u7_evening!=='negotiated'", then: [
      { n: "At 6:58 she looks up from the clipboard and finds you. She mouths “you came” and then, because she is Maya, “you're early, who ARE you”." }
    ], else: [
      { n: "You arrive at 8:10, mid-speech, slipping in along the wall. Maya clocks you from across the hall. A look: half “you missed the entrance”, half “you came”. She taps her watch, then her heart. Both count." },
      { run: "if(S.rel.maya){S.rel.maya.trust=Math.max(0,S.rel.maya.trust-1);}" }
    ] },
    { n: "8:31 p.m. The couple's dance is next. The DJ's laptop makes a sound like a sigh and goes black. Two hundred faces turn toward the silence. Maya's face does something very small and very brave." },
    { choice: [
      { t: "Hand her your phone with the playlist she sent you last week, and step back. Her room, her call.", add: { 'maya.trust': 4 }, set: { u7_ev_fix: 'respect' },
        then: [{ n: "She takes it without a word, plugs it in, says “Ladies and gentlemen, a small intermission for dramatic effect” and the room laughs. Ninety seconds later the song starts. She doesn't look at you. She squeezes your hand on the way past." }] },
      { t: "Jump in and fix the laptop yourself. You're good with tech.", add: { 'maya.friendship': 2, 'maya.trust': -1 }, set: { u7_ev_fix: 'took_over' },
        then: [{ n: "You get it working in three minutes. Maya thanks you in a voice that's warm and slightly tight. Later she says, “You saved the dance. I just wanted to be the one who saved it.” Fair." }] },
      { t: "Buy her two minutes: start an aunties-versus-uncles clap battle in the middle of the floor.", add: { energy: -2 }, set: { u7_ev_fix: 'clap' },
        then: [
          { check: { stat: 'confidence', dc: 48, label: 'Confidence',
            pass: [{ n: "The aunties are vicious. The uncles are slow but committed. By the time the music returns the whole room is warmed up and Maya is laughing so hard she has to switch her headset off." }, { add: { 'maya.friendship': 3, confidence: 2 } }],
            fail: [{ n: "You clap. Four people clap back. One of them is a child. The silence after is enormous. Then Maya's music comes on and nobody remembers you, which is the kindest possible outcome." }, { add: { 'maya.friendship': 1 } }] } }
        ] }
    ], q: '8:31 p.m.' },
    { n: "Then the groom's aunt, a small woman with the grip of a crane, drags you onto the floor for the Bollywood challenge. Rules: copy her, or be judged by forty aunties." },
    { choice: [
      { t: "The classic: screw in a light bulb with one hand, pat the dog with the other.", add: { energy: -2 }, set: { u7_ev_dance: 'bulb' },
        then: [{ n: "It's not elegant. It is enthusiastic. The aunty nods once, the way a judge nods at a competent dive. You receive a laddoo. You have never been prouder." }, { add: { confidence: 1 } }] },
      { t: "Full Shah Rukh arms. Commit to the drama.", set: { u7_ev_dance: 'srk' },
        then: [
          { check: { stat: ['confidence', 'energy'], dc: 45, label: 'Confidence + Energy',
            pass: [{ n: "Arms wide, eyes closed, wind machine imaginary but felt. The aunties scream. A teenager films it. You will be in a family WhatsApp in Chennai by midnight." }, { add: { confidence: 3 } }],
            fail: [{ n: "Arms wide, eyes closed, foot on the hem of someone's lehenga. You go down gracefully. Mostly gracefully. The aunty helps you up, says “good effort, bad shoes”." }, { add: { energy: -2 } }] } }
        ] },
      { t: "Drag Maya in for thirty seconds. She deserves to dance at her own event.", add: { 'maya.friendship': 2, 'maya.romance': 1 }, set: { u7_ev_dance: 'maya' },
        then: [{ n: "She protests for exactly one beat, then pulls off the headset and dances like she's been waiting all night to be asked. The clipboard waits on a chair. For thirty seconds, nothing is her job." }] }
    ], q: 'The aunties are watching' },
    { fade: 'Thursday|11:40 p.m.' },
    { n: "Afterwards, on the community-club steps. Shoes off. Clipboard face down. The fairy lights inside are being unplugged one string at a time." },
    { c: 'maya', e: 'laugh', t: "The bride's mother just booked me for her niece's wedding in October. Paid. With a deposit. I have a deposit. I don't know what to do with my hands." },
    { if: "S.flags.c7_partner==='maya'", then: [
      { choice: [
        { t: "Kiss her on the steps, with the fairy lights going out behind her.", add: { 'maya.romance': 3 }, set: { u7_ev_end: 'kiss' },
          then: [{ n: "She tastes of laddoo and exhaustion. When you pull apart she rests her forehead against yours and says, very quietly, “You came.” As if that's the bigger news." }] },
        { t: "“Tell me everything. From the first minute. I want the director's commentary.”", add: { 'maya.trust': 3 }, set: { u7_ev_end: 'listen' },
          then: [{ n: "She talks for forty minutes. Every disaster, every save, the uncle who tried to tip her in mints. You listen to all of it. Sometimes that's the most romantic thing a person can do." }] },
        { t: "“You're going to build something. I can see it.”", add: { 'maya.romance': 2, 'maya.trust': 1 }, set: { u7_ev_end: 'believe' },
          then: [{ c: 'maya', e: 'shy', t: "Don't say things like that on steps at midnight. I'll believe them." }] }
      ], q: 'The steps' }
    ], else: [
      { choice: [
        { t: "“You were incredible. Not good. Incredible.”", add: { 'maya.friendship': 3 }, set: { u7_ev_end: 'praise' },
          then: [{ c: 'maya', e: 'smile', t: "Stop. ...Okay, say it again. Slower. For the documentary." }] },
        { t: "Tease her: “Air traffic control, signing off.”", add: { 'maya.friendship': 2, confidence: 1 }, set: { u7_ev_end: 'tease' },
          then: [{ c: 'maya', e: 'laugh', t: "Tower to idiot, you are cleared for a laddoo. I saved you one. I've been carrying it in my bag for two hours. That's friendship." }] },
        { t: "Hold her gaze a beat longer than friends usually do.", if: "S.rel.maya.romance >= 10", add: { 'maya.romance': 2 }, set: { u7_ev_end: 'flirt', u7_flirt: 'maya' },
          then: [{ c: 'maya', e: 'shy', t: "(noticing; not looking away) ...Careful. I'm emotional and I'm still wearing a headset. That's a dangerous combination for a person's judgement." }] }
      ], q: 'The steps' }
    ] },
    { memory: { id: 'u7_ev_maya', t: 'A deposit and a laddoo', d: "Maya's first paid event. The laptop died, the aunties judged, and she ran the room." } },
    { go: 'u7_fri' }
  ],

  /* ---------------- Alex's open mic ---------------- */
  u7_ev_alex: [
    { fade: 'Thursday|Bugis · Comedy open mic · 8:00 p.m.' },
    { place: 'c7_openmic' },
    { n: "A narrow bar, forty stools, a mic stand that leans like it's had a long week. The list of comedians is chalked on a board. Alex is fourth. Third is a man doing twelve minutes about his landlord." },
    { if: "S.flags.u7_evening!=='negotiated'", then: [
      { n: "You get the stool in his eyeline. He sees you from the side of the stage and does a tiny double thumbs-up he'll deny later." }
    ], else: [
      { n: "You arrive at 8:14, sweaty from the MRT, and stand at the back by the toilets. He's already walking on. He finds you anyway. You see his shoulders drop half an inch." },
      { run: "if(S.rel.alex){S.rel.alex.trust=Math.max(0,S.rel.alex.trust-1);}" }
    ] },
    { n: "8:15. “So.” Then nothing. Five seconds. Eight. Forty strangers holding their breath. Alex, who can talk to anyone about anything, has forgotten every word he wrote." },
    { choice: [
      { t: "Laugh at “So.” Loudly. As if it's the funniest word in English.", add: { 'alex.friendship': 2 }, set: { u7_ev_save: 'laugh' },
        then: [{ n: "One person laughing makes it a bit. Two makes it a choice. The room joins in, confused but game. Alex grins. “Thank you. That was my best material. It's downhill from here.” It isn't." }, { inc: 'u7_alex_pts' }] },
      { t: "Shout the callback he told you about last week: “TELL THEM ABOUT THE DURIAN.”", set: { u7_ev_save: 'durian' },
        then: [
          { check: { stat: 'confidence', dc: 44, label: 'Confidence',
            pass: [{ n: "His eyes light up. “Right. The durian. So I tried to deliver a durian on an electric scooter...” and he's off. The durian story kills. It always kills. He just needed someone to hand it back to him." }, { inc: ['u7_alex_pts', 'u7_alex_pts'] }, { add: { 'alex.trust': 2 } }],
            fail: [{ n: "It comes out as a squeak. “Tell them about the... durian?” Somebody at the bar says “what durian?” Alex, bless him, uses it: “Great question, sir. Let me tell you about the durian.” It half works." }, { inc: 'u7_alex_pts' }] } }
        ] },
      { t: "Hold up your phone, screen bright, with one word typed on it: BREATHE.", add: { 'alex.trust': 3 }, set: { u7_ev_save: 'breathe' },
        then: [{ n: "He sees it. He breathes. It's a small thing, the size of a phone screen. It's enough. “So. I run a start-up. Which means I have no money but I have a lanyard.”" }, { inc: 'u7_alex_pts' }] }
    ], q: '8:15 p.m.' },
    { n: "Two minutes in, a man in a loosened banker's tie shouts, “Get a real job!” Half the room winces. The other half are bankers." },
    { choice: [
      { t: "Let Alex handle it. It's his stage.", add: { 'alex.trust': 2 }, set: { u7_ev_heckle: 'his' },
        then: [{ c: 'alex', e: 'smirk', t: "Sir, I had a real job. It came with a pension and a soul. I sold the soul to buy a scooter. Next question." }, { inc: 'u7_alex_pts' }] },
      { t: "Heckle the heckler: “He's got a real job. You've got a real tie. Sit down.”", add: { confidence: 2 }, set: { u7_ev_heckle: 'you' },
        then: [{ n: "The room roars. The banker, to his credit, raises his glass. Alex points at you: “My security team, everyone. Unpaid. Like all my staff.”" }, { inc: 'u7_alex_pts' }] },
      { t: "Quietly buy the heckler a beer on condition he heckles nobody else.", cost: { money: 12 }, set: { u7_ev_heckle: 'beer' },
        then: [{ n: "Twelve dollars for peace. The banker accepts, toasts Alex, and becomes his loudest fan for the remaining three minutes. Diplomacy works. Diplomacy costs twelve dollars." }] }
    ], q: 'Get a real job!' },
    { if: "(S.flags.u7_alex_pts||0) >= 3", then: [
      { n: "His last line lands like a door slamming in a good way. The applause is real, the kind with a whoop in it. The MC says, “Alex, everybody,” and means it." },
      { set: { u7_ev_alex: 'killed' } }, { add: { 'alex.friendship': 2, 'alex.trust': 1 } }
    ], else: [
      { n: "It's patchy. The durian gets a laugh, the scooter doesn't, the ending fizzles a bit. But he finishes, and he finishes on his feet, and people clap, and you clap the loudest." },
      { set: { u7_ev_alex: 'survived' } }, { add: { 'alex.friendship': 1 } }
    ] },
    { c: 'dj', t: "(the MC) We've got two minutes spare before the headliner. Anyone? Anyone brave or drunk? ...What about you, the one who shouted about durian?" },
    { choice: [
      { t: "Go up. Two minutes about your work crisis, names changed to protect the guilty.", add: { energy: -2 }, set: { u7_mic: 'crisis' },
        then: [
          { check: { stat: ['confidence', 'career'], dc: 44, label: 'Confidence + Career',
            pass: [{ n: "“My first week, I found a number that was wrong. I've never been so happy and so scared at the same time. It's like finding money in your jeans, but the money is someone else's mistake.” Laughs. Real ones. You walk off shaking and immortal." }, { add: { confidence: 3 } }],
            fail: [{ n: "You explain the problem too accurately. Somebody asks a follow-up question. It becomes a seminar. The MC gently takes the mic back. Alex is crying with laughter, which is a kind of review." }, { add: { confidence: 1 } }] } }
        ] },
      { t: "Point at Alex: “He's got two more minutes in him.”", add: { 'alex.friendship': 2 }, set: { u7_mic: 'alex' },
        then: [{ n: "Alex, emboldened, does an encore entirely about you pointing at him. It's the best two minutes of his night." }] },
      { t: "Wave it away, smiling. Some people are audiences.", add: { energy: 1 }, set: { u7_mic: 'no' } }
    ], q: 'Anyone brave or drunk?' },
    { fade: 'Thursday|Bugis · 11:20 p.m.' },
    { place: 'city' },
    { n: "Outside, under a streetlight that buzzes like it's also had a set. Alex has his hands in his pockets and the expression of a man who's still on stage in his head." },
    { c: 'alex', e: 'neutral', t: "Can I tell you something not funny? I'm good at making people laugh so they don't look too closely. Tonight I wanted someone to look closely. And you did." },
    { if: "S.flags.c7_partner==='alex'", then: [
      { choice: [
        { t: "Kiss him under the buzzing streetlight.", add: { 'alex.romance': 3 }, set: { u7_ev_end: 'kiss' },
          then: [{ n: "He laughs into it, which is very him. Then stops laughing, which is new. When you pull apart he says, “Okay. That's my closing line now. I'm never doing better.”" }] },
        { t: "“I'm looking. Tell me the not-funny version.”", add: { 'alex.trust': 4 }, set: { u7_ev_end: 'listen' },
          then: [{ c: 'alex', t: "Hawkr's got seven months of money. If it dies, I don't know who I am without it. That's the version. It doesn't have a punchline." }] },
        { t: "“You were brilliant. Also you said “so” for eight seconds and I aged a year.”", add: { 'alex.friendship': 2, 'alex.romance': 1 }, set: { u7_ev_end: 'tease' },
          then: [{ c: 'alex', e: 'laugh', t: "Eight? It felt like a fiscal quarter." }] }
      ], q: 'Under the streetlight' }
    ], else: [
      { choice: [
        { t: "“Anytime. That's what friends with good seats are for.”", add: { 'alex.friendship': 3 }, set: { u7_ev_end: 'friend' },
          then: [{ c: 'alex', e: 'smile', t: "Friends with good seats. I'm getting that on a T-shirt." }] },
        { t: "“Then let me look a bit longer.” Step a little closer.", if: "S.rel.alex.romance >= 10", add: { 'alex.romance': 2 }, set: { u7_ev_end: 'flirt', u7_flirt: 'alex' },
          then: [{ c: 'alex', e: 'smirk', t: "(a slow grin; not stepping back) That's a very good line. Did you write that, or is that improv? Because if it's improv, I'm in trouble." }] },
        { t: "Ask about the not-funny part. The real worry.", add: { 'alex.trust': 3 }, set: { u7_ev_end: 'listen' },
          then: [{ c: 'alex', t: "Seven months of money. That's the not-funny part. Thanks for asking with your actual face." }] }
      ], q: 'Under the streetlight' }
    ] },
    { memory: { id: 'u7_ev_alex', t: 'Hawkr: A Tragedy In Three Acts', d: 'Alex froze, found the durian, and finished on his feet. You were the face in the crowd.' } },
    { go: 'u7_fri' }
  ],

  /* ---------------- Mr. Tan's last service ---------------- */
  u7_ev_sophia: [
    { fade: 'Thursday|Toa Payoh · The old stall · 7:00 p.m.' },
    { place: 'stall' },
    { n: "Stall 47. Thirty-one years. A handwritten sign taped to the glass: LAST NIGHT · THANK YOU · NO MORE CREDIT. The queue goes round the corner. Half of it is regulars who came to say goodbye with their stomachs." },
    { if: "S.flags.u7_evening!=='negotiated'", then: [
      { n: "Sophia is wearing an apron. You've never seen her in an apron. She sees you and does a strange thing with her face that, on anyone else, would be crying." }
    ], else: [
      { n: "You arrive at 8:05. The queue's half gone. Mrs. Tan hands you an apron without a word, which is either forgiveness or conscription." },
      { run: "if(S.rel.sophia){S.rel.sophia.trust=Math.max(0,S.rel.sophia.trust-1);}" }
    ] },
    { c: 'mrstan', t: "You. Take orders. I say once only. Ready? Two char kway teow, one no cockles, one extra chilli, one takeaway with egg, and the uncle's usual." },
    { choice: [
      { t: "“Two CKT: one no cockles dine-in, one extra chilli takeaway with egg. Plus the uncle's usual, which is... the uncle knows.”", add: { 'sophia.friendship': 2 }, set: { u7_ev_order: 'right' },
        then: [{ c: 'mrstan', t: "(a long look) Hm. Correct. Sophia, this one can stay." }, { add: { confidence: 2 } }] },
      { t: "“Two CKT, extra cockles, one takeaway, egg on both.”", set: { u7_ev_order: 'wrong' },
        then: [{ c: 'mrstan', t: "Wrong. Wrong. Also wrong. The egg is correct. Go and wipe tables. Tables do not talk back." }, { n: "Sophia snorts so hard she has to turn around. It's the first time she's laughed all day." }, { add: { 'sophia.friendship': 1 } }] },
      { t: "“Could you say it once more, slowly? I want to get it right tonight of all nights.”", add: { 'sophia.trust': 2 }, set: { u7_ev_order: 'asked' },
        then: [{ c: 'mrstan', t: "(sighs, then says it again, slower, and taps your notepad) Asking is better than guessing. Thirty years I tell my husband this." }] }
    ], q: 'Say once only' },
    { n: "9:40 p.m. The last plate. Mr. Tan stands at the wok, hand on the small of his back, looking at the flame like it's an old friend at a train station." },
    { choice: [
      { t: "Quietly tell Sophia: “You should cook the last one. With him.”", add: { 'sophia.trust': 4 }, set: { u7_ev_last: 'sophia' },
        then: [{ n: "She hesitates. Then she goes behind the counter. Her father hands her the ladle without a word. Two people, one wok, thirty-one years, ninety seconds. Mrs. Tan films it on a phone held at a terrible angle. It's perfect." }] },
      { t: "Ask Mr. Tan to show you the wrist flick. One toss, for the record.", add: { 'sophia.friendship': 2, energy: -1 }, set: { u7_ev_last: 'you' },
        then: [{ c: 'mrtan', t: "(guiding your wrist) Not arm. Wrist. The wok does the work. Like a good business. ...Ah. Rice on the floor. Also like a good business." }, { n: "Sophia laughs. Her father laughs. The noodles are terrible. He serves them anyway, to the uncle, who says they're the best he's had in years, out of kindness." }] },
      { t: "Film the last plate properly, steady, for the family.", add: { 'sophia.trust': 2 }, set: { u7_ev_last: 'film' },
        then: [{ n: "You hold the phone still for the whole ninety seconds. Later you'll send Sophia the video. She'll watch it eleven times and never tell you." }] }
    ], q: 'The last plate' },
    { fade: 'Thursday|Toa Payoh · 11:15 p.m.' },
    { place: 'corridor' },
    { n: "The lift lobby of her parents' block. The shutter's down. The sign's still on the glass. Sophia is holding a ladle she forgot to put back." },
    { c: 'sophia', e: 'sad', t: "The lease money goes to their retirement. It's less than they think. I've done the spreadsheet four times. I haven't shown them. I don't know if that's kindness or cowardice." },
    { if: "S.flags.c7_partner==='sophia'", then: [
      { choice: [
        { t: "Kiss her, gently, ladle and all.", add: { 'sophia.romance': 3 }, set: { u7_ev_end: 'kiss' },
          then: [{ n: "The ladle clanks against the lift button and calls the lift. Neither of you gets in. The doors open, wait, and close again, politely." }] },
        { t: "“Show them together. Sunday. I'll sit with you.”", add: { 'sophia.trust': 4 }, set: { u7_ev_end: 'together' },
          then: [{ c: 'sophia', t: "...Together. Okay. I'll bring the spreadsheet. You bring your face. Your face is calming. I've never told you that." }] },
        { t: "Just hold her. Spreadsheets can wait until morning.", add: { 'sophia.romance': 2, 'sophia.trust': 1 }, set: { u7_ev_end: 'hold' },
          then: [{ n: "She stands very still for a long time, the way people do when they've been holding something heavy and someone finally takes the other end." }] }
      ], q: 'The lift lobby' }
    ], else: [
      { choice: [
        { t: "“It's kindness if you show them soon. Cowardice if you never do. You'll show them.”", add: { 'sophia.trust': 3 }, set: { u7_ev_end: 'honest' },
          then: [{ c: 'sophia', e: 'smile', t: "That's annoyingly clear. Thank you. I'll show them Sunday." }] },
        { t: "Offer to look at the spreadsheet with her. Two analysts, one problem.", add: { 'sophia.friendship': 3 }, set: { u7_ev_end: 'help' },
          then: [{ c: 'sophia', t: "You'd do that? At midnight? ...Fine. You can check my formulas. You will find nothing. You will find one thing." }] },
        { t: "Tuck a stray hair behind her ear. “You did good tonight.”", if: "S.rel.sophia.romance >= 10", add: { 'sophia.romance': 2 }, set: { u7_ev_end: 'flirt', u7_flirt: 'sophia' },
          then: [{ c: 'sophia', e: 'shy', t: "(very still; then, quieter) You can't do that in a lift lobby in Toa Payoh. There are cameras. And aunties. The aunties are worse." }] }
      ], q: 'The lift lobby' }
    ] },
    { memory: { id: 'u7_ev_sophia', t: 'Stall 47', d: "Mr. Tan's last service. Thirty-one years, one wok, ninety seconds." } },
    { go: 'u7_fri' }
  ],

  /* ---------------- Noah's market launch ---------------- */
  u7_ev_noah: [
    { fade: 'Thursday|Bugis · Night market · 7:00 p.m.' },
    { place: 'c7_market' },
    { n: "A banner reading ROSIE & NOAH in letters visible from orbit. A pyramid of jars engineered, by Noah, to survive an earthquake. A biscuit tin that is the till. Aunty Rosie in a folding chair like a queen on a throne." },
    { if: "S.flags.u7_evening!=='negotiated'", then: [
      { c: 'noah', e: 'laugh', t: "You came! Till training. Rule one: don't lose the biscuit tin. Rule two: there is no rule two. Rule one is very important." }
    ], else: [
      { n: "You arrive at 8:00, mid-rush. Noah throws you the biscuit tin from three metres away without a word. You catch it. That's the training." },
      { run: "if(S.rel.noah){S.rel.noah.trust=Math.max(0,S.rel.noah.trust-1);}" }
    ] },
    { n: "8:20. A queue of twelve. A woman in office wear points at the sign: S$9 A JAR · 3 FOR S$25. “Seven jars, please. What's the damage?”" },
    { choice: [
      { t: "“Two bundles and one single: S$59.”", add: { 'noah.friendship': 2, grades: 1 }, set: { u7_ev_till: 'right' },
        then: [{ c: 'noah', t: "(whispering) Correct and fast. Rosie, they can do maths under pressure. We're keeping them." }, { c: 'rosie', t: "Hm. Not bad." }] },
      { t: "“Seven times nine: S$63.”", set: { u7_ev_till: 'wrong' },
        then: [{ n: "The woman, who is clearly an accountant, says, “Isn't it two bundles and a single?” and pays S$59 with a look of profound pity. Noah pretends not to see. Rosie sees." }] },
      { t: "“Take three bundles, nine jars for S$75, and I'll throw in a free tasting spoon.”", add: { 'noah.trust': 2, career: 1 }, set: { u7_ev_till: 'upsell' },
        then: [{ n: "She takes nine. Noah stares at you like you've performed a miracle at a wedding. “Who ARE you,” he mouths." }] }
    ], q: 'Seven jars' },
    { n: "9:10. A man in a pressed shirt and a Penang accent buys one jar, tastes it on a spoon, and says to Noah, “So. Have you thought about it?”" },
    { th: "The distributor. The +60 number. In person." },
    { choice: [
      { t: "Ask him about payment terms and deposits, politely, before Noah agrees to anything.", add: { career: 2, 'noah.trust': 2 }, set: { c7_distributor: 'asked' },
        then: [{ n: "He's surprised, then impressed. “Thirty days, deposit on the first order. Your friend has a good friend.” Noah writes it on his hand in chilli-oil marker." }] },
      { t: "Step back and let Noah talk. It's his life.", add: { 'noah.trust': 2 }, set: { c7_distributor: 'space' },
        then: [{ n: "You run the till while they talk. Noah nods a lot. When the man leaves, Noah's hands are shaking slightly, the way they do before an exam." }] },
      { t: "Sell him three more jars. Business is business.", add: { 'noah.friendship': 1 }, set: { c7_distributor: 'sold' },
        then: [{ n: "He buys three. “For my mother.” Then gives Noah a business card with the word REGIONAL on it in gold. Noah puts it in the biscuit tin, which is the safest place he knows." }] }
    ], q: 'The man from Penang' },
    { n: "10:30. Sold out. Every jar. Rosie stands, slowly, and announces to the whole market, “SOLD OUT,” like a general announcing victory. Three stalls clap." },
    { choice: [
      { t: "Lift Noah onto your shoulders. Or try.", add: { energy: -3, 'noah.friendship': 3 }, set: { u7_ev_end: 'lift' },
        then: [{ n: "You get him about forty centimetres off the ground before both of you collapse into the empty crates. Rosie says something in Hokkien that is either “idiots” or “I love you”. With Rosie it's often both." }] },
      { t: "Take a photo of Rosie and Noah under the banner. A real one, for a frame.", add: { 'noah.trust': 2 }, set: { u7_ev_end: 'photo' },
        then: [{ n: "Rosie fixes her hair for the first time all night. Noah puts his arm around her. She allows it for exactly one photograph." }] },
      { t: "Count the biscuit tin together, slowly, savouring every note.", add: { 'noah.friendship': 2, grades: 1 }, set: { u7_ev_end: 'count' },
        then: [{ c: 'noah', e: 'surprised', t: "Two thousand one hundred and forty dollars. In a biscuit tin. In ONE night. I need to sit down. I am sitting down. I need to sit lower." }] }
    ], q: 'Sold out' },
    { fade: 'Thursday|Walking home · 11:50 p.m.' },
    { place: 'city' },
    { c: 'noah', e: 'sad', t: "If I take the Penang thing, the flat... you'd need a new roommate. Someone who doesn't burn toast. You'd hate it. You'd have peace and quiet. Terrible." },
    { choice: [
      { t: "“Whatever you choose, I'll help you build it. Here or there.”", add: { 'noah.trust': 3 }, set: { u7_ev_walk: 'support' },
        then: [{ c: 'noah', e: 'smile', t: "Here or there. Okay. I'm going to remember that when I'm being dramatic at 3 a.m." }] },
      { t: "“Don't you dare leave me with a roommate who irons.”", add: { 'noah.friendship': 3 }, set: { u7_ev_walk: 'joke' },
        then: [{ c: 'noah', e: 'laugh', t: "Someone who IRONS. With a CALENDAR. Who labels the fridge. Okay, I'm scared now. I'll stay forever." }] }
    ], q: 'The walk home' },
    { memory: { id: 'u7_ev_noah', t: 'Sold out', d: 'Rosie and Noah sold every jar. A man from Penang left a business card in the biscuit tin.' } },
    { go: 'u7_fri' }
  ],

  /* ---------------- the missed promise: they had their night without you ---------------- */
  u7_missed: [
    { fade: 'Thursday|Your desk · 11:32 p.m.' },
    { place: 'u7_latenight' },
    { n: "One row of lights on the whole floor. Yours. The cleaner has vacuumed around your chair twice, gently, like you're furniture that might be grieving." },
    { if: "S.flags.u7_who==='maya'", then: [{ n: "On your phone, someone's story: marigolds, fairy lights, Maya mid-laugh with a headset on, two hundred people dancing. She looks magnificent. She does not look like she's looking for anyone." }] },
    { if: "S.flags.u7_who==='alex'", then: [{ n: "On your phone, a story from a classmate: Alex on a tiny stage, mid-gesture, a room laughing. Caption: “who knew??” You didn't. You weren't there to know." }] },
    { if: "S.flags.u7_who==='sophia'", then: [{ n: "On your phone, one photo from Sophia, no caption: a wok, a flame, her father's hands. Sent at 9:41. Then nothing." }] },
    { if: "S.flags.u7_who==='noah'", then: [{ n: "On your phone, Noah's story: an empty table, a biscuit tin, and the words SOLD OUT in his handwriting on a paper plate. Rosie in the background, triumphant. Your stool, empty." }] },
    { fade: 'Friday|7:10 a.m.' },
    { place: 'bedroom' },
    { if: "S.flags.u7_who==='maya'", then: [{ sms: 'maya', t: "it went really well. I looked up at 7:15 and you weren't there and then I didn't have time to look up again. which is good I think? I'm not angry. I'm recalibrating" }] },
    { if: "S.flags.u7_who==='alex'", then: [{ sms: 'alex', t: "it went ok!! froze for a bit. found my feet. looked for your face at the start, then stopped looking. no stress. work's work. i get it" }] },
    { if: "S.flags.u7_who==='sophia'", then: [{ sms: 'sophia', t: "He cooked the last plate at 9:40. It was fine. I understand about work. I always understand about work. That's sort of the problem with me." }] },
    { if: "S.flags.u7_who==='noah'", then: [{ sms: 'noah', t: "SOLD OUT!!! Rosie ran the till. She was terrifying. Customers paid exact change out of fear. It's fine that you weren't there. It's fine. I'm saying it twice because it's fine." }] },
    { run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].trust=Math.max(0,S.rel[k].trust-4);if(S.flags.c7_partner===k)S.rel[k].romance=Math.max(0,S.rel[k].romance-2);}" },
    { th: "They had their night. It was good. It was good without me. I'm glad. I'm also something else that isn't glad." },
    { choice: [
      { t: "Apologise specifically: what you missed, why it mattered, and that you chose wrong, not just “work was crazy”.", add: { confidence: 1 }, set: { u7_missed_msg: 'specific' },
        run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+3);}",
        then: [{ n: "It takes you twenty minutes to write four lines. The reply takes an hour: “Thank you for not saying work was crazy.” It isn't forgiveness. It's the door to it." }] },
      { t: "Explain the crisis properly, so they understand it wasn't a whim.", set: { u7_missed_msg: 'explain' },
        then: [{ n: "You send three paragraphs. The reply: “I know it wasn't a whim. That's not really the point, is it?” It's not. You can feel how not the point it is." }] },
      { t: "“Sorry, crazy week. I'll make it up to you.”", add: { energy: 1 }, set: { u7_missed_msg: 'brief' },
        then: [{ n: "A thumbs up comes back. Just the thumb. It's the most eloquent thumb you've ever received." }] }
    ], q: '7:10 a.m.' },
    { choice: [
      { t: "Turn up at their door on Sunday with food and no phone.", cost: { money: 15 }, set: { u7_missed_fix: 'show' },
        run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2);S.rel[k].trust=Math.min(100,S.rel[k].trust+1);}",
        then: [{ n: "Sunday. You knock holding two packets of nasi lemak and your phone visibly switched off in your other hand like a white flag. They look at the phone first, then at you. They let you in." }] },
      { t: "Give them space. They'll come to you when they're ready.", add: { energy: 2 }, set: { u7_missed_fix: 'space' },
        then: [{ th: "Space is respectful. Space is also easy. I'm not sure which one I chose." }] },
      { t: "Write it by hand. A real card, in a real letterbox.", add: { confidence: 1 }, set: { u7_missed_fix: 'letter' },
        run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+2);}",
        then: [{ n: "Your handwriting is terrible. That turns out to be the point. Three days later a photo arrives of the card on their fridge, held up by a magnet shaped like a durian." }] }
    ], q: 'Making it right' },
    { memory: { id: 'u7_missed_night', t: 'The empty stool', d: 'You chose the work on Thursday night. They had their night without you, and it was good.' } },
    { go: 'u7_fri' }
  ]
});
