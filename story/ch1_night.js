/* Chapter 1 — Part D: the four night routes (each with its own twist), home, and the cliffhanger. */
STORY.scenes(1, {
  night_maya: [
    { place: 'satay' },
    { n: "Satay Street at midnight: smoke curling under strings of lights, plastic stools, uncles fanning charcoal like their lives depend on it." },
    { c: 'maya', e: 'laugh', t: "Twenty sticks, mixed, don't look at the menu, the menu is for tourists." },
    { add: { money: -16 } },
    { n: "The satay arrives charred and sweet. The peanut sauce is so good you briefly consider proposing to the uncle." },
    { if: "S.flags.booth_photo==='romantic'", then: [{ c: 'maya', e: 'shy', t: "I set the photo booth picture as my lock screen. Don't read into it. Okay, read into it a little." }] },
    { if: "S.flags.pirate_icon", then: [{ c: 'maya', e: 'laugh', t: "Captain of Industry is now the group chat icon. Forty-two people have reacted. You're a brand." }] },
    { c: 'maya', e: 'smile', t: "Okay. Confession time. Why Singapore? The real answer, not the interview one." },
    { choice: [
      { t: "Tell her the real answer: you were disappearing at your old job.", add: { 'maya.trust': 5, 'maya.romance': 3 },
        then: [
          { me: "I was good at my job. I was also slowly turning into a person who only talks about work. I wanted to find out who else I could be.", e: 'neutral' },
          { c: 'maya', e: 'sad', t: "...Yeah. Me too. My parents think I'm here for a promotion. I'm here because I forgot what I like." },
          { c: 'maya', e: 'smile', t: "Satay. I like satay. That's a start." }
        ] },
      { t: "Make her laugh: \"The satay. The MBA is a cover story.\"", add: { 'maya.friendship': 4, 'maya.romance': 1 },
        then: [{ c: 'maya', e: 'laugh', t: "Finally, an honest MBA student! I'm telling the admissions office." }] }
    ] },
    { n: "Her phone rings. RIYA, with a photo of two girls on a scooter. At 12:20 a.m. Singapore time." },
    { c: 'maya', e: 'surprised', t: "She never calls this late. Sorry — one second—" },
    { n: "You hear only Maya's half. Hindi, fast, then quieter. Then very quiet." },
    { c: 'maya', e: 'sad', t: "The groom's family moved the wedding. To February. The week of our first midterms. Because an astrologer said so." },
    { c: 'maya', t: "Riya's crying because she thinks I won't come. And she's right. I can't miss midterms in term one. Can I?" },
    { choice: [
      { t: "\"You'll regret missing the wedding more than any exam.\"", add: { 'maya.trust': 5, 'maya.friendship': 2 }, set: { maya_wedding: 'go' },
        then: [
          { if: "S.flags.told_maya_go_home", then: [{ c: 'maya', e: 'smile', t: "That's twice today you've told me to go. You're very bad at letting me be miserable." }] },
          { c: 'maya', e: 'sad', t: "Midterms are thirty percent." },
          { me: "Then we study on the plane. I'll make you flashcards.", e: 'smile' },
          { c: 'maya', e: 'surprised', t: "...You'd do that?" },
          { set: { promised_flashcards: true } }
        ] },
      { t: "\"Ask the programme office for a deferral. People must do it.\"", add: { 'maya.trust': 3, career: 1 }, set: { maya_wedding: 'deferral' },
        then: [{ c: 'maya', e: 'smile', t: "A deferral. Oh my god. I didn't even think of that. This is why I keep you around. Practical friend." }] },
      { t: "\"It's your call. I'll back whatever you choose.\"", add: { 'maya.friendship': 3 }, set: { maya_wedding: 'undecided' },
        then: [{ c: 'maya', e: 'smile', t: "That's very supportive and also no help at all. Thank you. I mean that both ways." }] }
    ] },
    { place: 'bay' },
    { n: "You walk off the food along the bay. The skyline reflects in the water like a second city upside down. Maya hums something under her breath. You recognise it: the song she sang at a stranger's wedding." },
    { c: 'maya', e: 'shy', t: "Can I say something weird? I talk to everyone. It's kind of my thing. But I don't usually... talk. Like this." },
    { choice: [
      { t: "Take her hand.", req: { 'maya.romance': 5, confidence: 50 }, add: { 'maya.romance': 6 }, set: { ch1_kiss: 'maya' }, tag: "Romance",
        then: [
          { n: "Her fingers lace through yours like they were waiting for an excuse." },
          { c: 'maya', e: 'shy', t: "Okay. Okay okay okay." },
          { n: "She stops under a lamp post, rises onto her toes, and kisses you — quick, warm, a little surprised at herself." },
          { c: 'maya', e: 'laugh', t: "I'm blaming the satay. And the moon. Mostly the moon." },
          { memory: { id: 'maya_bay', t: "The moon over Marina Bay", d: "Maya blamed the satay. Mostly the moon." } }
        ] },
      { t: "\"Then let's keep talking like this. Every week.\"", add: { 'maya.friendship': 5, 'maya.trust': 4 }, set: { maya_sundays: true },
        then: [
          { c: 'maya', e: 'smile', t: "Deal. Sunday nights. Satay and the truth. That's our thing now." },
          { memory: { id: 'maya_sundays', t: "Satay and the truth", d: "A standing Sunday-night deal with Maya." } }
        ] },
      { t: "Bump her shoulder. \"You're stuck with me now.\"", add: { 'maya.friendship': 3, 'maya.romance': 2 },
        then: [{ c: 'maya', e: 'laugh', t: "Good. I was going to adopt you either way." }] }
    ] },
    { n: "On the way back to the taxi rank, under the bridge, two familiar silhouettes. An olive jacket. A cream blouse. Standing very close, voices low and sharp." },
    { c: 'maya', e: 'surprised', t: "(whispering) Is that — Alex and Sophia? Are they fighting? Or... the other thing?" },
    { n: "Sophia says something you can't hear. Alex laughs, but it isn't his real laugh. She walks off. He doesn't follow." },
    { choice: [
      { t: "Pull Maya away before they see you.", add: { 'maya.trust': 2 }, set: { saw_bridge: 'left' },
        then: [{ c: 'maya', e: 'smirk', t: "Fine. But I'm thinking about it all night. You can't stop me thinking." }] },
      { t: "Go check on Alex.", add: { 'alex.trust': 3, 'alex.friendship': 2 }, set: { saw_bridge: 'checked' },
        then: [
          { c: 'alex', e: 'surprised', t: "Oh — hey. You two. Uh. How long were you—" },
          { me: "Long enough to see you're not okay. You want company?", e: 'neutral' },
          { c: 'alex', e: 'smile', t: "...No. But thanks. Seriously. Old stuff. It'll keep." }
        ] }
    ] },
    { go: 'ending' }
  ],

  night_alex: [
    { place: 'clarke' },
    { n: "Clarke Quay at midnight: neon shophouses, the river full of reflected light, six clubs fighting for your soul with bass." },
    { if: "S.flags.viral_duet", then: [
      { n: "A group of strangers at the club door recognise you. \"It's the rooftop duet!\" Someone asks for a selfie. Alex is unbearable about it." },
      { c: 'alex', e: 'laugh', t: "We have fans. I've waited my whole life for fans." }
    ], else: [
      { c: 'alex', e: 'smile', t: "You came. I had a bet with myself. I won. I'm buying." }
    ] },
    { if: "S.flags.alex_owes", then: [
      { c: 'alex', t: "And before you argue — I owe you for the café. I keep my debts. It's one of my three virtues." },
      { add: { 'alex.trust': 2 } }
    ] },
    { n: "He pulls you onto a dance floor that smells like sugar and bad decisions." },
    { choice: [
      { t: "Dance like nobody's watching.", add: { confidence: 3, 'alex.romance': 2 },
        then: [{ c: 'alex', e: 'laugh', t: "That is the worst dancing I've ever seen. I'm obsessed." }] },
      { t: "Let him lead.", add: { 'alex.romance': 3, 'alex.trust': 2 },
        then: [
          { n: "He's annoyingly good. One hand at your back, steering you through the crowd like he's done it a thousand times." },
          { c: 'alex', e: 'flirty', t: "See? Just trust me a little. You'd be surprised how far it gets you." }
        ] },
      { t: "Get the table upstairs and a bottle of something good.", cost: { money: 160 }, add: { 'alex.romance': 4, confidence: 2 }, set: { bought_bottle: true },
        then: [
          { n: "Ten minutes later you're on a velvet couch above the floor with a bottle and two glasses." },
          { c: 'alex', e: 'surprised', t: "Okay, I was wrong about you. You're not the careful one. You're dangerous." },
          { if: "S.flags.alex_layoff_known || S.flags.bill==='alex'", then: [{ th: "And he didn't have to pretend his card works. That's worth S$160." }] }
        ] }
    ] },
    { n: "At 1 a.m. his phone lights up on the table. SOPHIA. He looks at it. He lets it ring out. It lights up again." },
    { c: 'alex', e: 'neutral', t: "Ignore that." },
    { choice: [
      { t: "\"Is that about the bootcamp?\"", req: { flag: 'alex_sophia_known', why: "Needs: hearing the bootcamp gossip" }, add: { 'alex.trust': 4 }, set: { alex_told_bootcamp: true }, tag: "You know",
        then: [
          { c: 'alex', e: 'shy', t: "...Maya. Of course. Maya knows everything." },
          { c: 'alex', t: "One night. Last night of bootcamp. It was — good, actually. Then the next morning she said it was 'a strategic error' and we should 'move forward professionally'." },
          { c: 'alex', e: 'sad', t: "She calls when she's stressed. I don't pick up anymore. It's healthier. Supposedly." }
        ] },
      { t: "\"Take it. I'll get us water.\"", add: { 'alex.friendship': 2, 'sophia.trust': 1 },
        then: [
          { n: "When you get back, he's off the phone and looking at the river." },
          { c: 'alex', t: "She wanted to know if I'd 'already formed a team'. At 1 a.m. That's Sophia's version of a booty call." }
        ] },
      { t: "Say nothing. Pour him another drink.", add: { 'alex.romance': 2 } }
    ] },
    { n: "At 1:30 you spill outside onto the bridge, laughing. The river glows. Alex goes quiet, which you're learning is rare." },
    { if: "S.flags.alex_layoff_known", then: [
      { c: 'alex', e: 'sad', t: "You know the layoff thing. What you don't know is the severance runs out in May." },
      { c: 'alex', t: "If I don't land a paid internship by then, I can't do term three. I'd have to drop out. Go home. Tell everyone I 'decided the MBA wasn't for me'." },
      { th: "Charming, effortless Alex is one bad semester away from losing everything." },
      { set: { alex_deadline_known: true } }
    ], else: [
      { c: 'alex', e: 'sad', t: "Can I tell you something nobody here knows? I didn't leave tech by choice. Layoffs. Two hundred of us, one Zoom call." },
      { c: 'alex', t: "So the food-critic thing, the charm thing... it's easier than people asking what happened." },
      { set: { alex_layoff_known: true } }
    ] },
    { choice: [
      { t: "\"Then we make sure you land one. Together.\"", add: { 'alex.trust': 7, 'alex.friendship': 3 }, set: { alex_pact: true },
        then: [
          { c: 'alex', e: 'surprised', t: "You'd — you've known me for twenty-four hours." },
          { me: "Best twenty-four hours of my year so far.", e: 'smile' },
          { c: 'alex', e: 'shy', t: "...Okay. Deal. But if you get Harbourline and I don't, I'm crying at your desk." }
        ] },
      { t: "\"For what it's worth, I like the guy under the charm more.\"", req: { 'alex.romance': 6 }, add: { 'alex.romance': 5, 'alex.trust': 4 }, tag: "Romance",
        then: [{ c: 'alex', e: 'surprised', t: "Don't. You'll ruin my whole brand. I've worked very hard on being effortless." }] },
      { t: "\"Thanks for telling me. Your secret's safe.\"", add: { 'alex.trust': 5 },
        then: [{ c: 'alex', e: 'shy', t: "...Yeah. I believe that. Weirdly." }] }
    ] },
    { n: "He's standing very close now. The neon paints half his face pink." },
    { choice: [
      { t: "Kiss him.", req: { 'alex.romance': 10 }, add: { 'alex.romance': 6 }, set: { ch1_kiss: 'alex' }, tag: "Romance",
        then: [
          { n: "He laughs softly into it, surprised, then kisses you back like he's been thinking about it since the kaya toast." },
          { c: 'alex', e: 'flirty', t: "Well. That's going to make group projects very interesting." },
          { memory: { id: 'alex_bridge', t: "Neon on the river bridge", d: "Alex stopped being effortless for one minute." } }
        ] },
      { t: "Grin and step back. \"Ask me again after the laksa rematch.\"", add: { 'alex.romance': 2, confidence: 2 }, set: { alex_rematch: true },
        then: [{ c: 'alex', e: 'smirk', t: "Ooh. Conditions. Nobody gives me conditions. Fine. Rematch is Saturday." }] }
    ] },
    { go: 'ending' }
  ],

  night_sophia: [
    { place: 'rooftop' },
    { n: "The terrace is almost empty. The music is a dull heartbeat through the glass. Sophia has her shoes off and her notebook, for once, closed on her lap." },
    { if: "S.flags.sophia_credit==='confronted'", then: [
      { c: 'sophia', e: 'smirk', t: "The person who corrected me in front of the career office. Come to finish the job?" },
      { me: "Came to see if the front-runner ever stops running.", e: 'smirk' },
      { c: 'sophia', e: 'laugh', t: "...Fair. Sit." }
    ], else: [
      { c: 'sophia', e: 'smile', t: "You came. Most people only want to talk to me when there's a deadline." }
    ] },
    { if: "S.flags.notebook==='returned'", then: [
      { c: 'sophia', t: "I've been thinking about the notebook. You could have read it. Anyone else would have." },
      { c: 'sophia', e: 'shy', t: "So I'll tell you what's on page forty-one myself. It seems fair." },
      { c: 'sophia', t: "Things I want that aren't on the plan. Learn to dive. Tell my parents they can stop working. And... stop pretending something didn't happen." },
      { add: { 'sophia.trust': 4 } }
    ] },
    { if: "S.flags.notebook==='read'", then: [
      { c: 'sophia', t: "Thank you again for finding the notebook. You didn't — you didn't look, did you?" },
      { choice: [
        { t: "Tell the truth. You read page forty-one.", add: { 'sophia.trust': -4, 'sophia.romance': 2 }, set: { notebook_confessed: true },
          then: [
            { c: 'sophia', e: 'angry', t: "..." },
            { c: 'sophia', e: 'sad', t: "Of course you did. Of course." },
            { n: "A long silence. The light show starts over the bay. She watches it instead of you." },
            { c: 'sophia', t: "...You could have lied. That would have been easier for both of us." },
            { c: 'sophia', e: 'smile', t: "I hate that this makes me trust you more. Learn to dive. Yes. I want to learn to dive." },
            { add: { 'sophia.trust': 8 } }
          ] },
        { t: "\"No. Of course not.\"", add: { 'sophia.trust': 2 }, set: { notebook_lie: true },
          then: [
            { c: 'sophia', e: 'smile', t: "Good. Thank you. I knew you wouldn't." },
            { th: "She believes me. That's going to be a problem one day." }
          ] }
      ] }
    ] },
    { c: 'sophia', t: "Do you know what else is in the notebook? A plan. Year by year. Internship, offer, promotion, director by thirty-five." },
    { if: "S.flags.sophia_stall_known", then: [
      { c: 'sophia', e: 'sad', t: "You know about the stall. Every page is so they can stop. My dad's back is getting worse. He'd never admit it." }
    ], else: [
      { c: 'sophia', e: 'sad', t: "My parents run a hawker stall in Toa Payoh. Same stall, thirty years. Every page of this notebook is so they never have to work that hard again." },
      { set: { sophia_stall_known: true } }
    ] },
    { choice: [
      { t: "\"Does the plan have anything in it for you?\"", add: { 'sophia.trust': 6, 'sophia.romance': 3 },
        then: [
          { c: 'sophia', e: 'surprised', t: "..." },
          { c: 'sophia', e: 'shy', t: "Nobody's ever asked that. My mother asks if I'm eating. My old boss asked if I was billable. Nobody asks if I want anything." }
        ] },
      { t: "\"Then let's make sure the plan works. Together.\"", add: { 'sophia.trust': 4, 'sophia.friendship': 4, career: 2 }, set: { sophia_alliance: true },
        then: [{ c: 'sophia', e: 'smile', t: "A study partner who isn't intimidated by me. That's rarer than you'd think." }] }
    ] },
    { if: "S.flags.alex_sophia_known", then: [
      { choice: [
        { t: "Ask about Alex. Gently.", req: { 'sophia.trust': 10 }, add: { 'sophia.trust': 3 }, set: { sophia_told_bootcamp: true }, tag: "Ask",
          then: [
            { c: 'sophia', e: 'angry', t: "Maya. I swear that woman runs an intelligence agency." },
            { c: 'sophia', e: 'sad', t: "...It was one night. It was a mistake. A strategic one. I told him so the next morning." },
            { c: 'sophia', t: "He laughed like it didn't matter. That's the problem with Alex. You never know if anything matters to him." },
            { th: "From what I've seen tonight, I think it mattered to both of them." }
          ] },
        { t: "Leave it alone.", add: { 'sophia.friendship': 1 } }
      ] }
    ] },
    { n: "Below you, a light show starts over the bay, beams of colour sweeping the water. Sophia watches it like she's never let herself watch it before." },
    { choice: [
      { t: "Kiss her.", req: { 'sophia.romance': 3, 'sophia.trust': 10, confidence: 52 }, add: { 'sophia.romance': 7 }, set: { ch1_kiss: 'sophia' }, tag: "Romance",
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
    { n: "Her phone buzzes on the railing. She reads it, and her face changes." },
    { c: 'sophia', e: 'sad', t: "My mum. Dad's back went again tonight. The stall's closed tomorrow. First time in eleven years." },
    { choice: [
      { t: "\"Want me to come with you to check on them tomorrow?\"", add: { 'sophia.trust': 5, 'sophia.romance': 2 }, set: { offered_stall_visit: true },
        then: [{ c: 'sophia', e: 'surprised', t: "...You'd come to Toa Payoh at 7 a.m. on a Sunday? For my parents?" }, { c: 'sophia', e: 'smile', t: "Maybe. I'll text you. Don't make it weird." }] },
      { t: "\"He'll be okay. And you don't have to carry everything alone.\"", add: { 'sophia.trust': 3 },
        then: [{ c: 'sophia', e: 'smile', t: "That's what people say. But you say it like you mean it. Thank you." }] }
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
          { if: "S.flags.p_noah", then: [
            { c: 'noah', e: 'sad', t: "You know I did. Clara. Study group, term one. Engaged to a marathon man now. You were there for the satay of mourning." }
          ], else: [
            { c: 'noah', e: 'shy', t: "...Maybe. Last year. Clara. It's complicated. She's in London now. Engaged, as of tonight. To a guy who runs marathons for fun." }
          ] },
          { c: 'noah', e: 'smile', t: "I'm okay. Actually okay. Ask me again after more prata." }
        ] },
      { t: "Ask him how to actually survive first year.", add: { 'noah.friendship': 3, grades: 2, career: 2 },
        then: [
          { c: 'noah', t: "Sleep is a currency. Spend it on purpose. Pick three things you'll be great at and let the rest be fine." },
          { c: 'noah', e: 'smile', t: "And call your mum. People forget. Don't forget." }
        ] }
    ] },
    { c: 'noah', t: "Can I run something by you? Business thing. You're the only person I trust who isn't my mother." },
    { c: 'noah', t: "The cafés want a hundred jars a week. I need a commercial kitchen. Rent's S$1,200 a month. I've got half." },
    { if: "S.flags.helped_noah_sauce", then: [{ c: 'noah', e: 'smile', t: "You've seen how it works. Forty jars in two hours and only one blender incident." }] },
    { choice: [
      { t: "Invest S$500 for a share of Noah's Ark Chilli.", cost: { money: 500 }, add: { 'noah.trust': 8, 'noah.friendship': 4 }, set: { noah_invest: 500 }, tag: "Invest",
        then: [
          { c: 'noah', e: 'surprised', t: "Wait. You're serious? You just paid rent!" },
          { me: "Five hundred for five percent. And I want a jar with my name on it.", e: 'smile' },
          { c: 'noah', e: 'laugh', t: "DEAL. Oh my god. I have an investor. I have a cap table. I'm going to write it on a napkin." },
          { n: "He does. You both sign it in curry." },
          { memory: { id: 'napkin_cap_table', t: "The napkin cap table", d: "S$500 for five percent of Noah's Ark Chilli. Signed in curry." } }
        ] },
      { t: "Offer your time instead: operations, numbers, sales.", req: { career: 15 }, add: { 'noah.trust': 6, career: 2 }, set: { noah_invest: 'time' },
        then: [
          { c: 'noah', e: 'smile', t: "Sweat equity. The MBA way. Okay. You're head of operations. Your first job: find us a kitchen we can afford." },
          { th: "I've had a business partner for one hour and I already have homework." }
        ] },
      { t: "Be honest: you can't afford it right now.", add: { 'noah.trust': 3 }, set: { noah_invest: 'no' },
        then: [{ c: 'noah', e: 'smile', t: "That's fair. Honestly, that's the right answer. Rent day. I'd have said no too." }] }
    ] },
    { n: "By the third plate, you're both laughing so hard the uncle brings extra curry just to make you stop." },
    { place: 'corridor' },
    { n: "3:40 a.m. Fourteenth floor. The corridor light flickers. Sitting on a plastic stool outside her door, in a dressing gown, fanning herself: Aunty Rosie." },
    { c: 'rosie', t: "Aiyoh. You two. Smell like curry. Prata, the corner shop? He uses too much ghee. In my time, I made better." },
    { c: 'noah', e: 'surprised', t: "In your time?" },
    { c: 'rosie', t: "Thirty-one years, Rosie's Kitchen, Bugis. Best mee rebus in the east. Closed when my husband passed. The kitchen is still there. Empty. My nephew wants to sell." },
    { if: "S.flags.helped_rosie || (S.flags.met_rosie && !S.flags.ignored_rosie)", then: [
      { n: "Noah looks at you. You look at Noah. You are both thinking the same thing." },
      { me: "Aunty — would you ever rent that kitchen? To someone who'd look after it?", e: 'smile' },
      { c: 'rosie', t: "To the chilli boy? Who makes the whole corridor sneeze?" },
      { c: 'rosie', t: "...Hmm. For you, maybe. You carried my durian. Come Sunday. I'll show you. No promise." },
      { set: { rosie_kitchen: true } },
      { add: { 'noah.trust': 4, 'noah.friendship': 3 } },
      { c: 'noah', e: 'laugh', t: "(whispering) Did you just find us a commercial kitchen at 3:40 a.m. in a corridor?" },
      { memory: { id: 'rosies_kitchen', t: "Rosie's Kitchen", d: "Thirty-one years of mee rebus. Maybe a new life for Noah's chilli." } }
    ], else: [
      { n: "Noah's eyes go wide. He opens his mouth. Aunty Rosie looks at you, then at him, then back at you." },
      { c: 'rosie', t: "Don't even ask. I don't rent to people who don't carry durian." },
      { th: "The staircase. She's never going to let that go. Maybe I can earn it back." }
    ] },
    { c: 'noah', e: 'smile', t: "You know what, I was worried about getting a roommate. But you're alright. You're actually alright." },
    { add: { 'noah.friendship': 4, energy: -3 } },
    { memory: { id: 'noah_prata', t: "3 a.m. prata, roommate rules", d: "Rule three exists to be broken." } },
    { go: 'ending' }
  ],

  ending: [
    { fade: "Home|Bugis · 3:50 a.m." },
    { place: 'bedroom' },
    { n: "You tiptoe in, shoes in hand. The fan is spinning. The city is still glowing outside the window like it never got the memo about sleep." },
    { if: "S.flags.ch1_night==='noah'", then: [{ n: "Noah collapses onto the sofa, mumbles 'best night', and is asleep before he finishes the word 'night'." }] },
    { if: "S.flags.ch1_night!=='noah'", then: [
      { c: 'noah', e: 'smirk', t: "(from the sofa, eyes closed) Confess." },
      { if: "S.flags.ch1_kiss", then: [
        { me: "Nothing happened.", e: 'shy' },
        { c: 'noah', e: 'laugh', t: "You're smiling like a lunatic. Something happened. I'll get it out of you over kopi." }
      ], else: [
        { me: "Just a good night. A really good night.", e: 'smile' },
        { c: 'noah', e: 'smile', t: "Those are the best ones. Go to sleep, legend." }
      ] }
    ] },
    { th: "Day one. I won some, I lost some, and I definitely spent too much." },
    { if: "S.stats.money < 3300", then: [{ th: "My bank balance looks like it also went to a rooftop party. I need a plan for money. Soon." }] },
    { th: "But for the first time in years, I can't wait for tomorrow." },
    { n: "Your phone lights up on the pillow." },
    { if: "S.flags.ch1_night==='maya'", then: [{ sms: 'maya', t: "Home safe? Sunday. Satay. Truth. Don't forget 🌙" }] },
    { if: "S.flags.ch1_night==='alex'", then: [{ sms: 'alex', t: "My feet hate you. The rest of me doesn't. Laksa rematch, Saturday. Wear sensible shoes." }] },
    { if: "S.flags.ch1_night==='sophia'", then: [{ sms: 'sophia', t: "Study session, Thursday, library level 4. I booked the good room. That's not a date. (It's a little bit a date.)" }] },
    { if: "S.flags.ch1_night==='noah'", then: [{ sms: 'noah', t: "(from the next room) you're alright. goodnight. label your food." }] },
    { n: "Then another notification. Unknown number." },
    { if: "S.flags.grace_impressed", then: [
      { sms: 'recruiter', t: "Hi {name}, Grace Lee, Harbourline. I don't usually do this the same night." },
      { sms: 'recruiter', t: "Our first-year insight week has twelve places. I'd like one of them to be yours. Interview Thursday, 4 p.m." },
      { th: "Thursday. 4 p.m. Harbourline. Me." },
      { set: { harbourline_interview: true } }
    ], else: [
      { if: "S.flags.recruiter_met", then: [
        { sms: 'recruiter', t: "Hi {name}, this is Grace Lee from Harbourline Capital. Good to meet you tonight." },
        { sms: 'recruiter', t: "We're shortlisting first-years for an insight week. Coffee next week?" },
        { th: "...It's 3:52 a.m. and Harbourline Capital wants coffee. With me." }
      ], else: [
        { if: "S.stats.career >= 20", then: [
          { sms: 'recruiter', t: "Hi {name}, I'm a recruiter with Strand & Pike Consulting. We saw your profile in the SMU cohort book. Quick chat next week?" },
          { th: "Someone read the cohort book. Someone read my page in the cohort book." },
          { set: { strand_contact: true } }
        ], else: [
          { sms: 'maya', t: "PS. The Harbourline lady asked who gave the pitch close today. I gave her your name. You're welcome 😌" },
          { th: "Maya, you absolute legend." },
          { add: { 'maya.friendship': 2 } }
        ] }
      ] }
    ] },
    { choice: [
      { t: "Reply right now. Concise, confident, keen.", add: { career: 3, energy: -2 }, set: { replied_now: true },
        then: [{ sms: 'me', t: "Thank you — I'd love that. Any time works." }, { th: "Sent. At 3:53 a.m. Very professional." }] },
      { t: "Save it. Reply in the morning, when you can think.", add: { energy: 5 },
        then: [{ th: "Tomorrow. One thing at a time." }] }
    ] },
    { n: "You're almost asleep when the laptop on your desk chimes. An email. 3:58 a.m. Who sends emails at 3:58 a.m.?" },
    { n: "FROM: Prof. R. Menon. SUBJECT: Monday." },
    { n: "\"Class of 2027. Monday, 8:30 a.m., Strategy Core. Case attached: Harbourline Capital and the Pinnacle Pay acquisition.\"" },
    { if: "S.flags.menon==='impressed'", then: [{ n: "\"{name} will open. I expect footnotes.\"" }] },
    { if: "S.flags.menon==='caught' || S.flags.menon==='honest'", then: [{ n: "\"{name} will open. As promised.\"" }] },
    { if: "S.flags.menon!=='impressed' && S.flags.menon!=='caught' && S.flags.menon!=='honest'", then: [{ n: "\"{name} will open. Don't say Starbucks.\"" }] },
    { n: "\"One more thing. The Programme Office has asked me to announce the Industry Partner Project format. This year, Harbourline will take only ONE team. Team leads, by vote of the cohort on Friday: {name} and Sophia Tan.\"" },
    { n: "\"You have until Friday to build your teams. Choose carefully. Not everyone you like will choose you.\"" },
    { th: "One team. Me or Sophia. And everyone I met tonight is going to have to pick a side." },
    { if: "S.flags.marcus_fellowship==='interested' || S.flags.marcus_questioned", then: [{ th: "And the case is about Pinnacle Pay. Marcus Wee's company. The man who offered me a job three hours ago." }] },
    { n: "Your phone buzzes one last time." },
    { if: "S.flags.ch1_kiss==='sophia'", then: [
      { sms: 'sophia', t: "Did you see Menon's email." },
      { sms: 'sophia', t: "This complicates page forty-two." }
    ], else: [
      { if: "S.flags.notebook==='returned' || S.flags.sophia_alliance", then: [
        { sms: 'sophia', t: "Saw the email. I owe you, so I'll say it straight: I want that Harbourline slot. I'd rather win it with you than against you." },
        { sms: 'sophia', t: "Think about it. Friday." }
      ], else: [
        { if: "S.flags.sophia_credit==='confronted'", then: [
          { sms: 'sophia', t: "Saw the email. Good. I was hoping it would be you." },
          { sms: 'sophia', t: "I don't lose twice in one week." }
        ], else: [
          { sms: 'sophia', t: "Saw Menon's email. So. Friends or rivals?" },
          { sms: 'sophia', t: "Decide by Friday." }
        ] }
      ] }
    ] },
    { n: "You stare at the ceiling. Outside, the first bird of the morning starts up, ridiculously early, like it also has a case to read." },
    { memory: { id: 'first_night', t: "The first night", d: "One suitcase, one city, and already a rivalry for the only door that matters." } },
    { end: true }
  ]
});
