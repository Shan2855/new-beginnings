/* Chapter 7 — Part C: the partner's own news and boundary (dating/slow), or four invitations for one Thursday
   (friends/single); the promise events; a broken-promise aftermath; Friday's wrap-up and optional spark.
   Sets c7_promise_to, c7_firm, c7_spark and, only by mutual decision, relationship. */
STORY.scenes(7, {
  c7_partner: [
    { fade: 'Week two|Tuesday · 8:20 p.m.' },
    { if: "S.flags.c7_partner==='maya'", go: 'c7_p_maya' },
    { if: "S.flags.c7_partner==='alex'", go: 'c7_p_alex' },
    { go: 'c7_p_sophia' }
  ],

  c7_p_maya: [
    { place: 'cafe' },
    { set: { c7_promise_to: 'maya' } },
    { n: "Maya is already at the café, two iced teas on the table, a notebook open to a page covered in arrows. She closes it when you sit down, then opens it again." },
    { n: "She has three highlighters out and is using none of them. Her phone buzzes face-down on the table every forty seconds, and every time it does, she smiles and winces at the same moment." },
    { c: 'maya', e: 'shy', t: "Okay. News. You know the events thing I told you about, the one I said out loud once and then pretended I hadn't? I have a client. A paying client. A sangeet, Thursday the eighteenth, at a community club in Little India. Two hundred guests." },
    { c: 'maya', e: 'laugh', t: "And a part-time producer job offer for next year from an events company, because the client's aunt works there and apparently I 'move like a person who has a plan'. I don't have a plan. I have a notebook." },
    { c: 'maya', t: "Which means... I have to cancel Saturday. Site visit. I'm sorry. I really wanted Saturday." },
    { choice: [
      { t: "“Cancel it. This is huge. Saturday can wait.”", add: { 'maya.trust': 3, 'maya.romance': 1 },
        then: [{ c: 'maya', e: 'smile', t: "You're not even a little annoyed? Be a little annoyed. For my ego." }] },
      { t: "“I'm a bit disappointed, and I'm really proud of you. Both.”", add: { 'maya.trust': 3, confidence: 1 },
        then: [{ c: 'maya', e: 'smile', t: "Thank you for saying both. I hate it when people only say the nice half." }] },
      { t: "“Let me help. I can build you a run-of-show spreadsheet tonight.”", add: { 'maya.friendship': 1 }, set: { c7_overhelp: true },
        then: [
          { c: 'maya', e: 'neutral', t: "I love you for offering. And no. This one's mine. If you fix it, it stops being mine." },
          { c: 'maya', t: "I don't need a consultant on Thursday. I need you there. In the room. Being my person." }
        ] }
    ], q: "Maya's news" },
    { if: "!S.flags.c7_overhelp", then: [{ c: 'maya', t: "So... Thursday. Seven o'clock. I'm not asking you to help. I'm asking you to be there, so that when I look up from my clipboard, there's a face I know." }] },
    { choice: [
      { t: "“I'll be there. Seven o'clock.”", add: { 'maya.romance': 2 }, set: { c7_firm: true },
        then: [{ c: 'maya', e: 'laugh', t: "I'm writing it in the notebook. In pen. That's legally binding." }] },
      { t: "“I'll be there. There's a big deadline that week. If it goes wrong, I'll tell you early, not late.”", add: { 'maya.trust': 3 }, set: { c7_firm: false },
        then: [{ c: 'maya', t: "Early, not late. That's all I ask. I can work with honest." }] }
    ], q: 'The promise' },
    { choice: [
      { t: "Ask whether she wants to call this something. Officially.", if: "S.flags.relationship==='slow'",
        then: [
          { if: "S.rel.maya.romance >= 20", then: [
            { c: 'maya', e: 'shy', t: "...Yes. I'd like that. I've been calling you my person in my head for a while. It's nice to say it out loud." },
            { set: { relationship: 'dating', c7_official: true } }, { add: { 'maya.romance': 3 } }
          ], else: [
            { c: 'maya', e: 'smile', t: "Not yet. I like slow. Slow is the only part of my life right now that isn't on a deadline. Ask me again in a month?" },
            { add: { 'maya.trust': 2 } }
          ] }
        ] },
      { t: "Ask about the producer offer, and listen without advising.", add: { 'maya.trust': 3 },
        then: [{ c: 'maya', t: "My parents will say it isn't a real job. My sister will say do it. I think I'll do it. I think I just needed to hear myself say that to someone who didn't argue." }] },
      { t: "Tell her you're proud of her, and order the cake she's been eyeing.", cost: { money: 9 }, add: { 'maya.romance': 2, 'maya.friendship': 1 },
        then: [{ c: 'maya', e: 'laugh', t: "Cake as emotional support. You know me terrifyingly well." }] }
    ], q: 'Before you leave' },
    { go: 'c7_week2' }
  ],

  c7_p_alex: [
    { place: 'satay' },
    { set: { c7_promise_to: 'alex' } },
    { n: "Alex is quiet. Alex is never quiet. He has ordered twenty sticks of satay and eaten two." },
    { n: "The satay uncle knows him by name. Tonight even the satay uncle looks worried, and keeps adding extra cucumber to the plate as a form of emotional support." },
    { c: 'alex', e: 'neutral', t: "Two things. Thing one: a big tech company offered me a senior product role. Starting September. Real salary. Real health insurance. A desk that isn't above a car workshop." },
    { c: 'alex', t: "Thing two: I haven't decided. And I need to decide this one myself. I don't want a framework. I want you to listen, and then I want you to trust me to choose." },
    { if: "S.flags.c7_job==='hawkr'", then: [
      { c: 'alex', e: 'sad', t: "And I know you work at Hawkr. So I'm asking a lot. Please don't tell Bee until I've decided. I'll tell her myself, soon. I promise." }
    ] },
    { choice: [
      { t: "Listen. Don't advise. Ask only what he's afraid of.", add: { 'alex.trust': 4 },
        then: [{ c: 'alex', e: 'shy', t: "That I'll take the safe thing and spend ten years being good at something I don't love. Again. ...Thanks for not solving it." }] },
      { t: "“For what it's worth, I'd support either choice.”", add: { 'alex.trust': 2, 'alex.romance': 1 },
        then: [{ c: 'alex', e: 'smile', t: "That's worth a lot. More than you think." }] },
      { t: "Lay out the pros and cons anyway. It's how you help.", add: { 'alex.friendship': 1 },
        then: [{ c: 'alex', e: 'neutral', t: "(gently) That's the framework. I asked for no framework. I know it's how you love people. I just need the other kind tonight." }, { add: { 'alex.trust': -1 } }] }
    ], q: "Alex's news" },
    { if: "S.flags.c7_job==='hawkr'", then: [
      { choice: [
        { t: "Agree to keep it private, as long as he tells Bee before he signs anything.", add: { 'alex.trust': 3 }, set: { c7_alex_secret: 'kept' },
          then: [{ c: 'alex', t: "Deal. Before I sign. You have my word." }] },
        { t: "Tell him you can't sit on it for long. Bee deserves to plan.", add: { confidence: 1, career: 1 }, set: { c7_alex_secret: 'deadline' },
          then: [{ c: 'alex', t: "That's fair. End of July. I'll tell her by then, whatever I decide." }] }
      ], q: 'Work and love' }
    ] },
    { c: 'alex', e: 'laugh', t: "Okay. Lighter thing. Thursday the eighteenth. A bar in Bugis. Open mic night. I'm doing five minutes of stand-up. No product jokes. Real material. My first time." },
    { c: 'alex', t: "Sit where I can see you. If you laugh politely, I'll know. Laugh honestly or not at all." },
    { choice: [
      { t: "“Front row. Eight-fifteen. I'll be there.”", add: { 'alex.romance': 2 }, set: { c7_firm: true },
        then: [{ c: 'alex', e: 'smile', t: "Front row. You've doomed me. I love it." }] },
      { t: "“I'll be there. It's deadline week. If it goes sideways, you'll hear it from me early.”", add: { 'alex.trust': 3 }, set: { c7_firm: false },
        then: [{ c: 'alex', t: "Honest. Good. I've had enough people say yes and mean maybe." }] }
    ], q: 'The promise' },
    { choice: [
      { t: "Ask whether he wants to make this official.", if: "S.flags.relationship==='slow'",
        then: [
          { if: "S.rel.alex.romance >= 20", then: [
            { c: 'alex', e: 'shy', t: "Is this a bit? Tap the table if it's a bit. ...You're not tapping the table. Okay. Yes. Very yes." },
            { set: { relationship: 'dating', c7_official: true } }, { add: { 'alex.romance': 3 } }
          ], else: [
            { c: 'alex', e: 'smile', t: "Can I say 'soon' and have it mean soon, not never? I'm in the middle of deciding my whole life. I want to decide this one with a clear head." },
            { add: { 'alex.trust': 2 } }
          ] }
        ] },
      { t: "Ask him to try one joke on you. Honestly.", add: { 'alex.friendship': 2, 'alex.romance': 1 },
        then: [{ c: 'alex', e: 'laugh', t: "'My mother asked what a product manager does. I said, I manage the product. She said, so you're a shopkeeper. She's right. I've been a shopkeeper with a lanyard for six years.'" }, { n: "You laugh. Honestly. He notices." }] },
      { t: "Split the bill and walk him home.", add: { 'alex.trust': 1, energy: -1 } }
    ], q: 'Before you leave' },
    { go: 'c7_week2' }
  ],

  c7_p_sophia: [
    { place: 'maxwell' },
    { set: { c7_promise_to: 'sophia' } },
    { n: "Sophia is early, of course, and has already ordered for both of you, of course, and is checking her work email under the table, which is new." },
    { n: "Maxwell at eight is loud and steamy and full of office workers in rolled-up sleeves. Sophia wipes her chopsticks with a tissue, twice, which you've learned means she has something difficult to say." },
    { c: 'sophia', e: 'neutral', t: "My team lead is going on leave. I've been asked to run her workstream for two weeks. An intern, running a workstream. It's either a compliment or a test, and I've decided it's both." },
    { c: 'sophia', e: 'sad', t: "And... the hawker centre is closing for renovation. Nine months. Ba says he'll reopen afterwards. Ma says his back says otherwise. Thursday the eighteenth is his last service at the old stall. Thirty years." },
    { c: 'sophia', t: "I'd like you to come. And one more thing, and please don't take it badly. My parents know you exist. They don't know what you are to me, not in words. I'd like to tell them in my words. Not yours. When I'm ready. Maybe Thursday. Maybe not." },
    { choice: [
      { t: "“Your words, your timing. I'll follow your lead.”", add: { 'sophia.trust': 5 },
        then: [{ c: 'sophia', e: 'smile', t: "Thank you. You have no idea how much planning I'd done for you to argue with me." }] },
      { t: "“Of course. Can I ask what you're worried they'll say?”", add: { 'sophia.trust': 3, 'sophia.romance': 1 },
        then: [{ c: 'sophia', t: "That they'll be happy. And then they'll start asking about weddings and flats and grandchildren, and I'll have to run a workstream about it." }] },
      { t: "“Honestly, I'd rather we just told them together.”", add: { confidence: 1 },
        then: [{ c: 'sophia', e: 'neutral', t: "I know. And I'm asking you not to. It's my family. Let me hold this one." }, { add: { 'sophia.trust': -1 } }] }
    ], q: "Sophia's boundary" },
    { c: 'sophia', t: "And congratulations to me on the workstream. You're supposed to say that. I'm teaching you." },
    { choice: [
      { t: "“Congratulations. Now tell me the part that scares you.”", add: { 'sophia.trust': 3 },
        then: [{ c: 'sophia', t: "That I'll be good at it and they'll give me more, and I'll never learn to stop. Page 41 of the notebook says 'learn to stop'. It's underlined twice." }] },
      { t: "“Congratulations. You'll be insufferable. I can't wait.”", add: { 'sophia.romance': 2 },
        then: [{ c: 'sophia', e: 'smirk', t: "I'm already insufferable. Now I'll be insufferable with authority." }] }
    ], q: 'Her news' },
    { choice: [
      { t: "“I'll be at the stall at seven. I promise.”", add: { 'sophia.romance': 2 }, set: { c7_firm: true },
        then: [{ c: 'sophia', t: "Ma will feed you until you can't move. Consider yourself warned." }] },
      { t: "“I'll be there. It's my deadline week too. If it goes wrong, I'll tell you early.”", add: { 'sophia.trust': 3 }, set: { c7_firm: false },
        then: [{ c: 'sophia', t: "Thank you for not overpromising. You know that's my favourite thing." }] }
    ], q: 'The promise' },
    { if: "S.flags.relationship==='slow'", then: [
      { choice: [
        { t: "Ask, gently, whether she wants to make this official between the two of you, whatever she tells her parents.",
          then: [
            { if: "S.rel.sophia.romance >= 20", then: [
              { c: 'sophia', e: 'shy', t: "Between us? Yes. I've had it in the notebook since March. Don't ask which page." },
              { set: { relationship: 'dating', c7_official: true } }, { add: { 'sophia.romance': 3 } }
            ], else: [
              { c: 'sophia', e: 'neutral', t: "Not yet. Everything in my life has a timeline. Let this be the one thing that doesn't." },
              { add: { 'sophia.trust': 2 } }
            ] }
          ] },
        { t: "Leave it slow. It's working.", add: { 'sophia.trust': 1 } }
      ], q: 'Slow' }
    ] },
    { go: 'c7_week2' }
  ],

  /* ---------- friends and single routes: four invitations, one Thursday ---------- */
  c7_friends: [
    { fade: 'Week two|Tuesday · 9:05 p.m.' },
    { place: 'room' },
    { n: "Your phone lights up four times in ten minutes. You lay the messages out on the bed like evidence." },
    { if: "S.flags.c7_job!=='noah'", then: [{ sms: 'noah', t: "THURSDAY 18TH. BUGIS NIGHT MARKET. Rosie & Noah's first proper launch, with a banner and everything. I need one human on the till who can count. you can count." }] },
    { sms: 'maya', t: "So I have a CLIENT. A real one! I'm running a sangeet on Thursday the 18th in Little India. 200 guests. I need one calm face in that room. Will you be my calm face?" },
    { sms: 'alex', t: "doing 5 min of stand-up thursday 18th at an open mic in bugis. first time. real material. need one person who'll laugh honestly. is that you" },
    { sms: 'sophia', t: "Ba's last service at the old stall is Thursday the 18th. The centre closes for renovation. Thirty years. Ma asked if you'd come. So am I." },
    { th: "Four people. One Thursday. And a deadline I don't even know the shape of yet. Singapore is small, and Thursday is apparently smaller." },
    { n: "You lie on the bed and look at the ceiling fan, which has no advice. Through the wall, Noah is practising his market pitch to the bathroom mirror. The mirror seems unconvinced." },
    { if: "S.flags.c5_rift && !S.flags.c5_rift_fixed && !S.flags.c7_rift_mend", then: [{ th: "One of these is from someone I haven't properly talked to since October. They still asked." }] },
    { choice: [
      { t: "Promise Noah. A year of work, one banner, one till.", if: "S.flags.c7_job!=='noah'", add: { 'noah.trust': 3 }, set: { c7_promise_to: 'noah' }, tag: 'Noah' },
      { t: "Promise Maya. Her first client deserves a calm face.", add: { 'maya.trust': 3 }, set: { c7_promise_to: 'maya' }, tag: 'Maya' },
      { t: "Promise Alex. Someone has to laugh honestly.", add: { 'alex.trust': 3 }, set: { c7_promise_to: 'alex' }, tag: 'Alex' },
      { t: "Promise Sophia. Thirty years deserves witnesses.", add: { 'sophia.trust': 3 }, set: { c7_promise_to: 'sophia' }, tag: 'Sophia' }
    ], q: 'Whose Thursday?' },
    { if: "S.flags.c5_rift && S.flags.c5_rift===S.flags.c7_promise_to && !S.flags.c5_rift_fixed && !S.flags.c7_rift_mend", then: [
      { n: "The reply comes back in seconds: 'Really? After October? ...Thank you. I didn't think you'd say yes.'" },
      { run: "var k=S.flags.c7_promise_to; if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+4);} S.flags.c7_rift_mend=true;" }
    ] },
    { th: "Now the other three." },
    { choice: [
      { t: "Message each of them personally, and order something small to show up for them anyway.", cost: { money: 20 }, add: { 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1, 'noah.friendship': 1 }, set: { c7_declines: 'gesture' },
        then: [{ n: "Two jars pre-ordered from Noah for the office, a voice note for Alex, a 'break a leg' for Maya, kopi vouchers for the Tans. Small things. They notice." }] },
      { t: "Send each a short, honest message saying you can't make it and why.", add: { confidence: 1 }, set: { c7_declines: 'honest' },
        then: [{ n: "Three replies, all versions of 'no worries'. One adds 'next time you're mine'. You'll hold them to it." }] },
      { t: "Tell the other three you'll “try to swing by later”.", set: { c7_declines: 'maybe' },
        then: [{ th: "I won't swing by. I know I won't. Why did I type that?" }, { add: { confidence: -1 } }] }
    ], q: 'Saying no kindly' },
    { choice: [
      { t: "Reply to your Thursday person: “I'll be there. Seven o'clock.”", set: { c7_firm: true }, add: { confidence: 1 } },
      { t: "Reply: “I'll be there. If my deadline explodes, you'll hear it from me early.”", set: { c7_firm: false }, add: { energy: 1 },
        run: "var k=S.flags.c7_promise_to; if(S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+2);" }
    ], q: 'The promise' },
    { go: 'c7_week2' }
  ],

  /* ======================= the events ======================= */
  c7_ev_maya: [
    { fade: "Thursday|Little India · Maya's sangeet" },
    { place: 'c7_cc' },
    { if: "S.flags.c7_promise==='kept'", then: [
      { n: "You arrive at 6:58. Marigold garlands, fairy lights, two hundred chairs, a dhol player warming up, and Maya in a deep-green lehenga holding a clipboard like a sword." },
      { c: 'maya', e: 'surprised', t: "You came. You actually — okay. Okay. The DJ is stuck on the PIE. The bride's grandmother wants a different chair. Riya is in town and is texting me 'suggestions'. I have this. I have this. Do I have this?" },
      { choice: [
        { t: "“What do you need from me? Just tell me.”", add: { 'maya.trust': 3 },
          then: [{ c: 'maya', t: "Stand by the stage door. When I look up, be there. That's it. That's the job." }, { n: "She solves the DJ problem herself: the dhol player plays an extra twenty minutes, and the guests think it was planned." }] },
        { t: "Find the grandmother the best chair in the building.", add: { 'maya.friendship': 2, energy: -2 },
          then: [{ n: "The grandmother approves of the chair and, by extension, of you. She asks if you are married. Twice." }] },
        { t: "Offer to call the DJ and sort it.", add: { 'maya.friendship': 1 },
          then: [{ c: 'maya', e: 'smile', t: "Already handled. The dhol guy is doing twenty more minutes. Watch me." }, { th: "She didn't need rescuing. She needed a witness." }] }
      ], q: '6:58 p.m.' }
    ] },
    { if: "S.flags.c7_promise==='renegotiated'", then: [
      { n: "You arrive at 8:40, laptop bag still on your shoulder. The dancing has started. Maya sees you from across the hall and does not stop working, but her shoulders drop half an inch." },
      { choice: [
        { t: "Catch her eye and mouth “sorry” and “wow”, in that order.", add: { 'maya.trust': 2 },
          then: [{ c: 'maya', e: 'smile', t: "(passing, fast) You called. You came. That counts. Now go eat, there's too much paneer." }] },
        { t: "Find something useful to do without asking.", add: { 'maya.friendship': 2, energy: -2 },
          then: [{ n: "You restack the gift table. Nobody asked. Maya notices. Later she tells you that was the moment she stopped panicking." }] }
      ], q: 'Arriving late' }
    ] },
    { n: "Then the family dances begin: aunties, uncles, cousins who have rehearsed for weeks and one uncle who clearly hasn't. Somebody pulls you onto the floor." },
    { n: "The dhol is so loud you feel it in your teeth. A small girl in a gold lehenga has appointed herself your dance teacher and corrects your hands with enormous seriousness." },
    { choice: [
      { t: "Dance, badly and wholeheartedly, with the aunties.", add: { confidence: 2, energy: -3, 'maya.friendship': 2 },
        then: [{ c: 'maya', e: 'laugh', t: "(on the sidelines, filming) This is going in my portfolio. 'Guest engagement: excellent.'" }] },
      { t: "Politely escape and stand at the edge with her, watching it work.", add: { 'maya.trust': 2 },
        then: [{ c: 'maya', t: "Look at them. I did that. I mean, they did that. But I made the room where they could." }] },
      { t: "Take photos for her portfolio from the balcony.", add: { 'maya.friendship': 1, career: 1 },
        then: [{ n: "One of your photos, the bride's grandmother laughing mid-spin, ends up on Maya's first website." }] }
    ], q: 'The dances' },
    { place: 'corridor' },
    { n: "Eleven o'clock. The hall empties. Maya sits on the steps outside, shoes off, clipboard on her knees, grinning at nothing." },
    { c: 'maya', e: 'laugh', t: "They booked me again. Their cousin's wedding. December. And the producer job, I said yes. I just said it. On the phone. In the toilet. Very glamorous." },
    { if: "S.flags.c7_partner==='maya'", then: [
      { choice: [
        { t: "Sit beside her and kiss her, slowly, on the steps.", add: { 'maya.romance': 4 },
          then: [{ c: 'maya', e: 'shy', t: "You smell like marigolds and spreadsheets. It's a weirdly good combination." }] },
        { t: "“I'm so proud of you.” Say it plainly. Mean it.", add: { 'maya.trust': 3, 'maya.romance': 2 },
          then: [{ c: 'maya', e: 'smile', t: "Say it again. No, don't. I'll cry, and I did my eyeliner for two hundred people." }] },
        { t: "Ask what she needs from you this summer while she builds this.", add: { 'maya.trust': 4 },
          then: [{ c: 'maya', t: "Patience on Saturdays. And honesty on Thursdays. And maybe one boring evening a week where nobody needs anything from me." }] }
      ], q: 'The steps' }
    ] },
    { if: "S.flags.c7_partner!=='maya'", then: [
      { n: "She bumps her shoulder against yours. The street is quiet. The fairy lights are still on inside." },
      { choice: [
        { t: "Let the moment linger. You don't move away.", if: "!S.flags.c7_partner", add: { 'maya.romance': 3 }, set: { c7_spark: 'maya' },
          then: [{ c: 'maya', e: 'shy', t: "...Okay. I'm going to think about this later. Not now. Now I'm going to eat leftover gulab jamun from a takeaway box." }] },
        { t: "Hug her like the best friend you are.", add: { 'maya.friendship': 3 },
          then: [{ c: 'maya', e: 'laugh', t: "Best calm face in Singapore. I'm putting you in the credits." }] },
        { t: "Tell her this is her real job, and she should never apologise for it.", add: { 'maya.trust': 3 },
          then: [{ c: 'maya', t: "My mother is going to hear that sentence from me, word for word. I'm stealing it." }] }
      ], q: 'The steps' }
    ] },
    { memory: { id: 'c7_marigolds', t: 'Marigolds and a clipboard', d: "Maya's first client. She didn't need rescuing. She needed a witness." } },
    { go: 'c7_friday' }
  ],

  c7_ev_alex: [
    { fade: 'Thursday|Bugis · Open mic night' },
    { place: 'c7_openmic' },
    { n: "A narrow bar, forty stools, a microphone on a stand that leans slightly left, and a sign-up sheet with Alex's name written in very small letters, as if that would help." },
    { if: "S.flags.c7_promise==='kept'", then: [
      { n: "You're there at 7:55. He's backstage, which is a corridor next to the toilets, pacing." },
      { c: 'alex', e: 'surprised', t: "You're here. Early. Oh no. Now I have to be good." },
      { choice: [
        { t: "“Do the true story. The one about your mum and the shopkeeper.”", add: { 'alex.trust': 3 },
          then: [{ c: 'alex', t: "The true one's scarier. ...That's why it's funnier, isn't it. Okay." }] },
        { t: "Tap the wall twice, the way you'd tap the table. “No bits. Just you.”", if: "S.flags.c7_partner==='alex'", add: { 'alex.romance': 2, 'alex.trust': 2 },
          then: [{ c: 'alex', e: 'shy', t: "You remembered the table rule. Okay. No bits. Just me. Terrifying." }] },
        { t: "Make him laugh until his shoulders come down.", add: { 'alex.friendship': 3 },
          then: [{ c: 'alex', e: 'laugh', t: "Stop. Stop. Save it. I need my laughs for strangers." }] }
      ], q: 'Backstage' }
    ] },
    { if: "S.flags.c7_promise==='renegotiated'", then: [
      { n: "You slide in at 8:22, seven minutes into the act before his. He's waiting at the side of the stage, sees you, and exhales so hard you can see it from the door." },
      { choice: [
        { t: "Give him a thumbs-up and take the nearest stool.", add: { 'alex.trust': 2 } },
        { t: "Text him: “here. front-ish row. laughing honestly.”", add: { 'alex.romance': 1, 'alex.trust': 1 },
          then: [{ sms: 'alex', t: "ok. ok. ok." }] }
      ], q: 'Just in time' }
    ] },
    { n: "Eight-fifteen. 'Next up, first time ever, give it up for Alex!' He walks to the microphone, adjusts it, it leans left again. The first ninety seconds are rough. A joke about product roadmaps dies quietly. Someone at the bar says 'boo', not even unkindly." },
    { choice: [
      { t: "Stay still. Let him find it. He doesn't need rescuing.", add: { 'alex.trust': 3 },
        then: [{ n: "He looks at the floor. Then at you. Then he drops the prepared bit and says, 'Okay, true story: I got fired, and my severance bounced.' The room leans in." }] },
      { t: "Laugh, loudly and early, to warm up the room.", add: { 'alex.friendship': 2 },
        then: [{ n: "Two other people laugh because you did. He hears that it's yours. He smiles. Then he finds the true story on his own." }] },
      { t: "Glare at the heckler.", add: { confidence: 1 },
        then: [{ n: "The heckler doesn't notice. Alex does, and says into the mic: 'My supporter is glaring at you, sir. Please stop. They're terrifying.' Huge laugh. He's found it." }] }
    ], q: 'The first ninety seconds' },
    { n: "The last three minutes are good. Really good. A bit about his mother calling him a shopkeeper with a lanyard gets the biggest laugh of the night, and he looks genuinely shocked by it." },
    { n: "When he walks off, the host claps him on the back, and a woman at the bar says 'the mum bit was so real' to her friend. Alex hears it. You watch it land on his face like weather." },
    { place: 'satay' },
    { n: "Afterwards, outside, he's shaking with adrenaline and holding a free beer he was given by the host, who said 'come back next month'." },
    { c: 'alex', e: 'laugh', t: "They laughed. Strangers laughed. At ME, the real me. Not the presentation version." },
    { c: 'alex', e: 'neutral', t: "And I think I know what I'm going to do about the job. I'm not telling you tonight. I'm going to sit with it until the end of July. Myself. Is that okay?" },
    { if: "S.flags.c7_partner==='alex'", then: [
      { choice: [
        { t: "“More than okay.” Kiss him, there under the streetlight.", add: { 'alex.romance': 4 },
          then: [{ c: 'alex', e: 'shy', t: "That's going in my next set. No, it isn't. Some things are just for me." }] },
        { t: "“Your call. I'll be here either way.”", add: { 'alex.trust': 4 },
          then: [{ c: 'alex', e: 'smile', t: "Either way. You keep saying it like it's easy. I'm starting to believe you." }] },
        { t: "Ask him to do the shopkeeper bit again, just for you.", add: { 'alex.romance': 2, 'alex.friendship': 2 },
          then: [{ n: "He does it again, worse, on purpose. You laugh harder. Honestly." }] }
      ], q: 'Under the streetlight' }
    ] },
    { if: "S.flags.c7_partner!=='alex'", then: [
      { choice: [
        { t: "Hold his gaze a beat longer than a friend would.", if: "!S.flags.c7_partner", add: { 'alex.romance': 3 }, set: { c7_spark: 'alex' },
          then: [{ c: 'alex', e: 'shy', t: "...Hey. Don't look at me like that when I'm full of adrenaline. I'll say something stupid. Or true. Same thing, tonight." }] },
        { t: "“Of course it's okay. Your decision.” Clink bottles.", add: { 'alex.trust': 3 },
          then: [{ c: 'alex', e: 'smile', t: "You're a good friend. I don't say that enough. I'm saying it while slightly drunk on applause, so it counts double." }] },
        { t: "Tell him he should sign up for next month. You'll bring people.", add: { 'alex.friendship': 3 },
          then: [{ c: 'alex', e: 'laugh', t: "Bring Kenji. I want to see if a man with a laser pointer can laugh." }] }
      ], q: 'Under the streetlight' }
    ] },
    { memory: { id: 'c7_open_mic', t: 'The microphone leaned left', d: 'Alex found the true story in the first ninety seconds. Strangers laughed at the real him.' } },
    { go: 'c7_friday' }
  ],

  c7_ev_sophia: [
    { fade: "Thursday|Toa Payoh · Mr. Tan's last service" },
    { place: 'stall' },
    { if: "S.flags.c7_promise==='kept'", then: [
      { n: "At seven, the queue at the Tans' stall goes past the drinks stall and around the pillar. Thirty years of regulars, some with grandchildren, some with walking sticks, one with a framed photo of the stall from 1996." },
      { c: 'mrstan', t: "Ah, you came. Good. Wash hands. Sophia is doing the curry. Ba is not allowed to lift anything. Ba is lifting things." },
      { choice: [
        { t: "Take over the heavy pots so Mr. Tan doesn't have to.", add: { 'sophia.trust': 3, energy: -4 },
          then: [{ c: 'mrtan', t: "Hm. You hold it wrong. ...But okay. Better wrong than my back." }] },
        { t: "Wash trays and stack plates without being asked.", add: { 'sophia.friendship': 2, energy: -3 },
          then: [{ c: 'mrstan', t: "See? This one knows how to hold a tray. I told you, Sophia." }] },
        { t: "Run the queue: take orders, chat with the regulars.", add: { confidence: 2, 'sophia.friendship': 1 },
          then: [{ n: "An uncle tells you he proposed to his wife at table 14 in 1998. His wife, beside him, says it was table 12. They argue happily for the rest of the queue." }] }
      ], q: 'Seven o’clock' }
    ] },
    { if: "S.flags.c7_promise==='renegotiated'", then: [
      { n: "You arrive at 8:50 as the last queue thins. Sophia is scraping the curry pot. Mrs. Tan sees you first and, without a word, puts a plate down at the table nearest the stall." },
      { c: 'mrstan', t: "We save you one. Eat first. Then help clean." },
      { choice: [
        { t: "Eat every grain, then help clean until the last tray.", add: { 'sophia.trust': 3, energy: -3 },
          then: [{ c: 'sophia', e: 'smile', t: "Ma just told me you 'eat properly'. That is the highest praise she has. She's never said it about me." }] },
        { t: "Apologise to Sophia first, quietly, before eating.", add: { 'sophia.trust': 2 },
          then: [{ c: 'sophia', t: "You called at five. You came. That's the deal we made. Eat, before Ma takes it personally." }] }
      ], q: 'Last orders' }
    ] },
    { n: "At nine, Mr. Tan turns off the gas for the last time. He stands there with his hand on the knob for a long moment. The hawkers on either side start clapping, then the regulars, then everyone." },
    { n: "Mrs. Tan is crying and pretending she isn't. The drinks-stall auntie next door brings over a tray of free sugarcane for everyone. Someone's grandfather starts singing a Hokkien song and half the hawker centre joins in." },
    { c: 'mrtan', t: "(to you, quietly, while Sophia is hugging her mother) She works too hard because of us. Thirty years I tell her stop. She never listen to me. Maybe she listen to you." },
    { choice: [
      { t: "“I think she works hard because she's proud of you. Maybe tell her you're proud of her too.”", add: { 'sophia.trust': 3 },
        then: [{ n: "He grunts. Ten minutes later you see him say something short to Sophia. She covers her face with both hands." }] },
      { t: "“I'll remind her to rest. I can't promise she'll listen.”", add: { 'sophia.friendship': 2 },
        then: [{ c: 'mrtan', t: "Nobody can promise that. Okay. Remind is enough." }] },
      { t: "Ask him about the first day the stall opened.", add: { energy: 1, confidence: 1 },
        then: [{ c: 'mrtan', t: "1995. Rain. Zero customers until two o'clock. Then one. Then she brought her friend. ...Thirty years is just one customer after another." }] }
    ], q: 'Mr. Tan' },
    { if: "S.flags.c7_partner==='sophia'", then: [
      { n: "Sophia walks over with her mother. She takes a breath, the kind she takes before a presentation." },
      { c: 'sophia', e: 'shy', t: "Ma. Ba. This is {name}. We're together. I wanted you to hear it from me, on a good night." },
      { if: "S.flags.sophia_hospital", then: [{ c: 'mrstan', t: "(not surprised in the slightest) Yes. We know. Since the hospital. Eat more next time, you are too thin." }], else: [{ c: 'mrstan', t: "(not surprised in the slightest) Yes. We know. Mothers know. Eat more next time, you are too thin." }] },
      { choice: [
        { t: "Thank them, simply, and let Sophia have the moment.", add: { 'sophia.trust': 4, 'sophia.romance': 2 },
          then: [{ c: 'sophia', e: 'laugh', t: "They KNEW. Of course they knew. I made a slide deck in my head for nothing." }] },
        { t: "Promise Mrs. Tan you'll eat more. Seriously.", add: { 'sophia.romance': 2, 'sophia.friendship': 2 },
          then: [{ c: 'mrstan', t: "Good. Next week, Sunday lunch. Not a question." }] },
        { t: "Squeeze Sophia's hand, and say nothing at all.", add: { 'sophia.romance': 3 },
          then: [{ th: "Her words. Her timing. Her night. I'm just glad I'm in it." }] }
      ], q: 'In her words' }
    ] },
    { if: "S.flags.c7_partner!=='sophia'", then: [
      { place: 'flat' },
      { n: "Later, at the flat, Sophia walks you to the lift lobby. She has curry on her sleeve and doesn't care, which is the most relaxed you've ever seen her." },
      { choice: [
        { t: "Linger. Let the lift come and go once.", if: "!S.flags.c7_partner", add: { 'sophia.romance': 3 }, set: { c7_spark: 'sophia' },
          then: [{ c: 'sophia', e: 'shy', t: "You missed the lift. That was inefficient. ...I didn't mind." }] },
        { t: "“Your dad's proud of you. He told me. Ask him.”", add: { 'sophia.trust': 4 },
          then: [{ c: 'sophia', e: 'sad', t: "He said it to me too. Tonight. First time. I'm going to need a minute. Possibly a year." }] },
        { t: "Promise to come to the reopening, whenever it is.", add: { 'sophia.friendship': 3 },
          then: [{ c: 'sophia', t: "If it reopens. ...When. I'm going to say when." }] }
      ], q: 'The lift lobby' }
    ] },
    { memory: { id: 'c7_last_service', t: 'Thirty years, one customer at a time', d: "Mr. Tan turned off the gas for the last time, and the whole centre clapped." } },
    { go: 'c7_friday' }
  ],

  c7_ev_noah: [
    { fade: "Thursday|Bugis · Rosie & Noah's launch" },
    { place: 'c7_market' },
    { run: "var r=S.rel,best=null,v=14;['maya','alex','sophia'].forEach(function(k){var x=(r[k]&&r[k].romance)||0;if(x>v){v=x;best=k;}});S.flags.c7_visitor=best;" },
    { n: "A proper stall this time: a printed banner reading ROSIE & NOAH, two hundred jars stacked in a pyramid that Rosie keeps adjusting, and a tasting tray of crackers that Noah has arranged by spice level." },
    { if: "S.flags.c7_promise==='kept'", then: [
      { c: 'noah', e: 'laugh', t: "You're here! On time! Rosie, they're on time! She bet me two dollars you'd be late." },
      { c: 'rosie', t: "I bet you on time. He bet late. He is a liar. Pay me two dollars." }
    ] },
    { if: "S.flags.c7_promise==='renegotiated'", then: [
      { n: "You arrive at 8:45. The pyramid is half gone. Noah sees you and points dramatically at the till like it's a throne." },
      { c: 'noah', e: 'smile', t: "You called. You came. Rosie has been doing the till and she rounds every price to 'nice number'. We are losing money to vibes." }
    ] },
    { choice: [
      { t: "Run the till, fast and accurate. Count the float twice.", add: { career: 1, 'noah.trust': 2, energy: -3 },
        then: [{ n: "Two hundred transactions. You are faster than the card reader. The card reader resents you." }] },
      { t: "Work the crowd: tell Rosie's story, hand out tastings.", add: { confidence: 2, 'noah.friendship': 2, energy: -3 },
        then: [{ c: 'rosie', t: "You tell it wrong. My mother was from Tiong Bahru, not Tanjong Pagar. Never mind. They buy. Keep telling wrong." }] },
      { t: "Stand next to Rosie and let her teach you how she sells.", add: { 'noah.friendship': 1, career: 2 },
        then: [{ c: 'rosie', t: "Watch. You don't sell chilli. You sell 'my grandmother made this'. Everyone has a grandmother." }] }
    ], q: 'The stall' },
    { n: "At nine, a man in a pressed polo shirt with a Penang accent tastes three spice levels, buys four jars, and hands Noah a business card. Noah goes pale." },
    { c: 'noah', t: "That's him. The distributor. From Penang. He came all the way down. He wants to 'discuss scaling'. My dad must have told him where I'd be." },
    { choice: [
      { t: "Introduce yourself and ask him good questions: volumes, terms, who pays for what.", add: { career: 2, 'noah.trust': 2 }, set: { c7_distributor: 'asked' },
        then: [{ n: "He is impressed that you asked about payment terms first. 'Most young people ask about Instagram.' He wants to meet Noah in Penang in July." }] },
      { t: "Keep Noah focused on tonight's customers. Penang can wait.", add: { 'noah.friendship': 2 }, set: { c7_distributor: 'later' },
        then: [{ c: 'noah', t: "Thank you. Tonight is Rosie's night. Tomorrow I can panic." }] },
      { t: "Ask Noah, quietly, what he actually wants.", add: { 'noah.trust': 3 }, set: { c7_distributor: 'want' },
        then: [{ c: 'noah', e: 'sad', t: "I don't know. That's the honest answer. Ask me in July. Penang, maybe. I'll tell you there, or wherever we are." }] }
    ], q: 'The man from Penang' },
    { if: "S.flags.c7_visitor && !S.flags.c7_partner", then: [
      { n: "Close to ten, someone you know weaves through the crowd: they came after their own evening, still in the clothes they wore for it, to buy a jar and help you pack the empty crates." },
      { if: "S.flags.c7_visitor==='maya'", then: [{ c: 'maya', e: 'smile', t: "My event finished early. I had to see the famous pyramid. It's... a hill now. A delicious hill." }] },
      { if: "S.flags.c7_visitor==='alex'", then: [{ c: 'alex', e: 'smile', t: "I did my set. I survived. I came for a victory jar. Also you. Mostly the jar. Partly you." }] },
      { if: "S.flags.c7_visitor==='sophia'", then: [{ c: 'sophia', e: 'smile', t: "Ba's service ended at nine. Ma sent me with curry for you and Noah. I was told to watch you eat it." }] },
      { choice: [
        { t: "Let your hands brush as you stack crates. Don't pull away.", run: "var k=S.flags.c7_visitor; if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+3); S.flags.c7_spark=k;",
          then: [{ n: "Neither of you says anything. Neither of you needs to. The crates get stacked very slowly." }] },
        { t: "Thank them for coming. Friends who show up are rare.", run: "var k=S.flags.c7_visitor; if(S.rel[k]) S.rel[k].friendship=Math.min(100,S.rel[k].friendship+3);",
          then: [{ n: "They wave it off. They're glad they came. So are you." }] }
      ], q: 'Packing up' }
    ] },
    { n: "Midnight. One hundred and seventy-one jars. Rosie counts the cash three times and then hands it all to Noah and says, 'Your business. I just cook.'" },
    { n: "Noah stands looking at the money for a long moment, then at the empty crates, then at the banner, which has slipped and now reads ROSIE & NOA. Nobody fixes it. It feels right, somehow, unfinished." },
    { c: 'noah', e: 'sad', t: "(on the walk home) I'm happy. I'm also scared. If it gets bigger, it stops being Rosie's. If it doesn't, I've wasted two years. Is that stupid?" },
    { choice: [
      { t: "“Not stupid. Both can be true. You don't have to decide tonight.”", add: { 'noah.trust': 3 },
        then: [{ c: 'noah', t: "Both can be true. I'm going to write that on the jar labels. Small font." }] },
      { t: "“You haven't wasted anything. Look what you built.”", add: { 'noah.friendship': 3 },
        then: [{ c: 'noah', e: 'smile', t: "A hill of delicious chilli. Okay. Okay. I built a hill." }] },
      { t: "Walk in silence and buy him a late-night teh tarik.", cost: { money: 3 }, add: { 'noah.friendship': 2, 'noah.trust': 1 },
        then: [{ n: "He drinks it on the kerb outside your block, and for once he doesn't say anything clever." }] }
    ], q: 'The walk home' },
    { memory: { id: 'c7_pyramid', t: 'The pyramid became a hill', d: "Rosie & Noah's launch. 171 jars, a man from Penang, and a friend who was scared and happy at once." } },
    { go: 'c7_friday' }
  ],

  /* ---------- the promise broken ---------- */
  c7_broken: [
    { fade: 'Thursday|10:48 p.m.' },
    { place: 'mrt' },
    { n: "You send the deliverable at 10:31. By the time you get out of the building, it's over. The message you sent at 6:55 has two blue ticks and no reply." },
    { n: "The office lights click off behind you on a timer, floor by floor. The MRT is nearly empty: a cleaner, two students asleep on each other, and you, holding your phone like it might bite." },
    { if: "S.flags.c7_who==='maya'", then: [
      { sms: 'maya', t: "It went well. Really well. They booked me again. I looked up from my clipboard a lot. Anyway. Glad the work got done." }
    ] },
    { if: "S.flags.c7_who==='alex'", then: [
      { sms: 'alex', t: "did the set. it went ok actually. better than ok. the seat in front was empty but that's fine. it's fine. talk tomorrow" }
    ] },
    { if: "S.flags.c7_who==='sophia'", then: [
      { sms: 'sophia', t: "Ba turned off the gas at nine. Everyone clapped. Ma saved you a plate. It's in our fridge. She wouldn't let me throw it away." }
    ] },
    { if: "S.flags.c7_who==='noah'", then: [
      { sms: 'noah', t: "171 jars. Rosie did the till. She rounded everything to 'nice numbers'. We lost maybe S$40 to vibes. Fridge has leftovers." }
    ] },
    { if: "S.flags.c7_firm===false", then: [{ th: "I told them it might happen. I told them early. It still lands like this. Honesty softens it. It doesn't erase it." }] },
    { choice: [
      { t: "Call now. Apologise without explaining. Listen to whatever comes back.", add: { confidence: 1 },
        run: "var k=S.flags.c7_who; if(S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+(S.flags.c7_firm===false?3:1));",
        then: [{ n: "They pick up on the fourth ring. You say sorry. You don't say 'but'. There's a long pause, then: 'Thank you for not saying “but”.'" }] },
      { t: "Explain exactly why the work couldn't wait.", add: { career: 1 },
        run: "var k=S.flags.c7_who; if(S.rel[k]) S.rel[k].trust=Math.max(0,S.rel[k].trust-2);",
        then: [{ n: "Everything you say is true. It still sounds like a list of reasons it was more important. Because, that night, it was." }] },
      { t: "Wait until tomorrow and show up in person with breakfast.", cost: { money: 12 },
        run: "var k=S.flags.c7_who; if(S.rel[k]) S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2);",
        then: [{ n: "Kaya toast, soft-boiled eggs, two kopi. Not an apology on its own. A start." }] }
    ], q: 'After' },
    { if: "S.flags.c7_partner && S.flags.c7_partner===S.flags.c7_who", then: [
      { if: "S.flags.c7_who==='maya'", then: [{ c: 'maya', e: 'neutral', t: "I'm not ending anything over one night. I'm not that person. But I need you to hear this: next time, tell me at four, not at five to seven. I can plan around honest. I can't plan around hope." }] },
      { if: "S.flags.c7_who==='alex'", then: [{ c: 'alex', e: 'neutral', t: "I'm not angry. I'm... I did the bravest thing I've done all year and looked at an empty chair. Next time just tell me early. I can handle 'I can't'. I can't handle the chair." }] },
      { if: "S.flags.c7_who==='sophia'", then: [{ c: 'sophia', e: 'neutral', t: "I understand deadlines better than anyone. That's why I'm saying this calmly: I needed you there tonight, and I'd told you why. Next time, if work wins, I want to hear it from you while there's still time for me to plan." }] },
      { choice: [
        { t: "“You're right. Early, not late. I'll do better.”", run: "var k=S.flags.c7_who; if(S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+3);",
          then: [{ n: "It doesn't fix the night. It does tell them you heard the boundary." }] },
        { t: "Ask if you can make it up to them, on their terms.", run: "var k=S.flags.c7_who; if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+1);",
          then: [{ n: "'On my terms. I'll think about what those are.' Fair." }] }
      ], q: 'The boundary' }
    ] },
    { memory: { id: 'c7_blue_ticks', t: 'Two blue ticks', d: 'You chose the work. The message was read. The reply took a while.' } },
    { go: 'c7_friday' }
  ],

  /* ---------- Friday evening: what it meant ---------- */
  c7_after: [
    { fade: 'Friday|9:30 p.m.' },
    { place: 'room' },
    { if: "S.flags.c7_partner", then: [
      { n: "A long week, and a quiet Friday. Your phone buzzes with a message from the person you've been building something with, slowly or not so slowly." },
      { if: "S.flags.c7_partner==='maya'", then: [{ sms: 'maya', t: "Boring evening tomorrow? I propose: your sofa, bad TV, zero clients. Also Valentina's July weekend. Are we going? Together, or with everyone?" }] },
      { if: "S.flags.c7_partner==='alex'", then: [{ sms: 'alex', t: "the host messaged. i'm on the bill next month. also valentina is planning a july weekend. us? everyone? both? i'm decisive about everything except this" }] },
      { if: "S.flags.c7_partner==='sophia'", then: [{ sms: 'sophia', t: "Sunday lunch with my parents is now a standing appointment. Sorry. Also: Valentina's July weekend. I have a spreadsheet. Of course I do. Together, or the group?" }] },
      { choice: [
        { t: "“Let's go with everyone, and steal one evening for just us.”", set: { c7_july: 'both' },
          run: "var k=S.flags.c7_partner; if(S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+2);" },
        { t: "“Just us. One weekend, somewhere new.”", set: { c7_july: 'partner' },
          run: "var k=S.flags.c7_partner; if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+2);" },
        { t: "“Can we decide in July? I want to see what money and energy look like.”", set: { c7_july: 'later' }, add: { energy: 1 } },
        { t: "Be honest: lately it's felt more like friendship to you. Ask how it feels to them.", set: { c7_july: 'talk' },
          then: [
            { if: "S.flags.c7_partner && S.rel[S.flags.c7_partner] && S.rel[S.flags.c7_partner].romance < 30", then: [
              { n: "A long pause. Then: 'I've felt it too. I didn't know how to say it. Can we stay close? Properly close. Just not like this.' It's sad and kind and mutual, and you both mean it." },
              { set: { relationship: 'friends', c7_mutual_friends: true } }
            ], else: [
              { n: "A long pause. 'I didn't know you felt that. I'd rather know than not. Can we slow down and talk properly next week, instead of deciding over text?' You agree. Nothing is broken. Something is being looked at honestly." },
              { set: { relationship: 'slow' } }
            ] }
          ] }
      ], q: 'July' }
    ] },
    { if: "!S.flags.c7_partner && S.flags.c7_spark", then: [
      { if: "S.flags.c7_spark==='maya'", then: [{ sms: 'maya', t: "I keep thinking about the steps. Or the crates. Or whichever moment it was. I'm not asking anything. I'm just saying I noticed." }] },
      { if: "S.flags.c7_spark==='alex'", then: [{ sms: 'alex', t: "not a bit: i keep replaying a moment from thursday that wasn't on stage. ok that's all. goodnight. (this is me being brave)" }] },
      { if: "S.flags.c7_spark==='sophia'", then: [{ sms: 'sophia', t: "I've been trying to file Thursday under 'friends' and it keeps falling out of the folder. Just reporting the data." }] },
      { choice: [
        { t: "Reply warmly. “I noticed too. Coffee next week? No agenda.”", add: { confidence: 2 },
          run: "var k=S.flags.c7_spark; if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+2);",
          then: [{ th: "No agenda. Just a coffee. Let's see what it is before we name it." }] },
        { t: "Reply kindly, as a friend. You're not sure, and that's an answer for now.", set: { c7_spark: null },
          then: [{ n: "You write something warm and clear. The reply: 'Okay. Thank you for being honest. Still friends. Still us.' Nothing breaks." }] },
        { t: "Leave it until tomorrow. Some messages deserve daylight.", add: { energy: 2 } }
      ], q: 'A message on Friday night' }
    ] },
    { if: "!S.flags.c7_partner && !S.flags.c7_spark", then: [
      { sms: 'noah', t: "family meeting. you, me, sofa, the leftovers from thursday. 10 mins. attendance compulsory, pyjamas encouraged" },
      { choice: [
        { t: "Sofa, leftovers, Noah. Exactly right.", add: { energy: 4, 'noah.friendship': 2 },
          then: [{ c: 'noah', t: "To the summer. To jobs, and not-jobs, and the people we showed up for." }] },
        { t: "Call a friend you haven't talked to properly in weeks.", add: { confidence: 1 },
          run: "var r=S.rel,low=null,v=101;['maya','alex','sophia'].forEach(function(k){var x=(r[k]&&r[k].friendship)||0;if(x<v){v=x;low=k;}}); if(low&&r[low]) r[low].friendship=Math.min(100,r[low].friendship+3);",
          then: [{ n: "It's an hour-long call about nothing and everything. You forgot how good that feels." }] },
        { t: "Go to bed at nine like a champion.", add: { energy: 7 } }
      ], q: 'Friday night' }
    ] },
    { go: 'c7_end' }
  ]
});
