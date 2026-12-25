/* Chapter 2 — Part C: Valentina's karaoke birthday (or a quiet Wednesday), and Thursday:
   Menon's office hours, the interviews (Harbourline / Grace coffee / Strand & Pike / the recovery path). */
STORY.scenes(2, {
  karaoke: [
    { fade: "Wednesday night|Bugis · KTV Room 7 · 9:00 p.m." },
    { place: 'karaoke' },
    { n: "Room 7 is a neon cave: two microphones, a tambourine with a history, a screen showing a 2004 music video of a man crying on a beach, and twelve MBAs who have decided to forget they are MBAs." },
    { c: 'valentina', t: "WELCOME TO MY BIRTHDAY. Rules: everyone sings. Nobody judges. If you leave before 1 a.m., I put your photo on the group chat with a sad filter." },
    { n: "Maya is already on the tambourine. Alex is already scrolling the song list with the focus of a surgeon. Kenji has brought a portable speaker 'for acoustic accuracy'. Jun Hao is sitting bolt upright like this is a briefing." },
    { if: "S.flags.ch1_night==='sophia' || S.flags.notebook==='returned'", then: [{ n: "And — to the visible shock of everyone — Sophia, in jeans, holding a drink, looking like she's been dared." }, { set: { sophia_at_ktv: true } }], else: [{ n: "Sophia isn't here. Someone says she's 'working on the deck'. Someone else says that's what she always says." }] },
    { if: "S.flags.ch1_night==='noah' || S.flags.kitchen_deal", then: [{ n: "Noah has crashed, as second-years do, carrying a bag of chilli jars as 'birthday party favours'." }] },
    { if: "S.flags.forwarded_spreadsheet && S.flags.sophia_at_ktv", then: [
      { n: "Halfway through the first hour, Maya grabs the mic and announces, sweetly: 'This one's for anyone who thinks they know what I'll say yes to.' Then she sings it directly at Sophia." },
      { c: 'sophia', e: 'angry', t: "...You saw the spreadsheet." },
      { n: "Sophia looks at Maya. Then, slowly, at you. She does the maths. She's very good at maths." },
      { set: { sophia_knows_leak: true } }, { add: { 'sophia.trust': -6, 'sophia.friendship': -3 } },
      { th: "That's going to cost me." }
    ] },
    { c: 'valentina', t: "Okay. The big duet. The birthday duet. Who's singing with whom?" },
    { choice: [
      { t: "Sing with Valentina. It's her birthday.", add: { 'maya.friendship': 1 },
        then: [
          { n: "She picks a Latin pop anthem you half-know. You commit to the half you know and dance through the rest." },
          { check: { stat: 'confidence', dc: 52, label: 'Confidence',
            pass: [{ n: "By the second chorus the whole room is on their feet. Valentina is screaming. Jun Hao is clapping on the beat with military precision." }, { c: 'valentina', t: "YOU. You are on my team. I mean, I am on YOUR team. You know what I mean. Happy birthday to me!" }, { add: { confidence: 3 } }],
            fail: [{ n: "You forget the words in the second verse and improvise something about a chicken. Valentina laughs so hard she falls off the sofa." }, { c: 'valentina', t: "Terrible! Perfect! Nobody has ever sung about a chicken at my birthday. You're on my team. Our team. Ugh, you know." }] } },
          { if: "S.flags.team_val==='pending' || !S.flags.team_val", then: [{ set: { team_val: 'you' } }] }
        ] },
      { t: "Duet with Alex. The rooftop duo rides again.", add: { 'alex.friendship': 3, 'alex.romance': 2 },
        then: [
          { if: "S.flags.viral_duet", then: [
            { n: "The room starts chanting before the song even loads. 'ROOF-TOP! ROOF-TOP!' Alex bows like a man accepting an award he's always believed he deserved." }
          ] },
          { n: "He picks a power ballad and sings it at you. Fully at you. With hand gestures. Every line about longing lands a bit too accurately." },
          { c: 'alex', e: 'flirty', t: "That one wasn't for the room, by the way." },
          { if: "S.flags.team_val==='pending'", then: [{ n: "Meanwhile, Valentina sings her birthday duet with Kenji, who turns out to have a terrifyingly good falsetto. She's charmed. And Kenji, it appears, is on Sophia's list." }, { set: { team_val: 'sophia' } }] }
        ] },
      { t: "Bollywood medley with Maya.", add: { 'maya.friendship': 4, 'maya.romance': 2 },
        then: [
          { n: "Maya picks a medley. Seven songs, twelve minutes, full choreography that she somehow expects you to know. You don't. It doesn't matter. She's incredible — her voice cracks the room open." },
          { c: 'maya', e: 'laugh', t: "That's the stranger's wedding voice. Now you've heard it. Now you can never leave." },
          { if: "S.flags.team_val==='pending'", then: [{ set: { team_val: 'sophia' } }, { n: "Valentina ends up singing her birthday duet with Jun Hao. It's horrifying and beautiful. And Jun Hao is on Sophia's list." }] }
        ] },
      { t: "Get Sophia to sing. Somehow.", req: { flag: 'sophia_at_ktv', why: 'Needs: Sophia at the party' }, add: { 'sophia.friendship': 4, 'sophia.romance': 2 }, tag: "Sophia",
        then: [
          { c: 'sophia', e: 'angry', t: "Absolutely not. I don't sing. I've never sung. I will never—" },
          { n: "Four minutes later, Sophia is standing on the sofa destroying a 90s ballad with the conviction of someone who has been holding it in for thirty years." },
          { if: "S.flags.notebook_confessed", then: [{ c: 'sophia', e: 'smile', t: "(into the mic) This one's for people who tell the truth even when it's inconvenient." }, { add: { 'sophia.trust': 3 } }] },
          { n: "The room loses its mind. Alex just stares at her, very still, like he's remembering something." },
          { memory: { id: 'sophia_sings', t: "Sophia on the sofa", d: "She swore she'd never sing. She sang." } },
          { if: "S.flags.team_val==='pending'", then: [{ set: { team_val: 'sophia' } }] }
        ] }
    ], q: "The birthday duet" },
    { n: "Midnight. The cake arrives, shaped like a microphone. Then the bill arrives, shaped like a disaster: S$480." },
    { n: "Valentina taps her card. Declined. Taps again. Declined. The room goes quiet in that awful adult way." },
    { c: 'valentina', e: 'shy', t: "...My bank thinks I'm in Colombia. Which, emotionally, I always am." },
    { if: "S.flags.alex_money_seen", then: [{ n: "Alex reaches for his wallet with a confidence his bank balance cannot support. You saw that balance on Sunday." }] },
    { choice: [
      { t: "\"Split it. Forty each.\" Start the collection.", cost: { money: 40 }, add: { confidence: 1 },
        then: [{ n: "Twelve people, twelve phones, a flurry of transfers. Done in three minutes. Valentina hugs everyone individually, which takes longer than the split did." }] },
      { t: "Cover it. It's her birthday.", cost: { money: 480 }, add: { 'maya.friendship': 2, 'alex.trust': 2 }, set: { covered_ktv: true },
        then: [
          { c: 'valentina', e: 'surprised', t: "No. NO. You can't — okay, you did. I will pay you back. I swear on my grandmother. She is very scary. The swear counts." },
          { th: "S$480. That's six tutoring sessions. Worth it? Ask me at the end of the month." },
          { if: "S.flags.team_val!=='you'", then: [{ c: 'valentina', t: "Also, whatever team you're on — I'm switching. Loyalty is a birthday gift too." }, { set: { team_val: 'you' } }] }
        ] },
      { t: "Quietly stop Alex, and cover his share and yours.", req: { flag: 'alex_money_seen', why: "Needs: noticing Alex's money trouble" }, cost: { money: 80 }, add: { 'alex.trust': 5 }, tag: "Read the room",
        then: [{ n: "You put your hand over his wallet before it opens and tap your card twice. Nobody notices. Alex notices." }, { c: 'alex', e: 'shy', t: "(quietly) You didn't have to do that." }, { me: "I know.", e: 'smile' }] }
    ] },
    { n: "At 12:40, it happens. Kenji and Alex both reach for the mic for the same song. Neither lets go. A tug-of-war becomes a mic-off becomes a full-volume battle of two men singing the same ballad at each other from opposite ends of the room." },
    { n: "There's a hammering on the door. The room next door is complaining. Then the KTV manager appears, very tired, holding a clipboard like a weapon." },
    { c: 'ktv', t: "Room 7. Third complaint. You all go home now, or I ban this whole school one month." },
    { choice: [
      { t: "Talk him down. Charm, apology, a tip.", cost: { money: 20 },
        then: [{ check: { stat: 'confidence', dc: 55, label: 'Confidence',
          pass: [{ n: "Five minutes of apologies, one sincere compliment about his shirt, and a S$20 tip later, Room 7 gets one more hour 'at reasonable volume'." }, { c: 'valentina', t: "My HERO. Again. You're collecting hero points tonight." }, { add: { confidence: 2 } }],
          fail: [{ c: 'ktv', t: "Nice try. Out. One week ban." }, { n: "Twelve MBAs file out onto the street at 12:50 a.m., still singing, now banned." }, { set: { karaoke_ban: true } }] } }] },
      { t: "Grab both mics and end the war with a group song.", add: { 'alex.friendship': 2 },
        then: [{ n: "You put on the most universally known song in existence. Kenji and Alex, defeated by joy, sing it together. The manager watches for a moment, sighs, and leaves. One more hour." }] },
      { t: "Let the chaos happen. This is the night.", add: { confidence: 2 }, set: { karaoke_ban: true },
        then: [{ n: "Banned for a week. Thrown out at 12:45. Absolutely worth it. Someone films Jun Hao laughing on the pavement, and the video becomes the cohort's most precious artefact." }, { memory: { id: 'ktv_ban', t: "Banned from Room 7", d: "Kenji vs Alex. A mic-off for the ages. Jun Hao laughed." } }] }
    ] },
    { run: "var r=S.rel, best=null, v=11; ['maya','alex','sophia'].forEach(function(k){ if(k==='sophia' && !S.flags.sophia_at_ktv) return; if(r[k] && r[k].romance>v){ v=r[k].romance; best=k; } }); S.flags.corr = best;" },
    { if: "S.flags.corr==='maya'", go: 'corr_maya' },
    { if: "S.flags.corr==='alex'", go: 'corr_alex' },
    { if: "S.flags.corr==='sophia'", go: 'corr_sophia' },
    { n: "At 1:30 you end up on the curb outside with Noah and Valentina, sharing a bag of prawn crackers and arguing about whether Kenji's falsetto is a gift or a threat." },
    { c: 'valentina', t: "You know what I love about this place? Nobody here knows who I was at home. I get to be anyone. Tonight I was a birthday girl with a declined card and twelve new best friends." },
    { add: { energy: -6 } },
    { go: 'thursday' }
  ],

  corr_maya: [
    { place: 'corridor' },
    { n: "1:15 a.m. The KTV corridor: sticky carpet, neon arrows, muffled ballads from every door. Maya is leaning against the wall, cheeks flushed, catching her breath." },
    { c: 'maya', e: 'shy', t: "I needed air. And by air, I mean you. That came out wrong. That came out exactly right. I've had two soju." },
    { if: "S.flags.maya_status==='start'", then: [{ c: 'maya', e: 'flirty', t: "You said it was a start. I've been thinking about the start all week. Through Menon. Through everything." }] },
    { choice: [
      { t: "Kiss her. Right here, under the neon.", req: { 'maya.romance': 14, confidence: 50 }, add: { 'maya.romance': 6 }, set: { ch2_kiss: 'maya' }, tag: "Romance",
        then: [
          { n: "Somewhere behind a door, Kenji hits a falsetto note. Maya laughs into the kiss, then pulls you closer." },
          { c: 'maya', e: 'laugh', t: "Okay. That was a lot better than the satay one. And the satay one was very good." },
          { memory: { id: 'ktv_corridor', t: "Under the neon arrows", d: "Kenji's falsetto in the background. Maya laughing into it." } }
        ] },
      { t: "Hold her hand and walk her back in.", add: { 'maya.romance': 3, 'maya.trust': 2 },
        then: [{ c: 'maya', e: 'smile', t: "...Slow. I like slow. Slow is terrifying, but I like it." }] },
      { t: "Keep it light: \"You're drunk. I'm flattered.\"", add: { 'maya.friendship': 2 },
        then: [{ c: 'maya', e: 'laugh', t: "Two soju is not drunk! It's... honest. Fine. Tomorrow, sober, ask me again." }] }
    ] },
    { go: 'thursday' }
  ],

  corr_alex: [
    { place: 'corridor' },
    { n: "1:15 a.m. You find Alex in the corridor, forehead against the cool wall, the mic-off adrenaline draining out of him." },
    { c: 'alex', e: 'smirk', t: "I lost to a man with a laser pointer. My career's over. My singing career. My dignity career." },
    { c: 'alex', e: 'sad', t: "Can I tell you something? When Sophia sang — no. Never mind." },
    { choice: [
      { t: "Kiss him before he can finish the thought.", req: { 'alex.romance': 14 }, add: { 'alex.romance': 6 }, set: { ch2_kiss: 'alex' }, tag: "Romance",
        then: [
          { n: "He goes still, then smiles against your mouth, then stops smiling and kisses you back properly." },
          { c: 'alex', e: 'flirty', t: "...Okay. I forgot what I was going to say. That's either very good or very bad." },
          { memory: { id: 'ktv_alex', t: "The KTV corridor", d: "Alex forgot what he was going to say." } }
        ] },
      { t: "\"Finish it. What about when Sophia sang?\"", add: { 'alex.trust': 4 }, set: { alex_still_sophia: true },
        then: [{ c: 'alex', e: 'sad', t: "...It felt like the bootcamp. Like seeing someone who's usually a fortress just — open a window. I hate that it still gets to me." }, { th: "He's not over her. And he just told me." }] },
      { t: "Lean on the wall next to him. Say nothing.", add: { 'alex.friendship': 3 } }
    ] },
    { go: 'thursday' }
  ],

  corr_sophia: [
    { place: 'corridor' },
    { n: "1:15 a.m. Sophia is in the corridor, shoes in hand, looking at her phone like it owes her an explanation." },
    { c: 'sophia', e: 'shy', t: "I sang. On a sofa. In front of Kenji. My entire professional reputation is a video now." },
    { if: "S.flags.sophia_knows_leak", then: [{ c: 'sophia', e: 'angry', t: "And you forwarded my spreadsheet to Maya. Don't deny it. I can count." }] },
    { choice: [
      { t: "Kiss her.", req: { 'sophia.romance': 12, 'sophia.trust': 14 }, add: { 'sophia.romance': 6 }, set: { ch2_kiss: 'sophia' }, tag: "Romance",
        then: [
          { n: "She drops her shoes. She doesn't pick them up." },
          { c: 'sophia', e: 'shy', t: "We are rivals until Friday. This is extremely unprofessional." },
          { me: "Page forty-three?", e: 'flirty' },
          { c: 'sophia', e: 'laugh', t: "There's no page forty-three. ...I'll write one." },
          { memory: { id: 'ktv_sophia', t: "Shoes on the KTV carpet", d: "\"I'll write page forty-three.\"" } }
        ] },
      { t: "Apologise properly, if there's anything to apologise for.", add: { 'sophia.trust': 4 },
        then: [{ c: 'sophia', e: 'neutral', t: "...Accepted. Provisionally. You can pay it off over several months." }] },
      { t: "\"You were incredible in there.\"", add: { 'sophia.friendship': 3, 'sophia.romance': 2 },
        then: [{ c: 'sophia', e: 'smile', t: "I know. That's the worst part. I'm good at something useless." }] }
    ] },
    { go: 'thursday' }
  ],

  quiet_wed: [
    { fade: "Wednesday night|Your room · 10:30 p.m." },
    { place: 'bedroom' },
    { n: "While twelve of your classmates sing in a neon cave, you sit at your desk with a highlighter and the virtuous misery of the productive." },
    { add: { grades: 3, career: 2, energy: 6 } },
    { n: "At 11:40 the group chat begins. A video of Kenji's falsetto. A video of Alex on a table. A video of Valentina crying with joy at a microphone-shaped cake." },
    { sms: 'maya', t: "WHERE ARE YOU. Kenji has a falsetto. KENJI. You're missing history 😭" },
    { th: "Productive. Lonely. Both." },
    { if: "S.flags.team_val==='pending' || !S.flags.team_val", then: [{ set: { team_val: 'sophia' } }] },
    { c: 'noah', e: 'smile', t: "(through the door) For what it's worth, the people who skip the karaoke get better grades. The people who go get better stories. Pick one per week." },
    { n: "11:55 p.m. Two more messages arrive, almost at the same time." },
    { sms: 'sophia', t: "You skipped it too? Library, level 4. I have the good room and terrible vending-machine coffee. I'm not inviting you. I'm informing you." },
    { if: "S.flags.met_priya", then: [{ sms: 'priya', t: "Second-years' supper at the 24-hour prata place. A few of us who interned at Harbourline. You should hear some stories. Off the record." }] },
    { if: "!S.flags.met_priya", then: [{ sms: 'noah', t: "(from the next room) Prata run? Second-years are going. Gossip guaranteed. You'll learn more than in any class." }] },
    { choice: [
      { t: "Go to the library. Sophia's informing you.", add: { 'sophia.friendship': 3, energy: -4 }, go: 'wed_sophia' },
      { t: "Go for supper with the second-years.", add: { energy: -4 }, go: 'wed_prata' },
      { t: "Sleep. You've earned it.", add: { energy: 8 },
        then: [{ n: "You sleep nine hours. You wake up feeling like a new, slightly smug person." }, { go: 'thursday' }] }
    ] }
  ],

  wed_sophia: [
    { place: 'library' },
    { n: "Level 4 at midnight: humming lights, one cleaner, and Sophia in a hoodie with her hair up, surrounded by printouts arranged in a perfect grid." },
    { c: 'sophia', e: 'neutral', t: "You came. I assumed you'd come. I bought you a coffee from the machine. It's undrinkable. That's not personal." },
    { n: "For an hour you work in silence, on opposite sides of the same table, rivals sharing a power socket. It's weirdly comfortable." },
    { c: 'sophia', t: "Can I ask you something? Why didn't you go? Everyone went." },
    { choice: [
      { t: "\"I wanted to beat you on Monday's follow-up.\"", add: { 'sophia.friendship': 2 },
        then: [{ c: 'sophia', e: 'smirk', t: "Good. That's the correct answer. I'd have been insulted by anything else." }] },
      { t: "\"Honestly? Money. Karaoke birthdays aren't cheap.\"", add: { 'sophia.trust': 4 },
        then: [{ c: 'sophia', e: 'sad', t: "...Yeah. Same. Everyone here talks like money is weather. Something that just happens around you." }, { c: 'sophia', t: "My parents' stall made S$2,300 last month. My Harbourline internship would pay four times that. That's why I don't sing." }, { set: { sophia_money_talk: true } }] },
      { t: "\"I thought you'd be here.\"", req: { confidence: 54 }, add: { 'sophia.romance': 3 }, tag: "Romance",
        then: [{ c: 'sophia', e: 'shy', t: "That's either very flattering or very creepy. I'm choosing flattering. Don't make me regret it." }] }
    ] },
    { n: "At 1:30 she packs up with military precision, then pauses at the door." },
    { c: 'sophia', e: 'smile', t: "Tonight didn't happen. If anyone asks, I was at karaoke being fun." },
    { memory: { id: 'midnight_library', t: "Level 4, midnight", d: "Rivals sharing a power socket. Weirdly comfortable." } },
    { go: 'thursday' }
  ],

  wed_prata: [
    { place: 'prata' },
    { n: "1 a.m. A 24-hour prata shop with fluorescent lights, a TV showing a football match nobody is watching, and six second-years who have clearly been here many times." },
    { c: 'priya', t: "Rule of the prata table: nothing said here leaves the prata table. Except the prata. The prata can leave." },
    { n: "The stories come fast. The VP who made an intern rebuild a model at 3 a.m. because the font was wrong. The partner who cried at a client dinner. And then, quieter, a story about Pinnacle Pay." },
    { c: 'priya', t: "When I interned at Harbourline, I was on the Pinnacle deal. I asked about footnote eleven. Twice. The second time, I wasn't invited to the meetings anymore." },
    { th: "She's telling me this on purpose." },
    { choice: [
      { t: "Ask her straight out what she found.", add: { career: 1 }, set: { priya_hint: true },
        then: [{ c: 'priya', t: "Not here. Not yet. But read the company's filings in Vietnam. Pay attention to who the directors are." }, { th: "Vietnam. Directors. Write that down. Don't write that down. Remember it." }] },
      { t: "Just listen. Order another prata.", cost: { money: 4 }, add: { 'noah.friendship': 1 }, set: { priya_hint: 'later' },
        then: [{ c: 'priya', t: "Good instinct. People who talk too much at the prata table don't get invited back." }] }
    ] },
    { n: "You get home at 2:40 a.m., smelling of ghee and conspiracy." },
    { go: 'thursday' }
  ],

  thursday: [
    { fade: "Thursday|SMU · 10:00 a.m." },
    { place: 'campus' },
    { if: "S.flags.wk_office", then: [
      { place: 'menon_office' },
      { n: "Menon's office is books, one plant that is somehow thriving, and a framed photo of a younger Menon shaking hands with a minister." },
      { if: "S.flags.menon2==='survived' || S.flags.menon2==='disaster'", then: [
        { c: 'menon', t: "You came. Most people who struggle on Monday hide from me until the exam. Hiding is a strategy. It's a bad one." },
        { c: 'menon', t: "One question. A second chance. Pinnacle reports fifty million revenue. Thirty percent comes from one related party. What is the revenue you can trust?" },
        { choice: [
          { t: "\"Thirty-five million. Fifty minus the fifteen from the related party.\"", add: { grades: 4, confidence: 3 }, set: { menon_respect: true },
            then: [{ c: 'menon', t: "Thirty-five. Which makes the multiple fifty-seven times, not forty. You see? You can do this. You just didn't do the reading." }, { c: 'menon', t: "Do the reading." }] },
          { t: "\"Fifteen million.\"",
            then: [{ c: 'menon', t: "That's the part you can't trust. You've inverted it. But you're thinking about the right thing now. Go away and think harder." }, { add: { grades: 1 } }] }
        ] }
      ], else: [
        { c: 'menon', t: "Footnote eleven. You said it out loud in a room of ninety people, one of whom will certainly have told Marcus Wee before lunch." },
        { c: 'menon', t: "I'm not telling you to stop. I'm telling you that when you pull a thread in this city, the whole sweater notices. Be careful who you say it to." },
        { set: { menon_warned: true } },
        { if: "S.flags.marcus_fellowship==='fast'", then: [{ c: 'menon', t: "And I hear you accepted his fellowship. Interesting choice. Eat the eggs. Read the footnotes." }] }
      ] }
    ] },
    { if: "S.flags.noah_interview", then: [
      { place: 'campus' },
      { sms: 'noah', t: "Final round in 10 mins. Food company. Ops role. If I start talking about chilli, kill me." },
      { choice: [
        { t: "\"Talk about the chilli. It's the best thing you've built.\"", add: { 'noah.trust': 3 }, set: { told_noah_chilli: true },
          then: [{ sms: 'noah', t: "...ok. ok you're right. going in." }] },
        { t: "\"You've got this. Be the engineer.\"", add: { 'noah.friendship': 2 },
          then: [{ sms: 'noah', t: "engineer mode activated. 🫡" }] }
      ] }
    ] },
    { if: "S.flags.harbourline_interview", go: 'hl_interview' },
    { if: "S.flags.recruiter_met", go: 'grace_coffee' },
    { if: "S.flags.strand_contact", go: 'strand_chat' },
    { go: 'recovery' }
  ],

  hl_interview: [
    { fade: "Harbourline Capital|40th floor · 4:00 p.m." },
    { place: 'boardroom' },
    { n: "A glass room in the sky. Marina Bay laid out below like a model someone very rich built for fun. Grace Lee, and beside her a man in a perfect navy suit who hasn't smiled yet." },
    { c: 'grace', t: "{name}. This is Arjun Rao, one of our VPs. He's going to try to break you. Don't take it personally. He does it to everyone. He did it to me." },
    { c: 'arjun', t: "Tell me about a time you failed. A real one. Not 'I work too hard'." },
    { choice: [
      { t: "Tell the truth about Monday: you got a Menon question wrong, then went to office hours to fix it.", req: { flag: 'menon_respect', why: "Needs: recovering at Menon's office hours" }, add: { career: 4 }, inc: 'iscore', tag: "Recovery story",
        then: [{ c: 'arjun', t: "You failed in front of ninety people and went back for more. Most people avoid the professor all term." }, { n: "Arjun writes something down. Grace almost smiles." }, { inc: 'iscore' }] },
      { t: "A real work failure: a project you led that collapsed, and what you changed after.", add: { career: 2 }, inc: 'iscore',
        then: [{ c: 'arjun', t: "Specific. Owned it. Didn't blame the team. Fine." }] },
      { t: "The parrot story. Make them laugh.", req: { flag: 'parrot_story', why: "Needs: the parrot story at the café" }, add: { confidence: 2 },
        then: [
          { n: "Arjun's face does not move. Then, very slowly, the corner of his mouth does." },
          { c: 'arjun', t: "You took the fall for a parrot. That's either loyalty or terrible judgement. In this industry, both are useful." },
          { inc: 'iscore' }
        ] },
      { t: "\"Honestly, I've been lucky. I haven't really failed yet.\"",
        then: [{ c: 'arjun', t: "Then you're either lying or you haven't tried anything hard. Neither is great. Let's move on." }] }
    ], q: "\"Tell me about a time you failed.\"" },
    { c: 'arjun', t: "Mini-case. We're looking at a stake in a container port in Indonesia. It handles four million containers a year. Our share of the fees works out to twenty-five dollars per container. The stake costs six hundred million." },
    { c: 'arjun', t: "Rough payback period. Thirty seconds. Go." },
    { if: "S.flags.did_research", then: [{ th: "The infrastructure fund. I read about this. Ports, power, Indonesia. Okay. Maths." }] },
    { if: "(S.flags.wk_iprep||0) >= 1", then: [{ th: "Interview prep: revenue first, then divide. Don't freeze." }] },
    { choice: [
      { t: "\"Four million times twenty-five is a hundred million a year. Six hundred divided by a hundred: about six years, before growth and costs.\"", add: { career: 4, grades: 2 }, inc: 'iscore',
        then: [
          { c: 'arjun', t: "Six years. And what would make it shorter?" },
          { if: "S.flags.did_research || (S.flags.wk_iprep||0) >= 2", then: [{ me: "Volume growth — Indonesian trade's growing — and fee increases as the port modernises. Risk is political: concession terms can change.", e: 'neutral' }, { c: 'arjun', t: "...Good. That's the answer." }, { inc: 'iscore' }], else: [{ me: "More containers?", e: 'shy' }, { c: 'arjun', t: "Yes. And prices. And the government not changing the rules. Fine." }] }
        ] },
      { t: "\"Twenty-four years. Six hundred divided by twenty-five.\"",
        then: [{ c: 'arjun', t: "You divided by the fee, not the revenue. The port handles four million containers, not one." }, { c: 'grace', t: "(gently) Take a breath. Try again." }, { th: "Four million times twenty-five... a hundred million a year. Six years. I knew that." }, { add: { confidence: -2 } }] },
      { t: "\"I'd need to know the operating costs and the discount rate first.\"", add: { grades: 1 },
        then: [{ c: 'arjun', t: "In a real deal, yes. In thirty seconds, I want a number. Number first, caveats second. That's the job." }] }
    ], q: "Payback period?" },
    { c: 'grace', t: "Last question, from me. You opened Menon's class on Pinnacle Pay. We're a significant shareholder. What do you think of it?" },
    { n: "Arjun looks up. The room gets a little colder, the way rooms do when the real question finally arrives." },
    { choice: [
      { t: "Honest: \"Strong licences, but thirty percent related-party revenue worries me. I'd want that explained.\"", add: { career: 1, confidence: 2 }, set: { grace_pinnacle_answer: 'honest' },
        then: [
          { n: "A pause that lasts about a year." },
          { c: 'grace', t: "Thank you. That's... an honest answer." },
          { c: 'arjun', t: "It's also the right one. Don't repeat it outside this room." },
          { inc: 'iscore' }
        ] },
      { t: "Diplomatic: \"Impressive growth and licences. Like any fast grower, governance needs to keep up.\"", add: { career: 2 }, set: { grace_pinnacle_answer: 'diplomatic' }, inc: 'iscore',
        then: [{ c: 'grace', t: "Very diplomatic. You'd do well here." }, { th: "Was that a compliment or a warning?" }] },
      { t: "Praise it: \"One of the best fintechs in the region. Great investment.\"", set: { grace_pinnacle_answer: 'praise' },
        then: [{ n: "Arjun looks back at his notes. Grace's smile stays exactly where it was. You get the sense you've said what everyone says." }] }
    ] },
    { run: "var s=S.flags.iscore||0; S.flags.insight_week = s>=3?'yes':s>=2?'maybe':'no';" },
    { if: "S.flags.insight_week==='yes'", then: [{ c: 'grace', t: "We'll be in touch very soon. I suspect you'll like what we say." }, { add: { career: 5 } }] },
    { if: "S.flags.insight_week==='maybe'", then: [{ c: 'grace', t: "Thank you. We have strong candidates this year. We'll let you know next week." }] },
    { if: "S.flags.insight_week==='no'", then: [{ c: 'grace', t: "Thank you for your time. It's a competitive year." }, { th: "That's the sentence. The 'thank you for your time' sentence. I know that sentence." }, { add: { confidence: -3 } }] },
    { go: 'thu_eve' }
  ],

  grace_coffee: [
    { fade: "Raffles Place|4:00 p.m." },
    { place: 'cafe' },
    { n: "A café in the shadow of three bank towers. Grace Lee has exactly twenty minutes and spends the first two looking at you over her flat white." },
    { c: 'grace', t: "I'll be honest. Insight week is mostly full. I'm here because you made an impression at the party, and impressions are worth twenty minutes." },
    { c: 'grace', t: "You opened Menon's class on Pinnacle Pay. We're a shareholder. What do you think of it?" },
    { choice: [
      { t: "Honest: the related-party revenue worries you.", set: { grace_pinnacle_answer: 'honest' }, add: { confidence: 2 },
        then: [{ c: 'grace', t: "Hm. You're not the first to say that. You're the first first-year." }, { set: { insight_week: 'maybe' } }] },
      { t: "Diplomatic: growth is great, governance must keep up.", set: { grace_pinnacle_answer: 'diplomatic', insight_week: 'maybe' }, add: { career: 2 },
        then: [{ c: 'grace', t: "Sensible. I'll see if there's room." }] },
      { t: "Praise it to the skies.", set: { grace_pinnacle_answer: 'praise', insight_week: 'no' },
        then: [{ c: 'grace', t: "Mm. Everyone loves Pinnacle. Thank you for your time." }] }
    ] },
    { go: 'thu_eve' }
  ],

  strand_chat: [
    { fade: "Strand & Pike|Coffee on Market Street · 4:00 p.m." },
    { place: 'office' },
    { n: "Daniel Ho has the face of a man who has slept four hours a night for six years and made peace with it. He shakes your hand and immediately apologises for his tie." },
    { c: 'daniel', t: "Quick case, very informal. How many cups of bubble tea are sold in Singapore every day? Walk me through it." },
    { choice: [
      { t: "\"Six million people. Say a third drink it, twice a week. Two million times two, over seven days: roughly 570,000 a day.\"", add: { career: 4, grades: 2 }, set: { strand_interest: 'strong' },
        then: [{ c: 'daniel', t: "Population, penetration, frequency, divide by days. Clean. The real number is somewhere around there. You'd do fine at Strand." }, { c: 'daniel', t: "Honest pitch: the hours are long, the travel is real, and you learn faster than anywhere else. Think about it. We're not Harbourline. We're not trying to be." }] },
      { t: "\"Probably five million. Everyone loves bubble tea.\"",
        then: [{ c: 'daniel', t: "That's almost one per person per day. Including babies. Including my grandmother, who hates it. Want to try structuring it?" }, { add: { confidence: -1 } }, { set: { strand_interest: 'weak' } }] },
      { t: "\"I'd start by counting shops and cups per shop.\"", add: { career: 2 }, set: { strand_interest: 'ok' },
        then: [{ c: 'daniel', t: "Supply-side. Valid. How many shops? ...You don't know. That's fine. Pick a number. Always pick a number." }] }
    ] },
    { go: 'thu_eve' }
  ],

  recovery: [
    { fade: "Thursday afternoon|Career office" },
    { place: 'campus' },
    { n: "No interview today. No recruiter coffee. Just the slow, sinking feeling of watching other people's LinkedIn notifications." },
    { if: "S.flags.lunch_with==='career' || S.flags.career_office_early", then: [
      { c: 'wendy', t: "You came on day one. I remember the people who come on day one." },
      { c: 'wendy', t: "Strand & Pike runs Saturday case coaching. Three places left. And Harbourline's insight week has a waitlist. I can put you on both. Most people never ask." },
      { set: { insight_week: 'waitlist', strand_interest: 'coaching' } }, { add: { career: 4 } },
      { memory: { id: 'wendy_waitlist', t: "Wendy's waitlist", d: "The people who show up on day one get remembered." } }
    ], else: [
      { c: 'wendy', t: "Hi! New face. Most first-years don't come until week six. What can I do for you?" },
      { choice: [
        { t: "Ask her honestly what you should do next.", add: { career: 3 }, set: { strand_interest: 'coaching' },
          then: [{ c: 'wendy', t: "Strand & Pike Saturday coaching. It's not glamorous. It works. Half of last year's offers came through it." }] },
        { t: "Ask about Harbourline.", add: { career: 1 }, set: { insight_week: 'waitlist' },
          then: [{ c: 'wendy', t: "Waitlist. I'll add you. Don't hold your breath, but do keep breathing." }] }
      ] }
    ] },
    { n: "On the way out, Kenji falls into step beside you, holding a coffee and his phone." },
    { c: 'kenji', t: "My cousin is an analyst at Harbourline. Junior. Very junior. But he can forward a CV directly to Arjun Rao. Do you want me to ask?" },
    { choice: [
      { t: "\"Kenji. Yes. Thank you.\"", add: { career: 2 }, set: { kenji_cousin: true },
        then: [{ c: 'kenji', t: "Done. I've also attached a matrix. It shows your strengths. You're welcome." }] },
      { t: "\"Thanks, but I want to get there on my own.\"", add: { confidence: 2 } }
    ] },
    { go: 'thu_eve' }
  ]
});
