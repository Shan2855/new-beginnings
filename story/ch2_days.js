/* Chapter 2 — Part E: the scheduled week comes to life. Scenes play only for the activities you put on your calendar
   (wk_<id> flags from the weekly schedule), plus Wednesday's run-in with Sophia and Thursday night's debrief. */
STORY.scenes(2, {
  mon_eve: [
    { fade: "Monday evening|After the cold call" },
    { if: "S.flags.wk_study", then: [
      { place: 'library' },
      { n: "Study group, in theory. In practice: Maya, Alex, a group study room, three bags of prawn crackers and one printed case nobody has opened." },
      { c: 'maya', e: 'laugh', t: "Okay. Agenda. Item one: Kenji's laser pointer. Item two: whether Menon has ever smiled. Item three, if there's time: the actual case." },
      { c: 'alex', e: 'smirk', t: "Item four: who in this cohort is secretly dating. I have a list. It's colour-coded. Kenji would be proud." },
      { n: "Alex's list is alarmingly accurate. It includes two people you'd never have guessed, one rumour you know is false, and — at the bottom, in pencil — a question mark next to your name." },
      { choice: [
        { t: "\"Why am I on that list, Alex?\"", add: { 'alex.romance': 1, 'maya.friendship': 1 },
          then: [{ c: 'alex', e: 'flirty', t: "Pencil means 'pending investigation'. Don't worry. The investigation is going very well." }, { c: 'maya', e: 'surprised', t: "Excuse me, WHAT investigation? Why don't I have the pencil list?" }] },
        { t: "Drag them back to the case. Menon won't wait.", add: { grades: 2, 'maya.trust': 1 },
          then: [
            { n: "You put the case on the table and quiz them. Maya, it turns out, remembers every number she's ever heard. Alex can explain any business model as a type of restaurant." },
            { c: 'alex', t: "Pinnacle Pay is a hawker stall where thirty percent of the customers are the owner's cousin. The queue looks long. It's family." },
            { th: "...That's honestly the best explanation of footnote eleven I've heard." },
            { set: { hawker_analogy: true } }
          ] },
        { t: "Tell them about Menon's face when you answered.", add: { 'maya.friendship': 2, 'alex.friendship': 2 },
          then: [{ n: "You do the impression. The pause. The single sheet of paper. Maya laughs so hard a librarian appears at the glass door and just points at her." }] }
      ] }
    ] },
    { if: "S.flags.wk_tutor", then: [
      { place: 'cafe' },
      { n: "Tutoring, 8 p.m., a café near campus. Your student is Ethan, nineteen, first-year statistics, wearing a hoodie that says 'I CAN'T EVEN' with full sincerity." },
      { c: 'ethan', t: "Okay so my question is — and this is going to sound dumb — what even is a p-value. Like spiritually." },
      { choice: [
        { t: "Explain it with bubble tea: \"If the shop's really 50% sugar, how surprised should you be by your super-sweet cup?\"", add: { confidence: 2 }, set: { tutor_regular: true },
          then: [
            { c: 'ethan', t: "Oh. OH. It's just how surprised you should be. Why didn't my professor say that?" },
            { c: 'ethan', t: "Can you do Thursdays? Like every week? My mum will pay. My mum will pay double if I pass." },
            { th: "A regular gig. S$80 a week, maybe more. That's rent covered by spring." },
            { memory: { id: 'ethan', t: "Ethan's p-value", d: "Bubble tea statistics. A regular tutoring gig." } }
          ] },
        { t: "Do it by the textbook, carefully.", add: { grades: 1 },
          then: [{ c: 'ethan', t: "...Right. Yeah. Totally. I'll... read chapter four again." }, { th: "He won't read chapter four again." }] }
      ] },
      { c: 'ethan', t: "Also, random, but is an MBA worth it? My dad says it's a two-year holiday for people who hate their jobs." },
      { choice: [
        { t: "\"Your dad's half right. The trick is the other half.\"", add: { confidence: 1 } },
        { t: "\"Ask me again in May. I'll know more about my own answer.\"", add: { confidence: 1 } }
      ] }
    ] },
    { if: "S.flags.wk_gym", then: [
      { place: 'bay' },
      { n: "A run along the river at dusk. Humidity like a wet blanket, the Marina Bay skyline lighting up one tower at a time, and your lungs filing a formal complaint." },
      { n: "Someone overtakes you. Then slows, jogs backwards, and keeps pace. Jun Hao, barely sweating." },
      { c: 'junhao', t: "Menon's opener. Your stride is wrong. Shorter steps. Breathe out on the left foot." },
      { choice: [
        { t: "Try to keep up with him. Pride over lungs.", add: { confidence: 2, energy: -4 }, set: { jun_met: true },
          then: [
            { n: "You keep up for exactly 1.2 kilometres. Then you sit on a bench and see your ancestors." },
            { c: 'junhao', t: "1.2. Bad. But you didn't quit until your body did. That's the part I can't teach." },
            { c: 'junhao', t: "Dragon boat trials, next month. Think about it." }
          ] },
        { t: "Ask him why he left the army.", add: { confidence: 1 }, set: { jun_met: true, jun_story: true },
          then: [
            { c: 'junhao', t: "Twelve years. I was good at it. One day I realised I'd never chosen anything. Not the army, not the posting, not the haircut." },
            { c: 'junhao', t: "So I chose this. It's the first thing I ever chose. I'm very afraid of choosing wrong." },
            { n: "He says it to the river, not to you. Then he runs off before you can reply." }
          ] }
      ] }
    ] },
    { if: "!S.flags.wk_study && !S.flags.wk_tutor && !S.flags.wk_gym", then: [
      { place: 'room' },
      { n: "Monday night in the apartment. Noah is in the kitchen arguing with a recipe, and the city hums outside the window like it's never heard of sleep." },
      { c: 'noah', e: 'smile', t: "You survived Menon. Tradition says the survivor picks dinner. Tradition also says the survivor pays. I invented the tradition just now." },
      { choice: [
        { t: "Order in. Laksa for two.", cost: { money: 16 }, add: { 'noah.friendship': 2, energy: 3 } },
        { t: "Cook together. Badly.", add: { 'noah.friendship': 3 },
          then: [{ n: "You burn the rice. Noah burns the eggs. You eat it with his chilli, which forgives everything." }] }
      ] }
    ] },
    { if: "S.flags.marcus_breakfast", go: 'breakfast' },
    { go: 'tuesday' }
  ],

  wed_day: [
    { fade: "Wednesday|SMU · 12:40 p.m." },
    { place: 'campus' },
    { n: "The coffee cart queue. Sophia is two people ahead of you. She notices you. She does not turn around. She orders a long black with the tone of someone signing a treaty." },
    { if: "S.flags.forwarded_spreadsheet", then: [
      { c: 'sophia', e: 'neutral', t: "Maya's been very cold to me since yesterday. Colder than usual. Do you know anything about that?" },
      { choice: [
        { t: "Tell her the truth: you saw it, and you forwarded it.", add: { 'sophia.trust': 3, confidence: 1 }, set: { leak_confessed: true },
          then: [
            { c: 'sophia', e: 'angry', t: "...Thank you for telling me. I'm furious. I'm also aware that I wrote those notes, so I'm furious at myself first." },
            { c: 'sophia', t: "Kenji is now banned from email. Permanently." }
          ] },
        { t: "\"No idea. Maybe she's stressed.\"", add: { 'sophia.trust': -2 }, set: { leak_denied: true },
          then: [{ c: 'sophia', e: 'neutral', t: "Mm. Maybe." }, { th: "She doesn't believe me. She's just filing it." }] }
      ] }
    ], else: [
      { if: "S.flags.returned_spreadsheet", then: [
        { c: 'sophia', e: 'smile', t: "I owe you a coffee. For the spreadsheet." },
        { c: 'sophia', t: "Long black? Or are you one of those people who orders a drink that's mostly dessert?" },
        { choice: [
          { t: "\"Iced caramel latte. Extra whip. No regrets.\"", add: { 'sophia.friendship': 3 },
            then: [{ c: 'sophia', e: 'laugh', t: "Unbelievable. And I almost respected you." }] },
          { t: "\"Long black. Like yours.\"", add: { 'sophia.romance': 2 },
            then: [{ c: 'sophia', e: 'shy', t: "...Copying me. Noted." }] }
        ] }
      ], else: [
        { c: 'sophia', e: 'neutral', t: "You've been talking to my list. Maya. Kenji. Jun Hao. You're recruiting from my list." },
        { if: "S.flags.read_spreadsheet", then: [{ th: "Your list. That Kenji sent me. That I read. Don't say that out loud." }] },
        { choice: [
          { t: "\"It's not your list. It's the cohort.\"", add: { confidence: 1, 'sophia.friendship': 1 },
            then: [{ c: 'sophia', e: 'smile', t: "Fair. Annoying, but fair." }] },
          { t: "\"Scared?\"", req: { confidence: 52 }, add: { 'sophia.romance': 2, 'sophia.friendship': -1 },
            then: [{ c: 'sophia', e: 'smirk', t: "Terrified. Can't you tell? This is my terrified face." }, { n: "It's the closest she's come to flirting in public. A second-year in the queue visibly takes notes." }] }
        ] }
      ] }
    ] },
    { c: 'sophia', t: "One more thing. Did Marcus Wee call you this week?" },
    { choice: [
      { t: "\"He did. Breakfast at Tanglin.\"", if: "S.flags.marcus_breakfast", add: { 'sophia.trust': 2 },
        then: [{ c: 'sophia', e: 'neutral', t: "He called me too. Thursday breakfast. Same club. Same eggs, probably." }, { c: 'sophia', t: "He's not recruiting us. He's mapping us. Be careful what you say." }, { set: { sophia_marcus: true } }] },
      { t: "\"He did. I said no.\"", if: "S.flags.marcus_breakfast===false", add: { 'sophia.trust': 3 },
        then: [{ c: 'sophia', e: 'surprised', t: "You said no to Marcus Wee? Nobody says no to Marcus Wee. ...I said yes. Maybe I shouldn't have." }, { set: { sophia_marcus: true } }] },
      { t: "\"Why do you ask?\"", add: { 'sophia.trust': 1 },
        then: [{ c: 'sophia', t: "No reason. Every reason. Forget it." }] }
    ] },
    { if: "S.flags.wk_iprep", then: [
      { place: 'room' },
      { n: "Wednesday afternoon. Mock interview in the apartment, with Noah playing 'scary banker' in a borrowed blazer and his reading glasses on the end of his nose." },
      { c: 'noah', e: 'smirk', t: "Mm-hm. Mm-hm. I see. And why should Harbourline hire a person who can't make rice?" },
      { c: 'noah', t: "Okay, serious one. A café sells 300 coffees a day at S$5, six days a week. Rent is S$9,000 a month. Rough monthly revenue?" },
      { choice: [
        { t: "\"300 × 5 is 1,500 a day. Times about 26 days: S$39,000 a month. Rent is under a quarter of that.\"", add: { career: 2, confidence: 2 }, set: { prep_sharp: true },
          then: [{ c: 'noah', e: 'surprised', t: "Okay, that was fast. Annoyingly fast. You're ready. Stop practising before you get cocky." }] },
        { t: "\"About S$9,000. Same as rent?\"",
          then: [{ c: 'noah', e: 'laugh', t: "That's one week and a bit, mate. Daily first, then multiply by days. Again. Slowly." }, { n: "You do it again. And again. By the fifth café you can do it in your sleep. Which is the point." }, { add: { career: 1 } }] }
      ] }
    ] },
    { if: "S.flags.wk_home", then: [
      { place: 'bedroom' },
      { n: "Video call home. Mum's face fills the whole screen, too close, as always. Dad is a voice somewhere behind her, asking about the bathroom again." },
      { sms: 'mum', t: "(on the call) You look thin. Are you eating? Show me the fridge. Why is the fridge so empty?" },
      { if: "S.stats.money < 2800", then: [
        { n: "Then Dad leans in, serious. He's seen your face. Dads always see the face." },
        { me: "I'm fine, Papa. Singapore's just... expensive.", e: 'neutral' },
        { n: "\"I'll send something,\" he says. \"Don't argue. That's what the savings are for.\"" },
        { choice: [
          { t: "Accept. Thank him properly.", add: { money: 500, confidence: -1 }, set: { family_help: true },
            then: [{ th: "S$500. I know exactly which holiday they're not taking because of that S$500." }] },
          { t: "Refuse. You'll make it work.", add: { confidence: 3 }, set: { family_help: false },
            then: [{ n: "He grumbles. Mum is proud and worried in equal amounts, which is her default setting." }] }
        ] }
      ], else: [
        { n: "You give the full fridge tour, the bathroom tour, and a slow pan of the skyline from the window. Mum goes quiet for a moment." },
        { sms: 'mum', t: "It looks like a different life. A good one. Don't forget to call." },
        { add: { confidence: 2 } }
      ] }
    ] },
    { if: "S.flags.wk_fellow", then: [
      { place: 'library' },
      { n: "An hour on Marcus's fellowship case: size the market for cross-border payments by Vietnamese small businesses." },
      { n: "800,000 SMEs. Maybe 5% trade across borders. Average US$60,000 a year in transfers each. Pinnacle-style fee: 1%." },
      { choice: [
        { t: "\"40,000 businesses × $60,000 × 1% = US$24 million in fees a year.\"", add: { career: 3, grades: 1 }, set: { fellow_case: 'strong' },
          then: [{ th: "Twenty-four million. Big enough to be interesting. Small enough to make me wonder about Pinnacle's fifty." }] },
        { t: "\"800,000 × $60,000 × 1%: US$480 million.\"", set: { fellow_case: 'weak' },
          then: [{ th: "...That's every SME. Not the 5% that trade abroad. I'll fix it later. Probably." }] }
      ] }
    ] },
    { if: "S.flags.karaoke", go: 'karaoke' },
    { go: 'quiet_wed' }
  ],

  thu_eve: [
    { fade: "Thursday night|Lau Pa Sat · 9:15 p.m." },
    { place: 'satay' },
    { n: "Satay Street. Smoke, neon, plastic stools, and the specific relief of a day that's finally over." },
    { if: "S.flags.ch1_night==='maya'", then: [
      { c: 'maya', e: 'smile', t: "Tell me everything. No — tell me the bad bits first. Then the good bits, so we end happy." },
      { if: "S.flags.deferral_email==='strong'", then: [{ c: 'maya', e: 'laugh', t: "Also, the programme office said yes! Two weeks off in March for Riya's wedding. Your edit worked. You're officially invited. Mummy has been informed." }, { set: { wedding_invite: true } }] }
    ] },
    { if: "S.flags.ch1_night==='alex'", then: [
      { c: 'alex', e: 'smirk', t: "I've ordered forty sticks. Before you say anything: they're on the company card. My old company. They haven't cancelled it. It's their severance, in satay form." },
      { choice: [
        { t: "\"Alex. That's a terrible idea.\"", add: { 'alex.trust': 3 },
          then: [{ c: 'alex', e: 'sad', t: "...Yeah. It is. I'll pay it back. In cash. Tomorrow. You're the only person who'd have said that." }, { set: { alex_card: 'stopped' } }] },
        { t: "Eat the satay. It's technically justice.", add: { 'alex.friendship': 2 }, set: { alex_card: 'used' } }
      ] }
    ] },
    { if: "S.flags.ch1_night==='sophia'", then: [
      { c: 'sophia', e: 'neutral', t: "I'm not here. Officially I'm at the library. My mother thinks I'm at the library. My team thinks I'm at the library." },
      { c: 'sophia', e: 'smile', t: "I needed one hour where I'm not the person with the plan." },
      { if: "S.flags.stall_helped===true", then: [{ c: 'sophia', t: "Ma asked about you, by the way. 'Where is three-scoops?' That's your name now. Sorry." }] }
    ] },
    { if: "S.flags.ch1_night==='noah'", then: [
      { c: 'noah', e: 'smile', t: "I brought chilli for the satay. Don't tell the uncle. He'll take it personally." },
      { if: "S.flags.kitchen_deal", then: [{ c: 'noah', t: "Rent's due on the first. With your help — and if the cafés say yes — I can make it. That's never been true before." }] }
    ] },
    { if: "S.flags.insight_week==='yes'", then: [{ th: "And I'm fairly sure I just nailed Harbourline. Fairly. Ninety percent. Eighty." }] },
    { if: "S.flags.insight_week==='no'", then: [{ th: "And Harbourline went... badly. The 'thank you for your time' kind of badly." }, { n: "Your companion slides the last satay stick across without a word. That helps more than words." }] },
    { if: "S.flags.strand_interest==='strong'", then: [{ th: "Strand & Pike, though. Daniel liked me. And nobody's watching Strand the way everyone's watching Harbourline." }] },
    { n: "Somewhere between the fortieth stick and the second sugarcane juice, the conversation turns to the thing everyone's thinking about: tomorrow's vote." },
    { choice: [
      { t: "Admit you're scared of losing.", add: { confidence: -1 },
        then: [{ n: "It comes out more honestly than you meant. The table goes quiet, then warm. It turns out admitting it makes it smaller." }, { add: { energy: 4 } }] },
      { t: "Plan tomorrow's pitch on a napkin.", add: { career: 2 },
        then: [{ n: "Three bullet points, a doodle of Menon, and a satay stain. It's the best plan you've made all week." }] },
      { t: "Refuse to talk about it. Tonight is satay.", add: { energy: 6, confidence: 1 } }
    ] },
    { if: "!S.flags.ch2_kiss && S.flags.ch1_night!=='noah'", then: [
      { run: "var k=S.flags.ch1_night; S.flags.thu_romance = (S.rel[k] && S.rel[k].romance >= 16) ? k : null;" },
      { if: "S.flags.thu_romance", then: [
        { n: "Walking back past the old clock tower, your hands brush. Neither of you moves away." },
        { choice: [
          { t: "Kiss them under the clock tower.", add: { confidence: 2 }, run: "S.flags.ch2_kiss = S.flags.thu_romance; S.rel[S.flags.thu_romance].romance += 5;", tag: "Romance",
            then: [{ n: "The clock strikes the half hour, as if it had been waiting. When you pull apart, the city looks a little brighter than it did." }, { memory: { id: 'clock_tower', t: "Under the clock tower", d: "It struck the half hour, as if it had been waiting." } }] },
          { t: "Hold the moment. Say goodnight.", run: "S.rel[S.flags.thu_romance].trust += 3;" }
        ] }
      ] }
    ] },
    { go: 'friday' }
  ]
});
