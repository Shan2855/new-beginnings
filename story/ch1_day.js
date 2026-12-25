/* Chapter 1 — Part B: orientation day. Kopitiam breakfast, Sophia, Prof. Menon's cold call,
   lunch on the Green (one deep side conversation), the sixty-second pitch, the free afternoon. */
STORY.scenes(1, {
  morning: [
    { fade: "Orientation day|Bugis · 7:50 a.m." },
    { place: 'kopitiam' },
    { if: "S.flags.cafe", then: [{ th: "Four hours of sleep. Totally fine. Absolutely fine. Coffee is a personality." }, { add: { energy: -5 } }] },
    { n: "Noah marches you downstairs to the kopitiam like a man on a mission. Ceiling fans, plastic chairs, an uncle shouting orders in four languages at once." },
    { c: 'noah', e: 'smile', t: "Lesson one. Ordering coffee. Kopi is coffee with condensed milk. Kopi-O, no milk. Kopi-C, evaporated milk. Kosong, no sugar. Siew dai, less sugar. Peng, iced." },
    { c: 'noah', e: 'smirk', t: "Now you order. The uncle can smell fear." },
    { choice: [
      { t: "\"Kopi-O kosong peng.\" Confidently.", add: { confidence: 2, 'noah.friendship': 2 },
        then: [
          { n: "The uncle looks at you. A long look. Then he nods once, the way a sensei nods at a promising student." },
          { c: 'noah', e: 'surprised', t: "Black, no sugar, iced. First try. Who ARE you?" }
        ] },
      { t: "\"Kopi... C... siew... peng... dai?\"", add: { 'noah.friendship': 3 },
        then: [
          { n: "The uncle says something in Hokkien that makes the whole kopitiam laugh. You receive a coffee. You are not sure which one. It is delicious." },
          { c: 'noah', e: 'laugh', t: "He said 'this one confirm new'. It's a term of endearment. Mostly." }
        ] },
      { t: "Point at Noah's cup and say \"Same.\"", add: { energy: 2 },
        then: [{ c: 'noah', e: 'smile', t: "The coward's way. Also the smart way. Kopi siew dai. Welcome to the club." }] }
    ] },
    { if: "S.flags.helped_rosie || S.flags.met_rosie", then: [
      { n: "Aunty Rosie passes the table with a bag of vegetables and, without breaking stride, drops two kaya toasts in front of you." },
      { c: 'rosie', t: "Eat. Today big day. Don't faint in front of the rich people." },
      { add: { energy: 4 } }
    ] },
    { if: "S.flags.ignored_rosie && !S.flags.met_rosie", then: [
      { n: "Aunty Rosie passes the table. She drops two kaya toasts in front of Noah. Only Noah." },
      { c: 'noah', e: 'laugh', t: "Oh, you're in trouble. You know that, right? Nobody survives a Rosie grudge. I've seen a delivery guy move to Malaysia." }
    ] },
    { if: "S.flags.noah_secret_known", then: [
      { c: 'noah', e: 'shy', t: "Hey — about last night. The internship thing. Thanks for not making it weird." },
      { me: "Your secret's safe. Your chilli, however, needs to be everywhere.", e: 'smile' },
      { c: 'noah', e: 'laugh', t: "One crisis at a time." }
    ] },
    { go: 'registration' }
  ],

  registration: [
    { place: 'campus' },
    { n: "Nine a.m. and it's already thirty-one degrees. The humidity hugs you like a relative who hasn't seen you in years." },
    { n: "Students cluster around the registration tables. A woman in a cream blouse is ticking names off her own printed list — not the official one. Her own." },
    { c: 'sophia', t: "Hi. You're on my list. MBA, intake 2027?" },
    { choice: [
      { t: "Smile and introduce yourself.", add: { 'sophia.friendship': 3, 'sophia.trust': 2 },
        then: [
          { c: 'sophia', e: 'smile', t: "Sophia. Nice to meet you." },
          { c: 'sophia', t: "We have the briefing at ten. Have you looked at the course outline? The strategy module is graded fifty percent on class participation." },
          { th: "She says 'fifty percent' the way other people say 'there's a bear behind you'." }
        ] },
      { t: "\"Your own list? Of the whole cohort?\"", add: { 'sophia.friendship': 1, confidence: 1 },
        then: [
          { c: 'sophia', e: 'smirk', t: "The official one has three spelling mistakes and no LinkedIn links. Mine is better." },
          { c: 'sophia', t: "Sophia. Ex-strategy. And yes, I'm that person. Someone has to be." }
        ] },
      { t: "Mention the Kopi Kita case from the orientation pack.", req: { flag: 'prep', why: 'Needs: read the course pack last night' }, add: { 'sophia.trust': 6, 'sophia.friendship': 3, grades: 2 }, set: { sophia_respect: true }, tag: "You did the reading",
        then: [
          { me: "Did you read the Kopi Kita case? Their real problem isn't price. They expanded faster than they could train staff.", e: 'smile' },
          { c: 'sophia', e: 'surprised', t: "...Okay. You actually read it." },
          { c: 'sophia', e: 'smile', t: "Sophia. Sit with me in the briefing. Most people here read the summary on the train." }
        ] }
    ] },
    { if: "S.flags.cafe", then: [
      { n: "Alex strolls up with two iced coffees, hands one to you, and keeps the other." },
      { if: "S.flags.bill==='alex'", then: [
        { c: 'alex', e: 'smile', t: "Coffee's on me. Again. I'm building a reputation as a generous man. It's very expensive." }
      ], else: [
        { c: 'alex', e: 'smile', t: "Peace offering. For the laksa trauma." }
      ] },
      { c: 'sophia', e: 'neutral', t: "Alex. You're late for registration." },
      { c: 'alex', e: 'smirk', t: "Sophia. You're early for everything. We balance each other out." },
      { n: "Something passes between them. Not friendly, not unfriendly. Familiar." },
      { th: "There's history there." }
    ], else: [
      { n: "A guy in an olive jacket ambles past the table, does a double take at Sophia, and changes direction like he's remembered an urgent appointment with a bin." },
      { c: 'sophia', e: 'smirk', t: "That's Alex. You'll meet him. Everyone meets Alex. He makes sure of it." }
    ] },
    { go: 'hall' }
  ],

  hall: [
    { place: 'hall' },
    { n: "The orientation hall fills with ninety MBA students in carefully casual clothes, pretending not to size each other up." },
    { c: 'director', t: "Welcome to SMU, Class of 2027. For the next year, you will be tired, challenged and occasionally humbled." },
    { c: 'director', t: "One announcement before we begin. This term, six teams will be selected for the Industry Partner Project." },
    { c: 'director', t: "Selected teams present directly to our partner firms — including Harbourline Capital and Strand & Pike Consulting. Most of last year's Harbourline interns came from this project." },
    { n: "The room goes very still. Ninety people do the same maths at the same time." },
    { th: "That's it. That's the door I came here for." },
    { c: 'director', t: "Teams of four, submitted by Friday. And now, a preview of your strategy core. Professor Menon." },
    { n: "A thin man in a linen shirt walks to the front without notes. The second-years at the back of the hall go noticeably quiet." },
    { c: 'menon', t: "Good morning. I don't lecture. I ask questions. You answer. If you don't answer, I ask again, louder, in front of your future employers." },
    { c: 'menon', t: "Let's practise. The orientation pack contained a case. Kopi Kita. Twelve outlets to a hundred and forty in three years. Now dying." },
    { n: "He scans the room the way a hawk scans a field. His eyes land on your name card." },
    { c: 'menon', t: "{name}. Why is Kopi Kita dying?" },
    { th: "Of course. Of course it's me." },
    { choice: [
      { t: "Cite the footnote: 180% turnover, training cut to fund growth.", req: { flag: 'prep_deep', why: 'Needs: read the case properly last night' }, add: { grades: 5, career: 4, confidence: 4 }, set: { menon: 'impressed' }, tag: "The footnote",
        then: [
          { me: "Page twenty-two. Staff turnover is 180% a year, and they halved training to fund the expansion. The coffee got worse. They grew faster than they could teach people to make it.", e: 'neutral' },
          { n: "Silence. Menon tilts his head." },
          { c: 'menon', t: "Footnote seven. Nobody reads footnote seven. In eleven years, four students have read footnote seven." },
          { c: 'menon', t: "Five, now. Sit down before I start to like you." },
          { n: "A murmur moves through the hall. Sophia, beside you or across the room, writes something in her notebook and underlines it twice." },
          { memory: { id: 'footnote_seven', t: "Footnote seven", d: "Prof. Menon: \"Sit down before I start to like you.\"" } }
        ] },
      { t: "Structure it: growth, operations, customers — and admit what you don't know.", req: { grades: 54 }, add: { grades: 3, career: 2 }, set: { menon: 'solid' },
        then: [
          { me: "Three possibilities. Market saturation, operational strain from growing too fast, or a brand problem. If I had to bet — operations. Twelve to a hundred and forty is a lot of new managers.", e: 'neutral' },
          { c: 'menon', t: "A framework and a bet. Good. Wrong in the details, right in the instinct. That's most consultants on a good day." }
        ] },
      { t: "Bluff confidently with whatever sounds smart.",
        then: [
          { check: { stat: 'confidence', dc: 58, label: 'Confidence',
            pass: [
              { me: "Fundamentally it's a value-proposition problem — they lost their differentiation as they scaled.", e: 'smirk' },
              { c: 'menon', t: "That's a sentence that could describe every company that has ever died. But you said it beautifully. Noted." },
              { add: { confidence: 2 } }, { set: { menon: 'bluffed' } }
            ],
            fail: [
              { me: "It's... the competitive landscape? Starbucks?", e: 'shy' },
              { c: 'menon', t: "Starbucks. The answer to every coffee question since 1998. Did you read it?" },
              { me: "...The summary.", e: 'shy' },
              { c: 'menon', t: "Honest, eventually. I'll remember you." },
              { add: { confidence: -3 } }, { set: { menon: 'caught' } }
            ] } }
        ] },
      { t: "\"I haven't read it properly yet. I will by Monday.\"", add: { grades: 1 }, set: { menon: 'honest' },
        then: [
          { c: 'menon', t: "A rare answer. Honest and useless. Monday, then. I'll come back to you first." },
          { th: "That's either a threat or a second chance. Probably both." }
        ] }
    ] },
    { c: 'director', t: "Lunch on the Campus Green. Pitch icebreakers at two. The rooftop welcome party tonight — partners from our industry firms will be attending." },
    { if: "S.flags.menon==='impressed' || S.flags.menon==='solid'", then: [
      { n: "As the hall empties, a second-year in a sharp blazer catches your eye and gives you a small nod. You don't know her. She clearly knows of you now." },
      { set: { priya_noticed: true } }
    ] },
    { go: 'lunch' }
  ],

  lunch: [
    { place: 'lawn' },
    { n: "Lunch is a buffet on the Campus Green under white tents. Ninety people, eight conversations, and the frantic energy of a cohort trying to pick its friends in forty minutes." },
    { th: "Where I sit right now matters more than it should." },
    { choice: [
      { t: "Join Maya, who's on a video call and waving you over.", go: 'lunch_maya', tag: "Maya" },
      { t: "Sit with Alex, alone under a tree with his phone.", go: 'lunch_alex', tag: "Alex" },
      { t: "Sit with Sophia, eating alone with her notebook.", go: 'lunch_sophia', tag: "Sophia" },
      { t: "Skip lunch. Find the career office stand and introduce yourself.", go: 'lunch_career', cost: { energy: 6 }, tag: "Career" }
    ], q: "Who do you sit with?" }
  ],

  lunch_maya: [
    { set: { lunch_with: 'maya' } },
    { n: "Maya is holding her phone at arm's length. On the screen: an older woman, a younger woman in a sea of fabric swatches, and what appears to be the entire extended family." },
    { c: 'maya', e: 'laugh', t: "Mummy, this is my friend {name}. {name}, this is my mum, my sister Riya, and four aunties who are supposed to be helping with wedding planning." },
    { n: "Six faces look at you. One aunty leans in close to her camera." },
    { n: "\"Beta, are you married?\"" },
    { choice: [
      { t: "\"Not yet, Aunty. Still looking for someone who can cook like you.\"", add: { 'maya.friendship': 4, confidence: 2 },
        then: [
          { n: "The aunties shriek with delight. One immediately starts describing her niece. Maya, crimson, ends the call with a speed that suggests long practice." },
          { c: 'maya', e: 'laugh', t: "You absolute menace. They're going to ask about you forever now. You're in the family WhatsApp by tonight." }
        ] },
      { t: "Wave politely and let Maya rescue you.", add: { 'maya.friendship': 2 },
        then: [{ c: 'maya', e: 'shy', t: "Okay bye Mummy bye Riya bye everyone bye — sorry. That's my whole life in one screen." }] }
    ] },
    { c: 'maya', e: 'sad', t: "Riya's wedding is in March. Right in the middle of term two." },
    { if: "S.flags.maya_wedding_known", then: [{ me: "The one you're not going home for.", e: 'neutral' }, { c: 'maya', e: 'sad', t: "You remembered. From two truths and a lie. God. Yes. That one." }] },
    { c: 'maya', t: "Everyone at home thinks I'm here to come back with a big job and a husband. Mummy literally has a spreadsheet. Of men." },
    { c: 'maya', e: 'shy', t: "And honestly? I don't even know what I want. I just know I'm good at making everyone else feel at home. It's a weird skill to put on a CV." },
    { choice: [
      { t: "\"That's not weird. That's leadership. Nobody teaches that here.\"", add: { 'maya.trust': 5, 'maya.friendship': 3, 'maya.romance': 2 }, set: { maya_believed: true },
        then: [
          { c: 'maya', e: 'surprised', t: "..." },
          { c: 'maya', e: 'smile', t: "Okay, I'm not crying, the sun is just very bright. Thank you." }
        ] },
      { t: "\"Go to the wedding. Deadlines move. Sisters don't get married twice.\"", add: { 'maya.trust': 4, 'maya.friendship': 2 }, set: { told_maya_go_home: true },
        then: [
          { c: 'maya', e: 'sad', t: "Flights in March are, like, S$1,400. And the case competition finals are that week." },
          { c: 'maya', e: 'smile', t: "...But I'll think about it. Properly. Nobody's said 'go' before. Everyone just says 'you're so busy'." }
        ] },
      { t: "Change the subject — make her laugh.", add: { 'maya.friendship': 3 },
        then: [
          { me: "So which aunty do I need to impress to get the good wedding food sent over?", e: 'smirk' },
          { c: 'maya', e: 'laugh', t: "Pinky Aunty. The one in green. She controls the sweets. She's the real power." }
        ] }
    ] },
    { go: 'pitch' }
  ],

  lunch_alex: [
    { set: { lunch_with: 'alex' } },
    { n: "Alex is under the biggest tree on the Green, back against the trunk, phone pressed to his ear. You catch the end of it as you approach." },
    { n: "\"...no, I understand the severance is final, I'm asking about the reference letter — right. Right. Thanks.\"" },
    { n: "He hangs up, sees you, and in one smooth motion the tension leaves his face and the grin arrives." },
    { c: 'alex', e: 'smile', t: "Hey! Perfect timing. I've stolen two plates of the good satay before the second-years found it." },
    { if: "S.flags.alex_lie_caught", then: [
      { c: 'alex', e: 'neutral', t: "You heard that, didn't you. Of course you did. You're the one who caught the lie last night." }
    ] },
    { choice: [
      { t: "\"I heard. You don't have to explain. But you can.\"", add: { 'alex.trust': 6, 'alex.romance': 2 }, set: { alex_layoff_known: true },
        then: [
          { n: "He picks at the satay for a while." },
          { c: 'alex', e: 'sad', t: "Laid off in June. Two hundred of us, one Zoom call. Fourteen minutes. They didn't even turn their cameras on." },
          { c: 'alex', t: "I'd already applied here, so I just... said I'd left for the MBA. Everyone believes it. It sounds better." },
          { c: 'alex', e: 'smile', t: "The severance covers fees. Not much else. Hence the very strategic satay theft." },
          { choice: [
            { t: "\"Your secret's safe with me.\"", add: { 'alex.trust': 4 }, set: { alex_secret_kept: true },
              then: [{ c: 'alex', e: 'shy', t: "...Thanks. Weirdly, I believe you." }] },
            { t: "\"You don't need the cover story. Being laid off isn't a failure.\"", add: { 'alex.trust': 3, 'alex.romance': 3 },
              then: [{ c: 'alex', e: 'surprised', t: "Easy to say in a room full of people who've never been told they're 'non-essential'. But... yeah. Maybe. Thanks." }] }
          ] }
        ] },
      { t: "Pretend you heard nothing. Talk about the satay.", add: { 'alex.friendship': 3 },
        then: [
          { me: "Stolen satay tastes better. That's just science.", e: 'smirk' },
          { c: 'alex', e: 'laugh', t: "See, you get it. Most people here want to talk about frameworks over lunch. I want to talk about peanut sauce." },
          { n: "He relaxes. You notice he still checks his phone every few minutes like it might bite." }
        ] }
    ] },
    { c: 'alex', e: 'smirk', t: "Can I tell you a non-sad thing? Sophia and I did the same pre-MBA bootcamp in July. Three weeks in a hotel in Sentosa." },
    { c: 'alex', t: "We were... competitive. Very competitive. She beat me in the final case. I've never recovered. She knows it." },
    { th: "That's not the whole story. That face is not a 'case competition' face." },
    { choice: [
      { t: "\"Just competitive?\"", req: { confidence: 50 }, add: { 'alex.friendship': 2 }, set: { alex_sophia_hint: true },
        then: [
          { c: 'alex', e: 'shy', t: "...Next question." },
          { c: 'alex', e: 'smirk', t: "I'm kidding. Mostly. There may have been a rooftop and a very bad decision. Ask her. Actually, don't ask her. She'll kill us both." }
        ] },
      { t: "Let it go.", add: { 'alex.trust': 2 } }
    ] },
    { go: 'pitch' }
  ],

  lunch_sophia: [
    { set: { lunch_with: 'sophia' } },
    { n: "Sophia is at the end of a long table everyone else is avoiding, eating rice and three dishes from a steel tiffin carrier instead of the buffet." },
    { c: 'sophia', t: "The buffet is S$28 and the satay is cold. This is from my parents' stall. Better and free." },
    { if: "S.flags.menon==='impressed'", then: [
      { c: 'sophia', e: 'smirk', t: "Footnote seven. I read it too, by the way. I just wasn't the one he asked." },
      { th: "Was that a compliment or a declaration of war?" }
    ] },
    { choice: [
      { t: "\"Your parents have a stall? Which one?\"", add: { 'sophia.trust': 5, 'sophia.friendship': 3 }, set: { sophia_stall_known: true },
        then: [
          { c: 'sophia', e: 'surprised', t: "...Toa Payoh Lorong 8. Economic rice. Thirty years. My dad starts at four in the morning." },
          { c: 'sophia', t: "Everyone here assumes I'm from money because of the blouse and the vocabulary. I paid for this MBA myself. Six years of Big Four hours." },
          { c: 'sophia', e: 'sad', t: "If I don't come out of this with Harbourline, it was six years of 2 a.m. for nothing." },
          { me: "Can I try the sambal kangkong?", e: 'smile' },
          { c: 'sophia', e: 'smile', t: "...Fine. One spoon. That's my mother's recipe. Be respectful." }
        ] },
      { t: "\"Why does everyone avoid this table?\"", add: { 'sophia.friendship': 1, confidence: 1 },
        then: [
          { c: 'sophia', e: 'smirk', t: "Because I've already told three people their pitch ideas were weak. Honesty has a social cost. I pay it." },
          { c: 'sophia', t: "You can leave if you want. Most do." },
          { me: "I'll stay. I like knowing where I stand.", e: 'smile' },
          { c: 'sophia', e: 'surprised', t: "...Huh." },
          { add: { 'sophia.trust': 3 } }
        ] }
    ] },
    { c: 'sophia', t: "Industry Project. Teams of four. I'm going to be direct: I want strong people. Are you strong?" },
    { choice: [
      { t: "\"Strong enough to tell you when you're wrong.\"", req: { confidence: 50 }, add: { 'sophia.trust': 4, 'sophia.romance': 2 }, set: { sophia_team_interest: true },
        then: [{ c: 'sophia', e: 'smirk', t: "Good answer. Annoying, but good. We'll see." }] },
      { t: "\"I'd rather pick a team I actually like.\"", add: { 'sophia.friendship': -1, 'maya.friendship': 1 },
        then: [{ c: 'sophia', e: 'neutral', t: "Liking people is how teams lose. But your call." }] },
      { t: "\"Let's see how the pitch goes first.\"", add: { 'sophia.trust': 2 },
        then: [{ c: 'sophia', t: "Sensible. I hate that that's sensible." }] }
    ] },
    { if: "S.flags.cafe", then: [
      { n: "Across the Green, Alex is watching your table. When Sophia notices, she closes her notebook a little harder than necessary." },
      { c: 'sophia', e: 'angry', t: "Has he said anything about me?" },
      { choice: [
        { t: "\"Only that you beat him at some bootcamp.\"", add: { 'sophia.trust': 2 },
          then: [{ c: 'sophia', e: 'smirk', t: "I did. Badly. That's all that happened at that bootcamp. Remember that." }, { set: { alex_sophia_hint: true } }] },
        { t: "\"Nothing. Should he have?\"", add: { 'sophia.friendship': 1 },
          then: [{ c: 'sophia', e: 'neutral', t: "No. Good. Eat your kangkong." }] }
      ] }
    ] },
    { go: 'pitch' }
  ],

  lunch_career: [
    { set: { lunch_with: 'career' } },
    { n: "The career office has a stand at the edge of the Green: a banner, a bowl of mints, and a coordinator named Wendy who looks thrilled that anyone came." },
    { n: "\"Most first-years don't come until week six,\" she says. \"By then the early programmes are full.\"" },
    { choice: [
      { t: "Ask which early programmes matter most.", add: { career: 5 }, set: { career_office_early: true },
        then: [
          { n: "\"Harbourline runs a first-year insight week — twelve places, by invitation. Strand & Pike does case coaching on Saturdays. And the alumni mentoring list closes Friday.\"" },
          { n: "She slides a form across the table. \"I'll put you on the mentoring list. Most people miss it.\"" },
          { memory: { id: 'wendy_list', t: "Wendy's mentoring list", d: "Signed up on day one. Most people miss it." } }
        ] },
      { t: "Ask her what separates the people who land Harbourline.", add: { career: 3, confidence: 2 },
        then: [{ n: "\"Honestly? They're memorable at the welcome party. Grace Lee — their Head of Talent — decides half her shortlist on the first night. She hates CVs. She likes stories.\"" }, { set: { knows_grace_tip: true } }] }
    ] },
    { th: "No lunch. Stomach growling. Worth it." },
    { go: 'pitch' }
  ],

  pitch: [
    { fade: "The Sixty-Second Pitch|Icebreaker · 2:00 p.m." },
    { place: 'classroom' },
    { n: "After lunch comes the legendary icebreaker: pitch your random team as if it were a startup. Sixty seconds. The whole cohort votes." },
    { n: "Your team: you, Sophia, Alex and Maya." },
    { c: 'maya', e: 'laugh', t: "Oh this is fate. This is a sitcom. I'm so happy." },
    { n: "Alex and Sophia look at each other and then very carefully at the opposite walls." },
    { c: 'sophia', t: "Okay. I've presented to CFOs, so I'll structure it. Alex, you do energy. Maya, you hold the timer." },
    { c: 'maya', e: 'sad', t: "...I'm the timer?" },
    { c: 'alex', e: 'smirk', t: "She made me the timer at the bootcamp too. It's a power move. Don't fall for it." },
    { c: 'sophia', e: 'angry', t: "We are not talking about the bootcamp." },
    { th: "Ten minutes in and there's already a subplot. What kind of teammate do I want to be?" },
    { choice: [
      { t: "Suggest each person pitches their own strength.", add: { career: 2, 'maya.friendship': 3, 'maya.trust': 2, 'sophia.trust': -1 }, set: { pitch_style: 'shared' },
        then: [
          { me: "What if we each take fifteen seconds on our real strengths? Maya opens — she's the best storyteller here.", e: 'smile' },
          { c: 'maya', e: 'surprised', t: "Me? Opening? Okay. Okay! I can do that." },
          { c: 'sophia', e: 'neutral', t: "Fine. As long as the close is strong." }
        ] },
      { t: "Let Sophia structure it. Pick your battles.", add: { 'sophia.friendship': 3, 'maya.friendship': -1 }, set: { pitch_style: 'sophia' },
        then: [
          { c: 'sophia', e: 'smile', t: "Thank you. Efficient. I like efficient." },
          { c: 'maya', e: 'sad', t: "(whispering) I'm a very good timer, actually." }
        ] },
      { t: "Ask Alex what he thinks, before anyone decides.", add: { 'alex.friendship': 3, 'alex.trust': 3 }, set: { pitch_style: 'alex' },
        then: [
          { c: 'alex', e: 'surprised', t: "Me? Nobody asks me what I think. They ask me where to eat." },
          { c: 'alex', e: 'smile', t: "Honestly? Lead with a joke, end with something true. People remember true." },
          { c: 'sophia', e: 'neutral', t: "...That's actually good. Don't let it go to your head." }
        ] }
    ] },
    { n: "The other teams are fine. A team of ex-bankers pitches 'Uber for spreadsheets'. A guy with a laser pointer presents a four-quadrant matrix to nobody's delight." },
    { th: "That must be the laser pointer guy Noah warned me about." },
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
      { if: "S.flags.parrot_story", then: [
        { me: "We're the only team with a strategist, a food critic, a professional timer, and someone who's been fired by a parrot. Diversify your portfolio.", e: 'laugh' }
      ], else: [
        { me: "We're the only team with a strategist, a food critic, a professional timer and someone who's slept four hours. Diversify your portfolio.", e: 'laugh' }
      ] },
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
      { n: "The votes come in. Your team wins — by a landslide. The prize is a bottle of cheap prosecco and, much more valuable, everyone knowing your names." },
      { add: { career: 5, confidence: 3 } }
    ], else: [
      { n: "The votes come in. You come third. The laser pointer guy wins with the matrix. The cohort, it turns out, loves a matrix." },
      { th: "Not a disaster. Not a win. Day one, though." }
    ] },
    { n: "As people file out, you hear Sophia at the front, talking to the career-office coordinator." },
    { c: 'sophia', t: "Thank you! Yes, I structured the whole pitch. I just like to let the team deliver it." },
    { th: "She did what?" },
    { choice: [
      { t: "Correct her, right there, politely but firmly.", req: { confidence: 50 }, add: { 'sophia.trust': -6, 'sophia.friendship': -3, 'maya.friendship': 3, 'maya.trust': 3, confidence: 2 }, set: { sophia_credit: 'confronted' },
        then: [
          { me: "Just to be accurate — it was a team effort. The opening was Maya's. The close was mine.", e: 'neutral' },
          { n: "The coordinator blinks. Sophia's smile doesn't move. Something behind it does." },
          { c: 'sophia', e: 'smile', t: "Of course. Team effort. That's what I meant." },
          { c: 'sophia', e: 'angry', t: "(quietly, as she passes) Noted." },
          { c: 'maya', e: 'laugh', t: "That was the bravest thing I've seen since Alex ate the durian cake." }
        ] },
      { t: "Catch Sophia alone afterwards and talk to her privately.", add: { 'sophia.trust': 6, 'sophia.friendship': 2 }, set: { sophia_credit: 'private' },
        then: [
          { me: "Hey. I heard what you told the coordinator. I don't want a war. But I do want credit where it's due — for Maya too.", e: 'neutral' },
          { c: 'sophia', e: 'sad', t: "..." },
          { if: "S.flags.sophia_stall_known", then: [
            { c: 'sophia', t: "You know why I do it. Six years of 2 a.m. If I don't claim it, someone else does. That's how it worked at my last firm." }
          ], else: [
            { c: 'sophia', t: "Old habit. At my last firm, if you didn't claim it, someone else did." }
          ] },
          { c: 'sophia', e: 'smile', t: "You're right. I'll fix it with the coordinator. And — thanks for not doing that in front of everyone." },
          { th: "She's not a villain. She's scared too. Just better dressed about it." }
        ] },
      { t: "Let it go. It's day one.", add: { 'sophia.friendship': 1, 'maya.trust': -2 }, set: { sophia_credit: 'let_go' },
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
    { if: "S.flags.knows_grace_tip", then: [{ th: "And Grace Lee from Harbourline decides half her shortlist tonight. No pressure." }] },
    { if: "S.flags.called_mum", then: [{ th: "I promised Mum a call after orientation." }] },
    { c: 'noah', e: 'smile', t: "Four free hours before the first party of the year. Spend them wisely. Or unwisely. Both are traditions." },
    { plan: {
      q: "Your free afternoon", sub: "Four hours before the welcome party. Every choice has a trade-off.", pick: 2,
      options: [
        { t: "Nap like it's your job", desc: "Blackout curtains, aircon on full. Recover from the jet lag.", add: { energy: 22 },
          then: [{ n: "You sleep the deep, dreamless sleep of the jet-lagged. You wake with a pillow crease and the will to live." }] },
        { t: "Read up on the partner firms", desc: "Know what Harbourline and Strand & Pike care about before you meet them.", add: { career: 6, grades: 2 }, cost: { energy: 8 }, set: { did_research: true },
          then: [{ n: "Harbourline Capital is quietly raising a Southeast Asia infrastructure fund. Indonesia, Vietnam, ports and power. Nobody in the cohort will know that. You do now." }] },
        { t: "Coffee chat with a second-year", desc: "Noah connects you with Priya, who interned at Harbourline and turned down the offer.", add: { career: 5, 'noah.friendship': 2 }, cost: { money: 14, energy: 5 }, set: { met_priya: true },
          then: [
            { place: 'cafe' },
            { c: 'priya', t: "I'll give you twenty minutes. What do you want to know?" },
            { if: "S.flags.priya_noticed", then: [{ c: 'priya', t: "Oh — you're the footnote person. Menon's been talking about you in the second-year chat. That's rare." }] },
            { me: "Why did you turn Harbourline down? Everyone wants it.", e: 'neutral' },
            { c: 'priya', t: "Because everyone wants it. The hours are brutal, the pay is incredible, and some of the deals..." },
            { c: 'priya', t: "Let's say I didn't like what one of their portfolio companies was doing. Ask me again after midterms. Over something stronger than coffee." },
            { c: 'priya', t: "Tip for tonight: Grace Lee asks one question. 'What would you do if you weren't doing this?' Have a real answer." },
            { set: { grace_question: true } },
            { place: 'room' }
          ] },
        { t: "Buy a party outfit at Bugis Street", desc: "Something that says 'I belong on a rooftop'.", add: { confidence: 6 }, cost: { money: 120 }, set: { new_outfit: true },
          then: [
            { place: 'hawker' },
            { n: "Bugis Street market: three floors of everything. A stall owner quotes S$180 for a shirt. You raise an eyebrow. She drops to S$150. You turn to leave. S$120." },
            { th: "Haggling: unlocked. I'm basically a local now." },
            { place: 'room' }
          ] },
        { t: "Hit the condo gym", desc: "Sweat out the nerves. You'll stand taller tonight.", add: { confidence: 4 }, cost: { energy: 10 },
          then: [{ n: "The condo gym is a treadmill, a bench and a sweating uncle who nods at you like a fellow soldier. You leave feeling ten percent more like a person." }] },
        { t: "Video-call home", desc: "Show them the room, the view, the tiny kitchen.", add: { confidence: 3, energy: 4 }, set: { called_home: true },
          then: [
            { n: "Your dad insists on a full tour of the bathroom. Mum asks if you've eaten. Twice. Your little cousin asks if Singapore has dinosaurs." },
            { if: "S.flags.called_mum", then: [{ n: "\"You kept your promise,\" Mum says, and her voice does a small thing that you pretend not to hear." }, { add: { confidence: 2 } }] },
            { n: "You hang up smiling." }
          ] },
        { t: "Help Noah bottle chilli for the weekend market", desc: "Hot, sticky, surprisingly fun. Noah talks while he works.", add: { 'noah.friendship': 5, 'noah.trust': 3 }, cost: { energy: 6 }, set: { helped_noah_sauce: true },
          then: [
            { n: "Forty jars. Two hours. One near-disaster involving a blender lid. Noah talks the whole time — about his parents in Penang, about the ex in London who called the chilli 'cute', about the cafés that want a hundred jars a week." },
            { c: 'noah', e: 'smile', t: "You're good at this. Want to be my head of operations? The salary is zero and all the chilli you can survive." },
            { set: { noah_offer: true } }
          ] },
        { t: "Get ready with Maya", desc: "Pre-party with the cohort's social glue.", add: { 'maya.friendship': 4, 'maya.romance': 2 }, cost: { energy: 4 }, req: { 'maya.friendship': 5 }, set: { ready_with_maya: true },
          then: [{ sms: 'maya', t: "YES. Come over at 7. I have opinions about your outfit already." }] }
      ] } },
    { go: 'getting_ready' }
  ]
});
