/* Chapter 8 (stakes upgrade) — Part C: Sunday. The trip's Sunday morning, then the repair route (a missed promise from
   Ch7, an October collision from Ch5, or a rival approach), the rival's proposal (c8_rival), a friend's ambition versus
   your own August (u8_support friend/self), and Noah's decision (c8_noah). Ends at u8_end. */
STORY.scenes(8, {
  u8_sunday: [
    { if: "S.flags.c8_trip==='home'", go: 'u8_home4' },
    { if: "S.flags.c8_trip==='daytrip'", go: 'u8_ubin4' },
    { if: "S.flags.c8_trip==='staycation'", go: 'u8_stay4' },
    { go: 'u8_pen4' }
  ],

  /* ---------------- the repair route ---------------- */
  u8_repair: [
    { if: "!S.flags.u8_rtarget", then: [
      { set: { u8_repair: 'na' } },
      { n: "Sunday afternoon. For once there's no apology waiting for you anywhere, no thread you dropped. It's a strange, light feeling. You get to choose what the afternoon is for." },
      { choice: [
        { t: "Call someone from back home you haven't spoken to since January.", add: { confidence: 2 }, set: { u8_free_pm: 'oldfriend' },
          then: [{ n: "An hour on the phone with a school friend who still calls you by your old nickname. They tell you you sound different. Happier, they mean, and a bit Singaporean. “Can or not?” they mimic. You laugh for a full minute." }] },
        { t: "Drop off a thank-you to Rosie: she's been feeding you for a year.", cost: { money: 6 }, add: { 'noah.friendship': 1 }, set: { u8_free_pm: 'rosie' },
          then: [{ c: 'rosie', t: "Flowers? For me? Six dollars, I can see the sticker. Aiyo. ...Sit. Eat something. You're too thin. Noah's mother will blame me." }] },
        { t: "Nap. A real one, with the curtains shut.", add: { energy: 6 }, set: { u8_free_pm: 'nap' },
          then: [{ n: "Two hours. You dream about carrom, or monkeys, or a bathrobe, depending on the weekend. You wake up as a new and better person, temporarily." }] }
      ], q: 'A free afternoon' }
    ], else: [
      { run: "var F=S.flags,t=F.u8_rtarget,here=(F.c8_with==='friends'&&['maya','alex','sophia'].indexOf(t)>=0)||(F.c8_with==='partner'&&F.c8_partner===t)||(F.c8_trip==='regional'&&t==='noah');F.u8_rhere=here;F.u8_rpts=0;if(F.u7_missed_fix==='show'||F.u7_missed_fix==='letter')F.u8_rpts++;if(F.u7_missed_msg==='specific')F.u8_rpts++;if(S.rel[t]&&S.rel[t].trust>=35)F.u8_rpts++;" },
      { if: "!S.flags.u8_rhere", then: [{ n: "Sunday afternoon you make a detour on the way home, because there's a conversation that's been waiting since before the weekend, and it isn't going to have itself." }] },
      { if: "S.flags.u8_rkind==='evening'", then: [
        { if: "S.flags.u8_rtarget==='maya'", then: [{ c: 'maya', t: "Can I tell you something about the sangeet? At 7:15 I looked up from the clipboard for your face. It's silly. I've told myself it's silly for a month. It still comes back when I'm tired." }] },
        { if: "S.flags.u8_rtarget==='alex'", then: [{ c: 'alex', t: "Random thing. At the open mic, when I froze? I looked for you. You weren't there. I found the durian story myself. I'm proud of that. I'd have liked you to see it." }] },
        { if: "S.flags.u8_rtarget==='sophia'", then: [{ c: 'sophia', t: "My father asked where my “spreadsheet friend” was on his last night. I said work. He said, “Work will still be there when I'm not.” He wasn't being dramatic. He was being a father." }] },
        { if: "S.flags.u8_rtarget==='noah'", then: [{ c: 'noah', t: "The night we sold out, Rosie ran the till. Your stool was empty. I kept looking at it like you'd appear, like in a film. Films lie, it turns out." }] }
      ] },
      { if: "S.flags.u8_rkind==='collision'", then: [
        { n: "It comes up sideways, the way old things do: a joke about exam week that lands a little too precisely." },
        { if: "S.flags.u8_rtarget==='maya'", then: [{ c: 'maya', t: "October. Exam week. You said you'd be there and you weren't. I know why. I knew why then. I just never said that it hurt, and I think it's been sitting in the corner of us since." }] },
        { if: "S.flags.u8_rtarget==='alex'", then: [{ c: 'alex', t: "October. Exam week. You bailed. I made a joke about it at the time because that's my whole personality. It wasn't funny. I've been carrying the not-funny part around since." }] },
        { if: "S.flags.u8_rtarget==='sophia'", then: [{ c: 'sophia', t: "October. You chose the exam over what you'd promised. I'd have done the same. That's why it bothered me. I expected it from me. I didn't expect it from you." }] }
      ] },
      { if: "S.flags.u8_rkind==='rival'", then: [
        { if: "S.flags.u8_rtarget==='sophia'", then: [{ c: 'sophia', t: "In October, when you joined Kenji's venture, you didn't tell me. I found out from the group chat. I don't care about the venture. I cared that I found out from the group chat." }] },
        { if: "S.flags.u8_rtarget==='kenji'", then: [{ c: 'kenji', t: "In October you joined the other team. The competing venture. I prepared a framework for my feelings about it. It has one quadrant. The quadrant says “ouch”." }] }
      ] },
      { choice: [
        { t: "Name it plainly: what you did, what it cost them, and what you'll do differently. No “but”.", add: { confidence: 1 }, set: { u8_rmove: 'name' }, run: "S.flags.u8_rpts=(S.flags.u8_rpts||0)+2;",
          then: [{ n: "It's harder to say than any presentation you've ever given. They listen without interrupting, which is somehow worse. Then they let out a breath they've been holding for weeks." }] },
        { t: "Make it light: a joke, a hug, a “you know I'm terrible”.", set: { u8_rmove: 'joke' }, run: "S.flags.u8_rpts=(S.flags.u8_rpts||0)+1;",
          then: [{ n: "They laugh, because you're funny and they love you. The laugh doesn't quite reach the bit that hurt. You can both feel it not reaching." }] },
        { t: "Explain that you genuinely had no choice.", set: { u8_rmove: 'defend' },
          then: [{ n: "“I know you thought that.” A pause. “That's sort of what I'm saying.” The conversation closes, politely, like a shop at nine." }] }
      ], q: 'The thing that never got said' },
      { if: "S.flags.u8_rmove!=='defend'", then: [
        { choice: [
          { t: "Offer something real: be there for their next big thing, in your calendar, in pen, right now.", add: { energy: -1 }, set: { u8_ract: 'pen' }, run: "S.flags.u8_rpts=(S.flags.u8_rpts||0)+1;",
            then: [{ n: "You open your calendar in front of them and type it in. Then, because it feels too small, you set two reminders. They watch you do it and something in their shoulders comes down an inch." }] },
          { t: "Let the words be enough for today.", set: { u8_ract: 'words' },
            then: [{ n: "Words are something. Today, they're what you have. Tomorrow you'll find out whether they were enough." }] }
        ], q: 'And then' }
      ] },
      { run: "var F=S.flags,p=F.u8_rpts||0;F.u8_repair=F.u8_rmove==='defend'?(p>=2?'partial':'none'):(p>=3?'done':(p>=1?'partial':'none'));var t=F.u8_rtarget;if(S.rel[t]){if(F.u8_repair==='done'){S.rel[t].trust=Math.min(100,S.rel[t].trust+5);S.rel[t].friendship=Math.min(100,S.rel[t].friendship+2);}else if(F.u8_repair==='partial'){S.rel[t].trust=Math.min(100,S.rel[t].trust+2);}}" },
      { if: "S.flags.u8_repair==='done'", then: [{ memory: { id: 'u8_repair_done', t: 'Said out loud', d: 'You named the thing that never got said, and made a promise in pen. Something healed that had been quietly broken.' } }] },
      { if: "S.flags.u8_repair==='none'", then: [{ th: "That didn't fix it. It might have made it a little more permanent. I'll have to find another way, or another time, or accept that some things stay a bit bent." }] }
    ] },
    { go: 'u8_rival' }
  ],

  /* ---------------- the rival's proposal ---------------- */
  u8_rival: [
    { fade: 'Sunday|Afternoon' },
    { if: "S.flags.c8_with==='friends'", then: [
      { n: "On the way back, the rival you came with sits beside you and puts their phone face down, which for them is like taking off armour." }
    ] },
    { if: "S.flags.c8_with!=='friends' && S.flags.c8_trip==='regional'", then: [
      { n: "Your phone buzzes on the five-foot way: a request for a video call. Ten minutes. “Business, not pleasure. Well. Some pleasure.”" }
    ] },
    { if: "S.flags.c8_with!=='friends' && S.flags.c8_trip!=='regional'", then: [
      { place: 'maxwell' },
      { n: "Sunday, 5 p.m., Maxwell Food Centre. A message you half expected: chicken rice, business, and an agenda." }
    ] },
    { if: "S.flags.c8_rivalwho==='sophia'", then: [
      { c: 'sophia', e: 'neutral', t: "Proposal. In August we both get return-offer conversations, or we don't. Either way we'll be negotiating. Most people walk in with no idea what the market pays. I'd like to change that for both of us." },
      { c: 'sophia', t: "We share real numbers: what our firms pay, what classmates were offered, what's negotiable. We practise on each other. Brutally. And we stop pretending we're not competing for the same kind of future. We are. We can still help each other get there." },
      { if: "S.flags.u7_owe_sophia", then: [{ c: 'sophia', e: 'smirk', t: "Also, you owe me thirty chicken rice for June. I'll waive twenty-nine of them if you say yes. The thirtieth is a matter of principle." }] }
    ] },
    { if: "S.flags.c8_rivalwho==='kenji'", then: [
      { c: 'kenji', t: "Proposal. Return-offer negotiations in August. I have anonymised salary data from eleven classmates. It is incomplete. With yours, it is less incomplete. We share everything. We practise on each other. I will play a very difficult HR manager." },
      { n: "He demonstrates his disappointed-HR face. It is genuinely upsetting. For a moment you believe you've let down an entire department." }
    ] },
    { choice: [
      { t: "Agree. Share real numbers and practise together. A rising tide.", add: { career: 3, confidence: 1 }, set: { c8_rival: 'cooperate' },
        run: "if(S.flags.c8_rivalwho==='sophia'&&S.rel.sophia){S.rel.sophia.trust=Math.min(100,S.rel.sophia.trust+4);S.rel.sophia.friendship=Math.min(100,S.rel.sophia.friendship+2);}",
        then: [
          { if: "S.flags.c8_rivalwho==='sophia'", then: [{ c: 'sophia', e: 'smile', t: "Good. I made the spreadsheet in March. I was waiting for you to be ready." }] },
          { if: "S.flags.c8_rivalwho==='kenji'", then: [{ c: 'kenji', t: "Excellent. I will send a calendar invite. It will have an agenda. Please read the agenda." }] }
        ] },
      { t: "Practise together, but keep your own numbers private for now.", add: { career: 1, confidence: 1 }, set: { c8_rival: 'cooperate', c8_rival_partial: true },
        then: [{ n: "A fair compromise. You'll sharpen each other without showing every card. Trust, with a seatbelt." }] },
      { t: "Decline politely. You'd rather keep it a clean competition.", add: { confidence: 2 }, set: { c8_rival: 'compete' },
        then: [
          { if: "S.flags.c8_rivalwho==='sophia'", then: [{ c: 'sophia', e: 'smirk', t: "Fine. Then I'll simply have to beat you. I was looking forward to it either way." }] },
          { if: "S.flags.c8_rivalwho==='kenji'", then: [{ c: 'kenji', t: "Understood. I will compete with you respectfully. And with a laser pointer." }] }
        ] }
    ], q: 'The proposal' },
    { choice: [
      { t: "Practise one round right now. They play HR: “This is our final offer.”", if: "S.flags.c8_rival==='cooperate'",
        then: [{ check: { stat: ['confidence', 'career'], dc: 50, label: 'Confidence + Career',
          pass: [{ n: "You thank them, restate what you bring, name a number with a reason, and then stop talking. The silence is excruciating. They crack first. “Okay. That was good. Annoyingly good.”" }, { set: { c8_rival_practice: 'pass' } }, { add: { confidence: 2, career: 1 } }],
          fail: [{ n: "You fill the silence. You apologise for asking. You negotiate against yourself twice. “Again,” they say. “That's what practice is for.”" }, { set: { c8_rival_practice: 'fail' } }, { add: { grades: 1 } }] } }] },
      { t: "Save it for August. Today is still a weekend.", if: "S.flags.c8_rival==='cooperate'", add: { energy: 2 } },
      { t: "Shake on it. May the better analyst win.", if: "S.flags.c8_rival==='compete'", add: { confidence: 1 } },
      { t: "Make a bet: whoever gets the better offer buys chicken rice for a month.", if: "S.flags.c8_rival==='compete'", add: { confidence: 2 }, set: { c8_rival_bet: true },
        then: [{ n: "A handshake, a grin, and a bet that will be extremely expensive in chicken rice for somebody." }] }
    ], q: 'Sealing it' },
    { go: 'u8_support' }
  ],

  /* ---------------- backing a friend, or yourself ---------------- */
  u8_support: [
    { fade: 'Sunday|The way home' },
    { choice: [
      { t: "Sleep the whole way home. Drool, possibly. No regrets.", add: { energy: 5 }, set: { u8_journey: 'sleep' },
        then: [{ n: "You wake up with a seat-belt print on your cheek and someone's jacket over you. Nobody admits to the jacket." }] },
      { t: "Go through the weekend's photos and send the best ones to Mum.", add: { confidence: 1 }, set: { u8_journey: 'photos' },
        then: [{ sms: 'mum', t: "Who is that? And that? Why is there a monkey? Why are you in a bathrobe? Never mind. You look happy. That's the only photo I wanted." }] },
      { t: "Open the laptop and quietly get ahead on Monday.", add: { career: 2, energy: -2 }, set: { u8_journey: 'work' },
        then: [{ n: "Forty minutes, one inbox, three decisions. Monday shrinks from a mountain to a hill. Someone notices and doesn't comment, which you appreciate." }] }
    ], q: 'The way home' },
    { n: "Later, the friend whose worry you heard last night finds you, and asks for something. It isn't small. It's the size of August." },
    { run: "S.flags.u8_support_who=S.flags.c8_truth||'noah';" },
    { if: "S.flags.u8_support_who==='maya'", then: [{ c: 'maya', t: "The Raj–Lim wedding. Three hundred guests. Fifteenth of August. My first big one, the one my mother will finally hear about. I need a co-producer for that whole week. You're the calmest person I know in a crisis. I know it's your final-project month. I'm asking anyway." }] },
    { if: "S.flags.u8_support_who==='alex' && S.flags.u8_job==='hawkr'", then: [{ c: 'alex', t: "Bee wants to know if you'd stay on after August. Part-time, unpaid until the round closes, through December. I told her not to ask you. I'm asking you. I hate that I'm asking you." }] },
    { if: "S.flags.u8_support_who==='alex' && S.flags.u8_job!=='hawkr'", then: [{ c: 'alex', t: "Demo day. Fourteenth of August. I need someone on stage who can answer the numbers questions without sweating. You. It's the same week as your final presentation. I know. I checked. I'm still asking." }] },
    { if: "S.flags.u8_support_who==='sophia'", then: [{ c: 'sophia', t: "My parents' cloud kitchen. I need someone to build the launch plan with me every Sunday in August. It's the exact month you need for your own future. I've done that maths too. I'm asking anyway, which is not like me." }] },
    { if: "S.flags.u8_support_who==='noah'", then: [{ c: 'noah', t: "If I go, the Penang launch is the last week of August. I need someone to build the distributor model and stand next to me at the launch. It's the week your return offer gets decided. I know. Say no if you need to. I'll still love you. Mostly." }] },
    { choice: [
      { t: "“Yes. All of it. I'm in.”", add: { energy: -3, career: -1 }, set: { u8_support: 'friend', u8_support_size: 'full' },
        run: "var k=S.flags.u8_support_who;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+4);S.rel[k].friendship=Math.min(100,S.rel[k].friendship+3);}",
        then: [{ n: "Their face does something you'll remember for a long time: surprise, relief, and a sort of fierce gratitude that makes them look about twelve years old." }] },
      { t: "“A smaller yes: one evening and one weekend, clearly scoped, so I can still do my own job properly.”", add: { career: 1 }, set: { u8_support: 'friend', u8_support_size: 'small' },
        run: "var k=S.flags.u8_support_who;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+3);}",
        then: [{ n: "“Scoped.” They laugh. “You scoped me.” Then: “That's actually more useful than a vague yes. Thank you.” You put it in both calendars before anyone can change their mind." }] },
      { t: "“No. I need August for my own future, and I'm telling you now so you can find someone else in time.”", add: { career: 2 }, set: { u8_support: 'self' },
        run: "var k=S.flags.u8_support_who;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+1);S.rel[k].friendship=Math.max(0,S.rel[k].friendship-2);}",
        then: [{ n: "It lands. They nod slowly. “Thank you for saying it now and not in August.” It's the right kind of no. It's still a no, and you both feel the weight of it for the rest of the afternoon." }] }
    ], q: 'The size of August' },
    { choice: [
      { t: "Ask what they'll do if it goes wrong. Make sure they have a plan B that isn't you.", add: { grades: 1 }, set: { u8_support_after: 'planb' },
        then: [{ n: "They have a plan B. It's not great. You make it better in ten minutes on a napkin. It's the most useful napkin of the summer." }] },
      { t: "Tell them, whatever happens, you think they're going to make it.", set: { u8_support_after: 'believe' },
        run: "var k=S.flags.u8_support_who;if(S.rel[k]){S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2);}",
        then: [{ n: "They don't say anything. They just bump your shoulder with theirs, which in your friend group is the highest form of speech." }] }
    ], q: 'Before you go' },
    { if: "S.flags.u8_support==='friend'", then: [{ memory: { id: 'u8_backed_friend', t: 'The size of August', d: 'A friend asked for your August. You said yes, and meant it.' } }] },
    { go: 'u8_noah' }
  ],

  /* ---------------- Noah's decision ---------------- */
  u8_noah: [
    { if: "S.flags.c8_trip==='regional'", then: [
      { fade: "Sunday|George Town · Noah's family kopitiam · 3:00 p.m." },
      { place: 'c8_kopitiam' },
      { n: "The kopitiam is closed on Sunday afternoons, which means it's full of family. Noah sits at the family table with his noodles going cold, staring at them like they might contain the answer." }
    ], else: [
      { fade: 'Sunday|Block 14 corridor · 10:40 p.m.' },
      { place: 'corridor' },
      { n: "Noah gets back from Penang at ten, drops his bag inside the door and comes straight back out to the corridor, where you're already sitting with two cans of chrysanthemum tea." }
    ] },
    { c: 'noah', t: "The distributor's offer is real. Fifty outlets, Penang and KL, year one. My mum fed me for three days without asking a single question. Which is how I know she has a hundred." },
    { if: "S.flags.u7_invest_in==='noah'", then: [{ c: 'noah', e: 'surprised', t: "And the sample order. Your money. He loved it. He tasted it in front of me and said “this one, fifty outlets, sign Monday”. You're a shareholder in something real now. I'm going to repay you. With interest. With chilli." }, { set: { u8_invest_result: 'loved' } }] },
    { if: "S.flags.c7_distributor==='asked'", then: [{ c: 'noah', t: "He remembered you asking about payment terms at the market. He said, “Bring the friend who asks about terms.” So I asked too. Thirty days, deposit on the first order. You've ruined me for normal conversations." }] },
    { if: "S.flags.u8_job==='noah'", then: [{ c: 'noah', t: "And if I go, the Singapore side stays with Rosie, smaller. Your summer's safe either way. I'm an idiot, not a monster." }] },
    { choice: [
      { t: "Ask what the Tuas job would give him that the business can't.", add: { 'noah.trust': 2 }, set: { u8_noah_q: 'tuas' },
        then: [{ c: 'noah', t: "Certainty. A salary. My mother's friends knowing what to call me. ...None of those are things I actually want. Huh." }] },
      { t: "Ask what Rosie said.", add: { 'noah.friendship': 2 }, set: { u8_noah_q: 'rosie' },
        then: [{ c: 'noah', e: 'laugh', t: "She said, “Go. The recipe already travelled from Tiong Bahru to Bugis. It can survive the Causeway.” Then she cried into the shallots. As predicted." }] },
      { t: "Ask how his dad is, really.", add: { 'noah.trust': 3 }, set: { u8_noah_q: 'dad' },
        then: [{ c: 'noah', e: 'sad', t: "Slower. Proud. Pretending. He showed me the back kitchen like it was a gift he'd been saving for years. Maybe it was." }] }
    ], q: 'Before he decides' },
    { c: 'noah', t: "I said I'd decide by Monday. It's nearly Monday. What do you think? And then I'm going to decide anyway, so no pressure." },
    { choice: [
      { t: "“Go. Your family, your name on the jar, a real market. Build it.”", add: { 'noah.trust': 2 }, set: { c8_noah: 'go', c8_noah_how: 'advised' },
        then: [{ c: 'noah', e: 'smile', t: "Go. Okay. I needed someone to say it in a normal voice, not a dramatic one. I'm going. After August. Rosie keeps the Singapore side." }] },
      { t: "“Stay. Take the Tuas job, grow the business here with Rosie on weekends.”", add: { 'noah.friendship': 2 }, set: { c8_noah: 'stay', c8_noah_how: 'advised' },
        then: [{ c: 'noah', t: "Stay. A salary, Rosie, Singapore, you. I can grow it slower and still sleep. My dad will sulk. He'll understand. He'll sulk understandingly." }] },
      { t: "“What will you regret at forty? Answer that, and you've decided.”", add: { 'noah.trust': 3 }, set: { c8_noah_how: 'his' },
        then: [
          { if: "S.flags.c8_truth==='noah' || S.flags.u8_invest_result==='loved' || (S.rel.noah && S.rel.noah.trust >= 40)", then: [
            { c: 'noah', e: 'sad', t: "(a long silence) Not going. I'd regret not going. Not out of guilt. Because I want to build it where my dad can watch." },
            { set: { c8_noah: 'go' } }
          ], else: [
            { c: 'noah', t: "(a long silence) Leaving before I'm ready. I'm not ready. Maybe next year. I'll take the Tuas job and keep growing the business with Rosie. That's my answer. Mine." },
            { set: { c8_noah: 'stay' } }
          ] }
        ] }
    ], q: "Noah's decision" },
    { if: "S.flags.c8_noah==='go'", then: [
      { th: "The flat without Noah. No burnt toast. No spatula speeches. I'm happy for him. I'm going to be very bad at the next roommate." },
      { choice: [
        { t: "Start planning his farewell supper. Satay. Plastic chairs. The three-legged one.", add: { 'noah.friendship': 3 }, set: { u8_noah_after: 'farewell' },
          then: [{ c: 'noah', e: 'laugh', t: "The three-legged chair is non-negotiable. It's been with us through everything. It's basically a roommate." }] },
        { t: "Ask if you can visit Penang at Christmas.", add: { 'noah.trust': 2 }, set: { u8_noah_after: 'visit' },
          then: [{ c: 'noah', e: 'smile', t: "My mother has already decided you're coming. She's made a list of what to feed you. It's long. It has sub-headings." }] }
      ], q: 'Go' }
    ] },
    { if: "S.flags.c8_noah==='stay'", then: [
      { th: "Burnt toast and spatula speeches for another year at least. Selfishly, I'm relieved. Unselfishly, I hope it's the right call for him." },
      { choice: [
        { t: "Tell him staying is brave too. Staying isn't settling.", add: { 'noah.trust': 2 }, set: { u8_noah_after: 'brave' },
          then: [{ c: 'noah', t: "Staying isn't settling. I'm putting that on the jar labels. The labels are getting crowded." }] },
        { t: "Offer to help plan how the business grows here on weekends.", add: { 'noah.friendship': 2, career: 1 }, set: { u8_noah_after: 'weekends' },
          then: [{ c: 'noah', e: 'smile', t: "Weekend CEO. Weekday engineer. Rosie as chairman of the board. It's a terrible structure. I love it." }] }
      ], q: 'Stay' }
    ] },
    { go: 'u8_end' }
  ]
});
