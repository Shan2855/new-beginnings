/* Chapter 1 — Part C: getting ready, the rooftop welcome party (activity hub: pick three of seven),
   and the four invitations that open the night routes. */
STORY.scenes(1, {
  getting_ready: [
    { if: "S.flags.ready_with_maya", go: 'ready_maya' },
    { place: 'room' },
    { n: "7:15 p.m. You stand in front of the wardrobe that closes if you ask nicely. Noah leans in the doorway eating chilli straight from a jar." },
    { c: 'noah', t: "Okay. Fashion consultation. Rooftop parties in Singapore have one rule: dress for the photo, not the humidity. The humidity always wins anyway." },
    { choice: [
      { t: "Ask Noah to pick for you.", add: { 'noah.friendship': 2 },
        then: [
          { c: 'noah', e: 'smile', t: "Dark shirt. Sleeves rolled. Top button undone — not two, two is a cry for help." },
          { if: "S.flags.new_outfit", then: [{ c: 'noah', e: 'surprised', t: "Wait. Is that new? From Bugis Street? Okay, you're going to be dangerous tonight." }] }
        ] },
      { t: "Go bold. You only get one first party.", req: { confidence: 52 }, add: { confidence: 3 },
        then: [{ c: 'noah', e: 'laugh', t: "Oh, we're doing THAT. Okay. Someone's getting a phone number tonight. Possibly several." }] },
      { t: "Safe and simple. You're there to network.", add: { career: 1 },
        then: [{ c: 'noah', e: 'smile', t: "Very 'future managing director'. Respect. Boring, but respect." }] }
    ] },
    { if: "S.flags.noah_secret_known", then: [
      { c: 'noah', e: 'shy', t: "I'm coming too, by the way. Second-years get invited to 'mentor'. Mostly we drink the free wine and give terrible advice." }
    ] },
    { go: 'party' }
  ],

  ready_maya: [
    { fade: "Maya's place|7:10 p.m." },
    { place: 'room' },
    { n: "Maya's room is fairy lights, three mirrors, a wall of Polaroids, and a clothes rail that appears to have exploded." },
    { c: 'maya', e: 'laugh', t: "No. Absolutely not that shirt. Turn around. Okay, maybe that shirt." },
    { n: "On the desk, a framed photo: Maya and a younger girl with identical laughs, arms around each other on a scooter." },
    { if: "S.flags.maya_wedding_known || S.flags.lunch_with==='maya'", then: [
      { me: "That's Riya?", e: 'smile' },
      { c: 'maya', e: 'shy', t: "Yeah. She used to steal my clothes. Now she's getting married and she still steals my clothes. Over WhatsApp. Somehow." }
    ] },
    { c: 'maya', e: 'smile', t: "Can I tell you something? I was so nervous about this year. And then you showed up and made it feel... less like a test." },
    { c: 'maya', e: 'shy', t: "It helped. That's all." },
    { choice: [
      { t: "\"You helped me too. More than you know.\"", add: { 'maya.trust': 4, 'maya.romance': 3 },
        then: [
          { n: "She smiles at you in the mirror. Neither of you looks away for a second too long." },
          { c: 'maya', e: 'flirty', t: "Okay. Okay. We're going to be late. Earrings. Earrings are important." }
        ] },
      { t: "\"That's what friends are for.\"", add: { 'maya.friendship': 4, 'maya.trust': 2 },
        then: [{ c: 'maya', e: 'smile', t: "Friends. Yes. Good. Best friends, actually, by Friday. I've decided. You don't get a vote." }] },
      { t: "Make her laugh: try on her sparkliest jacket.", add: { 'maya.friendship': 3, confidence: 1 },
        then: [{ c: 'maya', e: 'laugh', t: "STOP. Oh my god. You look like a Bollywood villain. A hot one. Keep it on. No — take it off. No — I can't decide." }] }
    ] },
    { memory: { id: 'maya_mirror', t: "Getting ready at Maya's", d: "Fairy lights, three mirrors, and a shirt she approved of eventually." } },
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
      { t: "A Singapore Sling. When in Singapore.", cost: { money: 26 }, add: { confidence: 2 }, set: { drink: 'sling' },
        then: [{ n: "Pink, sweet, dangerously easy. You feel extremely tourist and extremely happy." }] },
      { t: "A craft beer, and chat to whoever's next to you.", cost: { money: 16 }, add: { career: 3 }, set: { drink: 'beer' },
        then: [{ n: "The guy beside you is a second-year interning at Strand & Pike. He gives you his card and a warning about the coffee there." }] },
      { t: "Two tequila shots. One for now, one for courage.", req: { confidence: 55 }, cost: { money: 30, energy: 8 }, add: { confidence: 5, grades: -1 }, set: { drink: 'tequila' },
        then: [{ n: "The first burns. The second tastes like a decision. Noah cheers like you scored a goal." }] },
      { t: "A lime soda. You want a clear head tonight.", cost: { money: 8 }, add: { energy: 4 }, set: { drink: 'soda' },
        then: [{ th: "Clear head, clear plan. Somebody has to remember this party." }] }
    ] },
    { n: "The rooftop is a map of possibilities. The Harbourline crowd by the railing. A man in a very good watch holding court by the bar. Maya dragging people into a photo booth. Alex suspiciously close to the DJ. Noah guarding the satay. Something going on by the pool." },
    { th: "I can't do everything tonight. Choose what matters." },
    { go: 'party_hub' }
  ],

  party_hub: [
    { if: "(S.flags.party_n || 0) >= 3", go: 'party_late' },
    { if: "S.stats.energy < 12", then: [{ th: "My feet hurt. My face hurts from smiling. I'm running on fumes and Singapore Sling." }, { go: 'party_late' }] },
    { choice: [
      { t: "Introduce yourself to Grace Lee, Harbourline's Head of Talent.", if: "!S.flags.p_grace", set: { p_grace: true }, inc: 'party_n', cost: { energy: 4 }, go: 'p_grace', tag: "Career" },
      { t: "Find out who the man with the very good watch is.", if: "!S.flags.p_marcus", set: { p_marcus: true }, inc: 'party_n', cost: { energy: 3 }, go: 'p_marcus', tag: "Opportunity" },
      { t: "Let Maya drag you into the photo booth.", if: "!S.flags.p_booth", set: { p_booth: true }, inc: 'party_n', cost: { energy: 3 }, go: 'p_booth', tag: "Fun" },
      { t: "See what Alex is plotting at the DJ booth.", if: "!S.flags.p_dj", set: { p_dj: true }, inc: 'party_n', cost: { energy: 5 }, go: 'p_dj', tag: "Chaos" },
      { t: "Check out the commotion by the pool.", if: "!S.flags.p_pool", set: { p_pool: true }, inc: 'party_n', cost: { energy: 2 }, go: 'p_pool', tag: "Mystery" },
      { t: "Join Noah at the satay table.", if: "!S.flags.p_noah", set: { p_noah: true }, inc: 'party_n', cost: { energy: 2 }, go: 'p_noah', tag: "Noah" },
      { t: "Hit the dance floor.", if: "!S.flags.p_dance", set: { p_dance: true }, inc: 'party_n', cost: { energy: 8 }, go: 'p_dance', tag: "Let loose" },
      { t: "That's enough mingling. Find a quiet corner.", if: "(S.flags.party_n || 0) >= 1", go: 'party_late' }
    ], q: "Where to next? There's time for three." }
  ],

  p_grace: [
    { n: "By the railing: a woman in a sharp navy suit, name badge glinting. GRACE LEE, HARBOURLINE CAPITAL. Six MBAs orbit her like nervous moons." },
    { th: "Everyone wants five minutes with her. Most people will get none." },
    { choice: [
      { t: "Walk up and open with something specific.", req: { career: 20 }, add: { career: 5, confidence: 2 }, set: { recruiter_met: true },
        then: [
          { if: "S.flags.did_research", then: [
            { me: "Ms. Lee? I read about Harbourline's Southeast Asia infrastructure fund. I'd love to understand how you're thinking about Indonesian ports.", e: 'smile' }
          ], else: [
            { me: "Ms. Lee? I'm one of the new MBAs. I've heard the Industry Partner Project is how a lot of your interns started.", e: 'smile' }
          ] },
          { n: "She turns, appraises you in half a second, and — to your astonishment — smiles." },
          { c: 'grace', t: "Most people just tell me their CV. Walk with me." },
          { go: 'grace_talk' }
        ] },
      { t: "Ask Sophia to introduce you — she clearly knows her.", req: { 'sophia.trust': 8 }, add: { career: 4, 'sophia.trust': 3, 'sophia.friendship': 3 }, set: { recruiter_met: true, sophia_intro: true }, tag: "Sophia",
        then: [
          { c: 'sophia', e: 'smile', t: "She was my mentor's boss. Come on. Don't ramble." },
          { n: "Sophia introduces you like you're a sure thing, then steps back. She doesn't take credit." },
          { if: "S.flags.sophia_credit==='private'", then: [{ c: 'sophia', e: 'smirk', t: "(whispering) Now we're even for this afternoon." }] },
          { go: 'grace_talk' }
        ] },
      { t: "Hover nearby and wait for the right moment.",
        then: [
          { check: { stat: 'confidence', dc: 60, label: 'Confidence',
            pass: [{ n: "A gap opens. You step in, say your name and one good sentence. She nods. \"Find me at the partner evening.\" It's something." }, { add: { career: 3 } }, { set: { recruiter_seen: true } }],
            fail: [{ n: "The gap opens. The laser pointer guy steps into it. By the time he's done, she's gone." }, { add: { confidence: -2 } }] } }
        ] },
      { t: "Not tonight. Walk away.", add: { energy: 2 } }
    ] },
    { go: 'party_hub' }
  ],

  grace_talk: [
    { c: 'grace', t: "One question. I ask everyone the same one. What would you do if you weren't doing this?" },
    { if: "S.flags.grace_question", then: [{ th: "Priya warned me. Have a real answer." }] },
    { choice: [
      { t: "Give a real answer — something you've never said out loud.", req: { flag: 'grace_question', why: "Needs: Priya's tip from the coffee chat" }, add: { career: 7, confidence: 3 }, set: { grace_impressed: true }, tag: "Priya's tip",
        then: [
          { me: "Honestly? I'd open something small. A place people come back to. I like building things people actually use — not just models of them.", e: 'neutral' },
          { c: 'grace', t: "Interesting. Most people say 'travel the world'. Nobody means it." },
          { c: 'grace', t: "We're shortlisting first-years for an insight week. I'm going to remember you." },
          { memory: { id: 'grace_question', t: "Grace Lee's one question", d: "\"What would you do if you weren't doing this?\" You had a real answer." } }
        ] },
      { t: "\"Honestly? I'd still be doing this. I want Harbourline.\"", add: { career: 4 },
        then: [{ c: 'grace', t: "Commitment. Good. Slightly rehearsed, but good. Here's my card." }] },
      { t: "Make her laugh: \"Professional food critic. My friend Alex says the pay is terrible.\"", req: { confidence: 55 }, add: { career: 4, confidence: 2 }, set: { grace_laughed: true },
        then: [{ c: 'grace', t: "Ha. Honesty AND humour at a networking event. That's a rare combination. Here." }] }
    ] },
    { n: "She takes your number. Six minutes. You count them afterwards." },
    { go: 'party_hub' }
  ],

  p_marcus: [
    { n: "By the bar: a man in an open-collared shirt and a watch that costs more than your MBA, surrounded by laughing first-years. He's telling a story about a deal in Jakarta." },
    { if: "S.flags.met_marcus_early", then: [
      { n: "He spots you and stops mid-sentence." },
      { c: 'marcus', t: "Ride-share kid! You came. Most people don't. I told you that, didn't I?" },
      { add: { career: 2 } }
    ], else: [
      { c: 'marcus', t: "Marcus Wee. Class of 2019. I run Pinnacle Pay. You've probably used us without knowing it. That's the point of payments." }
    ] },
    { c: 'marcus', t: "I run a fellowship. Six first-years a year work with my team. Fifteen hours a week. S$1,500 a month. Real deals, real stakes." },
    { c: 'marcus', t: "Most of my fellows end up founders. Or very, very rich. Sometimes both." },
    { th: "S$1,500 a month. That's rent, sorted. But fifteen hours a week, in an MBA where Menon cold-calls..." },
    { choice: [
      { t: "\"I'm interested. What's the catch?\"", add: { career: 4 }, set: { marcus_fellowship: 'interested' },
        then: [
          { c: 'marcus', t: "The catch is I only take people who can handle both. Your grades drop, you're out. Your deal drops, you're out. Simple." },
          { c: 'marcus', t: "Applications close in week three. I'll send you the case." },
          { memory: { id: 'marcus_card', t: "Marcus Wee's black card", d: "S$1,500 a month. Fifteen hours a week. Applications in week three." } }
        ] },
      { t: "Ask him a hard question about his business.", req: { grades: 52 }, add: { career: 3, grades: 2 }, set: { marcus_fellowship: 'curious', marcus_questioned: true },
        then: [
          { me: "Your unit economics on cross-border payments — how do you stay profitable when the banks undercut you on FX?", e: 'neutral' },
          { n: "His smile flickers, then widens." },
          { c: 'marcus', t: "Volume. And relationships. And a few things I don't talk about at parties." },
          { if: "S.flags.met_priya", then: [{ th: "Priya said one of Harbourline's portfolio companies made her walk away. Pinnacle Pay is Harbourline-backed. Coincidence?" }, { set: { marcus_suspicion: true } }] },
          { c: 'marcus', t: "I like you. You're annoying. Annoying people make money. Week three." }
        ] },
      { t: "\"Thanks, but I'm here to learn first.\"", add: { grades: 2 }, set: { marcus_fellowship: 'declined' },
        then: [{ c: 'marcus', t: "Respect. Most people who say that are back in my inbox by midterms. Keep the card." }] }
    ] },
    { go: 'party_hub' }
  ],

  p_booth: [
    { n: "The photo booth is a velvet curtain, a ring light and a basket of props of increasingly questionable taste." },
    { c: 'maya', e: 'laugh', t: "Okay. Four shots. Pose one: serious MBA. Pose two: we just got Harbourline. Pose three: we just got fired. Pose four: free choice." },
    { n: "Pose one, you both look like hostages. Pose two, Maya screams. Pose three, she pretends to cry into a giant inflatable dollar sign." },
    { c: 'maya', t: "Pose four. Free choice. Go!" },
    { choice: [
      { t: "Pull her into a bear hug.", add: { 'maya.friendship': 4, 'maya.trust': 2 },
        then: [{ n: "The flash catches you both mid-laugh, her face squashed against your shoulder. It's a terrible photo. It's perfect." }] },
      { t: "Lean in close and look at her instead of the camera.", req: { 'maya.romance': 3 }, add: { 'maya.romance': 4 }, tag: "Romance",
        then: [
          { n: "The flash goes off. In the photo, she's laughing at the camera and you're looking at her." },
          { c: 'maya', e: 'shy', t: "...I'm keeping that one. Don't ask for it back." },
          { set: { booth_photo: 'romantic' } }
        ] },
      { t: "Grab the pirate hat and the moustache.", add: { 'maya.friendship': 3, confidence: 1 },
        then: [{ c: 'maya', e: 'laugh', t: "You look like a corporate pirate. Captain of Industry. I'm making this the group chat icon." }, { set: { pirate_icon: true } }] }
    ] },
    { n: "Outside the booth, Maya drops her voice to a conspiratorial whisper." },
    { c: 'maya', e: 'smirk', t: "Okay. Gossip. Do you want gossip? You want gossip." },
    { c: 'maya', t: "Alex and Sophia. Pre-MBA bootcamp. Last night of the programme. Rooftop. Somebody saw them kissing. And then they never spoke about it again. Like, ever." },
    { choice: [
      { t: "\"That explains everything.\"", add: { 'maya.friendship': 2 }, set: { alex_sophia_known: true },
        then: [{ c: 'maya', e: 'laugh', t: "RIGHT? The tension in that pitch room. I could have cut it with a lanyard." }] },
      { t: "\"Maybe that's their business, Maya.\"", add: { 'maya.trust': 2, 'alex.trust': 1, 'sophia.trust': 1 }, set: { alex_sophia_known: true, refused_gossip: true },
        then: [{ c: 'maya', e: 'shy', t: "...Yeah. You're right. I get excited. It's a flaw. Forget I said it. Except don't, because it's juicy." }] }
    ] },
    { memory: { id: 'photo_booth', t: "Four frames in a photo booth", d: "Serious, Harbourline, fired, and one you'll keep." } },
    { go: 'party_hub' }
  ],

  p_dj: [
    { n: "Alex is leaning over the DJ booth, deep in negotiation with a DJ who looks like he has given up on life." },
    { c: 'alex', e: 'smirk', t: "Perfect. You're here. I've convinced him to give us the mic for one song. One. Song. The cohort needs to see who we really are." },
    { c: 'dj', t: "Bro, one song. Then you go away forever." },
    { if: "S.flags.karaoke_promise", then: [{ c: 'alex', e: 'flirty', t: "I told you you'd hear it one day. Today is that day. You're welcome." }] },
    { choice: [
      { t: "Grab the second mic. Duet.", req: { confidence: 54 }, add: { confidence: 4, 'alex.friendship': 4, 'alex.romance': 3, energy: -4 }, set: { viral_duet: true }, tag: "Bold",
        then: [
          { n: "The opening bars of a 2000s power ballad roar across the rooftop. Alex is — infuriatingly — incredible. You are enthusiastic." },
          { n: "By the chorus, forty MBAs are singing along. By the bridge, someone is filming. By the final note, the DJ is crying a little." },
          { c: 'alex', e: 'laugh', t: "WE ARE LEGENDS. We are never living this down. I don't want to live it down." },
          { memory: { id: 'rooftop_duet', t: "The rooftop duet", d: "Forty MBAs on the chorus. Someone filmed it." } }
        ] },
      { t: "Hype him up from the crowd.", add: { 'alex.friendship': 3 },
        then: [
          { n: "Alex sings alone, pointing at you on every line about love and destiny. The crowd turns to look at you. You are now part of the act whether you like it or not." },
          { c: 'alex', e: 'flirty', t: "That one was for you, by the way. All of it. Especially the high note." }
        ] },
      { t: "Pull the plug. Save him from himself.", add: { 'alex.trust': 2, career: 1 },
        then: [
          { c: 'alex', e: 'sad', t: "Traitor. The partners are watching, though. You may have saved my career. I'll never forgive you." },
          { c: 'dj', t: "Thank you. Thank you so much." }
        ] }
    ] },
    { go: 'party_hub' }
  ],

  p_pool: [
    { place: 'pool' },
    { n: "Down by the infinity pool, a small crowd is laughing at a guy who has fallen in fully clothed. It's the laser pointer guy. The laser pointer is fine." },
    { n: "On a lounger nearby, half-hidden under a discarded blazer, something catches your eye: a leather notebook. Tabs. Neat handwriting on the spine. S.T." },
    { th: "Sophia's notebook. The five-year plan. She'll be losing her mind." },
    { n: "It's lying open, the pages fluttering in the breeze. Page forty-one is right there." },
    { choice: [
      { t: "Close it without looking. Find Sophia.", add: { 'sophia.trust': 8, 'sophia.friendship': 4 }, set: { notebook: 'returned' },
        then: [
          { place: 'rooftop' },
          { n: "You find her by the terrace, white-faced, checking under tables." },
          { c: 'sophia', e: 'surprised', t: "Oh my god. Where—" },
          { me: "Pool lounger. Closed. I didn't read it.", e: 'neutral' },
          { c: 'sophia', e: 'sad', t: "..." },
          { c: 'sophia', t: "Everything's in here. Every plan since I was twenty-two. If anyone in this cohort had read it..." },
          { c: 'sophia', e: 'smile', t: "Thank you. I mean it. I don't say that often. Ask anyone." },
          { memory: { id: 'notebook_returned', t: "The notebook by the pool", d: "You closed it without reading. Sophia won't forget." } }
        ] },
      { t: "Read page forty-one. Just one page.", add: { 'sophia.trust': 2 }, set: { notebook: 'read' },
        then: [
          { n: "Page forty-one. Neat handwriting, then a line crossed out so hard the pen tore the paper." },
          { n: "'Things I want that aren't on the plan: Learn to dive. Tell Mum and Dad they can stop working. Stop pretending the bootcamp didn't happen.'" },
          { th: "Oh. Oh, that's not a plan. That's a person." },
          { place: 'rooftop' },
          { n: "You find her by the terrace and hand it over. She's so relieved she doesn't think to ask whether you looked." },
          { c: 'sophia', e: 'smile', t: "Thank you. Seriously. Everything's in there." },
          { th: "Everything. Including things she'd never tell me. I'll have to live with that." }
        ] },
      { t: "Hand it to the event staff and walk away.", add: { career: 1 }, set: { notebook: 'staff' },
        then: [{ n: "The staff member promises to put it in lost property. Twenty minutes later, you hear Sophia's voice at the coat check, very calm and very dangerous." }] }
    ] },
    { place: 'rooftop' },
    { go: 'party_hub' }
  ],

  p_noah: [
    { n: "Noah has claimed the satay table like a medieval lord defending a castle. He is not, however, eating. He is staring at his phone." },
    { c: 'noah', e: 'smile', t: "Hey! Satay? I've been guarding the good peanut sauce. The second-years are animals." },
    { me: "Noah. What's on the phone?", e: 'neutral' },
    { c: 'noah', e: 'sad', t: "...Instagram. Clara. My ex. In London. She just got engaged." },
    { c: 'noah', t: "To a guy who works in private equity and runs marathons. For fun. On purpose." },
    { c: 'noah', e: 'smile', t: "It's fine. It's totally fine. We broke up a year ago. I'm happy for her. I'm going to eat eleven sticks of satay and be happy for her." },
    { choice: [
      { t: "Sit down and eat eleven sticks of satay with him.", add: { 'noah.friendship': 5, 'noah.trust': 3, money: -6 },
        then: [
          { n: "You don't say anything clever. You just eat satay, one stick at a time, until he starts laughing about the time Clara set his kitchen on fire making toast." },
          { c: 'noah', e: 'smile', t: "Thanks. Seriously. Everyone else here would've given me a pep talk with a framework in it." }
        ] },
      { t: "\"She called your chilli a hobby. Prove her wrong.\"", req: { flag: 'noah_sauce', why: "Needs: talking about Noah's chilli" }, add: { 'noah.trust': 5, 'noah.friendship': 2 }, set: { noah_motivated: true }, tag: "Callback",
        then: [
          { c: 'noah', e: 'surprised', t: "...You remembered that?" },
          { c: 'noah', e: 'laugh', t: "Okay. Okay, yes. A hundred jars a week. Three cafés. That's my marathon." },
          { memory: { id: 'noah_marathon', t: "Noah's marathon", d: "A hundred jars a week. Prove her wrong." } }
        ] },
      { t: "Take his phone away. \"No Instagram tonight.\"", add: { 'noah.friendship': 3 },
        then: [{ c: 'noah', e: 'laugh', t: "Fine, fine. Give it back by midnight, though. My mum sends me prayers at midnight and she'll think I'm dead." }] }
    ] },
    { go: 'party_hub' }
  ],

  p_dance: [
    { n: "The dance floor is fifty MBAs who've spent the day pretending to be serious and are now making up for it." },
    { if: "S.flags.drink==='tequila'", then: [{ n: "The tequila has opinions about your dancing. Strong ones. Mostly positive." }] },
    { choice: [
      { t: "Dance like nobody's watching.", add: { confidence: 3, energy: -2 },
        then: [{ n: "Somebody is definitely watching. Several somebodies. One of them starts copying you. Within two songs you've started a trend." }] },
      { t: "Pull Maya, Alex and Noah in with you.", add: { 'maya.friendship': 2, 'alex.friendship': 2, 'noah.friendship': 2 },
        then: [{ n: "For three songs, you're just four idiots in a circle under the Singapore sky, and it's the best you've felt in a year." }] },
      { t: "Ask Sophia to dance. She's standing at the edge.", req: { 'sophia.friendship': 4 }, add: { 'sophia.romance': 3, 'sophia.friendship': 2 }, tag: "Sophia",
        then: [
          { c: 'sophia', e: 'surprised', t: "I don't dance." },
          { me: "Everyone dances. Some people just do it badly with a notebook.", e: 'smirk' },
          { n: "She rolls her eyes. Then she puts her drink down. She is, it turns out, very good. She looks furious about it." }
        ] }
    ] },
    { go: 'party_hub' }
  ],

  party_late: [
    { n: "By eleven, the party starts breaking into smaller orbits. Your phone buzzes four times, almost at once." },
    { sms: 'maya', t: "Escaping to Satay Street, I'm STARVING. Then a walk by the bay? Come 🥺" },
    { if: "S.flags.viral_duet", then: [{ sms: 'alex', t: "Our duet has 2,000 views in the cohort chat. We're famous. Clarke Quay. Dancing. Celebrate with me." }], else: [{ sms: 'alex', t: "Clarke Quay. Dancing. You owe me a laksa rematch but I'll accept a dance." }] },
    { if: "S.flags.notebook==='returned'", then: [{ sms: 'sophia', t: "Staying on the terrace a bit longer. I owe you a drink. And a conversation." }], else: [{ sms: 'sophia', t: "Staying on the terrace a bit longer. Quieter here. If you want." }] },
    { if: "S.flags.p_noah", then: [{ sms: 'noah', t: "3am prata run. Roommate tradition. I need it tonight. (Negotiable. But I need it.)" }], else: [{ sms: 'noah', t: "3am prata run. Roommate tradition. Non-negotiable. (Negotiable.)" }] },
    { th: "Four invitations. One night. Choose wisely." },
    { choice: [
      { t: "Satay and a bay walk with Maya.", go: 'night_maya', cost: { energy: 8 }, set: { ch1_night: 'maya' }, tag: "Maya" },
      { t: "Dancing at Clarke Quay with Alex.", go: 'night_alex', cost: { energy: 12 }, set: { ch1_night: 'alex' }, tag: "Alex" },
      { t: "Stay on the terrace with Sophia.", go: 'night_sophia', req: { 'sophia.friendship': 4 }, cost: { energy: 4 }, set: { ch1_night: 'sophia' }, tag: "Sophia" },
      { t: "The 3 a.m. prata run with Noah.", go: 'night_noah', cost: { energy: 6 }, set: { ch1_night: 'noah' }, tag: "Noah" }
    ], q: "Who do you spend the rest of the night with?" }
  ]
});
