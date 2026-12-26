/* Chapter 9 (stakes upgrade) — Part C: Saturday night on the Block 14 rooftop. Noah's farewell (c8_noah 'go') or the
   end-of-summer party. Games, optional and mutual flirting that follows the existing relationship state, and a guest who
   turns into an opportunity (Adaeze Okafor, Tidewater Ventures) or a chance to back a friend instead.
   Sets u9_bring, u9_game, u9_flirt, u9_adaeze, u9_backed, u9_noah_moment. Pays off u7_spend 'treat' and u5_duet. */
STORY.scenes(9, {
  u9_party: [
    { fade: "Saturday|Block 14 rooftop · 8:30 p.m." },
    { place: 'u9_rooftop' },
    { run: "var F=S.flags, R=S.rel; var c=null; if(!F.u9_partner){ if(['maya','alex','sophia'].indexOf(F.c7_spark)>=0) c=F.c7_spark; else { var best=0; ['maya','alex','sophia'].forEach(function(k){ var r=(R[k]&&R[k].romance)||0; if(r>=25 && r>best){ best=r; c=k; } }); } } F.u9_crush=c; F.u9_crush_mutual=!!(c && R[c] && R[c].romance>=20);" },
    { if: "S.flags.c9_noah==='go'", then: [
      { n: "Noah's farewell. Fairy lights zip-tied to the railings, a folding table groaning with food, and a banner Rosie commissioned that reads BON VOYAGE NOAH in letters that run out of space and finish on a second sheet as GE NOAH." },
      { c: 'rosie', t: "I am DJ. I have one playlist. It is called 'Rosie Classics'. Bollywood, Hokkien, one Celine Dion. No requests." }
    ], else: [
      { n: "Valentina's end-of-summer party, relocated to your rooftop because Rosie has the key and Valentina has no shame. Fairy lights, a folding table, a borrowed speaker that only plays at volume nine." },
      { c: 'rosie', t: "I am DJ tonight. Playlist is 'Rosie Classics'. Bollywood, Hokkien, one Celine Dion. No requests. Noah is staying, so tonight we celebrate nothing. Best kind of party." }
    ] },
    { c: 'valentina', t: "Welcome, welcome! House rules: no talking about offers before ten p.m., no crying before eleven, and Kenji is not allowed to present anything." },
    { c: 'kenji', t: "I have a laminated agenda. It's purely for my own use. Item four is 'mingle'. I'm on item two." },
    { if: "S.flags.u7_spend==='treat'", then: [
      { c: 'maya', e: 'laugh', t: "Put your wallet away. You fed all of us in June with your first payslip. Tonight you get fed. Those are the rules. I made the rules." },
      { add: { 'maya.friendship': 2, 'alex.friendship': 1 } }
    ] },
    { if: "S.flags.u8_surprise==='booking_cancelled'", then: [{ c: 'alex', e: 'smirk', t: "Reminder that this rooftop is still nicer than the hotel that cancelled on us in July. And it has Rosie." }] },
    { if: "S.flags.u8_surprise==='flight_change'", then: [{ c: 'alex', e: 'smirk', t: "Nobody check any flight times tonight. July traumatised us enough." }] },
    { choice: [
      { t: "Bring a satay platter from Maxwell for everyone.", cost: { money: 45 }, set: { u9_bring: 'satay' }, add: { 'alex.friendship': 2, 'noah.friendship': 1 }, tag: "S$45",
        then: [{ c: 'alex', e: 'laugh', t: "SATAY. You beautiful, financially reckless person. Peanut sauce is a beverage and I will prove it." }] },
      { t: "Cook Rosie's sambal yourself, start to finish, under her supervision.", set: { u9_bring: 'sambal' }, add: { energy: -4, 'noah.friendship': 2 }, memory: { id: 'u9_sambal', t: "Rosie's sambal, by you", d: "Start to finish, with Rosie shouting instructions in three languages." },
        then: [{ c: 'rosie', t: "Not bad. Not good. Not bad. You stir like engineer. Next time stir like grandmother." }] },
      { t: "Bring nothing but a toast. You've been writing it in your head all week.", set: { u9_bring: 'toast' }, add: { confidence: 1 },
        then: [{ th: "Free, heartfelt and slightly terrifying. My favourite kind of contribution." }] }
    ], q: "What you bring" },
    { n: "By ten, the offers rule collapses. Valentina declares the official party game." },
    { c: 'valentina', t: "Three choices, one victim. Karaoke duel against Kenji. Two truths and a lie, internship edition. Or the Sixty-Second Pitch-Off, where you pitch a start-up idea to a panel of drunk MBAs." },
    { if: "S.flags.u9_celeste_friend || S.flags.u9_thu==='celeste'", then: [{ n: "Celeste is here, invited by Valentina, who invites everyone. She's holding a plate of Rosie's curry puffs and the expression of someone who's never been to a party without a scoring system." }] },
    { choice: [
      { t: "Karaoke duel against Kenji.", set: { u9_game: 'karaoke' },
        then: [
          { if: "S.flags.u5_duet", then: [{ c: 'kenji', t: "A rematch. Since October I have practised. I have a vocal coach. She has asked me to stop calling her." }] },
          { check: { stat: ['confidence', 'energy'], dc: 45, label: 'Stage presence',
            pass: [{ n: "You pick a power ballad, commit fully, and hit a note that makes Rosie stop the playlist out of respect. Kenji bows, defeated, and asks for your breathing technique." }, { add: { confidence: 2 } }, { set: { u9_game_win: true } }],
            fail: [{ n: "Kenji sings a flawless, terrifying Teresa Teng number, complete with choreography he has clearly rehearsed. You lose by public acclamation. He does a victory lap of the water tank." }, { add: { 'noah.friendship': 1 } }] } }
        ] },
      { t: "Two truths and a lie: internship edition.", set: { u9_game: 'truths' },
        then: [
          { n: "Alex: 'I cried in a client meeting; I fixed a printer with a fork; I've never once been late.' Everyone guesses the last one instantly. The printer one was the lie. He cried AND was late." },
          { if: "S.flags.u9_celeste_friend || S.flags.u9_thu==='celeste'", then: [{ c: 'celeste', t: "Mine: I've never lost a fencing bout to someone shorter than me; I alphabetise my spices; I'm scared of geese. ...The geese is true. Please don't follow up." }] },
          { me: "I once ate a whole durian for a bet. I've cried at a bank's TV advert. I'm completely calm about Monday.", e: 'smirk' },
          { n: "Nobody believes the last one. Noah believes the durian so instantly that you're a little offended." },
          { add: { energy: 2, 'maya.friendship': 1 } }
        ] },
      { t: "The Sixty-Second Pitch-Off.", set: { u9_game: 'pitch' },
        then: [
          { n: "You climb onto a plastic stool. Valentina starts a timer. You pitch the problem you've watched all year: small businesses that can't see where their money actually goes." },
          { check: { stat: ['career', 'confidence'], dc: 48, label: 'Pitch',
            pass: [{ n: "Fifty-eight seconds, a real problem, one number, one ask. The drunk MBA panel gives you a seven, an eight and a 'please be my co-founder'. At the back, a woman in a blazer laughs loudly and writes something on a napkin." }, { set: { u9_pitch_win: true } }, { add: { confidence: 2 } }],
            fail: [{ n: "You run out of time mid-sentence, at the word 'synergy', which you swore you'd never say. The panel gives you a four and a sympathy curry puff. A woman in a blazer at the back laughs, kindly." }] } }
        ] }
    ], q: "The party game" },
    { go: 'u9_party_heart' }
  ],

  /* ---------- Flirting, following whatever is already true ---------- */
  u9_party_heart: [
    { n: "Eleven o'clock. Rosie puts on the one Celine Dion song. Everybody groans, and then everybody sings." },
    { if: "S.flags.u9_partner", then: [
      { if: "S.flags.u9_partner==='maya'", then: [{ c: 'maya', e: 'shy', t: "You owe me a dance. Wednesday's voice-note debt is collectable with interest. Also you look good tonight and I'm annoyed about it." }] },
      { if: "S.flags.u9_partner==='alex'", then: [{ c: 'alex', e: 'smile', t: "So. You, me, Celine. I've been told I dance like a stapler. Will you dance with a stapler?" }] },
      { if: "S.flags.u9_partner==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I don't dance. I want that on record. ...Ask me anyway." }] },
      { choice: [
        { t: "Slow dance, badly, in the middle of everyone.", set: { u9_flirt: 'dance' },
          run: "var k=S.flags.u9_partner; if(k && S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+3);",
          then: [{ n: "You step on each other's feet twice and don't care. Valentina films it. Rosie turns the volume up out of spite. For three minutes, Monday doesn't exist." }] },
        { t: "Steal them away behind the water tank for five quiet minutes.", set: { u9_flirt: 'tank' },
          run: "var k=S.flags.u9_partner; if(k && S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+2); S.rel[k].trust=Math.min(100,S.rel[k].trust+2); }",
          then: [{ n: "The city glitters past the railings. They lean their forehead against yours and say, very quietly, that whatever Monday says, they're proud of this week. The kiss tastes faintly of sambal. Somewhere, Celine reaches the key change." }] },
        { t: "Keep it playful: banter in public, hold hands under the table.", set: { u9_flirt: 'banter' }, add: { confidence: 1 },
          run: "var k=S.flags.u9_partner; if(k && S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+1);",
          then: [{ n: "You trade insults about each other's dancing for twenty minutes, and under the table their thumb draws small circles on your hand the whole time. Kenji asks if you two are fighting. Maya tells him to get glasses." }] }
      ], q: "Celine Dion" }
    ] },
    { if: "!S.flags.u9_partner && S.flags.u9_crush", then: [
      { if: "S.flags.u9_crush==='maya'", then: [{ c: 'maya', e: 'smile', t: "Rescue me. Kenji wants to explain bond yields during Celine. Dance with me as a humanitarian act." }] },
      { if: "S.flags.u9_crush==='alex'", then: [{ c: 'alex', e: 'smirk', t: "I need a dance partner who won't laugh at my moves. You'll laugh. That's fine. I'd like it to be you laughing." }] },
      { if: "S.flags.u9_crush==='sophia'", then: [{ c: 'sophia', e: 'neutral', t: "I'm standing here so nobody asks me to dance. You're allowed to ask me. You specifically. That's all." }] },
      { choice: [
        { t: "Dance, and let it be a little more than friendly.", set: { u9_flirt: 'crush' },
          run: "var k=S.flags.u9_crush; if(k && S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+(S.flags.u9_crush_mutual?3:1)); }",
          then: [
            { if: "S.flags.u9_crush_mutual", then: [{ n: "Halfway through, they stop pretending to dance and just stand close, swaying, eyes on yours. Neither of you says anything. Neither of you needs to yet. It's the most interesting silence of your summer." }, { set: { u9_flirt_mutual: true } }],
              else: [{ n: "They dance with you, laughing, and when you lean a little closer, they spin you out into a dramatic twirl instead. Warm, clear, kind: not like that, not tonight. You laugh too. The friendship isn't even slightly dented." }] }
          ] },
        { t: "Dance as friends. Keep it light and silly.", set: { u9_flirt: 'friends' },
          run: "var k=S.flags.u9_crush; if(k && S.rel[k]) S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2);",
          then: [{ n: "You do the most ridiculous dance in Block 14 history. They do a worse one. It's not romance. It's something you'll still be laughing about in ten years." }] },
        { t: "Smile, but sit this one out with Noah.", set: { u9_flirt: 'out' }, add: { 'noah.friendship': 1 },
          then: [{ th: "Not tonight. Monday first. Feelings can wait until I know which city I'm living in." }] }
      ], q: "A dance" }
    ] },
    { if: "!S.flags.u9_partner && !S.flags.u9_crush", then: [
      { n: "You notice Noah has spent most of the night standing next to Valentina, laughing at things that are not that funny. Interesting. Very interesting." },
      { choice: [
        { t: "Toast to single life with anyone who'll clink: \"To nobody to text back!\"", set: { u9_flirt: 'single' }, add: { confidence: 2 },
          then: [{ n: "Eleven people clink. Two of them are in relationships and clink anyway, with feeling. Valentina declares you the patron saint of the rooftop." }] },
        { t: "Dance like nobody is grading you. For once, nobody is.", set: { u9_flirt: 'dance_solo' }, add: { energy: 2, confidence: 1 },
          then: [{ n: "Arms everywhere, zero technique, total commitment. Someone you've never met dances with you for a whole song, says 'that was great', and vanishes. A perfect stranger, perfectly timed." }] },
        { t: "Corner Noah: \"So. You and Valentina?\"", set: { u9_flirt: 'noah_val' }, add: { 'noah.trust': 2 },
          then: [{ c: 'noah', e: 'surprised', t: "What? No. What? We're friends. Who share. A lot of. Okay, stop looking at me like that. Drink your drink." }] }
      ], q: "Celine Dion" }
    ] },
    { go: 'u9_party_guest' }
  ],

  /* ---------- The guest: a new opportunity, or a friend's ---------- */
  u9_party_guest: [
    { n: "Near midnight, the woman in the blazer finds you by the cooler. She has a box of Rosie's chilli jars under one arm, a big laugh and the handshake of someone who has fired people kindly." },
    { c: 'adaeze', t: "Adaeze Okafor, Tidewater Ventures. I came for Rosie's chilli; I buy forty jars a month for my team. I stayed for the entertainment." },
    { run: "var F=S.flags; F.u9_adaeze = !!(F.u9_pitch_win || F.u5_founder_intro || F.vc_contact || F.sprint_win);" },
    { if: "S.flags.u9_pitch_win", then: [{ c: 'adaeze', t: "Your pitch. Fifty-eight seconds, a real problem and an ask. Do you know how rare that is? I've sat through ninety-minute pitches with less." }] },
    { if: "S.flags.u5_founder_intro && !S.flags.u9_pitch_win", then: [{ c: 'adaeze', t: "Wait. You're the Case Cup one. A founder I backed told me about you last year. Said you asked the only question that mattered." }] },
    { if: "S.flags.u9_job==='hawkr'", then: [{ c: 'adaeze', t: "And yes, I'm also the person deciding about Hawkr versus Tapau. Relax. I don't decide anything at parties. I just notice things." }] },
    { if: "S.flags.c8_truth==='alex' || S.flags.u9_job==='hawkr'", then: [{ n: "Across the roof, Alex is watching the two of you with an expression you've only seen on him once before: in July, when he told you exactly how many weeks of money Hawkr had left." }] },
    { choice: [
      { t: "Ask if you can bring her a real idea next week.", if: "S.flags.u9_adaeze", set: { u9_adaeze_meet: true }, add: { career: 1 },
        then: [{ c: 'adaeze', t: "Tuesday, ten a.m. Bring the problem, not the product. Who has it, how often, and what they do today instead. If you say 'disrupt' I leave." }] },
      { t: "Introduce her to Alex. If anyone deserves her attention tonight, it's Hawkr.", set: { u9_backed: 'alex' }, add: { 'alex.trust': 3, 'alex.friendship': 2 },
        then: [
          { n: "You walk her over. Alex goes pale, then pink, then talks for nine minutes straight about unit economics without a single joke. Adaeze hands him her card." },
          { c: 'alex', e: 'shy', t: "(later, quietly) You could've kept her for yourself. I know you could've. Thank you. I mean it. No bit." }
        ] },
      { t: "Introduce her to Noah and Rosie properly. The chilli deserves a real investor.", set: { u9_backed: 'noah' }, add: { 'noah.trust': 3, 'noah.friendship': 2 },
        then: [
          { c: 'rosie', t: "You are investor? Hm. You buy forty jars. I give you forty-one. Now we are friends. Now we talk business." },
          { n: "Noah, who has been composed all night, has to go and stand by the water tank for a minute." }
        ] },
      { t: "Ask her for brutally honest career advice about Monday.", set: { u9_backed: 'self' }, add: { confidence: 1 },
        then: [
          { c: 'adaeze', t: "Brutal? Fine. Never pick a job because it's the only door you can see. And never sign anything because someone gave you a deadline designed to stop you thinking. Deadlines are a tactic, not a law of physics." },
          { if: "S.flags.u9_nl==='signed'", then: [{ th: "I signed Northlight yesterday. Because of a deadline. Wonderful. Great. Love that for me." }] },
          { if: "S.flags.u9_nl==='expired' || S.flags.u9_nl==='extended'", then: [{ th: "I let that deadline stretch, or expire. Hearing her say it is either reassuring or terrifying. I'll know on Monday." }] }
        ] }
    ], q: "Adaeze" },
    { go: 'u9_party_noah' }
  ],

  u9_party_noah: [
    { if: "S.flags.c9_noah==='go'", then: [
      { n: "At midnight Valentina taps a bottle with a chopstick. Noah stands on the plastic stool, which creaks, which gets the biggest laugh of the night." },
      { c: 'noah', e: 'sad', t: "Okay. I'm going to say three things. One: Rosie, you're the reason I can cook. Two: everyone else, you're the reason I can't leave without crying. Three..." },
      { c: 'noah', e: 'shy', t: "Three is for my roommate. Who answered the door on the first night with a face like a lost suitcase, and turned out to be the best thing about this city. That's it. That's the speech. Somebody play Celine again." }
    ], else: [
      { n: "At midnight Noah climbs onto the plastic stool, which creaks, which gets the biggest laugh of the night." },
      { c: 'noah', e: 'smile', t: "I'm not leaving, so this isn't a farewell speech. It's a 'one more year' speech. To one more year of burnt toast, Rosie's opinions, and my roommate, who is going to be fine on Monday. Whatever Monday says." }
    ] },
    { choice: [
      { t: "Give the toast you came with. Short, true, and slightly embarrassing.", if: "S.flags.u9_bring==='toast'", set: { u9_noah_moment: 'toast' }, add: { 'noah.friendship': 4, confidence: 1 },
        then: [{ me: "To Noah, who taught me that you can build a home out of a rented flat, a jar of chilli and somebody who knocks before he barges in. Mostly knocks.", e: 'smile' }, { n: "Noah laughs so hard he has to sit down on the stool, which finally gives up. Rosie declares it the best toast since her own wedding." }] },
      { t: "Climb up next to him and hug him in front of everyone.", set: { u9_noah_moment: 'hug' }, add: { 'noah.friendship': 3, 'noah.trust': 2 },
        then: [{ n: "The stool holds both of you for exactly four seconds. You land in a heap. Nobody helps. Everyone films. It is, Valentina announces, 'content'." }] },
      { t: "Raise your cup and shout the first thing that comes to mind.", set: { u9_noah_moment: 'shout' }, add: { 'noah.friendship': 2, energy: 1 },
        then: [{ me: "TO NOAH! AND TO NEVER SPEAKING ABOUT THE KAYA TOAST INCIDENT!", e: 'laugh' }, { n: "Forty people who don't know about the kaya toast incident cheer anyway. Noah points at you: you're dead to me. He's crying." }] }
    ], q: "Noah's moment" },
    { memory: { id: 'u9_rooftop_party', t: "The rooftop, one Celine Dion song", d: "Fairy lights, a creaking stool, and everyone you love on one roof." } },
    { n: "At 2 a.m. the roof empties. Rosie stacks the chairs, refuses help, accepts help, and supervises the help. Monday is thirty hours away." },
    { go: 'u9_sunday' }
  ],

  /* ---------- Sunday: the wait ---------- */
  u9_sunday: [
    { fade: "Sunday|The longest day" },
    { place: 'corridor' },
    { n: "Sunday. Results tomorrow at nine. Rosie is in the corridor watering plants that are already drowning, which means she wants to talk, or wants labour." },
    { c: 'rosie', t: "You look thin. Results tomorrow, ah? Everybody on this floor looks thin before results. I have catering order for eighty. Very good distraction. I pay." },
    { choice: [
      { t: "Spend the day at Rosie's Kitchen packing eighty boxes of nasi lemak.", add: { energy: -5, money: 80, 'noah.friendship': 2 }, set: { u9_sunday: 'kitchen' }, tag: "+S$80",
        then: [{ n: "Eighty boxes, Rosie shouting in three languages, Noah carrying trays like it's a sport. You don't think about tomorrow for six whole hours. Rosie pays you in cash and leftovers, and refuses to discuss either." }] },
      { t: "Spend it with your partner, phones in a drawer.", if: "S.flags.u9_partner", add: { energy: 5 }, set: { u9_sunday: 'partner' },
        run: "var k=S.flags.u9_partner; if(k && S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+2); S.rel[k].trust=Math.min(100,S.rel[k].trust+1); }",
        then: [{ n: "East Coast, a rented bicycle built for two, which neither of you can steer. You fall off once, laughing. For a whole afternoon the future is just the next lamp post." }] },
      { t: "Go to Toa Payoh and help the Tans at the stall, for nothing.", add: { energy: -3, 'sophia.friendship': 2 }, set: { u9_sunday: 'tans' },
        then: [{ c: 'mrstan', t: "You come to wash plates? Before your big result? Aiyoh. Okay. Wash properly. ...Then eat. Then go home and sleep. Mother's orders. I'm not your mother. Mother's orders anyway." }] },
      { t: "Do absolutely nothing. Sleep, read, eat leftovers.", add: { energy: 12 }, set: { u9_sunday: 'rest' },
        then: [{ n: "You sleep until eleven, read forty pages of a novel, eat Rosie's leftovers cold, and nap again. It is the most productive unproductive day of your life." }] }
    ], q: "Sunday" },
    { go: 'u9_results' }
  ]
});
