/* Chapter 9 — Part F: the days in between. The night before the presentation (c9_midweek), helping the friend who
   shared their worry in Chapter 8 (c9_friend; helping Alex keeps Hawkr alive), a late talk with Noah (c9_noah_talk),
   the night before deciding (c9_eve) and Valentina's end-of-summer dinner (c9_dinner). */
STORY.scenes(9, {
  c9_midweek: [
    { fade: "Thursday, week ten|9:40 p.m." },
    { if: "['sp','ib','ai','tech','pp'].indexOf(S.flags.c9_job)>=0", then: [{ place: 'office' }, { n: "The floor is mostly dark. A cleaner hums along to a Hokkien song. Two desks over, the other summer intern, Wei Ling, is staring at her screen like it owes her money." }] },
    { if: "S.flags.c9_job==='hl'", then: [{ place: 'boardroom' }, { n: "The fortieth floor at night: the harbour lit up like a circuit board, and Wei Ling, the other summer associate, surrounded by printouts and despair." }] },
    { if: "S.flags.c9_job==='research'", then: [{ place: 'library' }, { n: "The library at closing time. Ethan, the undergrad Menon also hired for the summer, has fallen asleep on the hawker survey data." }] },
    { if: "S.flags.c9_job==='noah'", then: [{ place: 'kitchen' }, { n: "Rosie's Kitchen after the last order. Noah is sitting on an upturned bucket, surrounded by invoices, looking like a man who has seen the cash-flow gap and been seen by it." }] },
    { if: "S.flags.c9_job==='hawkr'", then: [{ place: 'cowork' }, { n: "The co-working space at night, all beanbags and blinking routers. Dev is rebuilding the dashboard for the fourth time and muttering at it in Tamil." }] },
    { if: "S.flags.c9_job==='none'", then: [{ place: 'library' }, { n: "The library. Lena has come in to help you print the stall plan in a font big enough for Mrs. Tan's approval. She also has a project of her own due tomorrow." }] },
    { n: "Someone on the team needs help with their part. It's due tomorrow too. So is yours." },
    { choice: [
      { t: "Help them for an hour. Tomorrow is everyone's deadline.", add: { career: 2, energy: -5 }, set: { c9_helped: true },
        then: [{ n: "An hour turns into seventy minutes. Their section gets better. Yours doesn't get worse. You walk to the MRT feeling like a person, not a deliverable." }] },
      { t: "Point them to the template and the one person who knows the answer, then protect your prep.", add: { grades: 1, energy: -1 },
        then: [{ n: "Useful, quick, kind enough. They nod and get back to it. You get back to yours." }] },
      { t: "Be honest: \"I can't tonight. I'll come in at seven and help then.\"", add: { confidence: 1, energy: -2 }, set: { c9_helped: true },
        then: [{ n: "At 7 a.m. you both have kopi and a plan. Thirty focused minutes do more than two exhausted hours would have." }] }
    ], q: "A request at 9:40 p.m." },
    { if: "S.flags.c9_partner==='maya'", then: [{ sms: 'maya', t: "I'm outside with prata. Don't argue. Five minutes. You need carbohydrates and a face that isn't a slide." }] },
    { if: "S.flags.c9_partner==='alex'", then: [{ sms: 'alex', t: "Downstairs. I have satay and zero jokes. Okay, one joke. Come eat." }] },
    { if: "S.flags.c9_partner==='sophia'", then: [{ sms: 'sophia', t: "I calculated you haven't eaten since 1 p.m. That's inefficient. I'm in the lobby with chicken rice." }] },
    { if: "!S.flags.c9_partner", then: [{ sms: 'noah', t: "rosie sent curry. it's in the fridge. labelled with your name and a threat." }] },
    { choice: [
      { t: "Take the dinner break. Ten minutes outside, no laptop.", add: { energy: 5 },
        run: "var k=S.flags.c9_partner; if(k && S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+2);",
        then: [{ n: "The night air is warm and thick. For ten minutes you talk about anything but tomorrow. When you go back in, the slides make more sense." }] },
      { t: "Eat at your desk and keep going.", add: { grades: 1, energy: -2 } },
      { t: "Call home on the walk to the MRT.", add: { energy: 2, confidence: 1 },
        then: [{ c: 'mum', t: "You're still at work? At ten? Eat something. Also, good luck tomorrow. Papa says good luck. Papa says it louder." }] }
    ], q: "Dinner" },
    { n: "Tomorrow at ten, you present. Tonight you have one more hour of useful brain left, maybe." },
    { choice: [
      { t: "Rehearse once with Kenji playing the most hostile client imaginable.", add: { confidence: 3, energy: -3 }, set: { c9_rehearsed: 'kenji' },
        then: [{ c: 'kenji', t: "(on video) I am the client. I am displeased. I have a laser pointer and a grudge. Begin." }, { n: "He asks one question you hadn't prepared for. Tomorrow, someone will ask it too." }] },
      { t: "Rehearse alone, out loud, to the bathroom mirror.", add: { confidence: 1, grades: 1 }, set: { c9_rehearsed: 'mirror' } },
      { t: "Stop. Sleep is part of the preparation.", add: { energy: 10 }, set: { c9_rehearsed: 'sleep' },
        then: [{ n: "You sleep for seven hours. It is, quietly, the best decision you make all week." }] }
    ], q: "The last hour" },
    { go: 'c9_present' }
  ],

  c9_friend: [
    { if: "S.flags.c8_truth==='alex'", then: [
      { n: "After lunch, Alex walks you to the MRT, slower than usual." },
      { c: 'alex', e: 'neutral', t: "Eleven weeks. If nothing changes, I sign the Jakarta offer in October for after graduation, Bee goes back to logistics, and Hawkr becomes a story I tell at parties." },
      { choice: [
        { t: "Introduce him to Adaeze, properly, with a short note on why Hawkr is worth her time.", if: "S.flags.vc_contact || S.flags.sprint_win", add: { career: 1, 'alex.trust': 4 }, set: { c9_alex_help: 'intro' },
          then: [{ sms: 'adaeze', t: "Got your note. I'll meet them on Thursday. If the retention story is real, we can talk. If it isn't, I'll tell them why, kindly." }, { c: 'alex', e: 'surprised', t: "You just... did that? With one email? I'm going to cry in a Starbucks." }] },
        { t: "Spend Sunday rebuilding Hawkr's runway model with him and Bee, line by line.", add: { energy: -5, 'alex.trust': 4 }, set: { c9_alex_help: 'model' },
          then: [{ n: "You find S$3,000 a month in promotions nobody needs and a supplier contract that can be renegotiated. Eleven weeks becomes nineteen. Nineteen is enough to try." }] },
        { t: "Buy him dinner and just listen. Sometimes that's what's needed.", cost: { money: 25 }, add: { 'alex.friendship': 3 },
          then: [{ c: 'alex', e: 'smile', t: "Thank you. Really. Whatever happens with Hawkr, I'm going to be okay. I just needed someone to hear it first." }] },
        { t: "Tell him you're sorry, and that you're there if he needs you.", add: { 'alex.friendship': 1 } }
      ], q: "Alex's runway" }
    ] },
    { if: "S.flags.c8_truth==='maya'", then: [
      { n: "After lunch, Maya pulls you aside into the shade of a pillar." },
      { c: 'maya', e: 'neutral', t: "My parents land on Wednesday. Ten days. They're going to ask about Mumbai, marriage and 'this events nonsense' in that order, probably over breakfast on day one." },
      { choice: [
        { t: "Help her write a one-page plan for the events company, numbers and all, to show them.", add: { career: 1, 'maya.trust': 4, energy: -3 }, set: { c9_maya_help: 'plan' },
          then: [{ n: "Two hours, one spreadsheet and a lot of laughing. The plan says she breaks even after twelve weddings. Her father, it turns out, respects a break-even point." }] },
        { t: "Offer to join the first dinner as moral support.", add: { 'maya.friendship': 3, 'maya.trust': 2 }, set: { c9_maya_help: 'dinner' },
          then: [{ c: 'maya', e: 'laugh', t: "You'd do that? My mother will interrogate you about your salary and your blood type. ...Yes. Please." }] },
        { t: "Just listen. She knows what she wants; she needs to say it out loud.", add: { 'maya.trust': 2 } }
      ], q: "Maya's parents" }
    ] },
    { if: "S.flags.c8_truth==='sophia'", then: [
      { n: "After lunch, Sophia lingers while the others leave, folding and refolding a napkin." },
      { c: 'sophia', e: 'sad', t: "Ba went back to the stall against the doctor's advice. If I take Hong Kong, I'm abandoning them. If I don't, I'm the daughter who used them as an excuse." },
      { choice: [
        { t: "Help her think it through as a real problem: costs of a part-time helper, hours, what her parents actually want.", add: { grades: 1, 'sophia.trust': 4 }, set: { c9_sophia_help: 'plan' },
          then: [{ c: 'sophia', e: 'surprised', t: "A helper at fourteen dollars an hour, four mornings a week. That's... less than I spend on notebooks. Why didn't I do this?" }] },
        { t: "Offer to come to Toa Payoh on Sunday and help at the stall with her.", add: { 'sophia.friendship': 3, energy: -3 }, set: { c9_sophia_help: 'stall' },
          then: [{ c: 'sophia', e: 'shy', t: "Ma will make you wear an apron with a cartoon chicken on it. That's the price. ...Thank you." }] },
        { t: "Tell her there's no wrong answer, and that she isn't abandoning anyone.", add: { 'sophia.trust': 2 } }
      ], q: "Sophia's dilemma" }
    ] },
    { if: "S.flags.c8_truth==='noah'", then: [
      { n: "Noah catches up with you outside, hands in pockets." },
      { c: 'noah', t: "Okay. Logistics question disguised as an emotional question. If I'm in Penang, or working all week here, who makes sure Rosie doesn't lift forty-kilo chilli sacks alone?" },
      { choice: [
        { t: "Help him draw up a proper handover: suppliers, schedules, a part-time helper for Rosie.", add: { career: 1, 'noah.trust': 4, energy: -3 }, set: { c9_noah_help: 'plan' },
          then: [{ c: 'noah', e: 'smile', t: "A handover document. For chilli. You've ruined me. I love it." }] },
        { t: "Promise you'll check on Rosie every week while he's busy.", add: { 'noah.friendship': 3 }, set: { c9_noah_help: 'rosie' } },
        { t: "Tell him Rosie is tougher than both of you combined.", add: { 'noah.friendship': 1 },
          then: [{ c: 'noah', e: 'laugh', t: "True. She once fought a delivery van. The van lost." }] }
      ], q: "Noah's worry" }
    ] },
    { if: "['alex','maya','sophia','noah'].indexOf(S.flags.c8_truth)<0", then: [
      { n: "Walking to the MRT, Maya falls into step beside you." },
      { c: 'maya', e: 'neutral', t: "Can I ask something stupid? After graduation, when we're all in different cities with different jobs. Are we going to be okay? Us, I mean. The group." },
      { choice: [
        { t: "\"We'll make it okay. Reunions, group calls, terrible birthday videos.\"", add: { 'maya.friendship': 3 } },
        { t: "\"Some of us will drift. The real ones won't.\"", add: { 'maya.trust': 2 } },
        { t: "\"Ask me again next year. I'll still be answering your texts.\"", add: { 'maya.friendship': 2, confidence: 1 } }
      ], q: "The group" }
    ] },
    { go: 'c9_priya' }
  ],

  c9_noah_talk: [
    { fade: "Sunday|11:30 p.m." },
    { place: 'corridor' },
    { n: "You can't sleep. Neither can Noah. You find him in the corridor outside the flat, leaning on the railing, looking at the blocks across the road where a hundred other people also can't sleep." },
    { c: 'noah', t: "Mum call?" },
    { if: "S.flags.c9_family==='blessing'", then: [{ me: "Good one, actually. Weirdly good.", e: 'smile' }] },
    { if: "S.flags.c9_family==='home_pull'", then: [{ me: "I told her I might come home. I don't know if I meant it.", e: 'neutral' }] },
    { if: "S.flags.c9_family==='tension'", then: [{ me: "We fought. Sort of. The quiet kind.", e: 'sad' }] },
    { c: 'noah', t: "My mother asks every week when I'm coming home. I always say 'soon'. I've been saying 'soon' for three years." },
    { if: "S.flags.c9_noah==='go'", then: [{ c: 'noah', t: "And now soon is in six days, and I'm terrified she'll be disappointed by the version of me that comes back." }],
      else: [{ c: 'noah', t: "And I just told her I'm staying another year. She said, 'Okay, lah.' Two words. I've been analysing them for six hours." }] },
    { choice: [
      { t: "\"She won't be disappointed. She'll be relieved you're happy.\"", add: { 'noah.trust': 3 },
        then: [{ c: 'noah', e: 'shy', t: "You don't know that. ...But thank you for saying it like you do." }] },
      { t: "Tell him honestly what you're scared of, too.", add: { 'noah.trust': 2, 'noah.friendship': 2, confidence: 1 },
        then: [{ n: "You talk until the corridor lights switch to their dimmer night setting. Neither of you solves anything. Both of you feel better." }] },
      { t: "\"'Okay, lah' is the warmest phrase in Southeast Asia. Go to bed.\"", add: { 'noah.friendship': 3, energy: 2 },
        then: [{ c: 'noah', e: 'laugh', t: "You're right. It's practically a hug. Goodnight, corporate asset." }] }
    ], q: "The corridor" },
    { go: 'c9_heart' }
  ],

  c9_eve: [
    { fade: "Thursday|The night before deciding" },
    { place: 'bay' },
    { n: "You walk the bay alone. Joggers, tourists, a wedding shoot with a very tired photographer. The Marina Bay Sands looks, as always, like a ship that got stuck on three towers." },
    { if: "S.flags.c9_n_offers>=2", then: [{ th: "More than one real option. Two years ago I'd have called that a dream. Tonight it feels like a weight." }] },
    { if: "S.flags.c9_n_offers===1", then: [{ th: "One real option, and the option of saying no to it. That's still a choice. It's still mine." }] },
    { if: "S.flags.c9_n_offers===0", then: [{ th: "No offers to choose between. Just a choice about how to keep going. That counts too." }] },
    { choice: [
      { t: "Imagine yourself at forty. Which choice would that person thank you for?", add: { confidence: 2 }, set: { c9_method: 'forty' },
        then: [{ n: "Forty-year-old you is surprisingly clear. Less interested in titles. Very interested in who you spent your days with." }] },
      { t: "Make a proper table: learning, people, money, sleep. Score each option honestly.", add: { grades: 1, career: 1 }, set: { c9_method: 'table' },
        then: [{ n: "The table doesn't decide for you, but it shows you which answer you were hoping it would give." }] },
      { t: "Stop thinking. Buy an ice cream sandwich from the uncle by the Merlion and trust your gut tomorrow.", cost: { money: 2 }, add: { energy: 3 }, set: { c9_method: 'gut' }, tag: "S$2",
        then: [{ n: "Wafer, ice cream, a slab of sweet corn flavour you didn't ask for. Your gut, it turns out, has opinions." }] }
    ], q: "How you decide" },
    { go: 'c9_lean' }
  ],

  c9_dinner: [
    { fade: "Friday, 29 August|Valentina's end-of-summer dinner" },
    { place: 'maxwell' },
    { if: "S.flags.c9_dinner==='help'", then: [{ n: "The private corner of a hawker centre you found for Valentina: three long tables, string lights she brought from home, and a sign that says SUMMER IS DEAD, LONG LIVE SUMMER." }],
      else: [{ n: "Valentina has booked the back corner of a hawker centre: three long tables, string lights she brought from home, and a sign that says SUMMER IS DEAD, LONG LIVE SUMMER." }] },
    { c: 'valentina', t: "Everyone stands up and says where they're going next. One sentence. Kenji, if you bring slides, I will confiscate the laser pointer forever." },
    { n: "Around the table: a bank, a consultancy, a start-up with no chairs, Hong Kong, Mumbai, Jakarta, 'still figuring it out', and Jun Hao, who says simply, 'Dragon boat nationals,' and sits down." },
    { if: "S.flags.c9_offer==='return' || S.flags.c9_offer==='other'", then: [{ th: "My turn. A job, signed. I'm going to say it without apologising for it." }] },
    { if: "S.flags.c9_offer==='startup'", then: [{ th: "My turn. 'A start-up.' Someone will ask what the salary is. I'll say 'emotional'." }] },
    { if: "S.flags.c9_offer==='study'", then: [{ th: "My turn. 'Research with Menon.' Half the table will flinch. The other half will be secretly jealous." }] },
    { if: "S.flags.c9_offer==='search'", then: [{ th: "My turn. 'Still searching.' Lena said it ten minutes ago, and nobody blinked. They clapped." }] },
    { choice: [
      { t: "Say it plainly, with a smile.", add: { confidence: 2 } },
      { t: "Make it funny. Get the biggest laugh of the night.", add: { confidence: 1, 'alex.friendship': 1, 'maya.friendship': 1 },
        then: [{ n: "It works. Valentina declares you the night's winner and awards you a single sugarcane juice." }] },
      { t: "Say where you're going, then thank the people at this table for the last year.", req: { confidence: 40 }, add: { 'maya.friendship': 2, 'sophia.friendship': 2, 'alex.friendship': 2, 'noah.friendship': 2 },
        then: [{ n: "For a moment, a long table of loud people goes quiet. Then Maya starts the applause, and it doesn't stop for a while." }] }
    ], q: "Your one sentence" },
    { memory: { id: 'c9_summer_dinner', t: "Summer is dead, long live summer", d: "Valentina's dinner. One sentence each about what comes next." } },
    { go: 'c9_end' }
  ]
});
