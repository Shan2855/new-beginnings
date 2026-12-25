/* Chapter 2 — Part B: Monday's cold call (an interactive case), Marcus's call, Tuesday's breakfast and spreadsheet,
   the recruiting hub (Maya, Alex, Kenji, Valentina, Jun Hao), and Noah's kitchen. */
STORY.scenes(2, {
  monday: [
    { fade: "Monday|Strategy Core · 8:29 a.m." },
    { place: 'classroom' },
    { n: "Ninety students. Ninety laptops. Every single one of them looking at you." },
    { n: "Menon walks in at exactly 8:30, puts down a single sheet of paper, and doesn't look up." },
    { c: 'menon', t: "Pinnacle Pay. Founded 2019 by one of this school's alumni. Last year Harbourline Capital bought twenty percent of it. {name}. Begin." },
    { if: "S.flags.menon==='impressed'", then: [{ c: 'menon', t: "And I said footnotes. I meant footnotes." }] },
    { th: "Breathe. Three questions. He always asks three." },
    { c: 'menon', t: "Question one. What does Pinnacle Pay actually sell? Not the marketing. The money." },
    { choice: [
      { t: "\"Cross-border payments for small businesses. It earns a fee on every transfer, plus an FX spread.\"", req: { flag: 'wk_case', why: 'Needs: at least one session reading the case' }, add: { grades: 2 }, inc: 'mscore', tag: "You read it",
        then: [{ c: 'menon', t: "Fee plus spread. Correct. Most people say 'technology'. Technology is what you say when you don't know where the money comes from." }] },
      { t: "\"Technology. It's a platform.\"",
        then: [{ c: 'menon', t: "Everything is a platform. My umbrella is a platform. Where. Does. The money. Come from." }, { add: { confidence: -2 } }] },
      { t: "Bluff: \"Embedded finance infrastructure for the SME segment.\"",
        then: [{ check: { stat: 'confidence', dc: 56, label: 'Confidence',
          pass: [{ c: 'menon', t: "Jargon, delivered with conviction. Accidentally almost right. I'll allow it." }, { inc: 'mscore' }],
          fail: [{ c: 'menon', t: "You've strung together four words from their investor deck. None of them is 'fee'." }, { if: "S.flags.menon==='caught'", then: [{ c: 'menon', t: "Twice now. I'm starting a file." }] }, { add: { confidence: -3 } }] } }] }
    ], q: "What does Pinnacle Pay sell?" },
    { c: 'menon', t: "Question two. Harbourline paid four hundred million dollars for twenty percent. Pinnacle's revenue last year: fifty million, growing forty percent. Was that a sensible price?" },
    { th: "Do the maths. Four hundred for twenty percent means the whole company is valued at..." },
    { choice: [
      { t: "\"That values Pinnacle at S$2 billion. Forty times revenue. Only sensible if it keeps growing fast for years.\"", add: { grades: 3, confidence: 2 }, inc: 'mscore',
        then: [
          { c: 'menon', t: "Two billion. Forty times. Correct, and correctly worried." },
          { c: 'menon', t: "At forty percent growth, revenue reaches about 270 million in five years. Even then it's still seven times revenue. Someone at Harbourline believed very hard." }
        ] },
      { t: "\"Four hundred million for twenty percent — so it's valued at S$400 million. Cheap.\"",
        then: [{ c: 'menon', t: "That is the price of the slice, not the cake. Somewhere a CFO just felt a disturbance. Sit with that." }, { add: { confidence: -3 } }] },
      { t: "\"It values the company at S$8 billion. Way overpriced.\"",
        then: [{ c: 'menon', t: "You multiplied instead of dividing. The conclusion is right for the wrong reason. In business, that's called luck." }] },
      { t: "\"It depends on the synergies Harbourline expected.\"", add: { grades: 1 },
        then: [{ c: 'menon', t: "'It depends' is a consultant's favourite sentence. Depends on what? ...No? Fine. Next." }] }
    ], q: "S$400M for 20%. Sensible?" },
    { c: 'menon', t: "Question three. The one I care about. What is in footnote eleven?" },
    { n: "The room goes so quiet you can hear the aircon ticking." },
    { choice: [
      { t: "\"Thirty percent of revenue comes from one company — owned by Pinnacle's founder. Related-party revenue.\"", req: { flag: 'case_deep', why: 'Needs: two sessions on the case to reach the footnotes' }, add: { grades: 5, career: 3, confidence: 4 }, inc: ['mscore', 'mscore'], set: { said_footnote11: true }, tag: "The footnote",
        then: [
          { n: "Silence. Then a ripple — people scrolling furiously to page 31." },
          { c: 'menon', t: "Thirty percent of revenue. From a company the founder also owns. In which case, how much of that fifty million is real demand, and how much is Marcus Wee paying himself?" },
          { c: 'menon', t: "Interesting. We'll come back to that. Possibly not in this classroom." },
          { memory: { id: 'footnote_eleven', t: "Footnote eleven", d: "Thirty percent of Pinnacle Pay's revenue comes from its founder's other company." } }
        ] },
      { t: "\"Customer concentration risk — a big share of revenue from a few clients.\"", req: { flag: 'wk_case', why: 'Needs: at least one session reading the case' }, add: { grades: 2 }, inc: 'mscore',
        then: [{ c: 'menon', t: "Half right. You saw the shape. You didn't read who the customer is. Read it tonight. You'll lose sleep." }] },
      { t: "\"I don't know. I didn't get that far.\"", add: { grades: 1 },
        then: [{ c: 'menon', t: "Honest. Footnote eleven is the most important page in the case. Everyone read the first ten pages. Nobody reads the eleventh." }] },
      { t: "Guess with confidence: \"Stock options for management.\"",
        then: [{ c: 'menon', t: "No. But that's a very common guess, so congratulations on being common." }, { add: { confidence: -2 } }] }
    ], q: "Footnote eleven?" },
    { run: "var s=S.flags.mscore||0; S.flags.menon2 = s>=4?'star':s>=3?'solid':s>=1?'survived':'disaster';" },
    { if: "S.flags.menon2==='star'", then: [{ n: "Menon writes something on his single sheet of paper. Ninety people try to read it upside down." }, { add: { career: 3 } }] },
    { if: "S.flags.menon2==='disaster'", then: [{ th: "That was... bad. That was a lot of people watching me be bad." }, { add: { confidence: -3 } }] },
    { c: 'menon', t: "Sophia. Build on that, or tear it down. Your choice." },
    { if: "S.flags.notebook==='returned' || S.flags.sophia_alliance || S.flags.rivals_pact==='clean'", then: [
      { c: 'sophia', t: "Building on it. If thirty percent is related-party, the real multiple isn't forty times. It's closer to sixty. Harbourline overpaid by at least a third." },
      { n: "She glances at you as she sits down. It's not a smile. It's a nod between professionals. It's better than a smile." },
      { add: { 'sophia.trust': 2 } }
    ], else: [
      { if: "S.flags.sophia_credit==='confronted'", then: [
        { c: 'sophia', t: "Tearing it down. My colleague focused on revenue quality and ignored the strategic logic: Harbourline isn't buying revenue, it's buying a payments licence in four markets. The licence alone is worth half the price." },
        { n: "It's a good point. It's annoyingly, surgically good. The room shifts toward her like a tide." },
        { add: { confidence: -2, 'sophia.friendship': -1 } }
      ], else: [
        { c: 'sophia', t: "Building, with a caveat: even with weak revenue quality, the payments licences in four markets justify part of the price." },
        { c: 'menon', t: "Two answers that disagree politely. Now we have a class." }
      ] }
    ] },
    { c: 'kenji', t: "If I may — I've mapped this onto a two-by-two. Revenue quality on one axis, strategic value on the other." },
    { n: "The laser pointer appears. The room groans. And then — horrifyingly — the matrix is actually good. It puts Pinnacle in the bottom-right box labelled 'expensive story'." },
    { c: 'menon', t: "Kenji. I hate that matrix. And it's right. Class dismissed. {name} — well. You survived. Most don't." },
    { go: 'marcus_call' }
  ],

  marcus_call: [
    { place: 'lawn' },
    { n: "Lunch on the Green. Your phone vibrates. A number you don't know. Then a name you do." },
    { if: "S.flags.said_footnote11", then: [
      { c: 'marcus', t: "{name}! Marcus. I hear footnote eleven had a big morning. News travels fast when you fund the school's new wing." },
      { c: 'marcus', t: "Let's have breakfast. Tomorrow, 7:30, Tanglin. Just us. I think there's a misunderstanding about our revenue, and I'd love to clear it up personally. And talk about your future." },
      { th: "That was a very friendly sentence with a very unfriendly shape." }
    ], else: [
      { c: 'marcus', t: "{name}. Marcus. Heard you survived Menon. Good. Most of my fellows survived Menon. Breakfast tomorrow? Tanglin, 7:30. My treat." }
    ] },
    { choice: [
      { t: "Accept breakfast.", set: { marcus_breakfast: true }, go: 'mon_eve' },
      { t: "Decline politely. Busy week.", add: { grades: 1 }, set: { marcus_breakfast: false },
        then: [{ c: 'marcus', t: "Of course. Busy is good. Busy people are my favourite people. The offer stands. Most offers don't." }, { go: 'mon_eve' }] },
      { t: "Say you'll call back, then find Priya.", req: { flag: 'met_priya', why: "Needs: the coffee chat with Priya" }, set: { marcus_breakfast: false, told_priya: true }, tag: "Priya",
        then: [
          { n: "Priya is in the second-year lounge. When you say 'Marcus called', she closes her laptop." },
          { c: 'priya', t: "Not here. Not on the phone. Not in writing." },
          { c: 'priya', t: "If he invites you to breakfast, he wants to know what you know. If you go, eat slowly and say very little." },
          { if: "S.flags.said_footnote11", then: [{ c: 'priya', t: "Footnote eleven. You said it out loud in Menon's class. Okay. You're either very brave or very new. Probably both. Let's talk properly. Not this week. Soon." }, { set: { priya_ally: true } }] },
          { go: 'mon_eve' }
        ] }
    ] }
  ],

  breakfast: [
    { fade: "Tuesday|Tanglin · 7:30 a.m." },
    { place: 'club' },
    { n: "A members' club with ceiling fans older than Singapore and waiters who glide. Marcus is already seated, already ordered for both of you, already on his second espresso." },
    { c: 'marcus', t: "Eggs Benedict. Trust me. Everyone thinks they want something else. Nobody does." },
    { c: 'marcus', t: "So. The fellowship. I'll make it simple: it's yours. No case. Starts next month. S$1,500 a month. You'd work on our expansion into Vietnam." },
    { if: "S.flags.said_footnote11", then: [{ c: 'marcus', t: "And footnote eleven — just so you understand — that company is a client like any other. It's audited. Menon likes a mystery. There isn't one." }] },
    { th: "S$1,500 a month. No case. Starting next month. That's real money. And the most expensive eggs I'll ever eat." },
    { choice: [
      { t: "Accept the fast-track.", add: { career: 4 }, set: { marcus_fellowship: 'fast' },
        then: [
          { c: 'marcus', t: "Excellent. Welcome to the family. My assistant will send the contract." },
          { n: "He signals for the bill without looking. It never arrives. It just gets paid somewhere, by someone, the way everything around Marcus does." },
          { memory: { id: 'marcus_eggs', t: "Eggs Benedict at Tanglin", d: "Marcus's fellowship: no case, S$1,500 a month, starting next month." } }
        ] },
      { t: "Ask him directly: who owns the company in footnote eleven?", req: { confidence: 56 }, add: { confidence: 2 }, set: { asked_marcus_direct: true },
        then: [
          { n: "His smile stays exactly where it is. His eyes go somewhere else for a second." },
          { c: 'marcus', t: "A family trust. Mine, technically. Perfectly legal. Fully disclosed — you found it in a footnote, didn't you?" },
          { c: 'marcus', t: "You're sharp. Sharp people either work for me or against me. The ones who work for me do better. Think about it." },
          { set: { marcus_fellowship: 'pending', marcus_wary: true } }
        ] },
      { t: "Ask for time to think.", set: { marcus_fellowship: 'pending' },
        then: [{ c: 'marcus', t: "Of course. Take till Friday. After that, I give it to the next person on the list. There's always a list." }] }
    ] },
    { go: 'tuesday' }
  ],

  tuesday: [
    { fade: "Tuesday|SMU · 11:15 a.m." },
    { place: 'library' },
    { n: "Between classes, your inbox chimes. FROM: Kenji. SUBJECT: 'Team S — recruiting tracker (CONFIDENTIAL!!)'" },
    { n: "Attached: a spreadsheet. Ninety names. Columns for 'skills', 'Harbourline fit', 'likely to say yes', and 'notes'. It is very clearly Sophia's. Kenji has very clearly sent it to the wrong person." },
    { th: "Oh no. Oh, this is a gift. Or a trap. Or both." },
    { choice: [
      { t: "Read it. All of it. Then plan your counter-offers.", add: { career: 4 }, set: { read_spreadsheet: true },
        then: [
          { n: "Maya: 'Great presenter, needs to be asked properly, will say yes to whoever makes her feel important.' Alex: 'High risk. High talent. Ask FIRST.' Kenji: 'Excel god. Lonely. Easy yes.'" },
          { n: "And you: 'Strong. Charismatic. Will try to recruit friends instead of the best people. That's the weakness.'" },
          { th: "...Ouch. And possibly true." }
        ] },
      { t: "Close it unread and email Kenji: \"Wrong person, mate.\"", add: { 'sophia.trust': 4 }, set: { read_spreadsheet: false, returned_spreadsheet: true },
        then: [
          { n: "Ninety seconds later, a reply from Kenji: 'OH NO. Thank you. Please don't tell her. She will turn me into a matrix.'" },
          { n: "Twenty minutes later, from Sophia, one line: 'Kenji told me. Thank you. I won't forget it.'" }
        ] },
      { t: "Forward it to Maya: \"Look how Sophia rates us.\"", add: { 'maya.friendship': 2, 'sophia.trust': -6 }, set: { read_spreadsheet: true, forwarded_spreadsheet: true },
        then: [
          { n: "Maya reads it in four minutes. Her reply arrives in five." },
          { sms: 'maya', t: "'Will say yes to whoever makes her feel important.' WOW." },
          { sms: 'maya', t: "I'm not upset. I'm completely fine. I'm going to the gym to punch something. A bag. Probably a bag." },
          { th: "That's going to come back around. Things like that always do." }
        ] }
    ] },
    { go: 'tue_class' }
  ],

  recruit_hub: [
    { if: "S.flags.rec_left===undefined", then: [{ run: "S.flags.rec_left = 2 + Math.min(3, S.flags.wk_recruit||0);" }] },
    { if: "S.flags.rec_left <= 0", go: 'kitchen_eve' },
    { n: "Tuesday to Thursday: lunches, corridors, the queue at the coffee cart. You have time for a limited number of real recruiting conversations." },
    { choice: [
      { t: "Ask Maya to join your team.", if: "!S.flags.rec_maya", set: { rec_maya: true }, go: 'rec_maya', tag: "Maya" },
      { t: "Ask Alex. Before Sophia does.", if: "!S.flags.rec_alex", set: { rec_alex: true }, go: 'rec_alex', tag: "Alex" },
      { t: "Ask Kenji, the matrix guy.", if: "!S.flags.rec_kenji", set: { rec_kenji: true }, go: 'rec_kenji', tag: "Kenji" },
      { t: "Ask Valentina, the birthday girl.", if: "!S.flags.rec_val", set: { rec_val: true }, go: 'rec_val', tag: "Valentina" },
      { t: "Ask Jun Hao, the ex-army captain.", if: "!S.flags.rec_jun", set: { rec_jun: true }, go: 'rec_jun', tag: "Jun Hao" },
      { t: "Stop recruiting. Spend the time elsewhere.", add: { energy: 5 }, go: 'kitchen_eve' }
    ], q: "Who do you approach?" }
  ],

  rec_maya: [
    { run: "S.flags.rec_left -= 1;" },
    { place: 'lawn' },
    { n: "You find Maya under the big tree, eating mango and pretending not to be waiting for exactly this conversation." },
    { if: "S.flags.forwarded_spreadsheet", then: [{ c: 'maya', e: 'angry', t: "If this is about the spreadsheet: yes. I'm joining you. Partly because I like you. Mostly so I can beat her. Is that healthy? Don't answer." }, { set: { team_maya: 'you', maya_spite: true } }, { go: 'recruit_hub' }] },
    { c: 'maya', e: 'smirk', t: "I know why you're here. Everyone's asking me. I'm very popular this week. It's disgusting. I love it." },
    { choice: [
      { t: "\"I want you to present. You're the best storyteller in the cohort.\"", add: { 'maya.trust': 4 }, set: { team_maya: 'you' },
        then: [
          { c: 'maya', e: 'surprised', t: "Present? Not 'organise the team dinner'? Not 'keep everyone happy'?" },
          { if: "S.flags.maya_believed", then: [{ c: 'maya', e: 'smile', t: "You said it at lunch on day one. That it's leadership. You meant it, didn't you?" }] },
          { c: 'maya', e: 'laugh', t: "Yes. Yes! Okay. I'm in. I'm going to be so good. I'm going to make Menon cry." }
        ] },
      { t: "\"We're friends. Obviously you're with me, right?\"",
        then: [
          { c: 'maya', e: 'sad', t: "Obviously. Right. Because I'm the friend. The given." },
          { c: 'maya', t: "Sophia asked me what I wanted to do. You asked me to show up. I'll... think about it." },
          { set: { team_maya: 'maybe' } }
        ] },
      { t: "Bribe her with satay. Shamelessly.", cost: { money: 18 }, add: { 'maya.friendship': 3 },
        then: [
          { c: 'maya', e: 'laugh', t: "I said don't bribe me with satay! ...Is that the peanut sauce from Lau Pa Sat?" },
          { check: { stat: 'maya.friendship', dc: 25, label: 'Maya Friendship',
            pass: [{ c: 'maya', e: 'smile', t: "Fine. In. But I'm presenting, and I'm choosing the slide colours." }, { set: { team_maya: 'you' } }],
            fail: [{ c: 'maya', e: 'smirk', t: "Delicious. Still deciding. Keep the satay coming." }, { set: { team_maya: 'maybe' } }] } }
        ] }
    ] },
    { go: 'recruit_hub' }
  ],

  rec_alex: [
    { run: "S.flags.rec_left -= 1;" },
    { place: 'campus' },
    { n: "Alex is at the coffee cart, charming the barista into an extra shot he doesn't pay for." },
    { if: "S.flags.alex_pact", then: [
      { c: 'alex', e: 'smile', t: "Before you say anything: yes. I made a pact on a bridge at 1:30 a.m. I'm sentimental. And you're going to get me that internship." },
      { set: { team_alex: 'you' } }, { add: { 'alex.trust': 3 } },
      { go: 'recruit_hub' }
    ] },
    { c: 'alex', e: 'smirk', t: "Let me guess. You want me. Everyone wants me. Sophia asked me last night. At 11 p.m. By text. With bullet points." },
    { choice: [
      { t: "\"I want you because you're the best at reading a room. And I trust you.\"", req: { 'alex.trust': 12 }, add: { 'alex.trust': 3 }, set: { team_alex: 'you' }, tag: "Trust",
        then: [{ c: 'alex', e: 'surprised', t: "...Trust. Huh. She said 'high talent, high risk'. You said trust." }, { c: 'alex', e: 'smile', t: "Okay. Yes. I'm in. Don't make me regret it. I regret enough things already." }] },
      { t: "\"Harbourline pays its interns S$9,000 a month. I'm going to win it. Come with me.\"", req: { career: 25 }, add: { 'alex.friendship': 2 }, set: { team_alex: 'you' }, tag: "Career",
        then: [{ c: 'alex', e: 'smirk', t: "Talking money to a man on a laksa budget. Ruthless. I like it. In." }] },
      { t: "\"Is this about Sophia? The bootcamp?\"", req: { flag: 'alex_sophia_known', why: "Needs: knowing about the bootcamp" }, add: { 'alex.trust': 2 },
        then: [
          { c: 'alex', e: 'sad', t: "...Everything's about the bootcamp. If I join you, she thinks I'm punishing her. If I join her, I'm a doormat. Great options." },
          { c: 'alex', t: "Give me till Friday. I mean it. I need to sort my head out." },
          { set: { team_alex: 'maybe' } }
        ] },
      { t: "\"Come on. We had fun at the café. Join us.\"",
        then: [{ c: 'alex', e: 'smile', t: "Fun is great. Fun doesn't pay my severance. Let me think about it." }, { set: { team_alex: 'maybe' } }] }
    ] },
    { go: 'recruit_hub' }
  ],

  rec_kenji: [
    { run: "S.flags.rec_left -= 1;" },
    { place: 'library' },
    { n: "Kenji is in a study pod with three monitors, a mechanical keyboard and a laminated card that says 'PLEASE DO NOT DISTURB — MODELLING'." },
    { if: "S.flags.returned_spreadsheet", then: [{ c: 'kenji', t: "You! The spreadsheet hero. You saved my life. Sophia would have turned me into a pie chart." }] },
    { c: 'kenji', t: "If you're here to make a laser pointer joke, I have heard them all. I made a matrix of them." },
    { choice: [
      { t: "\"Your matrix was right in Menon's class. I want that brain on my team.\"", add: { career: 1 }, set: { team_kenji: 'you' },
        then: [
          { c: 'kenji', t: "...Nobody has ever said that to me. In Osaka they called me 'the spreadsheet'. Not as a compliment." },
          { c: 'kenji', t: "Yes. I accept. I will build us a financial model so beautiful it will make Harbourline weep." },
          { memory: { id: 'kenji_yes', t: "Kenji joins", d: "\"I will build a model so beautiful it will make Harbourline weep.\"" } }
        ] },
      { t: "Ask to see his model first. Professionally.", req: { grades: 54 }, set: { team_kenji: 'you' },
        then: [{ n: "He shows you. It has forty tabs, colour-coded, with a macro that plays a small fanfare when the numbers balance. It's genuinely the best model you've ever seen." }, { c: 'kenji', t: "You understood the fanfare tab. Nobody understands the fanfare tab. I'm in." }] },
      { t: "Make one laser pointer joke. You can't help it.",
        then: [{ c: 'kenji', t: "Number fourteen on the matrix. 'Lightsaber variant.' Predictable." }, { c: 'kenji', t: "Sophia offered me head of analytics. She didn't make a joke. I'm going to accept hers." }, { set: { team_kenji: 'sophia' } }] }
    ] },
    { go: 'recruit_hub' }
  ],

  rec_val: [
    { run: "S.flags.rec_left -= 1;" },
    { place: 'campus' },
    { n: "Valentina is handing out birthday invitations with glitter on them. The glitter is getting everywhere. Kenji will be finding it in his keyboard for a year." },
    { c: 'valentina', t: "My future teammate! Or not. Everyone's asking me. I produced live events for six years — concerts, product launches, one wedding with a giraffe. I can make anything look like a show." },
    { c: 'valentina', t: "So here's my deal. Whoever sings with me on Wednesday gets me. That's it. That's the interview." },
    { if: "!S.flags.karaoke", then: [
      { c: 'valentina', e: 'sad', t: "Oh — wait. You said no to my birthday. Hmm. That's a problem, darling." },
      { choice: [
        { t: "Change your mind. You're coming Wednesday.", set: { karaoke: true, team_val: 'pending' }, add: { energy: -6 },
          then: [{ c: 'valentina', t: "YES. Now we're talking. Wednesday. Bring your voice. Bring your courage. Bring snacks." }, { th: "There go two evenings. Worth it?" }] },
        { t: "Offer to run her slides instead of singing.", req: { career: 22 }, set: { team_val: 'you' },
          then: [{ c: 'valentina', t: "...A practical person. How boring. How useful. Okay. Fine. You get me. But you still owe me a song." }] },
        { t: "Let it go.", set: { team_val: 'sophia' } }
      ] }
    ], else: [{ set: { team_val: 'pending' } }, { th: "Wednesday, then. Sing for my team." }] },
    { go: 'recruit_hub' }
  ],

  rec_jun: [
    { run: "S.flags.rec_left -= 1;" },
    { place: 'lawn' },
    { n: "Jun Hao is doing pull-ups on the edge of a sculpture that is definitely not designed for pull-ups. A small crowd is counting. Forty-one. Forty-two." },
    { c: 'junhao', t: "You. Menon's opener. Make it quick. I have a dragon-boat session at five." },
    { if: "S.flags.menon2==='star' || S.flags.menon2==='solid'", then: [
      { c: 'junhao', t: "I watched you on Monday. You didn't panic. In the army, the people who don't panic are the ones you follow." },
      { set: { team_jun: 'you' } },
      { c: 'junhao', t: "I'm in. One condition: you try out for dragon boat next month." },
      { set: { dragon_promise: true } }
    ], else: [
      { choice: [
        { t: "Pitch him the plan: Harbourline, the model, the presentation.", req: { career: 28 }, set: { team_jun: 'you' },
          then: [{ c: 'junhao', t: "Clear objective. Clear plan. Acceptable. I'm in. You try out for dragon boat next month." }, { set: { dragon_promise: true } }] },
        { t: "Challenge him: \"Ten pull-ups for every member I recruit.\"", req: { confidence: 58 },
          then: [
            { n: "You manage seven pull-ups. The crowd is supportive in a way that hurts more than mocking would." },
            { c: 'junhao', t: "Seven. Bad form. Good attitude." },
            { n: "And then — once, briefly, like a comet — Jun Hao laughs." },
            { c: 'junhao', t: "Fine. I'm in. For the attitude." },
            { set: { team_jun: 'you', dragon_promise: true } }
          ] },
        { t: "Ask him what he wants from the MBA.", add: { confidence: 1 },
          then: [{ c: 'junhao', t: "A job where nobody shouts at me at 5 a.m. Sophia offered structure. You offered a conversation. I'll take structure. No offence." }, { set: { team_jun: 'sophia' } }] }
      ] }
    ] },
    { go: 'recruit_hub' }
  ],

  kitchen_eve: [
    { if: "S.flags.kitchen_deal && S.flags.wk_kitchen", then: [
      { fade: "Tuesday night|Rosie's Kitchen · 9:30 p.m." },
      { place: 'kitchen' },
      { n: "You and Noah scrub thirty-one years of grease off a steel counter while Aunty Rosie sits on a plastic stool, supervising with a rolled-up newspaper." },
      { c: 'rosie', t: "There. Corner. You missed. My husband would never miss." },
      { c: 'noah', e: 'laugh', t: "Aunty, with respect, your husband never missed because he had thirty-one years of practice." },
      { c: 'rosie', t: "And you have three days. So scrub faster." },
      { if: "(S.flags.wk_kitchen||0) >= 2", then: [
        { n: "By your second night, the extractor works, the walls are white and the first batch of a hundred jars is cooling on the counter. The whole block smells like garlic and ambition." },
        { set: { chilli_ready: true } },
        { add: { 'noah.trust': 3 } },
        { c: 'noah', e: 'smile', t: "A hundred jars. In a real kitchen. I keep wanting to call Clara and then remembering I don't need to." },
        { memory: { id: 'first_hundred', t: "The first hundred jars", d: "Rosie's Kitchen smells like garlic and ambition again." } }
      ], else: [
        { n: "One night isn't enough. The extractor still wheezes. But the counter shines, and Rosie nods once, which is the same as a medal." }
      ] },
      { c: 'rosie', t: "Okay. Good. Now go home and study. Both of you look like you sleep in a drain." }
    ] },
    { if: "S.flags.rosie_kitchen_later && !S.flags.kitchen_deal", then: [
      { fade: "Wednesday afternoon|Bugis · Ground floor" },
      { place: 'kitchen' },
      { n: "Aunty Rosie rolls up a rusting shutter. Behind it: an old hawker kitchen, dust sheets, three giant woks, and a photo of a laughing man above the stove." },
      { c: 'rosie', t: "My husband's kitchen. Empty three years. You carried my box fourteen floors. So I show you. Seven hundred a month. Don't argue." },
      { c: 'noah', e: 'surprised', t: "(whispering) Did we just get a kitchen for carrying a wardrobe?" },
      { set: { kitchen_deal: 'rosie', kitchen_rent: 700 } },
      { add: { 'noah.trust': 5 } },
      { memory: { id: 'rosie_kitchen_keys', t: "The keys to Rosie's Kitchen", d: "Earned the hard way: fourteen floors, one wardrobe." } }
    ] },
    { go: 'wed_day' }
  ]
});
