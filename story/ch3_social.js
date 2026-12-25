/* Chapter 3 — Part C: Tuesday game night (the triangle), Wednesday night (chilli launch or a spontaneous
   midnight beach run), Thursday night (the Tans' dinner, Valentina's club night, or a quiet one). */
STORY.scenes(3, {
  c3_gamenight: [
    { fade: "Tuesday night|Maya's flat · 9:00 p.m." },
    { place: 'gamenight' },
    { n: "Maya's flat is fairy lights, eleven people, four bottles of wine, a codeword party game and a bowl of chips that Valentina has declared 'the prize'." },
    { if: "!S.flags.r_maya", then: [{ c: 'maya', e: 'neutral', t: "Oh, you came. I thought maybe your phone was broken. Since Saturday." }, { add: { 'maya.friendship': -2 } }] },
    { c: 'maya', e: 'laugh', t: "Teams are random. I drew them from a bowl. The bowl has spoken. Team Red: Alex, Sophia, Kenji, Lena. Team Blue: everyone else." },
    { n: "Alex and Sophia look at each other across the coffee table. The room temperature drops by four degrees." },
    { c: 'valentina', t: "Ooooh. Drama. I love a random bowl." },
    { n: "Round one. Alex's clues are all food. 'Laksa, two.' 'Durian, three.' Kenji gets every single one. Sophia gets none." },
    { c: 'sophia', e: 'angry', t: "\"Durian\" is not a clue for \"betrayal\", Alex." },
    { c: 'alex', e: 'smirk', t: "It's spiky on the outside and everyone pretends to like it. It's a perfect clue." },
    { choice: [
      { t: "Defuse it with a joke.", add: { 'maya.friendship': 2 },
        then: [{ check: { stat: 'confidence', dc: 54, label: 'Confidence',
          pass: [{ me: "Team Blue would like to formally request that Alex only gives clues from now on in fruit.", e: 'smirk' }, { n: "Everyone laughs, even Sophia, against her will. The temperature comes back up two degrees." }, { inc: 'gn_calm' }],
          fail: [{ n: "Your joke lands in a silence so complete you can hear the fridge. Valentina pats your hand. 'Brave.'" }] } }] },
      { t: "Back Sophia: \"That clue was genuinely terrible.\"", add: { 'sophia.friendship': 2, 'alex.friendship': -1 } },
      { t: "Back Alex: \"Honestly, it's kind of a perfect clue.\"", add: { 'alex.friendship': 2, 'sophia.friendship': -1 } }
    ] },
    { n: "Round two. More wine. Kenji is on a winning streak and has started narrating his own victories in the third person." },
    { n: "Then Sophia gives the clue 'Bangalore, two' and Alex goes completely still." },
    { c: 'alex', e: 'neutral', t: "You never take anything seriously, apparently. But you'll put that on a coffee table in front of eleven people." },
    { c: 'sophia', e: 'angry', t: "And you never let anything just be what it is. It was a week. It was two years ago. Let it be a week." },
    { n: "Nobody is playing the game any more. Lena quietly collects the cards." },
    { choice: [
      { t: "\"New game. Karaoke. Now.\"", add: { 'maya.friendship': 3 },
        then: [
          { if: "S.flags.karaoke_ban", then: [{ c: 'maya', e: 'laugh', t: "We're banned from Room 7! But — my flat isn't Room 7. Valentina, speaker." }, { n: "Valentina produces the speaker Jun Hao confiscated on Saturday. Nobody asks how." }], else: [{ n: "Valentina has the speaker going in eleven seconds. Kenji takes the first song. Nobody has the heart to stop him." }] },
          { inc: 'gn_calm' }
        ] },
      { t: "Get Alex and Sophia out to the balcony to talk it out.", req: { confidence: 56 }, inc: ['gn_calm', 'gn_calm'], tag: "Bold",
        then: [{ n: "You physically steer them both out through the sliding door and close it. Through the glass, you watch two adults argue, then stop, then — slowly — laugh at something." }, { set: { balcony_fixer: true } }] },
      { t: "Stay out of it. Refill your wine.", add: { energy: 2 } }
    ] },
    { if: "(S.flags.c3_love==='alex' || S.flags.c3_love==='sophia') && !S.flags.balcony_fixer", then: [
      { n: "At midnight, the party thins. Two people step out onto the balcony at different moments. You only have time to follow one." },
      { choice: [
        { t: "Follow Alex.", go: 'gn_alex' },
        { t: "Follow Sophia.", go: 'gn_sophia' },
        { t: "Stay inside with Maya and help clean up.", add: { 'maya.friendship': 3, 'maya.trust': 2 }, go: 'gn_end' }
      ] }
    ] },
    { go: 'gn_end' }
  ],

  gn_alex: [
    { place: 'rooftop' },
    { n: "The balcony: twelfth floor, warm wind, the city spread out below like spilled jewellery. Alex is leaning on the railing with a beer he isn't drinking." },
    { c: 'alex', e: 'sad', t: "She's right, you know. I make everything a joke. It's easier than admitting when something matters." },
    { if: "S.flags.c3_love==='alex'", then: [{ c: 'alex', e: 'shy', t: "So. Something matters. And it's not in Bangalore. It's standing on this balcony looking at me like I owe it an explanation." }] },
    { choice: [
      { t: "\"Then don't make this a joke.\"", req: { 'alex.romance': 14 }, add: { 'alex.romance': 4, 'alex.trust': 3 }, set: { balcony: 'alex_close' }, tag: "Romance",
        then: [{ n: "He puts the beer down. Neither of you says anything for a while. His hand finds yours on the railing and stays there." }] },
      { t: "\"Do you still love her?\"", add: { 'alex.trust': 4 }, set: { balcony: 'alex_honest' },
        then: [{ c: 'alex', e: 'neutral', t: "I loved who I was with her for a week. That's not the same thing. I'm only just working out the difference." }] }
    ] },
    { set: { triangle_state: 'simmering' } },
    { go: 'gn_end' }
  ],

  gn_sophia: [
    { place: 'rooftop' },
    { n: "Sophia is on the balcony with her shoes off and her arms folded, glaring at Marina Bay like it started the argument." },
    { c: 'sophia', e: 'sad', t: "I've never said 'Bangalore' out loud before. I said it in a party game. That's very me. Plan everything, then explode at a coffee table." },
    { if: "S.flags.c3_love==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "And I'm angry at him for still making me feel something, and angry at myself, because the person I actually wanted to talk to tonight was you." }] },
    { choice: [
      { t: "Stand close. Let her lean on you.", req: { 'sophia.romance': 12 }, add: { 'sophia.romance': 4, 'sophia.trust': 3 }, set: { balcony: 'sophia_close' }, tag: "Romance",
        then: [{ n: "After a moment she leans her head on your shoulder, just slightly, as if testing whether it's allowed. It is." }] },
      { t: "\"You're allowed to not have a plan for this.\"", add: { 'sophia.trust': 5 }, set: { balcony: 'sophia_honest' },
        then: [{ c: 'sophia', e: 'neutral', t: "...That's a terrifying sentence. Say it again in a week. I might believe it." }] }
    ] },
    { set: { triangle_state: 'simmering' } },
    { go: 'gn_end' }
  ],

  gn_end: [
    { place: 'gamenight' },
    { run: "var c=S.flags.gn_calm||0; if(!S.flags.triangle_state) S.flags.triangle_state = c>=2?'calm':c>=1?'simmering':'open';" },
    { if: "S.flags.triangle_state==='open'", then: [{ n: "Alex leaves without saying goodbye. Sophia leaves ten minutes later, also without saying goodbye. Maya stands in the middle of her flat holding the chip bowl like a trophy from a war." }, { c: 'maya', e: 'sad', t: "Best game night ever. Truly. Never again." }] },
    { if: "S.flags.triangle_state==='calm'", then: [{ c: 'maya', e: 'smile', t: "You saved my party. I'm naming the chip bowl after you." }, { add: { 'maya.trust': 3 } }] },
    { if: "S.flags.maya_junhao==='pushed' || S.flags.maya_junhao==='teased'", then: [{ n: "On your way out you notice Jun Hao still there, drying glasses in the kitchen while Maya talks at him about drumming technique. He looks happier than you've ever seen him." }] },
    { go: 'wed_am' }
  ],

  c3_wednight: [
    { fade: "Wednesday night|After the superday" },
    { if: "S.flags.kitchen_deal", go: 'wn_kitchen' },
    { go: 'wn_beach' }
  ],

  wn_kitchen: [
    { place: 'kitchen' },
    { n: "Rosie's Kitchen, 7 p.m. Launch day: two hundred jars with real labels — Noah finally has a logo, a cartoon ark with a chilli for a mast — lined up on the counter like soldiers." },
    { c: 'rosie', t: "Too many jars. Too few customers. Same like my husband's first day. Don't worry." },
    { n: "The owner of a café chain arrives to collect, a sharp woman named Mei who sniffs a jar like a sommelier." },
    { n: "'S$9 a jar, wholesale. Two hundred a month,' she says. 'Take it or leave it.'" },
    { if: "S.flags.chilli_breakeven", then: [{ th: "Ong's class: S$9.10 per jar gets him a S$4.90 margin. 184 jars to cover rent. Two hundred is just enough." }] },
    { choice: [
      { t: "Negotiate for Noah: S$10, and an exclusive in her cafés.", add: { career: 2 },
        then: [{ check: { stat: 'career', dc: 34, label: 'Career',
          pass: [{ n: "Mei narrows her eyes. Then laughs. 'S$9.80, exclusive in my eight cafés, three hundred jars a month.' Noah has to hold the counter." }, { set: { chilli_order: 'won', chilli_income: 3 } }, { add: { 'noah.trust': 4 } }],
          fail: [{ n: "'S$9. Final.' She's not moving. But she still takes two hundred." }, { set: { chilli_order: 'won', chilli_income: 2 } }] } }] },
      { t: "Let Noah do the talking. It's his business.", add: { 'noah.trust': 3 }, set: { chilli_order: 'won', chilli_income: 2 },
        then: [{ c: 'noah', e: 'smile', t: "S$9, two hundred jars, and you put my logo on your menu board. Deal?" }, { n: "Mei agrees. Noah shakes her hand with both of his, like a man meeting the Pope." }] }
    ] },
    { if: "S.flags.noah_invest===500", then: [{ c: 'noah', e: 'laugh', t: "Investor dividend!" }, { n: "He hands you an envelope. S$60 and a note: 'For my first shareholder. Please don't sell.'" }, { add: { money: 60 } }] },
    { if: "S.flags.side_income==='invest'", then: [{ th: "And the index fund's up S$38. I'm basically a hedge fund now. A very small, very nervous hedge fund." }] },
    { n: "At ten, Rosie produces a bottle of something homemade and dangerous. Everyone toasts the photo above the stove." },
    { memory: { id: 'launch', t: "Launch night at Rosie's Kitchen", d: "Two hundred jars. A toast to the photo above the stove." } },
    { go: 'c3_offers' }
  ],

  wn_beach: [
    { place: 'room' },
    { n: "9 p.m. You're horizontal on the sofa when the group chat explodes." },
    { sms: 'valentina', t: "SPONTANEOUS ADVENTURE. Sentosa. Midnight. Beach. Bring nothing. Bring everyone. 🌙🏖️" },
    { if: "!S.flags.kitchen_deal", then: [{ sms: 'noah', t: "(also: no kitchen, no launch. Geylang shared kitchen fell through. I'm coming to the beach to be sad near the sea.)" }, { set: { chilli_order: 'lost' } }] },
    { choice: [
      { t: "Go. Life is short and the MRT runs till midnight.", cost: { money: 30 }, add: { energy: -6, confidence: 2 },
        then: [
          { place: 'bay' },
          { n: "Siloso Beach at 12:30 a.m.: black water, warm sand, the lights of a hundred cargo ships waiting offshore like a floating city." },
          { n: "Valentina runs into the sea fully dressed. Kenji follows, then remembers his phone, then decides it's too late to care. Jun Hao builds a technically perfect sandcastle in silence." },
          { if: "S.flags.c3_love", then: [{ n: "Later, someone sits next to you at the edge of the water. Close enough that your shoulders touch. Neither of you moves away." }, { run: "var k=S.flags.c3_love; if(S.rel[k]) S.rel[k].romance += 2;" }] },
          { if: "!S.flags.kitchen_deal", then: [{ c: 'noah', e: 'sad', t: "I'll find another kitchen. Or I'll go back to engineering. Either way I'll be fine. I'm always fine. It's my worst quality." }, { add: { 'noah.trust': 2 } }] },
          { memory: { id: 'sentosa', t: "Siloso at 12:30 a.m.", d: "A hundred cargo ships waiting offshore like a floating city." } }
        ] },
      { t: "Stay in and prep for tomorrow.", add: { energy: 8, grades: 1 } }
    ] },
    { go: 'c3_offers' }
  ],

  c3_thunight: [
    { fade: "Thursday night|Three invitations" },
    { place: 'room' },
    { n: "Three invitations for Thursday night, and only one of you." },
    { choice: [
      { t: "Dinner at the Tans' flat in Toa Payoh.", if: "S.flags.stall_helped || S.rel.sophia.trust >= 18 || S.flags.alex_team==='merged'", go: 'tn_tans', tag: "Sophia" },
      { t: "Valentina's club night at Clarke Quay.", go: 'tn_club' },
      { t: "A quiet night: call home and look at your bank balance.", go: 'tn_quiet' }
    ] }
  ],

  tn_tans: [
    { place: 'flat' },
    { n: "A three-room HDB flat on the ninth floor. Plastic flowers, a shrine with oranges, a television showing a Hokkien drama on mute. Mrs. Tan has cooked for twelve. There are four of you." },
    { c: 'mrstan', t: "Sit, sit. Eat. Chopsticks okay or you want fork? ...Hmm. Chopsticks okay. Good." },
    { c: 'mrstan', t: "So. What your parents do? You got job offer already or not? How much they pay?" },
    { c: 'sophia', e: 'angry', t: "Ma." },
    { choice: [
      { t: "Answer every question honestly, including the salary.", add: { 'sophia.trust': 3 },
        then: [{ c: 'mrstan', t: "Hmm. Okay. Not bad. Sophia, you hear? Not bad." }, { n: "Sophia puts her face in her hands. Her ears are bright red. She is, unmistakably, delighted." }] },
      { t: "Compliment the food so much it changes the subject.", add: { 'sophia.friendship': 3 },
        then: [{ c: 'mrstan', t: "This one smart. Take more chicken." }] }
    ] },
    { n: "Mr. Tan says nothing all evening. He eats slowly, carefully, his back very straight in a way that looks like it hurts." },
    { n: "As you're putting on your shoes at the door, he touches your arm. Sophia is in the kitchen." },
    { c: 'mrtan', t: "She works too hard because of us. Tell her to stop." },
    { n: "That's all. One sentence. Then he goes back to the television." },
    { set: { tans_dinner: true, mr_tan_words: true } },
    { if: "S.flags.c3_love==='sophia'", then: [
      { n: "Sophia walks you to the lift. The corridor smells of incense and someone else's curry. She presses the button, then presses it again." },
      { c: 'sophia', e: 'shy', t: "My mother likes you. That's a disaster. Now I have to keep you." },
      { run: "S.rel.sophia.romance += 3;" }
    ] },
    { memory: { id: 'mr_tan', t: "One sentence from Mr. Tan", d: "\"She works too hard because of us. Tell her to stop.\"" } },
    { go: 'pitch_comp' }
  ],

  tn_club: [
    { place: 'nightclub' },
    { n: "Clarke Quay, 11 p.m. A club with a queue, a dress code nobody follows, and Valentina on first-name terms with every bouncer in Singapore." },
    { c: 'valentina', t: "Tonight we celebrate! Career week is almost over and nobody has died. Kenji almost died. But he didn't." },
    { n: "Inside: bass you feel in your teeth, lasers, a crowd of bankers, students, tourists and one very committed uncle in a Hawaiian shirt. Drinks are S$22. You buy one and briefly reconsider capitalism." },
    { add: { money: -22 } },
    { choice: [
      { t: "Dance like nobody from your cohort is watching. (They are.)", add: { confidence: 3, energy: -6 },
        then: [{ n: "You and Valentina start a dance circle. The uncle in the Hawaiian shirt joins. He is incredible. By 1 a.m. he has a fan club and so, somehow, do you." }] },
      { t: "Find a quieter corner with someone you like.", if: "S.flags.c3_love", add: { energy: -3 },
        then: [
          { n: "Upstairs, the music softens. A balcony over the river. You talk about nothing for an hour, and it's the best hour of the week." },
          { run: "var k=S.flags.c3_love; if(S.rel[k]) S.rel[k].romance += 3;" }
        ] },
      { t: "Network at the bar. Bankers love a 1 a.m. conversation.", add: { career: 2, energy: -4 }, inc: 'f_ib',
        then: [{ n: "A Crane Whitfield associate, three drinks in, tells you exactly which questions Victor asks at superdays. You make a note on your phone. It's mostly typos, but it's useful." }] }
    ] },
    { if: "S.flags.c3_love && S.flags.c3_love!=='maya' && S.rel.maya.romance >= 10", then: [
      { n: "At 1:30 you see Maya across the dance floor. She sees who you're with. Her smile stays on, but it changes shape." },
      { set: { maya_jealous: true } }, { add: { 'maya.friendship': -2 } }
    ] },
    { if: "S.flags.c3_love==='maya' && S.flags.maya_junhao==='pushed'", then: [
      { n: "Jun Hao asks Maya to dance. She looks at you before she answers. It's a small look. It contains a whole question." },
      { choice: [
        { t: "Nod. Let her dance.", add: { 'maya.trust': 3 } },
        { t: "Cut in, smiling.", add: { 'maya.romance': 3 }, then: [{ c: 'maya', e: 'laugh', t: "Jealous? ...Good." }] }
      ] }
    ] },
    { n: "3 a.m. Prata. Obviously. Seven of you at a steel table, ears ringing, the best kind of tired." },
    { go: 'pitch_comp' }
  ],

  tn_quiet: [
    { place: 'bedroom' },
    { n: "You make tea. You call home. Mum shows you the dog, who doesn't recognise you on screen and barks at your face for two minutes." },
    { add: { energy: 8, confidence: 2 } },
    { n: "Then you open your banking app and actually look at it." },
    { run: "S.flags.bal_check = S.stats.money;" },
    { if: "S.stats.money >= 5000", then: [{ th: "More than I expected. Bonuses, tutoring, not buying S$22 cocktails. Future me is grateful." }] },
    { if: "S.stats.money < 5000 && S.stats.money >= 2000", then: [{ th: "Rent, food, two months. Then the internship money starts, if it starts. Okay. Breathe." }] },
    { if: "S.stats.money < 2000", then: [{ th: "Less than two thousand. That's... one month of rent. I need to fix this before Chapter 'panic'." }] },
    { choice: [
      { t: "Put S$500 into the index fund.", if: "S.stats.money >= 2500", cost: { money: 500 }, set: { invested_more: true }, add: { confidence: 1 } },
      { t: "Sign up for two more tutoring students.", add: { money: 160, energy: -4 }, set: { tutor_regular: true } },
      { t: "Do nothing tonight. Sleep.", add: { energy: 4 } }
    ] },
    { go: 'pitch_comp' }
  ]
});
