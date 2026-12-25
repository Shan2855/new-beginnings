/* Chapter 1 — The First Night. Merges the V3 arrival (Mum, Noah, Maya, the café, Sophia, the recruiter)
   with the Lion City Hearts orientation pitch, free-afternoon planner and welcome-party night routes.
   Flags set for later chapters: honest_mum, called_home, cohort_added, cafe, prep, led_group, pitch_win,
   sophia_confronted, sophia_private, recruiter_met, ch1_night ('maya'|'alex'|'sophia'|'noah'), ch1_kiss. */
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
            { n: "She picks up on the first ring. Behind her you can hear the TV, your dad asking 'is it them?', the pressure cooker whistling." },
            { sms: 'mum', t: "Call tomorrow after orientation. Promise." },
            { th: "The call ends. The warmth doesn't." }
          ] },
        { t: "Send a cheerful voice note. Keep it light.", add: { confidence: 1 },
          then: [
            { n: "You record it three times. The third one sounds almost unbothered." },
            { sms: 'mum', t: "❤️❤️❤️ So proud. Stay safe. Drink water. Singapore is hot." }
          ] },
        { t: "Tell her the truth: you're excited, and a little scared.", add: { confidence: 4 }, set: { honest_mum: true },
          memory: { id: 'mum_changi', t: "Mum's message at Changi", d: "\"It's okay to be scared. Go make a life there.\"" },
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
            { n: "Your phone immediately buzzes forty-one times." }
          ] }
      ] },
      { go: 'ride' }
    ],

    ride: [
      { fade: "The road into the city|11:20 p.m." },
      { place: 'taxi' },
      { n: "The taxi uncle drives like the expressway owes him money. A Mandopop ballad plays at a volume best described as emotional." },
      { n: "\"Student ah? Business school? Wah. Your parents must be very proud. Or very poor now.\"" },
      { me: "Both, uncle.", e: 'laugh' },
      { n: "He laughs so hard he misses a lane change. The skyline rises ahead of you, lit up like it's expecting someone." },
      { add: { money: -38 } },
      { n: "Your phone buzzes. An unfamiliar number." },
      { sms: 'maya', t: "Hey! Are you the new MBA arriving tonight? I'm Maya 😊" },
      { choice: [
        { t: "Reply warmly. A friendly face sounds perfect right now.", add: { 'maya.friendship': 5 },
          then: [
            { sms: 'me', t: "That's me! Just landed. Hi Maya!" },
            { sms: 'maya', t: "Yay! A few of us are at a café in Bugis. Night owls. Come if you're not dead?" }
          ] },
        { t: "Ask, politely, how she got your number.", add: { 'maya.trust': 4 },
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
      { n: "He's carrying two overloaded grocery bags and a durian-flavoured something you decide not to ask about." },
      { choice: [
        { t: "Shake his hand and introduce yourself properly.", add: { 'noah.friendship': 3, confidence: 1 },
          then: [{ c: 'noah', e: 'smile', t: "You look like someone with a plan. Here's a tip: have fewer plans. Singapore will rewrite them anyway." }] },
        { t: "Grab one of the grocery bags without asking.", add: { 'noah.friendship': 5, 'noah.trust': 2, energy: -2 },
          then: [{ c: 'noah', e: 'laugh', t: "Legend. Okay, you can stay. That's the interview done." }] },
        { t: "\"First question. Where is the nearest good coffee?\"", add: { 'noah.friendship': 3 },
          then: [{ c: 'noah', e: 'smile', t: "Priorities. I respect it. Downstairs, left, the place with the cat. I'll show you tomorrow." }] }
      ] },
      { c: 'noah', t: "Your room. Small, but the window faces the city, and at night it's actually kind of beautiful." },
      { n: "It's tiny. A bed, a desk, a wardrobe that closes if you ask nicely. Outside, a thousand windows glow." },
      { c: 'noah', e: 'shy', t: "So, uh. First month plus deposit. The landlord is very... Singaporean about deadlines." },
      { add: { money: -2400 } },
      { th: "Goodbye, savings. You were a good friend." },
      { c: 'noah', t: "Real talk about the cohort, since I've survived a year of it. There's always one person who's already planning to win the whole MBA." },
      { c: 'noah', t: "This year I hear it's Sophia. Ex-Big Four. Carries a leather notebook. Has a five-year plan with tabs." },
      { c: 'noah', e: 'smile', t: "Don't fight her on day one. Or do, and tell me everything." },
      { if: "!S.flags.maya_later", then: [
        { n: "Your phone lights up. Maya again." },
        { sms: 'maya', t: "Café is called Kettle & Copper, 4 min from you. Alex is here pretending to be a food critic. Come save me." }
      ], else: [
        { n: "Your phone lights up. The group chat: someone has posted a photo of four people laughing in a warm little café. 'Night owls only 🦉'." }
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
      { add: { grades: 5, energy: 12 }, set: { prep: true } },
      { th: "Someone in that café is getting a head start on friendships. Someone in this room is getting a head start on everything else." },
      { n: "At 1 a.m. the group chat posts another photo. Maya, a guy with a lazy grin, a bowl of something steaming. 'Missed you, mystery roommate 👀'." },
      { add: { 'maya.friendship': 1 } },
      { go: 'morning' }
    ],

    cafe: [
      { place: 'cafe' },
      { n: "Kettle & Copper is all low lamps, wooden chairs and the smell of burnt sugar. At the corner table, a woman in a burgundy shirt waves both arms like she's landing a plane." },
      { c: 'maya', e: 'laugh', t: "You came! Okay, I love you already. Sit, sit. I'm Maya." },
      { if: "S.flags.cafe==='noah'", then: [
        { c: 'maya', e: 'smile', t: "And you brought Noah! The legendary second-year. Is it true you know every 24-hour food place in Bugis?" },
        { c: 'noah', e: 'smile', t: "I know every 24-hour food place in Singapore. Bugis is just my home base." }
      ] },
      { n: "Beside her, a guy in an olive jacket leans back like the chair was designed for him." },
      { c: 'alex', e: 'smile', t: "Alex. I'm told I'm 'pretending to be a food critic'. For the record, I am a food critic. I just don't get paid." },
      { c: 'maya', t: "He ordered for the whole table without asking anyone." },
      { c: 'alex', e: 'smirk', t: "And has anyone complained? No. Because the kaya toast is perfect." },
      { choice: [
        { t: "\"Bold claim. I'll be the judge of that.\" Steal a piece.", req: { confidence: 52 }, add: { 'alex.romance': 5, 'alex.friendship': 2, confidence: 2 }, tag: "Alex",
          then: [
            { n: "You take a piece off his plate without breaking eye contact. He watches, genuinely delighted." },
            { c: 'alex', e: 'flirty', t: "Wow. Okay. Day one and you're already stealing from me. I like you." },
            { me: "Seven out of ten. Needs more butter.", e: 'smirk' },
            { c: 'alex', e: 'laugh', t: "Seven?! Maya, did you hear that? Seven!" }
          ] },
        { t: "Ask Maya what the cohort is really like.", add: { 'maya.friendship': 4, 'maya.trust': 3 },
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
          { c: 'maya', e: 'laugh', t: "She got you. He got you. Whoever. You got got, Alex." },
          { add: { 'alex.romance': 3, 'maya.friendship': 2 } }
        ],
        fail: [
          { me: "Um. The... airport one?", e: 'shy' },
          { c: 'alex', e: 'laugh', t: "The airport one. Oh no. Oh, we have so much work to do." },
          { c: 'maya', e: 'smile', t: "Ignore him. Nobody knows. Everyone fights about it. It's a national sport." },
          { add: { 'alex.friendship': 2 } }
        ] } },
      { n: "The café staff start stacking chairs pointedly. Maya checks the time and gasps." },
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
      { n: "Four mugs clink. Outside, the city hums. For the first time tonight, you feel like you might belong here." },
      { memory: { id: 'first_cafe', t: "Kettle & Copper, past midnight", d: "Kaya toast, a laksa argument, and the first people who felt like friends." } },
      { go: 'morning' }
    ],

    morning: [
      { fade: "Orientation day|SMU · 8:40 a.m." },
      { place: 'campus' },
      { n: "Nine a.m. and it's already thirty-one degrees. The humidity hugs you like a relative who hasn't seen you in years." },
      { if: "S.flags.cafe", then: [{ th: "Four hours of sleep. Totally fine. Absolutely fine. Coffee is a personality." }, { add: { energy: -5 } }] },
      { n: "Students cluster around the registration tables. A woman in a cream blouse is ticking names off her own printed list — not the official one. Her own." },
      { c: 'sophia', t: "Hi. You're on my list. MBA, intake 2027?" },
      { choice: [
        { t: "Smile and introduce yourself.", add: { 'sophia.friendship': 3, 'sophia.trust': 2 },
          then: [
            { c: 'sophia', e: 'smile', t: "Sophia. Nice to meet you." },
            { c: 'sophia', t: "We have the group project briefing at eleven. Have you looked at the course outline?" }
          ] },
        { t: "\"Your own list? Of the whole cohort?\"", add: { 'sophia.friendship': 1, confidence: 1 },
          then: [
            { c: 'sophia', e: 'smirk', t: "The official one has three spelling mistakes and no LinkedIn links. Mine is better." },
            { c: 'sophia', t: "Sophia. Ex-strategy. And yes, I'm that person." }
          ] },
        { t: "Mention the coffee-chain case from the orientation pack.", req: { flag: 'prep', why: 'Needs: read the course pack last night' }, add: { 'sophia.trust': 6, 'sophia.friendship': 3, grades: 2 }, tag: "You did the reading",
          then: [
            { me: "Did you read the coffee-chain case? Their real problem isn't price. It's that they expanded faster than they could train staff.", e: 'smile' },
            { c: 'sophia', e: 'surprised', t: "...Okay. You actually read it." },
            { c: 'sophia', e: 'smile', t: "Sophia. Let's sit together. Most people here read the summary on the train." }
          ] }
      ] },
      { if: "S.flags.cafe", then: [
        { n: "Alex strolls up with two iced coffees, hands one to you, and keeps the other." },
        { c: 'alex', e: 'smile', t: "Peace offering. For the airport laksa trauma." },
        { c: 'sophia', e: 'neutral', t: "Alex. You're late for registration." },
        { c: 'alex', e: 'smirk', t: "Sophia. You're early for everything. We balance each other out." },
        { th: "There's history there. Or at least a very competitive first week." }
      ] },
      { go: 'hall' }
    ],

    hall: [
      { place: 'hall' },
      { n: "The orientation hall fills with ninety MBA students in carefully casual clothes, pretending not to size each other up." },
      { c: 'director', t: "Welcome to SMU, Class of 2027. For the next year, you will be tired, challenged and occasionally humbled." },
      { c: 'director', t: "One announcement before we begin. This term, six teams will be selected for the Industry Partner Project." },
      { c: 'director', t: "Selected teams present directly to our partner firms — including Harbourline Capital and Strand & Pike Consulting. Many past interns were hired from this project." },
      { n: "The room goes very still. Ninety people do the same maths at the same time." },
      { th: "That's it. That's the door I came here for." },
      { c: 'director', t: "Teams form today. Who would like to coordinate a group?" },
      { choice: [
        { t: "Stand up and volunteer to lead.", req: { confidence: 55 }, add: { confidence: 4, career: 5, 'sophia.trust': 2 }, set: { led_group: true },
          then: [
            { n: "You stand. A few heads turn. Sophia's pen stops moving for exactly one second, then she writes something down." },
            { th: "First impression made. For better or worse." }
          ] },
        { t: "Raise your hand halfway and see what happens.",
          then: [
            { check: { stat: 'confidence', dc: 48, label: 'Confidence',
              pass: [
                { n: "The director spots you. \"Yes — you, in the middle.\" You're a coordinator now. Your hand is still only halfway up." },
                { add: { career: 3, confidence: 2 } }, { set: { led_group: true } }
              ],
              fail: [
                { n: "The director looks straight past you to a guy waving like he's at a concert. Your hand drifts down. Nobody noticed. Probably." },
                { add: { confidence: -2 } }
              ] } }
          ] },
        { t: "Listen first. Learn how the room works.", add: { grades: 3 },
          then: [{ n: "You take careful notes: the selection criteria, the partner firms, the deadline. Sophia glances at your notebook, then back at hers." }] },
        { t: "Ask how teams get selected for the project.", add: { career: 3, 'sophia.trust': 1 },
          then: [
            { c: 'director', t: "Good question. Academic work, peer feedback, and how you present at the partner networking evening — tonight, at the welcome party." },
            { th: "Tonight. The party is part of the interview. Noted." }, { set: { knows_party_matters: true } }
          ] }
      ] },
      { go: 'pitch' }
    ],

    pitch: [
      { fade: "The Sixty-Second Pitch|Icebreaker · 2:00 p.m." },
      { place: 'classroom' },
      { n: "After lunch comes the legendary icebreaker: pitch your random team as if it were a startup. Sixty seconds. The whole cohort votes." },
      { n: "Your team: you, Sophia, Alex and Maya." },
      { c: 'maya', e: 'laugh', t: "Oh this is fate. This is a sitcom. I'm so happy." },
      { c: 'sophia', t: "Okay. I've presented to CFOs, so I'll structure it. Alex, you do energy. Maya, you hold the timer." },
      { c: 'maya', e: 'sad', t: "...I'm the timer?" },
      { th: "Ten minutes in and she's already running us. What kind of teammate do I want to be?" },
      { choice: [
        { t: "Suggest each person pitches their own strength.", add: { career: 2, 'maya.friendship': 3, 'maya.trust': 2, 'sophia.trust': -1 },
          then: [
            { me: "What if we each take fifteen seconds — our real strengths? Maya opens; she's the best storyteller here.", e: 'smile' },
            { c: 'maya', e: 'surprised', t: "Me? Opening? Okay. Okay! I can do that." },
            { c: 'sophia', e: 'neutral', t: "Fine. As long as the close is strong." }
          ] },
        { t: "Let Sophia structure it. Pick your battles.", add: { 'sophia.friendship': 3, 'maya.friendship': -1 },
          then: [
            { c: 'sophia', e: 'smile', t: "Thank you. Efficient. I like efficient." },
            { c: 'maya', e: 'sad', t: "(whispering) I'm a very good timer, actually." }
          ] },
        { t: "Ask Alex what he thinks, before anyone decides.", add: { 'alex.friendship': 3, 'alex.trust': 3 },
          then: [
            { c: 'alex', e: 'surprised', t: "Me? Nobody asks me what I think. They ask me where to eat." },
            { c: 'alex', e: 'smile', t: "Honestly? Lead with a joke, end with something true. People remember true." }
          ] }
      ] },
      { n: "The other teams are fine. A team of ex-bankers pitches 'Uber for spreadsheets'. The engineers show a diagram and sit down." },
      { n: "Your turn. Ninety faces. The timer starts. Everyone looks at you for the close." },
      { choice: [
        { t: "Close like an investor pitch: sharp, structured, numbers.", req: { grades: 52 }, set: { close: 'polish' } },
        { t: "Close with a joke that lands the whole team.", req: { confidence: 50 }, set: { close: 'funny' } },
        { t: "Tell them the truth: why you all bet everything on this year.", req: { flag: 'honest_mum', why: "Needs: being honest with Mum at Changi" }, set: { close: 'story' }, tag: "Your story" },
        { t: "Freeze for a second, then say the first thing that comes to mind.", set: { close: 'improv' } }
      ], q: "Fifteen seconds left. How do you close?" },
      { if: "S.flags.close==='polish'", then: [
        { me: "Four industries. Thirty combined years. One shared obsession: building things that last. That's a portfolio, not a team. Back us.", e: 'smile' },
        { check: { stat: 'grades', dc: 56, label: 'Academics', pass: [{ n: "Clean, confident, memorable. A few of the bankers actually nod." }, { set: { pitch_win: true } }], fail: [{ n: "Solid applause. A couple of people check their phones. It was correct, but it wasn't alive." }] } }
      ] },
      { if: "S.flags.close==='funny'", then: [
        { me: "We're the only team with a strategist, a food critic, a professional timer and someone who's slept four hours. Diversify your portfolio.", e: 'laugh' },
        { check: { stat: 'confidence', dc: 54, label: 'Confidence', pass: [{ n: "The room explodes. Alex has to hold onto the desk. Even Sophia laughs — and then looks annoyed that she laughed." }, { set: { pitch_win: true } }], fail: [{ n: "A ripple of polite laughter. Somebody coughs. Maya gives you a brave double thumbs-up." }] } }
      ] },
      { if: "S.flags.close==='story'", then: [
        { me: "Last night my mum told me scared means it matters. Every one of us left something safe to be in this room.", e: 'neutral' },
        { me: "We're not pitching a startup. We're pitching four people who already said yes to the hardest thing. Back that.", e: 'smile' },
        { n: "Silence. Then the room erupts. Someone at the back actually stands up. Maya is crying a little and pretending she isn't." },
        { set: { pitch_win: true } }, { add: { 'maya.friendship': 4, 'sophia.trust': 4, 'alex.romance': 2, confidence: 4 } },
        { memory: { id: 'pitch_story', t: "The pitch that made the room stand up", d: "You told them the truth. They backed it." } }
      ] },
      { if: "S.flags.close==='improv'", then: [
        { me: "We're... a team. That's... the pitch. Thank you.", e: 'shy' },
        { n: "Alex bursts out laughing, which makes everyone else laugh, which somehow turns it into a bit. You get applause for being a disaster with good timing." },
        { add: { confidence: -1, 'alex.friendship': 3 } }
      ] },
      { if: "S.flags.pitch_win", then: [
        { n: "The votes come in. Your team wins — by a landslide." },
        { add: { career: 5, confidence: 3 } }
      ], else: [
        { n: "The votes come in. You come third. The engineers win with the diagram. The cohort loves a diagram." },
        { th: "Not a disaster. Not a win. Day one, though." }
      ] },
      { n: "As people file out, you hear Sophia at the front, talking to the career-office coordinator." },
      { c: 'sophia', t: "Thank you! Yes, I structured the whole pitch. I just like to let the team deliver it." },
      { th: "She did what?" },
      { choice: [
        { t: "Correct her, right there, politely but firmly.", req: { confidence: 50 }, add: { 'sophia.trust': -6, 'sophia.friendship': -3, 'maya.friendship': 3, 'maya.trust': 3, confidence: 2 }, set: { sophia_confronted: true },
          then: [
            { me: "Just to be accurate — it was a team effort. The opening was Maya's. The close was mine.", e: 'neutral' },
            { n: "The coordinator blinks. Sophia's smile doesn't move. Something behind it does." },
            { c: 'sophia', e: 'smile', t: "Of course. Team effort. That's what I meant." },
            { c: 'sophia', e: 'angry', t: "(quietly, as she passes) Noted." },
            { c: 'maya', e: 'laugh', t: "That was the bravest thing I've seen since Alex ate the durian cake." }
          ] },
        { t: "Catch Sophia alone afterwards and talk to her privately.", add: { 'sophia.trust': 6, 'sophia.friendship': 2 }, set: { sophia_private: true },
          then: [
            { me: "Hey. I heard what you told the coordinator. I don't want a war. But I do want credit where it's due — for Maya too.", e: 'neutral' },
            { c: 'sophia', e: 'sad', t: "..." },
            { c: 'sophia', t: "You're right. I'm sorry. Old habit. At my last firm, if you didn't claim it, someone else did." },
            { c: 'sophia', e: 'smile', t: "I'll fix it with the coordinator. And — thanks for not doing that in front of everyone." },
            { th: "She's not a villain. She's scared too. Just better dressed about it." }
          ] },
        { t: "Let it go. It's day one.", add: { 'sophia.friendship': 1, 'maya.trust': -2 },
          then: [
            { th: "I'll let this one slide. But I'm keeping count." },
            { c: 'maya', e: 'sad', t: "She does this. I can already tell. She does this." }
          ] }
      ] },
      { go: 'afternoon' }
    ],

    afternoon: [
      { place: 'room' },
      { n: "Back in the apartment by four. The welcome party at the Marina Bay rooftop starts at eight." },
      { if: "S.flags.knows_party_matters", then: [{ th: "And the partner firms will be there. Tonight isn't just a party." }] },
      { c: 'noah', e: 'smile', t: "Four free hours before the first party of the year. Spend them wisely. Or unwisely. Both are traditions." },
      { plan: {
        q: "Your free afternoon", sub: "Four hours before the welcome party. Every choice has a trade-off.", pick: 2,
        options: [
          { t: "Nap like it's your job", desc: "Blackout curtains, aircon on full. Recover from the jet lag.", add: { energy: 22 } },
          { t: "Read the partner firms' annual reports", desc: "Know what Harbourline and Strand & Pike care about before you meet them.", add: { career: 6, grades: 2 }, cost: { energy: 8 }, set: { did_research: true } },
          { t: "Coffee chat with a second-year", desc: "Noah introduces you to someone who interned at a partner firm.", add: { career: 5, 'noah.friendship': 2 }, cost: { money: 14, energy: 5 }, set: { coffee_chat: true } },
          { t: "Buy a party outfit at Bugis Street", desc: "Something that says 'I belong on a rooftop'.", add: { confidence: 6 }, cost: { money: 120 }, set: { new_outfit: true } },
          { t: "Hit the condo gym", desc: "Sweat out the nerves. You'll stand taller tonight.", add: { confidence: 4 }, cost: { energy: 10 } },
          { t: "Video-call home", desc: "Show them the room, the view, the tiny kitchen.", add: { confidence: 3, energy: 4 }, set: { called_home: true },
            then: [{ n: "Your dad insists on a full tour of the bathroom. Mum asks if you've eaten. Twice. You hang up smiling." }] },
          { t: "Message Maya to get ready together", desc: "Pre-party with the cohort's social glue.", add: { 'maya.friendship': 4, 'maya.romance': 2 }, cost: { energy: 4 }, req: { 'maya.friendship': 5 }, set: { ready_with_maya: true },
            then: [{ sms: 'maya', t: "YES. Come over at 7. I have opinions about your outfit already." }] }
        ] } },
      { if: "S.flags.ready_with_maya", then: [
        { fade: "Maya's place|7:10 p.m." },
        { place: 'room' },
        { c: 'maya', e: 'laugh', t: "No. Absolutely not that shirt. Turn around. Okay, maybe that shirt." },
        { c: 'maya', e: 'smile', t: "Can I tell you something? I was so nervous about this year. And then you showed up at the café at midnight like a lunatic." },
        { c: 'maya', e: 'shy', t: "It helped. That's all." },
        { add: { 'maya.trust': 3 } }
      ] },
      { go: 'party' }
    ],

    party: [
      { fade: "The welcome party|Rooftop · Marina Bay · 8:30 p.m." },
      { place: 'rooftop' },
      { n: "Fifty-seven floors up, Singapore spreads below you like someone spilled a jewellery box across the dark. The bay glitters. The DJ is too loud. Everyone is pretending this is normal." },
      { if: "S.flags.new_outfit", then: [{ th: "New outfit. Shoulders back. I look like I belong here. I might even believe it." }] },
      { c: 'noah', e: 'smile', t: "Rule one: first drink is free. Rule two: nobody remembers rule one after the second drink." },
      { n: "The bartender looks at you expectantly." },
      { choice: [
        { t: "A Singapore Sling. When in Singapore.", cost: { money: 26 }, add: { confidence: 2 },
          then: [{ n: "Pink, sweet, dangerously easy. You feel extremely tourist and extremely happy." }] },
        { t: "A craft beer, and chat to whoever's next to you.", cost: { money: 16 }, add: { career: 3 },
          then: [{ n: "The guy beside you is a second-year interning at Strand & Pike. He gives you his card and a warning about the coffee there." }] },
        { t: "Two tequila shots. One for now, one for courage.", req: { confidence: 55 }, cost: { money: 30, energy: 8 }, add: { confidence: 5, grades: -1 },
          then: [{ n: "The first burns. The second tastes like a decision. Noah cheers like you scored a goal." }] },
        { t: "A lime soda. You want a clear head tonight.", cost: { money: 8 }, add: { energy: 4 },
          then: [{ th: "Clear head, clear plan. Somebody has to remember this party." }] }
      ] },
      { n: "Then you spot her: a woman in a sharp navy suit by the railing, name badge glinting. Harbourline Capital. The partner firm everyone's been whispering about." },
      { th: "Ms. Lee, Head of Talent. Everyone wants five minutes with her. Most people will get none." },
      { choice: [
        { t: "Walk up and introduce yourself, with something specific.", req: { career: 20 }, add: { career: 6, confidence: 2 }, set: { recruiter_met: true },
          then: [
            { if: "S.flags.did_research", then: [
              { me: "Ms. Lee? I read about Harbourline's new Southeast Asia infrastructure fund. I'd love to understand how you're thinking about Indonesia.", e: 'smile' }
            ], else: [
              { me: "Ms. Lee? I'm one of the new MBAs. I've heard the Industry Partner Project is how a lot of your interns started.", e: 'smile' }
            ] },
            { n: "She turns, appraises you in half a second, and — to your astonishment — smiles." },
            { n: "\"Most people just tell me their CV. Walk with me.\"" },
            { n: "Six minutes. You count them afterwards. She takes your number." },
            { memory: { id: 'ms_lee', t: "Six minutes with Ms. Lee", d: "Harbourline Capital's Head of Talent took your number." } }
          ] },
        { t: "Ask Sophia to introduce you — she clearly knows her.", req: { 'sophia.trust': 8 }, add: { career: 5, 'sophia.trust': 3, 'sophia.friendship': 3 }, set: { recruiter_met: true, sophia_intro: true }, tag: "Sophia",
          then: [
            { c: 'sophia', e: 'smile', t: "She was my mentor's boss. Come on. Don't ramble." },
            { n: "Sophia introduces you like you're a sure thing. Ms. Lee takes your number. Sophia doesn't take credit." },
            { c: 'sophia', e: 'smirk', t: "Now we're even for this afternoon." }
          ] },
        { t: "Hover nearby and wait for the right moment.",
          then: [
            { check: { stat: 'confidence', dc: 60, label: 'Confidence',
              pass: [{ n: "A gap opens. You step in, say your name and one good sentence. She nods. \"Find me at the partner evening.\" It's something." }, { add: { career: 3 } }, { set: { recruiter_seen: true } }],
              fail: [{ n: "The gap opens. A banker in a vest steps into it. By the time he's done, she's gone." }, { add: { confidence: -2 } }] } }
          ] },
        { t: "Leave it. Tonight is for the cohort, not careers.", add: { energy: 3 },
          then: [{ th: "There'll be other chances. Tonight I want to actually meet people." }] }
      ] },
      { n: "The night swirls on. Maya is organising a group photo with the authority of a wedding planner. Alex is somehow behind the DJ booth. Sophia is alone on the terrace, looking at the bay. Noah is guarding the satay." },
      { n: "By eleven, the party starts breaking into smaller orbits. Your phone buzzes four times, almost at once." },
      { sms: 'maya', t: "Escaping to Satay Street, I'm STARVING. Then a walk by the bay? Come 🥺" },
      { sms: 'alex', t: "Clarke Quay. Dancing. You owe me a laksa rematch but I'll accept a dance." },
      { sms: 'sophia', t: "Staying on the terrace a bit longer. Quieter here. If you want." },
      { sms: 'noah', t: "3am prata run. Roommate tradition. Non-negotiable. (Negotiable.)" },
      { th: "Four invitations. One night. Choose wisely." },
      { choice: [
        { t: "Satay and a bay walk with Maya.", go: 'night_maya', cost: { energy: 10 }, set: { ch1_night: 'maya' }, tag: "Maya" },
        { t: "Dancing at Clarke Quay with Alex.", go: 'night_alex', cost: { energy: 15 }, set: { ch1_night: 'alex' }, tag: "Alex" },
        { t: "Stay on the terrace with Sophia.", go: 'night_sophia', req: { 'sophia.friendship': 4 }, cost: { energy: 6 }, set: { ch1_night: 'sophia' }, tag: "Sophia" },
        { t: "The 3 a.m. prata run with Noah.", go: 'night_noah', cost: { energy: 10 }, set: { ch1_night: 'noah' }, tag: "Noah" }
      ], q: "Who do you spend the rest of the night with?" }
    ],

    night_maya: [
      { place: 'satay' },
      { n: "Satay Street at midnight: smoke curling under strings of lights, plastic stools, uncles fanning charcoal like their lives depend on it." },
      { c: 'maya', e: 'laugh', t: "Twenty sticks, mixed, don't look at the menu, the menu is for tourists." },
      { add: { money: -16 } },
      { n: "The satay arrives charred and sweet. The peanut sauce is so good you briefly consider proposing to the uncle." },
      { c: 'maya', e: 'smile', t: "Okay. Confession time. Why Singapore? The real answer, not the interview one." },
      { choice: [
        { t: "Tell her the real answer: you were disappearing at your old job.", add: { 'maya.trust': 5, 'maya.romance': 3 },
          then: [
            { me: "I was good at my job. I was also slowly turning into a person who only talks about work. I wanted to find out who else I could be.", e: 'neutral' },
            { c: 'maya', e: 'sad', t: "...Yeah. Me too. My parents think I'm here for a promotion. I'm here because I forgot what I like." },
            { c: 'maya', e: 'smile', t: "Satay. I like satay. That's a start." }
          ] },
        { t: "Make her laugh: \"The satay. Obviously. The MBA is a cover story.\"", add: { 'maya.friendship': 4, 'maya.romance': 1 },
          then: [{ c: 'maya', e: 'laugh', t: "Finally, an honest MBA student! I'm telling the admissions office." }] }
      ] },
      { place: 'bay' },
      { n: "You walk off the food along the bay. The skyline reflects in the water like a second city upside down. Maya hums something under her breath." },
      { c: 'maya', e: 'shy', t: "Can I say something weird? I talk to everyone. It's kind of my thing. But I don't usually... talk. Like this." },
      { choice: [
        { t: "Take her hand.", req: { 'maya.romance': 5, confidence: 50 }, add: { 'maya.romance': 6 }, set: { ch1_kiss: true }, tag: "Romance",
          then: [
            { n: "Her fingers lace through yours like they were waiting for an excuse." },
            { c: 'maya', e: 'shy', t: "Okay. Okay okay okay." },
            { n: "She stops under a lamp post, rises onto her toes, and kisses you — quick, warm, a little surprised at herself." },
            { c: 'maya', e: 'laugh', t: "I'm blaming the satay. And the moon. Mostly the moon." },
            { memory: { id: 'maya_bay', t: "The moon over Marina Bay", d: "Maya blamed the satay. Mostly the moon." } }
          ] },
        { t: "\"Then let's keep talking like this. Every week.\"", add: { 'maya.friendship': 5, 'maya.trust': 4 },
          then: [
            { c: 'maya', e: 'smile', t: "Deal. Sunday nights. Satay and the truth. That's our thing now." },
            { memory: { id: 'maya_sundays', t: "Satay and the truth", d: "A standing Sunday-night deal with Maya." } }
          ] },
        { t: "Bump her shoulder. \"You're stuck with me now.\"", add: { 'maya.friendship': 3, 'maya.romance': 2 },
          then: [{ c: 'maya', e: 'laugh', t: "Good. I was going to adopt you either way." }] }
      ] },
      { go: 'ending' }
    ],

    night_alex: [
      { place: 'clarke' },
      { n: "Clarke Quay at midnight: neon shophouses, the river full of reflected light, six clubs fighting for your soul with bass." },
      { c: 'alex', e: 'smile', t: "You came. I had a bet with myself. I won. I'm buying." },
      { n: "He pulls you onto a dance floor that smells like sugar and bad decisions." },
      { choice: [
        { t: "Dance like nobody's watching.", add: { confidence: 3, 'alex.romance': 2 },
          then: [{ c: 'alex', e: 'laugh', t: "That is the worst dancing I've ever seen. I'm obsessed." }] },
        { t: "Let him lead.", add: { 'alex.romance': 3, 'alex.trust': 2 },
          then: [
            { n: "He's annoyingly good. One hand at your back, steering you through the crowd like he's done it a thousand times." },
            { c: 'alex', e: 'flirty', t: "See? Just trust me a little. You'd be surprised how far it gets you." }
          ] },
        { t: "Get the table upstairs and a bottle of something good.", cost: { money: 160 }, add: { 'alex.romance': 4, confidence: 2 },
          then: [
            { n: "Ten minutes later you're on a velvet couch above the floor with a bottle and two glasses." },
            { c: 'alex', e: 'surprised', t: "Okay, I was wrong about you. You're not the careful one. You're dangerous." }
          ] }
      ] },
      { n: "At 1:30 you spill outside onto the bridge, laughing. The river glows. Alex goes quiet, which you're learning is rare." },
      { c: 'alex', e: 'sad', t: "Can I tell you something nobody here knows? I didn't leave tech by choice. Layoffs. Two hundred of us, one Zoom call." },
      { c: 'alex', t: "So the food-critic thing, the charm thing... it's easier than people asking what happened." },
      { choice: [
        { t: "\"Thanks for telling me. Your secret's safe.\"", add: { 'alex.trust': 7, 'alex.friendship': 3 },
          then: [{ c: 'alex', e: 'shy', t: "...Yeah. I believe that. Weirdly." }] },
        { t: "\"For what it's worth, I like the guy under the charm more.\"", req: { 'alex.romance': 6 }, add: { 'alex.romance': 5, 'alex.trust': 4 }, tag: "Romance",
          then: [{ c: 'alex', e: 'surprised', t: "Don't. You'll ruin my whole brand. I've worked very hard on being effortless." }] }
      ] },
      { n: "He's standing very close now. The neon paints half his face pink." },
      { choice: [
        { t: "Kiss him.", req: { 'alex.romance': 10 }, add: { 'alex.romance': 6 }, set: { ch1_kiss: true }, tag: "Romance",
          then: [
            { n: "He laughs softly into it, surprised, then kisses you back like he's been thinking about it since the kaya toast." },
            { c: 'alex', e: 'flirty', t: "Well. That's going to make group projects very interesting." },
            { memory: { id: 'alex_bridge', t: "Neon on the river bridge", d: "Alex stopped being effortless for one minute." } }
          ] },
        { t: "Grin and step back. \"Ask me again after the laksa rematch.\"", add: { 'alex.romance': 2, confidence: 2 },
          then: [{ c: 'alex', e: 'smirk', t: "Ooh. Conditions. Nobody gives me conditions. Fine. Rematch is Saturday." }] }
      ] },
      { go: 'ending' }
    ],

    night_sophia: [
      { place: 'rooftop' },
      { n: "The terrace is almost empty. The music is a dull heartbeat through the glass. Sophia has her shoes off and her notebook, for once, closed." },
      { if: "S.flags.sophia_confronted", then: [
        { c: 'sophia', e: 'smirk', t: "The person who corrected me in front of the career office. Come to finish the job?" },
        { me: "Came to see if the front-runner ever stops running.", e: 'smirk' },
        { c: 'sophia', e: 'laugh', t: "...Fair. Sit." }
      ], else: [
        { c: 'sophia', e: 'smile', t: "You came. Most people only want to talk to me when there's a deadline." }
      ] },
      { c: 'sophia', t: "Do you know what's in the notebook? A plan. Year by year. Internship, offer, promotion, director by thirty-five." },
      { c: 'sophia', e: 'sad', t: "My parents run a hawker stall in Toa Payoh. Same stall, thirty years. Every page of this notebook is so they never have to work that hard again." },
      { choice: [
        { t: "\"Does the plan have anything in it for you?\"", add: { 'sophia.trust': 6, 'sophia.romance': 3 },
          then: [
            { c: 'sophia', e: 'surprised', t: "..." },
            { c: 'sophia', e: 'shy', t: "Nobody's ever asked that. Page forty-one says 'learn to dive'. I've never turned to page forty-one." }
          ] },
        { t: "\"Then let's make sure the plan works. Together.\"", add: { 'sophia.trust': 4, 'sophia.friendship': 4, career: 2 },
          then: [{ c: 'sophia', e: 'smile', t: "A study partner who isn't intimidated by me. That's rarer than you'd think." }] }
      ] },
      { n: "Below you, a light show starts over the bay, beams of colour sweeping the water. Sophia watches it like she's never let herself watch it before." },
      { choice: [
        { t: "Kiss her.", req: { 'sophia.romance': 3, 'sophia.trust': 10, confidence: 52 }, add: { 'sophia.romance': 7 }, set: { ch1_kiss: true }, tag: "Romance",
          then: [
            { n: "She goes completely still. Then she puts the notebook down on the railing — carefully, deliberately — and kisses you back." },
            { c: 'sophia', e: 'shy', t: "That was not in the plan." },
            { me: "Page forty-two?", e: 'flirty' },
            { c: 'sophia', e: 'laugh', t: "Page forty-two." },
            { memory: { id: 'sophia_terrace', t: "Page forty-two", d: "Sophia put the notebook down." } }
          ] },
        { t: "Just sit with her and watch the lights.", add: { 'sophia.trust': 4, 'sophia.friendship': 3 },
          then: [
            { n: "You don't say anything for a long time. It's the most relaxed you've seen her all day." },
            { memory: { id: 'sophia_lights', t: "The light show from the terrace", d: "Sophia watched it all the way to the end." } }
          ] }
      ] },
      { go: 'ending' }
    ],

    night_noah: [
      { place: 'prata' },
      { n: "3:04 a.m. The prata shop's fluorescent lights are merciless. The prata is perfect: crispy, buttery, curry that wakes up your soul." },
      { c: 'noah', e: 'laugh', t: "Welcome to the real orientation. Everything before this was marketing." },
      { add: { money: -9 } },
      { c: 'noah', t: "Okay, roommate rules. One: label your food. Two: if the aircon makes the clicking sound, hit it once, gently. Three: never date inside the study group." },
      { c: 'noah', e: 'smirk', t: "Everyone breaks rule three. I just like saying it." },
      { choice: [
        { t: "\"Did you break rule three?\"", add: { 'noah.friendship': 4, 'noah.trust': 3 },
          then: [
            { c: 'noah', e: 'shy', t: "...Maybe. Last year. It's complicated. She's in London now." },
            { c: 'noah', e: 'smile', t: "Ask me again when we've had a lot more prata." }
          ] },
        { t: "Ask him how to actually survive first year.", add: { 'noah.friendship': 3, grades: 2, career: 2 },
          then: [
            { c: 'noah', t: "Sleep is a currency. Spend it on purpose. Pick three things you'll be great at and let the rest be fine." },
            { c: 'noah', e: 'smile', t: "And call your mum. People forget. Don't forget." }
          ] }
      ] },
      { n: "By the third plate, you're both laughing so hard the uncle brings extra curry just to make you stop." },
      { c: 'noah', e: 'smile', t: "You know what, I was worried about getting a roommate. But you're alright. You're actually alright." },
      { add: { 'noah.friendship': 5, energy: -3 } },
      { memory: { id: 'noah_prata', t: "3 a.m. prata, roommate rules", d: "Rule three exists to be broken." } },
      { go: 'ending' }
    ],

    ending: [
      { fade: "Home|Bugis · 3:40 a.m." },
      { place: 'bedroom' },
      { n: "You tiptoe in, shoes in hand. The fan is spinning. The city is still glowing outside the window like it never got the memo about sleep." },
      { if: "S.flags.ch1_night==='noah'", then: [{ n: "Noah collapses onto the sofa, mumbles 'best night', and is asleep before he finishes the word 'night'." }] },
      { if: "S.flags.ch1_night!=='noah'", then: [
        { c: 'noah', e: 'smirk', t: "(from the sofa, eyes closed) Confess." },
        { if: "S.flags.ch1_kiss", then: [
          { me: "Nothing happened.", e: 'shy' },
          { c: 'noah', e: 'laugh', t: "You're smiling like a lunatic. Something happened. I'll get it out of you over breakfast." }
        ], else: [
          { me: "Just a good night. A really good night.", e: 'smile' },
          { c: 'noah', e: 'smile', t: "Those are the best ones. Go to sleep, legend." }
        ] }
      ] },
      { th: "Day one. I won some, I lost some, and I definitely spent too much." },
      { th: "But for the first time in years, I can't wait for tomorrow." },
      { n: "Your phone lights up on the pillow." },
      { if: "S.flags.ch1_night==='maya'", then: [{ sms: 'maya', t: "Home safe? Sunday. Satay. Truth. Don't forget 🌙" }] },
      { if: "S.flags.ch1_night==='alex'", then: [{ sms: 'alex', t: "My feet hate you. The rest of me doesn't. Laksa rematch, Saturday. Wear sensible shoes." }] },
      { if: "S.flags.ch1_night==='sophia'", then: [{ sms: 'sophia', t: "Study session, Thursday, library level 4. I booked the good room. That's not a date. (It's a little bit a date.)" }] },
      { if: "S.flags.ch1_night==='noah'", then: [{ sms: 'noah', t: "(from the next room) you're alright. goodnight. label your food." }] },
      { n: "Then another notification. An unknown number." },
      { if: "S.flags.recruiter_met", then: [
        { sms: 'recruiter', t: "Hi {name}, this is Grace Lee from Harbourline Capital. Good to meet you tonight." },
        { sms: 'recruiter', t: "We're shortlisting first-years for an early insight programme. Coffee next week?" },
        { th: "...It's 3:45 a.m. and Harbourline Capital wants coffee. With me." }
      ], else: [
        { if: "S.stats.career >= 20", then: [
          { sms: 'recruiter', t: "Hi {name}, I'm a recruiter with Strand & Pike Consulting. We saw your profile in the SMU cohort book. Quick chat next week?" },
          { th: "Someone read the cohort book. Someone read my page in the cohort book." }
        ], else: [
          { sms: 'maya', t: "PS. The Harbourline lady asked who gave the pitch close today. I gave her your name. You're welcome 😌" },
          { th: "Maya, you absolute legend." }
        ] }
      ] },
      { choice: [
        { t: "Reply right now. Concise, confident, keen.", add: { career: 4, energy: -2 }, set: { replied_now: true },
          then: [{ sms: 'me', t: "Thank you — I'd love that. Any time next week works." }, { th: "Sent. At 3:46 a.m. Very professional." }] },
        { t: "Screenshot it to the person you spent tonight with.", add: { career: 1 }, set: { shared_news: true },
          then: [
            { if: "S.flags.ch1_night==='noah'", then: [{ th: "Noah is asleep. I'll tell him at breakfast. He'll make it a whole thing." }], else: [{ sms: 'me', t: "Look at this 😳" }] },
            { if: "S.flags.ch1_night==='maya'", then: [{ sms: 'maya', t: "AAAAAA. Told you this year was going to be good." }, { add: { 'maya.friendship': 2 } }] },
            { if: "S.flags.ch1_night==='alex'", then: [{ sms: 'alex', t: "Look at you. Day one and already headhunted. Rematch is still on." }, { add: { 'alex.friendship': 2 } }] },
            { if: "S.flags.ch1_night==='sophia'", then: [{ sms: 'sophia', t: "Reply before 9 a.m. Not now. Now looks desperate. 9:05 looks organised." }, { add: { 'sophia.trust': 2 } }] }
          ] },
        { t: "Save it. Reply in the morning, when you can think.", add: { energy: 6 },
          then: [{ th: "Tomorrow. One thing at a time. I have a city to learn and a life to build." }] }
      ] },
      { n: "You fall asleep with the phone still in your hand and the city still glowing." },
      { memory: { id: 'first_night', t: "The first night", d: "One suitcase, one city, and already a story." } },
      { end: true }
    ]
  }
});
