/* Chapter 9 — Part D: the weekend, the family call (c9_family) and relationship plans (c9_together).
   Partners have their own offers and make their own decisions. Staying single is a full, happy route. */
STORY.scenes(9, {
  c9_weekend: [
    { fade: "Saturday|The last free weekend of summer" },
    { place: 'corridor' },
    { n: "Saturday morning. Aunty Rosie is in the corridor watering plants that are already drowning, which means she wants to talk." },
    { c: 'rosie', t: "You look thin. Offer season, ah? Everybody on this floor looks thin in August." },
    { choice: [
      { t: "Spend the day at Rosie's Kitchen with Noah. There's a catering order for eighty.", add: { energy: -5, money: 80, 'noah.friendship': 2 }, set: { c9_sat: 'kitchen' }, go: 'c9_sat_kitchen', tag: "+S$80" },
      { t: "Go to Toa Payoh and help the Tans at the stall.", add: { energy: -4 }, set: { c9_sat: 'tans' }, go: 'c9_sat_tans' },
      { t: "Spend the day with your partner.", if: "S.flags.c9_partner", add: { energy: 3 }, set: { c9_sat: 'partner' }, go: 'c9_sat_partner' },
      { t: "Do absolutely nothing. Sleep, read, and eat Rosie's leftovers.", add: { energy: 12 }, set: { c9_sat: 'rest' }, go: 'c9_sat_rest' }
    ], q: "Your Saturday" }
  ],

  c9_sat_kitchen: [
    { place: 'kitchen' },
    { n: "Rosie's Kitchen at full steam: eighty boxes of nasi lemak for a company event, Rosie shouting instructions in three languages, and Noah carrying trays like it's a sport." },
    { if: "S.flags.c9_noah==='go'", then: [
      { c: 'rosie', t: "When Noah goes to Penang, who will carry my trays? Who will burn my toast? Hm?" },
      { c: 'noah', e: 'sad', t: "Aunty. You're making it hard to leave." },
      { c: 'rosie', t: "Good. Should be hard. Easy things are not worth anything." }
    ], else: [
      { c: 'rosie', t: "Noah stays one more year. Good. My trays are happy. My toast is sad." }
    ] },
    { choice: [
      { t: "Ask Rosie to teach you her sambal properly, start to finish.", add: { 'noah.friendship': 1, confidence: 1 }, memory: { id: 'c9_sambal', t: "Rosie's sambal", d: "The recipe, start to finish. You're sworn to secrecy." },
        then: [{ c: 'rosie', t: "Okay. But if you tell anyone, I disown you. I will adopt Noah's cat." }] },
      { t: "Help Noah plan his farewell, or his first week at the new job.", add: { 'noah.trust': 3 },
        then: [{ c: 'noah', e: 'smile', t: "A list. You made me a list. This is the most romantic thing anyone's done for me this year, and that's a sad statement." }] }
    ], q: "In the kitchen" },
    { go: 'c9_family' }
  ],

  c9_sat_tans: [
    { place: 'stall' },
    { n: "The Toa Payoh hawker centre at eleven: ceiling fans, clattering trays, a queue that knows exactly what it wants. Mrs. Tan hands you an apron before you've said hello." },
    { if: "S.flags.c9_job==='none' && S.flags.c9_good", then: [{ c: 'mrtan', t: "The trolley! I use every day. Back much better. Don't tell my wife I said so." }] },
    { if: "S.flags.date_with==='sophia' || S.flags.c8_truth==='sophia'", then: [
      { c: 'sophia', e: 'neutral', t: "Ma keeps telling customers I'm 'a very big MBA'. I've asked her to stop. She's started telling them louder." }
    ] },
    { c: 'mrstan', t: "Sophia has an offer, you know. Hong Kong also, maybe. Her father says go. I say go. Then at night I cannot sleep." },
    { choice: [
      { t: "\"She'd come back for you. She always does.\"", add: { 'sophia.trust': 2 },
        then: [{ c: 'mrstan', t: "That's the problem. I want her to go and not worry. She cannot do that. Like her father." }] },
      { t: "Quietly take over the rice pot so Mr. Tan doesn't lift it.", add: { 'sophia.friendship': 2, energy: -2 },
        then: [{ n: "Mr. Tan watches you lift it, grunts, and gives you a free bowl of curry chicken. This is the highest honour the stall awards." }] }
    ], q: "At the stall" },
    { go: 'c9_family' }
  ],

  c9_sat_partner: [
    { place: 'eastcoast' },
    { n: "East Coast Park. Rented bikes, a shared bag of fried bananas and the sea doing its slow grey breathing." },
    { if: "S.flags.c9_partner==='maya'", then: [{ c: 'maya', e: 'laugh', t: "You know what I love about today? Nobody is networking. Nobody. I checked." }] },
    { if: "S.flags.c9_partner==='alex'", then: [{ c: 'alex', e: 'smile', t: "I've planned nothing. On purpose. This is me growing as a person." }] },
    { if: "S.flags.c9_partner==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I left my notebook at home. It felt like leaving a limb. I'm fine. I'm completely fine." }] },
    { choice: [
      { t: "Race them to the next lamp post, badly.", run: "var k=S.flags.c9_partner; if(k && S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+2);", add: { energy: -2, confidence: 1 } },
      { t: "Sit on the sea wall and ask what they actually want next year.", run: "var k=S.flags.c9_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+3);",
        then: [{ n: "They start to answer, stop, and say, \"Can we talk about that properly tonight? I have news.\"" }] }
    ], q: "By the sea" },
    { go: 'c9_family' }
  ],

  c9_sat_rest: [
    { place: 'room' },
    { n: "You sleep until eleven. You read half a novel. You eat Rosie's leftover curry standing at the fridge like a raccoon. Nobody needs anything from you for eight whole hours." },
    { choice: [
      { t: "Write down what you actually want next year, without thinking about what sounds impressive.", add: { confidence: 2 }, set: { c9_wishlist: true },
        then: [{ n: "The list surprises you. It's shorter than you expected, and it has more people on it than job titles." }] },
      { t: "Nap again. You've earned it.", add: { energy: 4 } }
    ], q: "A slow Saturday" },
    { go: 'c9_family' }
  ],

  /* ---------- The family call ---------- */
  c9_family: [
    { fade: "Sunday|8:00 p.m. · Video call" },
    { place: 'bedroom' },
    { n: "Mum's face fills the screen, too close, as usual. Behind her, the edge of the kitchen and Papa pretending not to listen from the sofa." },
    { if: "S.flags.c5_family==='pressure'", then: [
      { c: 'mum', t: "Beta! So? Offer? Mrs. Kapoor's son got one in June. June! I didn't say anything. I'm just saying." }
    ] },
    { if: "S.flags.c5_family==='honest'", then: [
      { c: 'mum', t: "Since you told me the truth in October, I promised myself I'd ask fewer questions. So. One question. How are you, really?" }
    ] },
    { if: "S.flags.c5_family!=='pressure' && S.flags.c5_family!=='honest'", then: [
      { c: 'mum', t: "There you are! Eat something while we talk. I can see you're not eating. I can always see." }
    ] },
    { choice: [
      { t: "Tell her the whole truth: the offers, the uncertainty, the parts that scare you.", add: { confidence: 1 }, set: { c9_fam_honest: true },
        then: [{ c: 'mum', t: "Okay. Okay. That's a lot. Thank you for telling me the real version." }] },
      { t: "Only the good news. She worries enough.", add: { energy: 1 },
        then: [{ c: 'mum', t: "Very good. Very good. You sound tired, though. I can hear tired." }] },
      { t: "Ask about her and Papa first.", add: { energy: 2 }, set: { c9_fam_asked: true },
        then: [{ c: 'mum', t: "Papa's knee operation is in November. It's nothing. It's routine. He's being a baby about it." }] }
    ], q: "How you start" },
    { if: "!S.flags.c9_fam_asked", then: [{ c: 'mum', t: "Also, Papa's knee operation is in November. Routine. Don't panic. He's panicking enough for the family." }] },
    { if: "S.flags.c9_partner", then: [
      { c: 'mum', t: "And this person you mention without mentioning. When do we meet them? On video, at least. I'll dress nicely." },
      { choice: [
        { t: "Tell her about them properly, and promise a video call.", add: { confidence: 1 }, set: { c9_fam_partner: 'open' },
          run: "var k=S.flags.c9_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+2);",
          then: [{ c: 'mum', t: "Finally! I'll tell your father. He'll pretend he's not interested. He's very interested." }] },
        { t: "\"Soon, Mum. When it's the right time.\"", set: { c9_fam_partner: 'later' },
          then: [{ c: 'mum', t: "Hm. The right time. Your father said that for two years before he introduced me to his mother." }] }
      ], q: "The question" }
    ], else: [
      { c: 'mum', t: "And... anyone special? Your cousin Neha met someone at a wedding. Weddings, beta. That's where it happens." },
      { choice: [
        { t: "\"I'm genuinely happy on my own right now, Mum.\"", add: { confidence: 2 }, set: { c9_fam_single: 'clear' },
          then: [{ c: 'mum', t: "...Okay. You sound happy. That's what I want. Mostly. I'll stop. For this call." }] },
        { t: "Laugh and tell her about Noah's chilli empire instead.", add: { 'noah.friendship': 1 },
          then: [{ c: 'mum', t: "Noah! Tell Noah I want six jars. And tell him to find you someone nice." }] }
      ], q: "The question" }
    ] },
    { c: 'mum', t: "Your cousin's company in Pune is hiring. Good salary. Near home. Papa says I shouldn't mention it. I'm mentioning it." },
    { choice: [
      { t: "\"My life is here, for now. I'll come home for Papa's surgery, and I'll keep coming home.\"", set: { c9_fam_choice: 'here' }, add: { confidence: 1 } },
      { t: "\"Honestly, I've been thinking about coming home after graduation.\"", set: { c9_fam_choice: 'home' }, add: { energy: 2 } },
      { t: "\"Mum, please. Let me plan my own life.\"", set: { c9_fam_choice: 'boundary' }, add: { confidence: 2 } }
    ], q: "Home" },
    { run: "var F=S.flags; if(F.c9_fam_choice==='home') F.c9_family='home_pull'; else if(F.c9_fam_choice==='boundary') F.c9_family = (F.c5_family==='honest' && F.c9_fam_honest) ? 'blessing' : 'tension'; else F.c9_family = (F.c5_family==='pressure' && !F.c9_fam_honest) ? 'tension' : 'blessing';" },
    { if: "S.flags.c9_family==='blessing'", then: [
      { if: "S.flags.c9_fam_choice==='boundary'", then: [{ c: 'mum', t: "...You're right. You told me the truth in October, and you told me the truth tonight. I trust you. I'll still send articles." }] },
      { c: 'mum', t: "Then do it properly, beta. Wherever you are. We're proud of you. Papa, say it. ...He's nodding. That's him saying it." }
    ] },
    { if: "S.flags.c9_family==='home_pull'", then: [
      { c: 'mum', t: "Really? You mean it? Don't say it if you don't mean it. I'll start cleaning your room tonight." },
      { th: "I said it out loud. Now I have to find out whether I meant it." }
    ] },
    { if: "S.flags.c9_family==='tension'", then: [
      { c: 'mum', t: "Fine. Fine. I'm only your mother. I only want what's good for you." },
      { n: "The call ends a little too fast. You sit in the dark for a while afterwards, holding the phone." }
    ] },
    { choice: [
      { t: "Send S$500 home towards Papa's surgery.", cost: { money: 500 }, set: { c9_sent_home: true }, add: { confidence: 1 }, tag: "S$500",
        then: [{ sms: 'mum', t: "Beta, you didn't have to. Papa says thank you and also that you should have bought yourself shoes. We love you." }] },
      { t: "Book a flight home for the surgery in November.", cost: { money: 420 }, set: { c9_flight_home: true }, tag: "S$420",
        then: [{ sms: 'mum', t: "You're coming!! I'm making a list of what you'll eat. It's a long list." }] },
      { t: "Text her later: 'Love you. Sorry I was short.'", if: "S.flags.c9_family==='tension'", add: { confidence: 1 }, set: { c9_fam_repair: true },
        then: [{ sms: 'mum', t: "Love you too. I was also short. We are a short family. Eat something." }] },
      { t: "Leave it there for tonight.", add: { energy: 2 } }
    ], q: "After the call" },
    { memory: { id: 'c9_mum_call', t: "Sunday, eight o'clock", d: "Mum, too close to the camera. Papa pretending not to listen." } },
    { go: 'c9_noah_talk' }
  ],

  /* ---------- Relationship plans ---------- */
  c9_heart: [
    { if: "S.flags.c9_partner", go: 'c9_heart_partner' },
    { if: "['maya','alex','sophia'].indexOf(S.flags.c7_spark)>=0", go: 'c9_spark' },
    { go: 'c9_single' }
  ],

  c9_heart_partner: [
    { fade: "Tuesday|Gardens by the Bay · 8:30 p.m." },
    { place: 'gardens' },
    { run: "var F=S.flags, k=F.c9_partner, r=S.rel[k]||{trust:0}; if(k==='maya') F.c9_p_stays = !!(F.maya_wedding_help || F.c8_truth==='maya' || r.trust>=45); if(k==='alex') F.c9_p_stays = !!(F.hawkr_prize || (F.c9_job==='hawkr' && F.c9_good) || (F.c8_truth==='alex' && !!F.c9_alex_help)); if(k==='sophia') F.c9_p_stays = !!(F.c8_truth==='sophia' || F.sophia_hospital);" },
    { n: "The Supertrees light up on schedule, purple and gold, and a hundred tourists say 'wow' at exactly the same time. You find a bench at the edge of the grove." },
    { n: "Two years ago you didn't know this city had a garden made of metal trees. Now you know which bench gets the breeze, which hawker stall near the MRT stays open latest, and how the person beside you takes their teh." },
    { if: "S.flags.c7_promise==='broken'", then: [
      { if: "S.flags.c9_partner==='maya'", then: [{ c: 'maya', e: 'sad', t: "Before anything else: in June, when you missed the thing you promised. I said it was fine. It wasn't fine. I want us to be people who say that." }] },
      { if: "S.flags.c9_partner==='alex'", then: [{ c: 'alex', e: 'neutral', t: "Quick honest thing first. In June, when you cancelled on me. I made a joke. It wasn't a joke. I'm trying this new thing where I say stuff." }] },
      { if: "S.flags.c9_partner==='sophia'", then: [{ c: 'sophia', e: 'neutral', t: "I need to say this first, or I'll be thinking about it the whole conversation. In June you broke a promise. I understood why. I still minded." }] },
      { choice: [
        { t: "\"You're right. I'm sorry. Here's what I'll do differently.\"", run: "var k=S.flags.c9_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+4);", set: { c9_repaired: true } },
        { t: "Explain why work had to come first that week.", add: { career: 1 },
          then: [{ n: "They listen. They understand. Understanding isn't quite the same as feeling better." }] }
      ], q: "First, June" }
    ] },
    { if: "S.flags.c7_promise==='kept' || S.flags.c7_promise==='renegotiated'", then: [{ th: "In June I kept my word, or at least changed it honestly. It's strange how much that small thing holds up now." }] },
    { if: "S.flags.c9_partner==='maya'", then: [
      { c: 'maya', e: 'neutral', t: "So. News. A wedding company in Mumbai offered me a job after graduation. Senior planner. Real money. My parents would be thrilled." },
      { if: "S.flags.c9_p_stays", then: [
        { c: 'maya', e: 'smile', t: "And I'm turning it down. Valentina and I are starting our own small events company here. Weddings for people who don't want the big fat version. I decided before I told you, because it had to be my decision." }
      ], else: [
        { c: 'maya', e: 'sad', t: "And I'm taking it. For a year, at least. I need to know if I can do this properly, close to home, before I build something of my own. I decided before I told you, because it had to be my decision." }
      ] }
    ] },
    { if: "S.flags.c9_partner==='alex'", then: [
      { c: 'alex', e: 'neutral', t: "Okay. No bit. A start-up in Jakarta offered me a head of product job, starting after graduation. Actual salary. Health insurance. A chair that isn't a beanbag." },
      { if: "S.flags.c9_p_stays", then: [
        { c: 'alex', e: 'smile', t: "I said no. Hawkr has enough runway to try properly, and I'd never forgive myself if I left the week before it worked. Or failed. Either way, I want to be there." }
      ], else: [
        { c: 'alex', e: 'sad', t: "I said yes. Hawkr's out of runway. Bee's going back to logistics. I need a year of a real salary to stop counting in weeks. I decided before telling you, because I didn't want you to have to carry it." }
      ] }
    ] },
    { if: "S.flags.c9_partner==='sophia'", then: [
      { c: 'sophia', e: 'neutral', t: "Harbourline offered me a twelve-month rotation in Hong Kong after graduation. It's the fast track. It's everything my notebook said I wanted at nineteen." },
      { if: "S.flags.c9_p_stays", then: [
        { c: 'sophia', e: 'shy', t: "I'm turning it down. Singapore role instead. Ba's back isn't getting better, and I don't want to manage my family from an airport. I decided myself. That matters to me." }
      ], else: [
        { c: 'sophia', e: 'sad', t: "I'm taking it. Ma told me to. Ba told me to. For once I'm going to listen to them. I decided myself. That matters to me." }
      ] }
    ] },
    { if: "S.flags.c9_p_stays", then: [
      { choice: [
        { t: "\"Then let's build something here. Together, and both of us still ourselves.\"", set: { c9_together: 'sg' },
          run: "var k=S.flags.c9_partner; if(k && S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+3); S.rel[k].trust=Math.min(100,S.rel[k].trust+2); }",
          then: [{ n: "They take your hand. Nobody says 'forever'. Somebody says 'next year', and that feels bigger." }] },
        { t: "\"I'm not sure I'm staying in Singapore myself. Can we try, wherever I land?\"", set: { c9_together: 'distance' },
          run: "var k=S.flags.c9_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+3);",
          then: [{ n: "A long pause. \"Yes. If we're honest the whole way. That's the deal.\"" }] },
        { t: "\"I think we want different lives. I'd rather say that now, kindly.\"", set: { c9_together: 'apart', relationship: 'friends' },
          then: [{ n: "It hurts, and it's clean. They nod slowly. \"I think I knew. Thank you for not making me guess.\" You sit together until the lights go off anyway." }] }
      ], q: "Next year" }
    ], else: [
      { choice: [
        { t: "\"Go. We'll do long-distance properly: calls, visits, honesty.\"", set: { c9_together: 'distance' },
          run: "var k=S.flags.c9_partner; if(k && S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+4); S.rel[k].romance=Math.min(100,S.rel[k].romance+2); }",
          then: [{ n: "They laugh with relief and a little bit of terror. \"A shared calendar. Weekly. Non-negotiable.\"" }] },
        { t: "\"Go. And I think we should let each other go, kindly.\"", set: { c9_together: 'apart', relationship: 'friends' },
          then: [{ n: "Their eyes fill. So do yours. \"Okay. Kindly. I can do kindly.\" It's the saddest good decision you've ever made." }] },
        { t: "\"I wish you'd stay.\"", add: { confidence: 1 },
          then: [
            { n: "They hold your hand tighter. \"I know. I'm still going. Not because of you. For me.\"" },
            { choice: [
              { t: "\"Then let's try long-distance.\"", set: { c9_together: 'distance' },
                run: "var k=S.flags.c9_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+2);" },
              { t: "\"Then I think this is goodbye, for us. Not for the friendship.\"", set: { c9_together: 'apart', relationship: 'friends' } }
            ], q: "Their decision, your answer" }
          ] }
      ], q: "Next year" }
    ] },
    { if: "S.flags.c9_together==='sg' || S.flags.c9_together==='distance'", then: [
      { n: "Later, at the door of your block, they pause. \"Do you want me to stay tonight? No pressure. Either answer is a good one.\"" },
      { choice: [
        { t: "\"Stay.\"", set: { c9_stayed: true },
          then: [
            { fade: "Later|" },
            { place: 'bedroom' },
            { n: "Morning arrives through the blinds the way it always does here: a bus sighing, a kopitiam waking up, and someone you love stealing your blanket." },
            { c: 'noah', t: "(from the kitchen) MAKING EGGS FOR THREE AGAIN. STILL NOT ASKING QUESTIONS." }
          ] },
        { t: "\"Not tonight. But thank you for asking.\" A long goodnight kiss.",
          then: [{ n: "They smile all the way to the lift and wave through the closing doors like an idiot. You wave back, also like an idiot." }] }
      ], q: "Goodnight" }
    ] },
    { memory: { id: 'c9_supertrees', t: "Under the Supertrees", d: "Two people with their own plans, deciding what to build together." } },
    { go: 'c9_offers' }
  ],

  c9_spark: [
    { fade: "Tuesday|Marina Bay · 9:10 p.m." },
    { place: 'bay' },
    { if: "S.flags.c7_spark==='maya'", then: [{ c: 'maya', e: 'smile', t: "Walk with me? I need to complain about August, and you're the best person to complain to." }] },
    { if: "S.flags.c7_spark==='alex'", then: [{ c: 'alex', e: 'smile', t: "I owe you a walk. I keep saying 'we should walk sometime' like an uncle. Let's actually walk." }] },
    { if: "S.flags.c7_spark==='sophia'", then: [{ c: 'sophia', e: 'neutral', t: "I scheduled thirty minutes for a walk. With you. I'm aware of how that sounds." }] },
    { n: "You walk the whole promenade. The conversation is easy, then suddenly not easy, in the good way. Since June, something has been quietly growing between you." },
    { choice: [
      { t: "Tell them, simply, that you'd like to see where this goes.", req: { confidence: 40 }, set: { c9_spoke: true }, tag: "Honest" },
      { t: "Say nothing. The friendship is precious as it is.", add: { energy: 2 }, set: { c9_together: 'single' },
        then: [{ n: "You keep the moment and let it be what it is. Some feelings don't need a plan to be real." }] }
    ], q: "Say it?" },
    { if: "S.flags.c9_spoke", then: [
      { run: "var k=S.flags.c7_spark; S.flags.c9_spark_yes = !!(S.rel[k] && S.rel[k].romance >= 20);" },
      { if: "S.flags.c9_spark_yes", then: [
        { if: "S.flags.c7_spark==='maya'", then: [{ c: 'maya', e: 'shy', t: "Oh thank god. I've been rehearsing this conversation since the trip. You stole my lines. I'll allow it." }] },
        { if: "S.flags.c7_spark==='alex'", then: [{ c: 'alex', e: 'shy', t: "...Yeah. Me too. Slowly? I'd like to do this slowly and properly. I've never done anything slowly in my life." }] },
        { if: "S.flags.c7_spark==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I had a list of reasons this was a bad idea. I've just realised they were all reasons I was scared. Yes. Slowly. Yes." }] },
        { run: "S.flags.date_with=S.flags.c7_spark; S.flags.relationship='slow'; S.flags.c9_partner=S.flags.c7_spark; S.flags.c9_together='sg'; var r=S.rel[S.flags.c7_spark]; if(r){ r.romance=Math.min(100,r.romance+4); r.trust=Math.min(100,r.trust+3); }" },
        { memory: { id: 'c9_spark_yes', t: "Slowly, properly", d: "A walk along the bay, and a feeling finally said out loud." } }
      ], else: [
        { n: "They stop walking. Their face is kind, which is how you know." },
        { if: "S.flags.c7_spark==='maya'", then: [{ c: 'maya', e: 'sad', t: "I love you, a lot. As my person who I complain to. I don't want to lose that by pretending it's something else. Is that okay?" }] },
        { if: "S.flags.c7_spark==='alex'", then: [{ c: 'alex', e: 'sad', t: "You're one of my favourite people. I just don't feel it that way, and you deserve someone who does, not someone guessing." }] },
        { if: "S.flags.c7_spark==='sophia'", then: [{ c: 'sophia', e: 'sad', t: "I value you too much to say yes when I'm not sure. I'm not sure. I'm sorry." }] },
        { n: "It stings, and then, surprisingly quickly, it doesn't. You walk the rest of the way talking about Noah's farewell plans. The friendship holds." },
        { run: "var r=S.rel[S.flags.c7_spark]; if(r) r.trust=Math.min(100,r.trust+3);" },
        { set: { c9_together: 'single' } }
      ] }
    ] },
    { go: 'c9_offers' }
  ],

  c9_single: [
    { fade: "Tuesday|East Coast · 9:00 p.m." },
    { place: 'eastcoast' },
    { n: "Noah, Valentina, Kenji and a disposable barbecue that is mostly smoke. The sea is black, the cargo ships are lit up like a floating city, and nobody has a plan beyond the next satay stick." },
    { c: 'valentina', t: "A toast! To being single in August, the best month to be single. Nobody is getting married. Everybody is too tired." },
    { choice: [
      { t: "Toast to it, and mean it.", add: { confidence: 2, energy: 2 }, set: { c9_single_toast: true },
        then: [{ th: "I like my life. My own time, my own plans, my friends at a terrible barbecue. That isn't a waiting room. That's a life." }] },
      { t: "Admit to Noah you sometimes wonder if you're missing something.", add: { 'noah.trust': 3 },
        then: [{ c: 'noah', t: "Everyone wonders. The people in relationships wonder too. They just wonder about different things. Eat your satay." }] },
      { t: "Organise a proper game of beach charades.", add: { 'noah.friendship': 2, energy: -2 },
        then: [{ n: "Kenji acts out 'discounted cash flow' with such commitment that a passing jogger stops to guess." }] }
    ], q: "Single in August" },
    { if: "S.flags.bartender", then: [{ sms: 'recruiter', t: "Hey, it's the compass from the rooftop, a year ago. Saw your post. Still not lost? Drink sometime, no pressure." }, { th: "Not everything needs to be a storyline. But it's nice to be remembered." }] },
    { set: { c9_together: 'single' } },
    { memory: { id: 'c9_east_coast', t: "A barbecue that was mostly smoke", d: "Single, among friends, and genuinely fine about it." } },
    { go: 'c9_offers' }
  ]
});
