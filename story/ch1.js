/* Chapter 1 — The First Night. Part A: arrival, the ride in, the apartment, the café / stay-in.
   Parts: ch1.js (A) · ch1_day.js (B: orientation, Menon, lunch, pitch, afternoon)
          ch1_party.js (C: getting ready, rooftop hub) · ch1_night.js (D: four night routes, ending, cliffhanger)
   Every flag that later chapters read is listed in docs/GAME_DESIGN.md "Carry-over flags". */
STORY.add(1, {
  start: 'arrival',
  scenes: {
    arrival: [
      { place: 'airport' },
      { n: "The arrival doors slide open and the warm night air finds you before anything else does." },
      { n: "Beyond the glass, a waterfall pours out of the roof into a forest that somebody decided to build indoors. Of course it did. This is Singapore." },
      { th: "One suitcase. One MBA offer letter. One resignation email that my boss answered with 'ok noted'." },
      { th: "Twenty-eight years old and starting over. No pressure." },
      { n: "Your phone buzzes. Then buzzes again." },
      { sms: 'mum', t: "Reached, beta? Tell me when you're in the cab." },
      { sms: 'mum', t: "And eat something. Proper food. Not airport sandwich." },
      { th: "Three thousand kilometres, and she can still see the airport sandwich in my hand." },
      { choice: [
        { t: "Call her right now and let her hear you're okay.", add: { confidence: 2, energy: -3 }, set: { called_mum: true },
          then: [
            { n: "She picks up on the first ring. Behind her: the TV, your dad asking 'is it them?', the pressure cooker whistling like it has opinions." },
            { n: "She asks if the flight was okay, if you ate, if Singapore is clean, if you've met any nice people, and whether 'nice people' includes anyone nice in particular. All in one breath." },
            { sms: 'mum', t: "Call tomorrow after orientation. Promise." },
            { th: "The call ends. The warmth doesn't." }
          ] },
        { t: "Send a cheerful voice note. Keep it light.", add: { confidence: 1 },
          then: [
            { n: "You record it three times. The third one sounds almost unbothered." },
            { sms: 'mum', t: "❤️❤️❤️ So proud. Stay safe. Drink water. Singapore is hot." }
          ] },
        { t: "Tell her the truth: you're excited, and a little scared.", add: { confidence: 4 }, set: { honest_mum: true },
          memory: { id: 'mum_changi', t: "Mum's message at Changi", d: "\"Scared is okay. It means it matters.\"" },
          then: [
            { sms: 'me', t: "Reached. Honestly? Excited. Also a bit scared." },
            { sms: 'mum', t: "Scared is okay. It means it matters. You worked so hard for this." },
            { sms: 'mum', t: "Go make a life there. And you can always call home." },
            { th: "Okay. Breathe. I can do this." }
          ] }
      ], q: "Mum is waiting." },
      { n: "Another message, from a number you saved last week under 'Noah (roommate??)'." },
      { sms: 'noah', t: "Yo! Noah here, your roommate. Welcome to Singapore 🇸🇬" },
      { sms: 'noah', t: "Do not let the humidity destroy you. Text me when you're close, I'll come down." },
      { choice: [
        { t: "\"Too late. The humidity and I are already in a relationship.\"", add: { 'noah.friendship': 4 },
          then: [
            { sms: 'me', t: "Too late. The humidity and I are already in a relationship." },
            { sms: 'noah', t: "HAHA ok good, you're funny. We'll survive. There's a 24-hour prata place downstairs. Very important information." }
          ] },
        { t: "Thank him and ask about the apartment.", add: { 'noah.friendship': 2, 'noah.trust': 2 },
          then: [
            { sms: 'noah', t: "Two bedrooms, tiny kitchen, decent view if you lean left. The aircon has moods. MRT is five minutes." }
          ] },
        { t: "Ask if he knows anyone in the MBA cohort.", add: { 'noah.friendship': 2, career: 2 }, set: { cohort_added: true },
          then: [
            { sms: 'noah', t: "I'm a second-year, so yes, I know everyone. Adding you to the first-year group chat now. Brace yourself." },
            { n: "Your phone immediately buzzes forty-one times. Someone has already made a poll titled 'Who will cry first (academically)'." }
          ] }
      ] },
      { n: "Between you and the city: a taxi queue, a ride-hailing app with surge pricing, and a sign for the MRT with an arrow and an air of optimism." },
      { th: "Money is going to matter this year. So is energy. So is not arriving looking like I wrestled the suitcase." },
      { choice: [
        { t: "Taxi. Door to door. You've earned it.", cost: { money: 38 }, set: { transport: 'taxi' }, go: 'ride', tag: "Fast & comfortable" },
        { t: "Share a ride with a stranger heading to Bugis.", cost: { money: 19 }, set: { transport: 'shared' }, go: 'ride_shared', tag: "Half price, full gamble" },
        { t: "MRT. S$2.40 and a story.", cost: { money: 3, energy: 10 }, set: { transport: 'mrt' }, go: 'ride_mrt', tag: "Cheap, sweaty" }
      ], q: "How do you get into the city?" }
    ],

    ride: [
      { fade: "The road into the city|11:20 p.m." },
      { place: 'taxi' },
      { n: "The taxi uncle drives like the expressway owes him money. A Mandopop ballad plays at a volume best described as emotional." },
      { c: 'uncle', t: "Student ah? Business school? Wah. Your parents must be very proud. Or very poor now." },
      { me: "Both, uncle.", e: 'laugh' },
      { n: "He laughs so hard he misses a lane change. Then he delivers, unprompted, a fifteen-minute masterclass on Singapore." },
      { c: 'uncle', t: "Chicken rice: go Maxwell, not the hotel one, hotel one is for people who like paying for napkins. Hawker centre: chope seat with tissue packet. Don't argue. Just respect the tissue." },
      { choice: [
        { t: "Ask him the one thing every newcomer gets wrong.", add: { confidence: 1 }, set: { uncle_tip: true },
          then: [
            { c: 'uncle', t: "Everybody come here, work work work, never eat properly, never make friend. Then one year later, cry at Changi. Don't be like that." },
            { c: 'uncle', t: "Make three friend. Real one. One who can help you move house at midnight." },
            { th: "Three real friends. Noted. That's a better plan than my career plan." }
          ] },
        { t: "Ask him which stall he'd take his own family to.", add: { energy: 2 }, set: { uncle_tip: true },
          then: [
            { c: 'uncle', t: "Ahh. Good question. Bugis, block 270, uncle with the bad temper. Best fishball noodle in the east. If he shout at you, means he like you." }
          ] }
      ] },
      { n: "The skyline rises ahead of you, lit up like it's expecting someone." },
      { go: 'maya_text' }
    ],

    ride_shared: [
      { fade: "A shared ride|11:24 p.m." },
      { place: 'taxi' },
      { n: "Your ride-share companion is a man in a full suit at 11:30 p.m., on three phones at once." },
      { n: "\"No — tell Jakarta the term sheet moves or the deal dies. I don't care that it's Sunday. Deals don't know it's Sunday.\"" },
      { n: "He hangs up, notices you, and assesses your suitcase, your shoes and your entire future in under a second." },
      { n: "\"New MBA? SMU? Good. Free advice: everyone networks upwards. Network sideways. Your classmates will run this region in ten years.\"" },
      { choice: [
        { t: "Ask what he does.", add: { career: 3 }, set: { met_marcus_early: true },
          then: [
            { n: "\"Payments. Fintech. Boring to explain, exciting to own.\" He hands you a black card with nothing on it but a name: MARCUS WEE." },
            { n: "\"Welcome party tomorrow, Marina Bay — the school invites a few of us alumni to scare you. Come say hi. Or don't. Most people don't, and that's why most people work for people like me.\"" },
            { th: "Charming. Terrifying. Possibly both." }
          ] },
        { t: "Tell him you're too jet-lagged for advice tonight.", add: { energy: 3 },
          then: [
            { n: "\"Fair.\" He is back on a phone before the word finishes. \"Jakarta. Yes. Me again.\"" },
            { th: "Somewhere out there, a term sheet is moving. Good for it." }
          ] }
      ] },
      { go: 'maya_text' }
    ],

    ride_mrt: [
      { fade: "The Downtown Line|11:31 p.m." },
      { place: 'mrt' },
      { n: "The train is spotless, freezing, and silent in a way that makes your suitcase wheels sound like a confession." },
      { n: "Across from you, a small woman in a floral blouse wrestles three enormous bags of groceries and a durian in a red plastic bag that the whole carriage is politely pretending not to smell." },
      { n: "At Bugis, the escalator is out. One long staircase. Her three bags. Your one suitcase." },
      { choice: [
        { t: "Carry her bags up first, then come back for your suitcase.", add: { energy: -6, confidence: 2 }, set: { helped_rosie: true },
          then: [
            { n: "Two trips. At the top she inspects you like a mango at the market, then nods once, satisfied." },
            { c: 'rosie', t: "Strong. Polite. Hungry-looking. You live where?" },
            { me: "Block 14, just past the—" },
            { c: 'rosie', t: "Fourteenth floor? With the tall boy, Noah? Aiyoh. Then we are neighbours. I'm Rosie. Aunty Rosie." },
            { c: 'rosie', t: "I will bring you soup. Don't argue." },
            { th: "I've been in Singapore for an hour and I've been adopted." }
          ] },
        { t: "Offer. She waves you off. Help anyway.", add: { energy: -3 }, set: { helped_rosie: true },
          then: [
            { c: 'rosie', t: "Not needed, not needed — okay, take the durian. Carefully! That one more expensive than your shoes." }
          ] },
        { t: "Give her an apologetic smile. You're wrecked.", add: { energy: 2 }, set: { ignored_rosie: true },
          then: [{ n: "She hauls everything up herself, faster than you, and gives you a look on the way past that you will think about for days." }] }
      ] },
      { n: "Outside, the city hits you: hot, glowing, loud with cicadas and the hum of a thousand aircon units." },
      { go: 'maya_text' }
    ],

    maya_text: [
      { n: "Your phone buzzes. An unfamiliar number." },
      { sms: 'maya', t: "Hey! Are you the new MBA arriving tonight? I'm Maya 😊" },
      { choice: [
        { t: "Reply warmly. A friendly face sounds perfect right now.", add: { 'maya.friendship': 5 },
          then: [
            { sms: 'me', t: "That's me! Just landed. Hi Maya!" },
            { sms: 'maya', t: "Yay! A few of us are at a café in Bugis. Night owls. Come if you're not dead?" }
          ] },
        { t: "Ask, politely, how she got your number.", add: { 'maya.trust': 4 }, set: { asked_maya_number: true },
          then: [
            { sms: 'maya', t: "Oh god, sorry, that was creepy. Noah added you to the group chat. I'm the one who sends too many memes." },
            { sms: 'maya', t: "A few of us are at a café in Bugis if you're still alive. Zero pressure." }
          ] },
        { t: "Leave it for tomorrow. Tonight is for unpacking.", add: { energy: 3 }, set: { maya_later: true },
          then: [{ th: "Tomorrow. Tonight I just need a shower and a bed that isn't moving." }] }
      ] },
      { go: 'apartment' }
    ],

    apartment: [
      { place: 'room' },
      { n: "Bugis. Fourteenth floor. The lift smells faintly of jasmine and somebody's curry. The door opens before you can knock." },
      { c: 'noah', e: 'laugh', t: "Finally! Welcome to the shoebox!" },
      { c: 'noah', t: "Noah. Second year, ex-engineer, professional optimist. Shoes off at the door — the aunty next door will know. She always knows." },
      { if: "S.flags.helped_rosie", then: [
        { me: "Aunty Rosie? We've met. I carried her durian.", e: 'smile' },
        { c: 'noah', e: 'surprised', t: "You — you've been here one hour and Aunty Rosie already likes you? It took me four months and a broken water heater." },
        { add: { 'noah.friendship': 2 } }
      ] },
      { if: "S.flags.ignored_rosie", then: [
        { n: "Through the door across the corridor, a familiar floral blouse. She sees you. She sees Noah greeting you. Her eyebrows say everything." },
        { c: 'noah', e: 'surprised', t: "...Why is Aunty Rosie looking at you like you insulted her durian?" },
        { th: "Oh no." }
      ] },
      { choice: [
        { t: "Shake his hand and introduce yourself properly.", add: { 'noah.friendship': 3, confidence: 1 },
          then: [{ c: 'noah', e: 'smile', t: "You look like someone with a plan. Here's a tip: have fewer plans. Singapore will rewrite them anyway." }] },
        { t: "Grab one of his grocery bags without asking.", add: { 'noah.friendship': 5, 'noah.trust': 2, energy: -2 }, set: { grabbed_bag: true },
          then: [{ c: 'noah', e: 'laugh', t: "Legend. Okay, you can stay. That's the interview done." }] },
        { t: "\"First question. Where is the nearest good coffee?\"", add: { 'noah.friendship': 3 },
          then: [{ c: 'noah', e: 'smile', t: "Priorities. I respect it. Downstairs, left, the place with the cat. I'll show you tomorrow." }] }
      ] },
      { c: 'noah', t: "Your room. Small, but the window faces the city, and at night it's actually kind of beautiful." },
      { n: "It's tiny. A bed, a desk, a wardrobe that closes if you ask nicely. Outside, a thousand windows glow." },
      { c: 'noah', e: 'shy', t: "So, uh. First month plus deposit. The landlord is very... Singaporean about deadlines." },
      { add: { money: -2400 } },
      { th: "Goodbye, savings. You were a good friend." },
      { n: "In the kitchen, every flat surface is covered in glass jars of something red and glossy. Hand-written labels: NOAH'S ARK CHILLI — BATCH 14." },
      { c: 'noah', e: 'shy', t: "Ah. Yes. That. Side project. I make chilli oil. Sambal, technically. I sell it at a weekend market in Tiong Bahru." },
      { c: 'noah', t: "Twelve jars a week. Thirty if it's not raining. My plan is world domination, but slowly." },
      { choice: [
        { t: "Try it straight off the spoon.", add: { 'noah.friendship': 4, energy: -2 }, set: { noah_sauce: 'tasted' },
          then: [
            { n: "It's sweet, then smoky, then it punches you in the soul and walks away whistling. Your eyes water. It's incredible." },
            { me: "Noah. This is— why are you doing an MBA? Sell this.", e: 'surprised' },
            { c: 'noah', e: 'laugh', t: "That's what I keep saying! My parents keep saying 'engineer'. My ex kept saying 'it's a hobby'." },
            { c: 'noah', e: 'sad', t: "...Anyway." }
          ] },
        { t: "Ask how the numbers work. Cost per jar, margin, all of it.", add: { 'noah.trust': 4, career: 2 }, set: { noah_sauce: 'numbers' },
          then: [
            { c: 'noah', e: 'surprised', t: "Nobody's ever asked me that. S$3.10 to make, sells for S$14. The problem is my kitchen is the size of a phone booth." },
            { c: 'noah', t: "If I could make a hundred jars a week, there are three cafés that want it. I just need a commercial kitchen. And money. And time. And a clone." },
            { th: "He's not a hobbyist. He's a founder who hasn't admitted it yet." }
          ] },
        { t: "Make a joke about the smell.", add: { 'noah.friendship': 1 }, set: { noah_sauce: 'joked' },
          then: [{ c: 'noah', e: 'laugh', t: "That smell is called SUCCESS. Also garlic. Mostly garlic." }] }
      ] },
      { c: 'noah', t: "Real talk about the cohort, since I've survived a year of it. There's always one person who's already planning to win the whole MBA." },
      { c: 'noah', t: "This year I hear it's Sophia. Ex-Big Four. Carries a leather notebook. Has a five-year plan with tabs." },
      { c: 'noah', e: 'smile', t: "Then there's Alex — charming, knows every bartender in the city, will steal your fries. And Maya, who will know your birthday before you've unpacked." },
      { choice: [
        { t: "\"And what about you? What's your story?\"", add: { 'noah.trust': 5 }, set: { asked_noah_story: true },
          then: [
            { c: 'noah', e: 'smile', t: "Me? Easy. Engineer, did the MBA to 'pivot', interned at a consulting firm last summer." },
            { c: 'noah', e: 'sad', t: "Didn't get the return offer. Everyone else on my team did." },
            { c: 'noah', t: "So now I'm the second-year who gives great advice and has no job lined up. Classic." },
            { choice: [
              { t: "\"Their loss. Seriously.\"", add: { 'noah.trust': 3, 'noah.friendship': 2 }, set: { noah_secret_known: true },
                then: [{ c: 'noah', e: 'shy', t: "...Thanks. Don't tell anyone, yeah? Everyone thinks I chose not to go back." }] },
              { t: "\"What happened?\"", add: { 'noah.trust': 4 }, set: { noah_secret_known: true },
                then: [
                  { c: 'noah', t: "Honestly? I was good at the work and bad at the politics. I said 'that won't work' to a partner in front of a client. It didn't work. I was right. Didn't matter." },
                  { c: 'noah', e: 'smile', t: "Lesson one of Singapore corporate life, free of charge. You're welcome." }
                ] }
            ] }
          ] },
        { t: "\"Sounds like a sitcom cast. Who should I avoid?\"", add: { 'noah.friendship': 2 },
          then: [{ c: 'noah', e: 'smirk', t: "None of them. Avoid the guy who brings a laser pointer to group meetings. You'll know him when you see him." }] }
      ] },
      { if: "!S.flags.maya_later", then: [
        { n: "Your phone lights up. Maya again." },
        { sms: 'maya', t: "Café is called Kettle & Copper, 4 min from you. Alex is here pretending to be a food critic. Come save me." }
      ], else: [
        { n: "Your phone lights up. The group chat: someone has posted a photo of three people laughing in a warm little café. 'Night owls only 🦉'." }
      ] },
      { th: "It's midnight. I've been travelling for fourteen hours. And yet." },
      { choice: [
        { t: "Go. You didn't move countries to sleep.", go: 'cafe', cost: { energy: 10 }, set: { cafe: 'solo' } },
        { t: "Drag Noah along.", go: 'cafe', cost: { energy: 10 }, add: { 'noah.friendship': 3 }, set: { cafe: 'noah' }, tag: "Noah comes too" },
        { t: "Stay in. Unpack, read the course pack, sleep.", go: 'stay_in', set: { cafe: false } }
      ], q: "A café full of strangers, or a quiet first night?" }
    ],

    stay_in: [
      { place: 'bedroom' },
      { n: "You unpack. You fold things. You set three alarms like a responsible adult." },
      { n: "Then you open the orientation pack: forty pages, a case on a regional coffee chain, and a schedule that treats sleep as optional." },
      { n: "The case is about Kopi Kita, a coffee chain that went from 12 to 140 outlets in three years and is now quietly collapsing." },
      { choice: [
        { t: "Read it properly. Take notes. Find the real problem.", add: { grades: 6, energy: -4 }, set: { prep: true, prep_deep: true },
          then: [
            { n: "Page twenty-two. A footnote. Staff turnover: 180% a year. Training budget: cut in half to fund the expansion." },
            { th: "It's not pricing. It's not competition. They grew faster than they could train people. The coffee got worse and nobody at HQ drank it." },
            { memory: { id: 'kopi_kita', t: "The Kopi Kita footnote", d: "Page 22. Turnover 180%. The real problem was hidden in a footnote." } }
          ] },
        { t: "Skim it, then sleep. Energy matters tomorrow.", add: { grades: 2, energy: 10 }, set: { prep: true } }
      ] },
      { n: "A knock. At 12:40 a.m." },
      { place: 'corridor' },
      { if: "S.flags.helped_rosie", then: [
        { c: 'rosie', t: "I said I would bring soup. I bring soup. Lotus root, pork rib. Drink, then sleep." },
        { c: 'rosie', t: "Tomorrow you have school? Good. Study hard, but don't become like the tall boy — always cooking chilli at 2 a.m., the whole corridor sneezing." },
        { add: { energy: 8, 'noah.friendship': 1 } },
        { memory: { id: 'rosie_soup', t: "Aunty Rosie's lotus soup", d: "Delivered at 12:40 a.m., as promised. Do not argue." } }
      ], else: [
        { n: "A small woman in a floral blouse. She looks at you, at your boxes, at your shoes by the door. She seems to approve of the shoes." },
        { if: "S.flags.ignored_rosie", then: [
          { c: 'rosie', t: "Ah. Staircase person." },
          { th: "She remembers. Of course she remembers." },
          { c: 'rosie', t: "Never mind. Everybody tired the first night. Here. Soup. Next time, you carry the durian." },
          { set: { rosie_forgave: true } }
        ], else: [
          { c: 'rosie', t: "New one? I'm Rosie, next door. The tall boy said you're coming. Here. Soup. You look like you eat airport sandwich." },
          { th: "How does everyone know about the sandwich?" }
        ] },
        { add: { energy: 5 } }, { set: { met_rosie: true } }
      ] },
      { place: 'bedroom' },
      { th: "Someone in that café is getting a head start on friendships. Someone in this room is getting a head start on everything else." },
      { n: "At 1 a.m. the group chat posts another photo. Maya, a guy with a lazy grin, a bowl of something steaming. 'Missed you, mystery roommate 👀'." },
      { if: "S.flags.cohort_added", then: [
        { choice: [
          { t: "Reply with something funny so they remember you.", add: { 'maya.friendship': 3, 'alex.friendship': 2, energy: -1 }, set: { chat_joke: true },
            then: [
              { sms: 'me', t: "Mystery roommate here. I'm doing the reading so you can copy it. You're welcome." },
              { sms: 'maya', t: "OMG A HERO. I love you already 😭" },
              { sms: 'alex', t: "Bold of you to assume I'll read your notes. (I will read your notes.)" }
            ] },
          { t: "Put the phone face-down and sleep.", add: { energy: 4 } }
        ] }
      ], else: [{ add: { 'maya.friendship': 1 } }] },
      { go: 'morning' }
    ],

    cafe: [
      { place: 'cafe' },
      { n: "Kettle & Copper is all low lamps, wooden chairs and the smell of burnt sugar. At the corner table, a woman in a burgundy shirt waves both arms like she's landing a plane." },
      { c: 'maya', e: 'laugh', t: "You came! Okay, I love you already. Sit, sit. I'm Maya." },
      { if: "S.flags.asked_maya_number", then: [{ c: 'maya', e: 'shy', t: "And again, sorry for the creepy text. I've been told I 'come on strong'. By everyone. Since birth." }] },
      { if: "S.flags.cafe==='noah'", then: [
        { c: 'maya', e: 'smile', t: "And you brought Noah! The legendary second-year. Is it true you know every 24-hour food place in Bugis?" },
        { c: 'noah', e: 'smile', t: "I know every 24-hour food place in Singapore. Bugis is just my home base." }
      ] },
      { n: "Beside her, a guy in an olive jacket leans back like the chair was designed for him." },
      { c: 'alex', e: 'smile', t: "Alex. I'm told I'm 'pretending to be a food critic'. For the record, I am a food critic. I just don't get paid." },
      { c: 'maya', t: "He ordered for the whole table without asking anyone." },
      { c: 'alex', e: 'smirk', t: "And has anyone complained? No. Because the kaya toast is perfect." },
      { choice: [
        { t: "\"Bold claim. I'll be the judge of that.\" Steal a piece.", req: { confidence: 52 }, add: { 'alex.romance': 5, 'alex.friendship': 2, confidence: 2 }, set: { stole_toast: true }, tag: "Alex",
          then: [
            { n: "You take a piece off his plate without breaking eye contact. He watches, genuinely delighted." },
            { c: 'alex', e: 'flirty', t: "Wow. Okay. Day one and you're already stealing from me. I like you." },
            { me: "Seven out of ten. Needs more butter.", e: 'smirk' },
            { c: 'alex', e: 'laugh', t: "Seven?! Maya, did you hear that? Seven!" }
          ] },
        { t: "Ask Maya what the cohort is really like.", add: { 'maya.friendship': 4, 'maya.trust': 3 }, set: { called_maya_glue: true },
          then: [
            { c: 'maya', e: 'smile', t: "Intense. Brilliant. Slightly terrifying. Ninety people from thirty countries, all used to being the smartest in the room." },
            { c: 'maya', t: "Sophia already has a study-group spreadsheet. Alex already knows every bartender. And I already know everyone's birthday." },
            { me: "So you're the glue.", e: 'smile' },
            { c: 'maya', e: 'shy', t: "...Nobody's ever said it like that. Yeah. I guess I'm the glue." }
          ] },
        { t: "Introduce yourself to both, properly.", add: { 'maya.friendship': 3, 'alex.friendship': 3 },
          then: [
            { n: "You tell them about the job you left. Alex asks the questions people usually skip — what you were actually good at, what you hated. Maya wants to know why Singapore." },
            { th: "For once, a conversation that doesn't feel like networking." }
          ] }
      ] },
      { c: 'alex', e: 'smirk', t: "Okay, newcomer. Test. Best laksa in Singapore. Go." },
      { th: "I have been here for two hours. This is a trap." },
      { check: { stat: 'confidence', dc: 55, label: 'Confidence',
        pass: [
          { me: "I'll tell you after you take me to your top three and I rank them.", e: 'flirty' },
          { c: 'alex', e: 'surprised', t: "Did you just — did you just turn my food quiz into a date?" },
          { c: 'maya', e: 'laugh', t: "They got you. You got got, Alex." },
          { add: { 'alex.romance': 3, 'maya.friendship': 2 } }, { set: { laksa_date: true } }
        ],
        fail: [
          { if: "S.flags.uncle_tip", then: [
            { me: "My taxi uncle says block 270, the guy with the bad temper. But that was fishball noodles, so... I'm already losing.", e: 'shy' },
            { c: 'alex', e: 'laugh', t: "You took food advice from a taxi uncle on your first night? That's — honestly, that's the correct move. Respect." },
            { add: { 'alex.friendship': 3 } }
          ], else: [
            { me: "Um. The... airport one?", e: 'shy' },
            { c: 'alex', e: 'laugh', t: "The airport one. Oh no. Oh, we have so much work to do." },
            { c: 'maya', e: 'smile', t: "Ignore him. Nobody knows. Everyone fights about it. It's a national sport." },
            { add: { 'alex.friendship': 2 } }
          ] }
        ] } },
      { c: 'maya', e: 'laugh', t: "Okay. New-person tradition. Two truths and a lie. You go last, so you can't escape." },
      { c: 'maya', t: "Me first. One: I have a black belt in taekwondo. Two: I once sang at a wedding for a total stranger. Three: I've never been homesick in my life." },
      { choice: [
        { t: "\"The black belt is the lie.\"", add: { 'maya.friendship': 1 },
          then: [
            { c: 'maya', e: 'smirk', t: "Wrong! Second-degree black belt. I can break a board. I can break Alex." },
            { c: 'alex', e: 'sad', t: "She's not joking. I've seen it. It was a very small board, but still." },
            { c: 'maya', e: 'shy', t: "The lie is the homesick one. I'm... very homesick. All the time. Anyway! Alex!" }
          ] },
        { t: "\"You've been homesick. That's the lie.\"", add: { 'maya.trust': 5, 'maya.friendship': 2 }, set: { maya_wedding_known: true },
          then: [
            { c: 'maya', e: 'surprised', t: "...How did you—" },
            { me: "You said it too fast.", e: 'smile' },
            { c: 'maya', e: 'shy', t: "Okay, rude, and correct. My little sister's getting married in March. I'm not going home for it. Flights, deadlines, the whole... thing." },
            { c: 'maya', e: 'smile', t: "Moving on! Alex! Lie to us!" }
          ] },
        { t: "\"Singing for a stranger. Nobody does that.\"",
          then: [
            { c: 'maya', e: 'laugh', t: "I DID. Goa, 2022, the bride's singer got food poisoning. I did 'Tum Hi Ho' and four people cried. One was the groom." },
            { c: 'maya', e: 'shy', t: "The lie is the homesick one. Anyway!" }
          ] }
      ] },
      { c: 'alex', e: 'smirk', t: "Fine. One: I've eaten at every hawker centre in Singapore. Two: I left my tech job because I was bored. Three: I'm terrible at karaoke." },
      { choice: [
        { t: "\"You're not bored. You didn't leave by choice.\"", req: { 'alex.friendship': 4 }, add: { 'alex.trust': 6, 'alex.romance': 1 }, set: { alex_lie_caught: true }, tag: "Read him",
          then: [
            { n: "There's a half-second where his smile doesn't move but his eyes do." },
            { c: 'alex', e: 'smile', t: "Wow. Okay. Wrong, obviously. The lie was karaoke. I'm incredible at karaoke." },
            { n: "Maya cheers. Nobody else noticed. But under the table, Alex's knee has stopped bouncing, and he doesn't look at you for a full minute." },
            { th: "I hit something there." }
          ] },
        { t: "\"Every hawker centre? That's the lie.\"",
          then: [
            { c: 'alex', e: 'laugh', t: "All one hundred and ten. I have a spreadsheet. Sophia would be proud. The lie was karaoke — I'm incredible at karaoke." },
            { c: 'maya', e: 'laugh', t: "He IS. It's unbearable." }
          ] },
        { t: "\"Terrible at karaoke? With that ego? Lie.\"", add: { 'alex.friendship': 3 }, set: { karaoke_promise: true },
          then: [{ c: 'alex', e: 'flirty', t: "Correct. I'm a vocal miracle. You'll hear it one day. If you're lucky." }] }
      ] },
      { c: 'maya', e: 'smile', t: "Your turn, {name}. Two truths, one lie. Make it good." },
      { choice: [
        { t: "Go funny: \"I've been fired by a parrot.\"", add: { 'maya.friendship': 3, 'alex.friendship': 3, confidence: 2 }, set: { parrot_story: true },
          then: [
            { me: "One: I've been fired by a parrot. Two: I can name every Bollywood film from 2000 to 2010. Three: I've never cried at a movie.", e: 'smirk' },
            { c: 'alex', e: 'laugh', t: "The parrot has to be true. Nobody lies about a parrot." },
            { me: "Pet shop. It bit the manager. I took the fall. Never crying at a movie is the lie — Toy Story 3. Twice.", e: 'laugh' },
            { n: "Maya laughs so hard she knocks over a sugar pot. The café owner sighs from somewhere in the back." }
          ] },
        { t: "Go honest: say you're scared of failing here.", req: { confidence: 48 }, add: { 'maya.trust': 4, 'alex.trust': 4, 'maya.romance': 2 },
          then: [
            { me: "One: I quit a good job for this. Two: I've already planned my first million. Three: I'm not scared of failing here.", e: 'neutral' },
            { c: 'maya', e: 'sad', t: "...Three is the lie." },
            { c: 'alex', e: 'smile', t: "Everyone at this table is scared of failing here. You're just the first one to say it." },
            { th: "The table goes quiet in a good way." }
          ] },
        { t: "Go mysterious: \"I'll tell you when I know you better.\"", add: { 'alex.romance': 2, confidence: 1 },
          then: [
            { c: 'alex', e: 'flirty', t: "Ooh. A long-term investor. I respect that." },
            { c: 'maya', e: 'smirk', t: "That's cheating. I'm writing it down. You owe us a lie." }
          ] }
      ] },
      { n: "The café staff start stacking chairs pointedly. A bill appears: S$64. Nobody reaches for it for one long, very adult second." },
      { c: 'alex', t: "I've got it." },
      { n: "He says it lightly. But when he opens his wallet, he looks at it a beat too long." },
      { choice: [
        { t: "Let Alex pay. He offered.", add: { 'alex.friendship': 1 }, set: { bill: 'alex' },
          then: [
            { n: "He taps his card. Declined. He laughs it off, tries another. Approved. \"Bank thinks I'm abroad. Which — fair.\"" },
            { th: "That wasn't the bank." }
          ] },
        { t: "Insist on splitting it.", cost: { money: 16 }, add: { 'alex.trust': 3, 'maya.friendship': 2 }, set: { bill: 'split' },
          then: [{ c: 'maya', e: 'smile', t: "Split! Fairness! I love a cohort that splits." }, { c: 'alex', e: 'smile', t: "...Fine. Next one's on me, though." }] },
        { t: "Grab it first. \"Welcome present to myself.\"", cost: { money: 64 }, add: { 'alex.trust': 2, 'maya.friendship': 3, confidence: 2 }, set: { bill: 'you', alex_owes: true },
          then: [
            { c: 'alex', e: 'surprised', t: "Hey — no — you just paid rent, didn't you? Noah says rent day is the worst day." },
            { me: "Then it can't get worse.", e: 'smile' },
            { c: 'alex', e: 'shy', t: "...Thanks. I'll get the next one. Seriously." }
          ] }
      ] },
      { c: 'maya', t: "Orientation is in seven hours. But before we go — are you more excited about the classes or the people?" },
      { choice: [
        { t: "\"The classes. I came here to build something.\"", add: { grades: 3, career: 3 }, set: { answer: 'classes' },
          then: [{ c: 'alex', e: 'smile', t: "Respect. Just don't let the case studies eat your whole life. Some of us need a food-quiz rematch." }] },
        { t: "\"The people. A new city needs new friends.\"", add: { 'maya.friendship': 4, 'maya.romance': 2, confidence: 2 }, set: { answer: 'people' },
          then: [{ c: 'maya', e: 'laugh', t: "CORRECT answer. This weekend, we explore. No excuses." }] },
        { t: "\"Honestly? Both. And everything in between.\"", add: { confidence: 3 }, set: { answer: 'both' },
          then: [{ c: 'alex', e: 'smile', t: "That's probably the healthiest answer anyone's given in this café all night." }] }
      ] },
      { c: 'maya', e: 'smile', t: "To new beginnings." },
      { n: "The mugs clink. Outside, the city hums. For the first time tonight, you feel like you might belong here." },
      { memory: { id: 'first_cafe', t: "Kettle & Copper, past midnight", d: "Kaya toast, a laksa argument, two truths and a lie." } },
      { go: 'morning' }
    ]
  }
});
