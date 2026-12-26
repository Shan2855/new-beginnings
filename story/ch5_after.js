/* Chapter 5 — Part C: the misunderstanding (one friend, chosen by Sunday's promise and the week you planned),
   Thursday-night mixed signals, the call with Mum, results with explained feedback, recovery, the project revision,
   Deepavali, and the chapter end (sets the remaining contract flags). */
STORY.scenes(5, {
  c5_rift: [
    { fade: "Thursday|The day after the exam" },
    { if: "S.flags.c5_rift==='maya'", go: 'c5_rift_maya' },
    { if: "S.flags.c5_rift==='alex'", go: 'c5_rift_alex' },
    { if: "S.flags.c5_rift==='sophia'", go: 'c5_rift_sophia' },
    { go: 'c5_rift_noah' }
  ],

  c5_rift_maya: [
    { place: 'cafe' },
    { n: "Valentina's cohort vlog went up at midnight. By breakfast it has two hundred views, which in a cohort of ninety means everyone has watched it twice." },
    { if: "S.flags.c5_seed_own", then: [
      { n: "There you are, at 1:42, saying “Maya runs this like a wedding planner: seating charts, colour codes, emotional blackmail.” Valentina has added a caption: BRIDEZILLA BOOTCAMP 💍. The laughter has been edited out." }
    ], else: [
      { n: "At 1:42 there's a clip of you laughing while Alex does a Maya impression with a ladle. Valentina's caption: BRIDEZILLA BOOTCAMP 💍. Whatever you actually said has been cut." }
    ] },
    { if: "S.flags.c5_lapse", then: [{ sms: 'maya', t: "I sent you the speech on Sunday. It's Thursday. I'm not angry about that. I'm just noticing." }] },
    { n: "Maya is at the café when you arrive. She smiles with her mouth only." },
    { c: 'maya', e: 'sad', t: "I'm fine. It's funny. Everyone thinks it's funny. My mother has called every day this week about the wedding, and three aunties have told me I'm 'too career-minded to find someone'. So 'bridezilla' is really, really funny. Ha." },
    { choice: [
      { t: "Explain what you actually meant, and own the part that's yours.", add: { 'maya.trust': 3 }, set: { c5_rift_fixed: true, c5_rift_how: 'explain' },
        then: [
          { if: "S.flags.c5_seed_own", then: [{ me: "I made that joke. In the room it felt affectionate. On a screen, with that caption, the week you're having, it isn't. I'm sorry.", e: 'sad' }], else: [{ me: "I didn't say that. But I laughed, and I didn't think about how it would look to you. I'm sorry.", e: 'sad' }] },
          { if: "S.flags.c5_lapse", then: [{ me: "And the speech. I said yes and then I didn't make the time. That one's just on me. Tonight, if you'll still let me.", e: 'neutral' }, { add: { energy: -3 } }] },
          { c: 'maya', e: 'neutral', t: "...Thank you. I needed somebody to just say it without making me argue for it." }
        ] },
      { t: "Ask Valentina to take the clip down, then post the full version and an apology in the chat.", req: { confidence: 45 }, add: { 'maya.trust': 4, confidence: 1 }, set: { c5_rift_fixed: true, c5_rift_how: 'public' }, tag: "Make it right",
        then: [
          { n: "Valentina takes it down within a minute, mortified: 'I thought it was cute! I'm a monster!' You post a message in the cohort chat. Short. No excuses." },
          { c: 'maya', e: 'surprised', t: "You did that in front of everyone? ...Okay. Okay. That's the opposite of what I expected." }
        ] },
      { t: "“It was a joke. Everyone laughed. You laughed.”", add: { 'maya.trust': -3, 'maya.friendship': -2 }, set: { c5_rift_how: 'defend' },
        then: [{ c: 'maya', e: 'angry', t: "I laughed in the room. I'm allowed not to laugh at it on a screen. Those are different things." }, { n: "She picks up her bag. The café is suddenly very loud." }] },
      { t: "Give her space today. Ask if you can talk at the weekend.", set: { c5_rift_how: 'space', c5_rift_later: true },
        then: [{ c: 'maya', e: 'neutral', t: "Yeah. The weekend. That's... probably smart." }] }
    ], q: "Maya, upset" },
    { if: "S.flags.c5_rift_fixed", then: [
      { c: 'maya', e: 'sad', t: "It's not really the video. It's that everyone at home thinks I'm here pretending. Like the MBA is a hobby I'll grow out of when I find a husband." },
      { choice: [
        { t: "Just listen. Let her finish every sentence.", add: { 'maya.trust': 2 },
          then: [{ n: "She talks for twenty minutes. About Riya, about her mother, about the events company she's never told her family about. You don't fix anything. That's the point." }] },
        { t: "Offer to rehearse the speech with her tonight.", add: { 'maya.friendship': 2, energy: -2 },
          then: [{ c: 'maya', e: 'smile', t: "Tonight. My place. I'll make chai. You'll pretend to be four hundred relatives." }] },
        { t: "Remind her what she's built here, in eight weeks.", add: { 'maya.friendship': 1, 'maya.trust': 1, confidence: 1 },
          then: [{ c: 'maya', e: 'shy', t: "A study group, a game night and a reputation for snacks. ...Okay, that's actually a lot." }] }
      ], q: "What she really needs" }
    ] },
    { go: 'c5_signal' }
  ],

  c5_rift_alex: [
    { place: 'cafe' },
    { sms: 'bee', t: "Hi. Small thing. In Prof. Ong's class yesterday, someone said Hawkr has 'a few months of runway'. The investor's associate is a part-timer in that class. Alex says it came from you?" },
    { if: "S.flags.c5_seed_own", then: [{ th: "I did say that. To Sophia. In confidence. Which, it turns out, is not a legal concept in a marketing class." }], else: [{ th: "I didn't say it. But Sophia asked me, and I gave her a face that said everything. She's very good at reading faces." }] },
    { if: "S.flags.c5_lapse", then: [{ sms: 'dev', t: "Hi. Not a big deal. Found the double-charge bug at 2 a.m. myself. We're fine. Demo's at 7." }, { th: "I said I'd test the checkout. I didn't. Dev found it alone at 2 a.m." }] },
    { n: "Alex is at the corner table with three empty kopi cups and the hollow cheerfulness of a man performing calm." },
    { c: 'alex', e: 'smile', t: "Hey! So. Funny story. An investor's associate now thinks we're dying. We're not dying. We're... efficiently alive. Did you tell Sophia about our cash?" },
    { choice: [
      { t: "Tell him exactly what happened, and own your part.", add: { 'alex.trust': 3 }, set: { c5_rift_fixed: true, c5_rift_how: 'explain' },
        then: [
          { if: "S.flags.c5_seed_own", then: [{ me: "I told her it was tight. I asked her not to repeat it. I shouldn't have said it at all. It wasn't mine to share.", e: 'sad' }], else: [{ me: "She asked. I dodged, badly. I didn't say the number, but I didn't shut it down either. I get why it looks like it came from me.", e: 'neutral' }] },
          { if: "S.flags.c5_lapse", then: [{ me: "And I didn't test the checkout. I said I would. I'm sorry Dev was up at 2 a.m. because of me.", e: 'sad' }] },
          { c: 'alex', e: 'neutral', t: "...Okay. Thank you for not doing a whole speech. I hate it when people do a speech." }
        ] },
      { t: "Offer to come to tonight's demo and help Bee answer the runway question head-on.", add: { 'alex.trust': 4, career: 1, energy: -5 }, set: { c5_rift_fixed: true, c5_rift_how: 'demo' }, tag: "Make it right",
        then: [{ c: 'alex', e: 'surprised', t: "You'd come? Tonight? After an exam? ...Bee is going to cry. Bee cries when she's relieved. Be ready with napkins." }] },
      { t: "“Sophia can do maths. Everyone knows start-ups are short on cash.”", add: { 'alex.trust': -3, 'alex.friendship': -1 }, set: { c5_rift_how: 'defend' },
        then: [{ c: 'alex', e: 'sad', t: "Sure. Everyone knows. Just usually not the investor's associate, the day before the demo." }, { n: "He goes back to his laptop. The conversation is over, but nothing is finished." }] },
      { t: "Give him space to prepare. Promise to talk after the demo.", set: { c5_rift_how: 'space', c5_rift_later: true },
        then: [{ c: 'alex', e: 'neutral', t: "Yeah. After. I can't do feelings and a pitch on the same day. I'm not that talented." }] }
    ], q: "Alex, worried" },
    { if: "S.flags.c5_rift_fixed", then: [
      { fade: "Thursday|Hawkr demo · 7:00 p.m." },
      { place: 'office' },
      { n: "A borrowed meeting room, a projector that hates HDMI, and an angel investor in a polo shirt asking, inevitably, 'So how long is your runway?'" },
      { choice: [
        { t: "Catch Bee's eye and nod: answer it straight.", add: { 'alex.trust': 2, career: 1 }, set: { c5_demo: 'straight' },
          then: [{ c: 'bee', t: "Five months. We know exactly what we'd do with eighteen. Here's the plan." }, { n: "The investor puts down his phone for the first time. 'Finally,' he says. 'Someone who knows their number.'" }] },
        { t: "Step in yourself with the unit economics from your midterm revision.", req: { grades: 55 }, add: { career: 2, 'alex.friendship': 1 }, set: { c5_demo: 'numbers' }, tag: "Academics",
          then: [{ n: "Contribution per order, payback on a new stall, churn of stalls after three months. The investor writes three things down. Alex mouths 'WHO ARE YOU'." }] },
        { t: "Stay at the back and let the founders own it.", add: { 'alex.trust': 1 }, set: { c5_demo: 'back' },
          then: [{ n: "They stumble once and recover twice. Afterwards, Alex finds you by the lift and doesn't say anything, just leans his head on your shoulder for a second." }] }
      ], q: "The runway question" }
    ] },
    { go: 'c5_signal' }
  ],

  c5_rift_sophia: [
    { place: 'classroom' },
    { n: "At 8:40 a.m., a PDF lands in the cohort chat: Sophia_FINAL_v7.pdf. Forwarded from 'Study Squad 2'. Kenji's message underneath: “Credit to {name} for sharing!! 🙏”" },
    { if: "S.flags.c5_seed_own", then: [{ th: "I sent it to Kenji for feedback. Only Kenji. Kenji is apparently a distribution network." }], else: [{ th: "I didn't send it. But it was on my open laptop, and my name is the one in the chat." }] },
    { if: "S.flags.c5_lapse", then: [{ th: "And I never wrote my half. She did the statistics herself, at 10 p.m., the night before the exam." }] },
    { n: "Sophia finds you before class. She is perfectly calm, which is how you know it's bad." },
    { c: 'sophia', e: 'neutral', t: "At my old firm, my manager presented my slides to clients for two years. With his name on them. I swore I'd never let that happen to me again. And now my work is going round ninety people with your name next to it." },
    { choice: [
      { t: "Explain exactly what happened, and own the part that's yours.", add: { 'sophia.trust': 3 }, set: { c5_rift_fixed: true, c5_rift_how: 'explain' },
        then: [
          { if: "S.flags.c5_seed_own", then: [{ me: "I sent it to Kenji without asking you. It was your work. That was my mistake, not his.", e: 'sad' }], else: [{ me: "I didn't send it, but I left it open and didn't protect it. I should have. I'm sorry.", e: 'neutral' }] },
          { if: "S.flags.c5_lapse", then: [{ me: "And I didn't write my half. You covered for me the night before an exam. I owe you for that, not the other way round.", e: 'sad' }] },
          { c: 'sophia', e: 'neutral', t: "...You didn't make an excuse. I'd prepared a rebuttal for three excuses. Now I don't know what to do with my hands." }
        ] },
      { t: "Get Kenji to delete it, then post in the chat that it's Sophia's work and she deserves the credit.", req: { confidence: 40 }, add: { 'sophia.trust': 4, 'sophia.friendship': 1 }, set: { c5_rift_fixed: true, c5_rift_how: 'public' }, tag: "Make it right",
        then: [{ n: "Kenji deletes it in eleven seconds and sends Sophia a voice note that is mostly the word 'sorry'. Your message in the chat is two lines. By lunch, four people have thanked Sophia directly." }, { c: 'sophia', e: 'surprised', t: "People are thanking me. In writing. This is... new." }] },
      { t: "“It's a formula sheet, Sophia. It was going to get around anyway.”", add: { 'sophia.trust': -3, 'sophia.friendship': -1 }, set: { c5_rift_how: 'defend' },
        then: [{ c: 'sophia', e: 'angry', t: "That's what my manager said. Word for word. 'It was going to get around anyway.'" }, { n: "She walks into class and sits on the far side of the room." }] },
      { t: "Give her space. Ask if you can talk once she's had time.", set: { c5_rift_how: 'space', c5_rift_later: true },
        then: [{ c: 'sophia', e: 'neutral', t: "Time. Yes. I'll schedule it. I'm not joking. I will literally put it in my calendar." }] }
    ], q: "Sophia, hurt" },
    { if: "S.flags.c5_rift_fixed", then: [
      { c: 'sophia', e: 'sad', t: "Can I tell you something stupid? I don't actually care about the formula sheet. I care that I still flinch. Two years later. I thought the MBA would fix that." },
      { choice: [
        { t: "Listen, and tell her the flinch makes sense.", add: { 'sophia.trust': 2 },
          then: [{ c: 'sophia', e: 'shy', t: "It makes sense. Nobody has ever said that. They say 'move on'. Thank you." }] },
        { t: "Share a time your own work was taken.", add: { 'sophia.friendship': 2, 'sophia.trust': 1 },
          then: [{ n: "You tell her. She listens with her whole face. At the end she says, 'Okay, I hate your old boss too now. We have a shared enemy. That's basically friendship.'" }] },
        { t: "Suggest she put her name on every page from now on, in large font.", add: { 'sophia.friendship': 1, confidence: 1 },
          then: [{ c: 'sophia', e: 'smirk', t: "A watermark. Bold. Diagonal. Kenji will need sunglasses. I love it." }] }
      ], q: "What's underneath" }
    ] },
    { go: 'c5_signal' }
  ],

  c5_rift_noah: [
    { place: 'room' },
    { n: "Noah comes home at six, puts his bag down very gently, and doesn't make a joke. Noah always makes a joke." },
    { c: 'noah', e: 'sad', t: "My mother called. Apparently my roommate told Rosie the chilli is 'a side project until I find a proper job'. So my uncle has a job for me in his factory in Penang. Starting June. She's very relieved." },
    { if: "!S.flags.c5_seed_own", then: [{ th: "That's not what I said. But it's what Rosie heard, and Rosie talks to everyone, including Penang." }] },
    { if: "S.flags.c5_lapse", then: [{ c: 'noah', t: "And Saturday. You said all eight hours. Then I saw your planner on the fridge. Exams, shifts, naps. Saturday's blank. I've asked Jun Hao. He's going to run the stall like a military operation." }] },
    { choice: [
      { t: "Explain what you actually said, and own the part that's yours.", add: { 'noah.trust': 3 }, set: { c5_rift_fixed: true, c5_rift_how: 'explain' },
        then: [
          { if: "S.flags.c5_seed_own", then: [{ me: "I said it. I thought I was being realistic. It wasn't my place to be realistic to your mum, through Rosie. I'm sorry.", e: 'sad' }], else: [{ me: "I told Rosie it was yours to decide. She heard 'he hasn't decided'. I should have just said 'it's real'. I'm sorry.", e: 'neutral' }] },
          { if: "S.flags.c5_lapse", then: [{ me: "And Saturday. I said yes and didn't plan it. I'll do the morning shift at least. Jun Hao can do the drills.", e: 'neutral' }, { add: { energy: -3 } }] },
          { c: 'noah', e: 'neutral', t: "...Okay. Thanks. I think I needed to be angry at someone for ten minutes, and you were closest." }
        ] },
      { t: "Go downstairs with him right now and set the record straight with Rosie.", req: { confidence: 40 }, add: { 'noah.trust': 4, 'noah.friendship': 1 }, set: { c5_rift_fixed: true, c5_rift_how: 'public' }, tag: "Make it right",
        then: [{ place: 'kitchen' }, { n: "Rosie listens, arms folded. Then she picks up her phone, calls Penang, and speaks rapid Hokkien for four minutes. You catch the words 'two hundred jars' and 'my husband's kitchen'." }, { c: 'rosie', t: "Okay. Your mother says fine. For now. She says you must eat more. I agree." }] },
      { t: "“Well, is it a real business? You haven't decided either.”", add: { 'noah.trust': -3, 'noah.friendship': -1 }, set: { c5_rift_how: 'defend' },
        then: [{ c: 'noah', e: 'sad', t: "Maybe I haven't. But that was mine to not decide." }, { n: "He goes to his room and closes the door. Not a slam. Somehow, worse." }] },
      { t: "Give him space tonight. Promise to talk at the weekend.", set: { c5_rift_how: 'space', c5_rift_later: true },
        then: [{ c: 'noah', e: 'neutral', t: "Yeah. Weekend. I'm going to cook something aggressively spicy and not share it." }] }
    ], q: "Noah, quiet" },
    { if: "S.flags.c5_rift_fixed", then: [
      { c: 'noah', e: 'sad', t: "The honest thing? I don't know if I want it to be real. If it's real and it fails, it's my fault. If it's a hobby, it can't fail. My uncle's factory can't fail either. It just... can't." },
      { choice: [
        { t: "Ask him what he'd choose if nobody in Penang were watching.", add: { 'noah.trust': 2 }, set: { c5_noah_talk: 'want' },
          then: [{ c: 'noah', e: 'shy', t: "...Rosie's Kitchen. Every morning at four. Like her husband. God, that's embarrassing to say out loud." }] },
        { t: "Show him the numbers: the market sales say it could pay a salary.", add: { 'noah.trust': 1, career: 1 }, set: { c5_noah_talk: 'numbers' },
          then: [{ c: 'noah', e: 'surprised', t: "Eighteen hundred a month, if the cafés renew. That's... a salary. A small, spicy salary." }] },
        { t: "Tell him it's okay not to know yet. May is still months away.", add: { 'noah.friendship': 2 }, set: { c5_noah_talk: 'time' },
          then: [{ c: 'noah', e: 'smile', t: "Months. Right. I have months. You're very calming for someone who hasn't slept since Tuesday." }] }
      ], q: "What Noah actually wants" }
    ] },
    { go: 'c5_signal' }
  ],

  c5_signal: [
    { fade: "Thursday night|Maxwell · 9:40 p.m. · Rain" },
    { place: 'maxwell' },
    { n: "Post-exam supper. Rain drums on the hawker centre's roof so loudly that everyone has to lean in to hear. Chicken rice, sugarcane juice, and the specific giddiness of people who have survived something together." },
    { if: "!S.flags.c5_rift_fixed && S.flags.c5_rift==='noah'", then: [{ n: "Noah came, but he's sitting at the far end with Jun Hao, talking about chilli logistics with great intensity." }] },
    { if: "!S.flags.c5_rift_fixed && S.flags.c5_rift!=='noah'", then: [{ n: "One chair at the table stays empty. Nobody mentions it. Everybody notices." }] },
    { run: "var F=S.flags, r=S.rel, best=null, v=7; F.c5_partner = (['dating','slow'].indexOf(F.relationship)>=0 && ['maya','alex','sophia'].indexOf(F.date_with)>=0) ? F.date_with : null; ['maya','alex','sophia'].forEach(function(k){ if(k===F.c5_rift && !F.c5_rift_fixed) return; var x=(r[k]&&r[k].romance)||0; if(x>v){ v=x; best=k; } }); F.c5_cand = F.c5_partner ? null : best;" },
    { if: "S.flags.c5_partner && S.flags.c5_partner===S.flags.c5_rift && !S.flags.c5_rift_fixed", then: [
      { n: "Your partner isn't here. A message arrives at 10:15: 'I'm not avoiding you. I'm avoiding crying in a hawker centre. There's a difference.'" },
      { choice: [
        { t: "“I miss you. Whenever you're ready, I'm here.”", run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+2); }", set: { c5_signal: 'partner_wait' },
          then: [{ n: "Three dots appear and disappear four times. Then: 'Saturday. I'll be ready Saturday.'" }] },
        { t: "Give them the space they asked for. Don't reply tonight.", set: { c5_signal: 'partner_space' },
          then: [{ th: "Space is a kind of answer too. I hope they hear it that way." }] }
      ], q: "An empty chair" }
    ] },
    { if: "S.flags.c5_partner && !(S.flags.c5_partner===S.flags.c5_rift && !S.flags.c5_rift_fixed)", then: [
      { n: "Your partner sits next to you, close enough that your shoulders touch. But they're quiet tonight. Phone face down. Laughing a beat late at every joke." },
      { if: "S.flags.date_with==='maya'", then: [{ th: "Maya, quiet. That's like the sea being still. Something's wrong, or something's coming." }] },
      { if: "S.flags.date_with==='alex'", then: [{ th: "Alex hasn't done a single bit all night. Alex does bits at funerals." }] },
      { if: "S.flags.date_with==='sophia'", then: [{ th: "Sophia hasn't corrected anyone's maths all evening. That's unprecedented." }] },
      { choice: [
        { t: "Ask, quietly: “You're somewhere else tonight. Want to talk?”", run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+3); }", set: { c5_signal: 'partner_talk' },
          then: [
            { if: "S.flags.date_with==='maya'", then: [{ c: 'maya', e: 'sad', t: "Mummy asked if 'this person' is serious. I said yes. Then I panicked that I said yes before asking you. That's all. That's the whole crisis." }] },
            { if: "S.flags.date_with==='alex'", then: [{ c: 'alex', e: 'sad', t: "If Hawkr dies, I don't know who I am. And I don't want you dating a guy who doesn't know who he is. That's the thought. It's a loud thought." }] },
            { if: "S.flags.date_with==='sophia'", then: [{ c: 'sophia', e: 'sad', t: "Harbourline emailed about spring interviews. I want it so badly it scares me. And I don't want wanting it to make me worse at... this. At us." }] },
            { n: "You talk under the noise of the rain until the uncle starts stacking chairs around you. Nothing gets solved. Something gets lighter." }
          ] },
        { t: "Find their hand under the table and let them be quiet.", run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+2); }", set: { c5_signal: 'partner_quiet' },
          then: [{ n: "They hold on, hard, for a long moment. Later, on the walk to the MRT, they say 'Thank you for not making me explain'. You haven't fixed anything. You didn't need to." }] },
        { t: "Assume it's about you and go quiet yourself.", run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].trust=Math.max(0,S.rel[k].trust-2); }", set: { c5_signal: 'partner_mixed' },
          then: [{ n: "Two quiet people at a loud table. You both go home thinking the other one is upset. At 1 a.m. a text arrives: 'Were you mad at me tonight?' You weren't. They weren't. Mixed signals, delivered in person." }] }
      ], q: "Something's off" }
    ] },
    { if: "!S.flags.c5_partner && S.flags.c5_cand", then: [
      { n: "At eleven the rain hasn't stopped. Somehow you end up being the last two walking to the MRT, sharing one umbrella, shoulder to shoulder because umbrellas are a lie about how many people they fit." },
      { if: "S.flags.c5_cand==='maya'", then: [{ c: 'maya', e: 'shy', t: "This is nice. Is this weird? You'd tell me if it's weird. Actually, don't tell me. Actually, do." }] },
      { if: "S.flags.c5_cand==='alex'", then: [{ c: 'alex', e: 'flirty', t: "I'd like the record to show I offered you the dry side. Chivalry isn't dead. It's just damp." }] },
      { if: "S.flags.c5_cand==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "Statistically, we'd stay drier walking faster. I'm choosing not to walk faster. Make of that what you will." }] },
      { choice: [
        { t: "“It's not weird. I like this.”", run: "var k=S.flags.c5_cand; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+3); }", set: { c5_signal: 'lean' },
          then: [{ n: "Neither of you says anything else. At the station you stand under the shelter a minute longer than you need to. Then a train comes, because trains always do." }, { memory: { id: 'c5_umbrella', t: "One umbrella, two people", d: "A walk to the MRT in the rain, a minute longer than necessary." } }] },
        { t: "Keep it light: “Very well-engineered umbrella.”", run: "var k=S.flags.c5_cand; if(S.rel[k]){ S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2); }", set: { c5_signal: 'light' },
          then: [{ n: "They laugh, and the moment settles into something easy and friendly. Friendship is not a consolation prize. Sometimes it's exactly the right size." }] },
        { t: "Ask honestly: “Are we still talking about the umbrella?”", req: { confidence: 45 }, run: "var k=S.flags.c5_cand; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+2); S.rel[k].romance=Math.min(100,S.rel[k].romance+1); }", set: { c5_signal: 'asked' }, tag: "Honest",
          then: [{ n: "A pause, filled by rain. 'Maybe not,' they say. 'I don't know yet. Can that be okay for a while?'" }, { me: "That's okay.", e: 'smile' }] }
      ], q: "Under one umbrella" }
    ] },
    { if: "!S.flags.c5_partner && !S.flags.c5_cand", then: [
      { n: "You and Noah are the last to leave, sharing a takeaway bag of chicken wings under the void deck while the rain goes sideways." },
      { choice: [
        { t: "Run home through the rain, shouting, like idiots.", add: { energy: -2, confidence: 2, 'noah.friendship': 2 }, set: { c5_signal: 'rain_run' },
          then: [{ n: "You arrive soaked, breathless and laughing so hard that Rosie opens her door to check nobody has died." }] },
        { t: "Wait it out and talk about nothing.", add: { energy: 2, 'noah.friendship': 1 }, set: { c5_signal: 'wait' },
          then: [{ c: 'noah', e: 'smile', t: "This. This is the bit nobody puts on LinkedIn." }] }
      ], q: "Rain" }
    ] },
    { go: 'c5_mum' }
  ],

  c5_mum: [
    { fade: "Friday|Bugis · 8:30 p.m." },
    { place: 'room' },
    { n: "A video call. Mum's face too close to the camera, Papa's ear visible in the corner, the TV on behind them, and the familiar sound of a pressure cooker whistling in a kitchen four hours away by plane." },
    { if: "S.flags.c5_mum_warm", then: [{ c: 'mum', t: "Beta! I showed your colourful notes to Aunty Sunita. She said 'so organised'. I said yes, from me." }] },
    { c: 'mum', t: "So. Deepavali next weekend. Your cousin Anjali is coming with her fiancé. Everyone is asking. You are not coming home, hm?" },
    { choice: [
      { t: "Be honest: it's mid-term, a flight is expensive, and you'll video call on Deepavali morning.", inc: 'fam_h', set: { c5_diwali_call: true },
        then: [{ c: 'mum', t: "Okay. Morning call. Not afternoon, afternoon you'll be sleeping. Wear something nice. I'll put you on the big TV." }] },
      { t: "Say you'll try to come next year, and quickly change the subject.", inc: 'fam_d',
        then: [{ c: 'mum', t: "Next year, next year. You said next year last year. Okay. Fine." }] },
      { t: "Tell her your friends here are celebrating with you, and you won't be alone.", inc: 'fam_h',
        then: [{ c: 'mum', t: "Friends! Good. Send photos. Make sure someone feeds you sweets. Proper ones, not chocolate." }] }
    ], q: "Deepavali" },
    { c: 'mum', t: "Aunty Sunita also asked if you are seeing anyone. I told her you are married to your laptop. Was I correct?" },
    { choice: [
      { t: "Tell her, simply and honestly, about the person you're seeing.", if: "['dating','slow'].includes(S.flags.relationship) && ['maya','alex','sophia'].includes(S.flags.date_with)", inc: 'fam_h', set: { c5_told_mum: true },
        then: [{ n: "A silence. Papa's ear moves closer to the camera. Then Mum, carefully: 'Are they kind to you?'" }, { me: "Yes. Very.", e: 'smile' }, { c: 'mum', t: "Then that's the first question answered. The other forty-seven I will ask later." }] },
      { t: "“I'm happy as I am, Mum. I'm building a life here first.”", inc: 'fam_h',
        then: [{ c: 'mum', t: "Building a life. Okay. Your Papa built a life for six years before he met me. He was very boring. You are not boring. Fine." }] },
      { t: "Laugh it off: “Tell Aunty Sunita my laptop and I are very happy together.”", inc: 'fam_d',
        then: [{ c: 'mum', t: "Very funny. Aunty Sunita has a nephew. Engineer. Very tall. I'm only saying." }] }
    ], q: "The question" },
    { if: "S.flags.c5_postmortem==='compare' && (S.flags.c5_q1==='revenue' || S.flags.c5_q1==='vague')", then: [{ c: 'mum', t: "And the exam? You look like you made a mistake. I know that face. You made it at age seven when you broke the TV remote." }] },
    { c: 'mum', t: "Papa wants to send you some money. For Deepavali. Don't argue. He has already opened the banking app. He is pressing buttons with one finger." },
    { choice: [
      { t: "“I'm managing, but it is tight. I've got a gig. If I need help, I promise I'll ask.”", inc: 'fam_h',
        then: [{ c: 'mum', t: "Tight is honest. Okay. Papa, close the app. But if you need, you tell. Promise means promise." }] },
      { t: "“I'm completely fine, Mum. Don't send anything.”", inc: 'fam_d',
        then: [{ c: 'mum', t: "Completely fine. Hm. Everyone's children are completely fine. Okay." }] },
      { t: "Accept graciously: “Thank you. It'll go on groceries and Deepavali sweets.”", add: { money: 200 }, inc: 'fam_s', set: { c5_mum_money: 200 },
        then: [{ n: "Two hundred dollars arrives with the note 'SWEETS. AND VEGETABLES. LOVE PAPA'. Papa writes all his bank notes in capitals." }] }
    ], q: "Papa's banking app" },
    { run: "var F=S.flags, h=F.fam_h||0, d=F.fam_d||0; F.c5_family = h>=2 ? 'honest' : (F.fam_s ? 'supported' : (d>=2 ? 'pressure' : 'supported'));" },
    { if: "S.flags.c5_family==='honest'", then: [{ c: 'mum', t: "You talk to me properly these days. Like a grown-up. I don't like it. I love it. Go and sleep." }] },
    { if: "S.flags.c5_family==='pressure'", then: [{ c: 'mum', t: "Okay, okay, I'll stop asking. For now. You know I only ask because I am far away." }, { th: "I know. That's what makes it hard." }] },
    { if: "S.flags.c5_family==='supported'", then: [{ c: 'mum', t: "We're proud of you. Even when you don't call on Sundays. Mostly when you don't call on Sundays, actually, because then we know you're busy." }] },
    { memory: { id: 'c5_mum_call', t: "The big TV", d: "Mum, Papa's ear, and a pressure cooker four hours away." } },
    { go: 'c5_weekend' }
  ],

  c5_weekend: [
    { fade: "Saturday|Bugis · The haze arrives" },
    { place: 'room' },
    { n: "You wake up to a sky the colour of weak tea. The smell reaches you before you open the curtains: woodsmoke, faint and stubborn, drifting across the sea from fires hundreds of kilometres away." },
    { n: "Your phone has three notifications. The air-quality index is in the 'unhealthy' band. The group chat is posting photos of Marina Bay Sands disappearing into a beige fog. Kenji has already made a chart." },
    { c: 'noah', e: 'sad', t: "The outdoor market's cancelled. Rosie's moved her orders indoors and is taping up her windows with the energy of a woman who has survived many hazes and resents every single one." },
    { c: 'noah', t: "I've also borrowed the air purifier from the second-year lounge. 'Borrowed' is a strong word. 'Liberated' is closer." },
    { choice: [
      { t: "Go out once: buy proper masks for the flat and a box for Rosie.", cost: { money: 12 }, add: { 'noah.trust': 2 }, set: { c5_haze: 'masks' },
        then: [{ n: "The pharmacy queue snakes round the corner. You come back with three boxes. Rosie inspects them, declares them 'the good kind', and pays you in curry puffs." }, { c: 'rosie', t: "You see? Someone thinking ahead. Not like that one, who 'liberates' machines." }] },
      { t: "Stay in with the liberated air purifier and the windows shut.", add: { energy: 4 }, set: { c5_haze: 'indoors' },
        then: [{ n: "The purifier hums like a small, judgemental robot. You and Noah sit in the one room it can actually clean and play cards for crisps." }] },
      { t: "Go for your usual run anyway. It's only a bit of haze.", add: { energy: -6, confidence: 1 }, set: { c5_haze: 'ran' },
        then: [{ n: "Two kilometres in, your chest feels like it's full of sand. You walk the rest of the way home, coughing, while an auntie in an N95 mask shakes her head at you with real disappointment." }, { th: "Proportionate consequences. Noted. My lungs have filed a complaint." }] }
    ], q: "A hazy Saturday" },
    { n: "By afternoon, the city has gone quiet and indoor. Your phone lights up with three different invitations to be bored together." },
    { choice: [
      { t: "Make chai at Maya's and listen to her talk about the thing she's never told her family.", if: "!(S.flags.c5_rift==='maya' && !S.flags.c5_rift_fixed)", add: { 'maya.trust': 2, 'maya.friendship': 1 }, set: { c5_truth: 'maya' },
        then: [
          { place: 'gamenight' },
          { c: 'maya', e: 'shy', t: "Small weddings. That's the business. For couples who don't want four hundred relatives and a horse. I've done the numbers. Well, I've done a spreadsheet with a lot of hearts on it." },
          { c: 'maya', e: 'sad', t: "If I tell Mummy, she'll ask why I did an MBA to plan parties. And I won't have a good answer, except that I'm good at it." },
          { me: "Being good at it is a very good answer.", e: 'smile' }
        ] },
      { t: "Keep Alex company at the Hawkr loft while he pretends he isn't worried.", if: "!(S.flags.c5_rift==='alex' && !S.flags.c5_rift_fixed)", add: { 'alex.trust': 2, 'alex.friendship': 1 }, set: { c5_truth: 'alex' },
        then: [
          { place: 'cafe' },
          { c: 'alex', e: 'sad', t: "My old boss called me 'the fun one' in my exit interview. Like it was a diagnosis. Hawkr is the first thing I've built that isn't fun. It's just... mine." },
          { c: 'alex', e: 'smile', t: "Anyway. That was a lot. Do you want to see the bug where the app thinks every stall is in Johor?" }
        ] },
      { t: "Help Sophia at her parents' stall, where she's covering for her father.", if: "!(S.flags.c5_rift==='sophia' && !S.flags.c5_rift_fixed)", add: { 'sophia.trust': 2, 'sophia.friendship': 1 }, set: { c5_truth: 'sophia' },
        then: [
          { place: 'stall' },
          { n: "Sophia in an apron, ladling curry with terrifying speed. Mr. Tan watching from a stool, forbidden from lifting anything, hating it." },
          { c: 'sophia', e: 'sad', t: "He won't retire. He says the stall is his 'gym'. Every time I see him wince, I think: one good job, one good bonus, and he could stop. That's what all the competing is about. Mostly." }
        ] },
      { t: "Cook with Noah and ask about his family in Penang.", if: "!(S.flags.c5_rift==='noah' && !S.flags.c5_rift_fixed)", add: { 'noah.trust': 2, 'noah.friendship': 1 }, set: { c5_truth: 'noah' },
        then: [
          { place: 'kitchen' },
          { c: 'noah', e: 'sad', t: "My dad had a small stroke last year. He's fine. He's 'fine'. My mum doesn't say 'come home'. She says 'the weather in Penang is very nice now'. Every single call." },
          { c: 'noah', t: "Anyway. Taste this. Too much garlic? There's no such thing. That was a trick question." }
        ] },
      { t: "Nobody. A long nap, a good book, and silence.", add: { energy: 6 }, set: { c5_truth: 'none' },
        then: [{ n: "You read eighty pages of a novel that has nothing to do with business, nap for two hours, and wake up feeling like a person rather than a project." }] }
    ], q: "Who do you spend the afternoon with?" },
    { place: 'room' },
    { n: "By Sunday evening a storm rolls in and washes the haze out of the sky. The city comes back, one building at a time, as if somebody is slowly turning the brightness up." },
    { go: 'c5_results' }
  ],

  c5_results: [
    { fade: "Week 6 · Monday|Seminar room 3-1 · 8:30 a.m." },
    { place: 'classroom' },
    { n: "Menon returns the papers face down. Then, instead of leaving, he walks to the whiteboard. Ninety people hold their breath." },
    { c: 'menon', t: "I will go through every question. Not the answers. The reasoning. If you take nothing else from this course, take this hour." },
    { if: "S.flags.c5_q1==='right' || S.flags.c5_q1==='great'", then: [
      { c: 'menon', t: "Question one. Kopi Club. Eight dollars of margin a month, ten months of average life, eighty dollars of value against a hundred of acquisition cost. Doubling ads doubles the losses. Some of you saw that. Good." }
    ], else: [
      { c: 'menon', t: "Question one. Many of you multiplied twenty dollars by twelve and declared victory. Revenue is not what the company keeps. Margin is eight dollars. Churn of ten percent means the average subscriber stays ten months. Eighty dollars of value, one hundred of cost. Growth that loses money on every customer is just a faster way to lose money." }
    ] },
    { if: "S.flags.c5_q1==='great'", then: [{ th: "He underlined 'payback 12.5 months' twice on my paper and wrote 'yes'. Menon wrote 'yes'." }] },
    { if: "S.flags.c5_q2==='right' || S.flags.c5_q2==='great'", then: [
      { c: 'menon', t: "Question two. The good answers started with households, not people, because laundry is done per household. Then they segmented, assumed adoption, and named the assumption most likely to be wrong. Your number matters less than whether I can follow you to it." }
    ], else: [
      { c: 'menon', t: "Question two. Five point nine million people times fifteen dollars a week is not a market. It's a fantasy in which babies outsource their laundry. Start with households. Segment: who would actually pay? Then assume adoption and say so. And 'impossible without data' is not humility. In business you will almost never have the data. Reason anyway, and show where you might be wrong." }
    ] },
    { if: "S.flags.c5_q3==='right' || S.flags.c5_q3==='great'", then: [
      { c: 'menon', t: "Question three. Footnote four. The pilot stores were chosen by managers and sat next to new MRT stations. The twelve percent might be the trains, not the machines. Compare like with like, before and after, or randomise. Those of you who read the footnote: thank you." }
    ], else: [
      { c: 'menon', t: "Question three. Footnote four said the pilot stores were picked by managers, mostly near new MRT stations. Of course their sales rose. A new train station brings thousands of people past the door. The gap between twelve and three is not the effect of self-checkout until you compare similar stores, before and after, or randomise who gets it. And one anecdote about older customers is not evidence either way." }
    ] },
    { if: "S.flags.c5_q4==='right'", then: [
      { c: 'menon', t: "Question four. Two cohorts, a change in between, and many other things also changing. The best answers asked what else was different about March: channel, promotions, the festive season. Then proposed a test. Good." }
    ], else: [
      { c: 'menon', t: "Question four. Retention rising after a change does not prove the change caused it. March customers may have come from a different channel or a promotion; January and February include the festive season. Some of you said 'too few cohorts to conclude'. True, but then what? Propose a test: split new customers between old and new onboarding. Caution without a plan is just worry." }
    ] },
    { c: 'menon', t: "Turn your papers over." },
    { if: "S.flags.c5_midterm==='top'", then: [
      { n: "An A. In red ink beneath it: 'Clear, honest reasoning. See me.'" },
      { add: { grades: 4, confidence: 3, career: 1 } },
      { if: "S.flags.c5_rift==='sophia' && !S.flags.c5_rift_fixed", then: [{ n: "Across the room, Sophia turns her paper over, sees something, and closes her eyes for a second. She doesn't look at you." }], else: [{ c: 'sophia', e: 'smirk', t: "(leaning over) What did you get? ...Fine. Fine. Congratulations. I got the same. We're tied. I hate ties." }] }
    ] },
    { if: "S.flags.c5_midterm==='pass'", then: [
      { n: "A solid B. In red ink: 'Good structure. Question by question, you were one assumption away from excellent.'" },
      { add: { grades: 2, confidence: 1 } }
    ] },
    { if: "S.flags.c5_midterm==='struggle'", then: [
      { n: "A C-minus. In red ink: 'The reasoning is in there. Come and find it with me.'" },
      { add: { confidence: -3 } },
      { th: "A C-minus. I left a career for this. I moved countries for this." }
    ] },
    { if: "S.flags.c5_midterm==='struggle'", go: 'c5_recover' },
    { go: 'c5_results_choice' }
  ],

  c5_results_choice: [
    { place: 'menon_office' },
    { if: "S.flags.c5_midterm==='top'", then: [
      { c: 'menon', t: "Your paper was among the clearest. Several classmates struggled badly. I'm running a review session on Wednesday. I'd like a student to co-lead it. Someone who remembers what it's like not to know." },
      { choice: [
        { t: "Accept: co-lead the review session.", add: { career: 2, confidence: 2, energy: -4 }, set: { c5_ta: true },
          then: [{ n: "Wednesday, twenty students, a whiteboard. Lena asks a question you can't answer, so you say so and work it out together. Menon, at the back, says nothing. Afterwards he says, 'That was the best moment of the session.'" }] },
        { t: "Suggest Lena co-lead with you. She explained cohorts brilliantly at Maya's.", add: { career: 1, confidence: 1 }, set: { c5_ta: 'lena' },
          then: [{ c: 'menon', t: "You'd share the credit with someone who isn't in this room. Interesting. Yes. Ask her." }, { n: "Lena, when you ask, goes red, says 'oh no' twice, then says yes. She's brilliant. Everyone tells her so afterwards." }] },
        { t: "Decline politely. You need the week to recover.", add: { energy: 4 }, set: { c5_ta: false },
          then: [{ c: 'menon', t: "A reasonable answer. Rest is not a weakness. Most of you learn that too late." }] }
      ], q: "Menon's request" }
    ], else: [
      { n: "A B. Respectable. Not the grade you wanted, not the one you feared." },
      { choice: [
        { t: "Go to office hours anyway, to understand the assumption you missed.", add: { grades: 2, energy: -2 }, set: { c5_office: true },
          then: [{ c: 'menon', t: "You came with a B. Most people only come with a C. That tells me more about you than the B does. Sit." }, { n: "Twenty minutes. He shows you exactly where your reasoning bent. You won't make that mistake again." }] },
        { t: "Find Lena. She looked shaken. Offer to go through it together.", add: { grades: 1, confidence: 1 }, set: { c5_helped_lena: true },
          then: [{ c: 'lena', t: "I was a nurse for nine years. I've handled emergencies. Why does a question about laundry make me want to cry? ...Thank you. Okay. Show me households." }] },
        { t: "Buy yourself a kopi and move on. A B is a B.", add: { energy: 3 },
          then: [{ th: "Kopi-o kosong, a bench in the sun, and the radical idea that I am allowed to be fine with fine." }] }
      ], q: "With a B" }
    ] },
    { go: 'c5_week6' }
  ],

  c5_recover: [
    { place: 'menon_office' },
    { n: "You walk past Menon's office three times before knocking. The fourth time, the door opens before you touch it." },
    { c: 'menon', t: "Grades are information, not verdicts. The question is what you do with the information. Sit down." },
    { c: 'menon', t: "Three options. I let you resubmit one question as a short memo: what you got wrong and why. Or you join the study group Lena and Kenji are running. Or the academic coaching team. All of them work. Doing nothing also exists as an option. I don't recommend it." },
    { choice: [
      { t: "Write the resubmission memo for him.", set: { c5_recover_path: 'memo' }, go: 'c5_memo' },
      { t: "Join Lena and Kenji's study group.", add: { grades: 3, confidence: 2 }, set: { c5_recovery: true, c5_recover_path: 'group' },
        then: [
          { place: 'library' },
          { n: "Three evenings in a library room. Kenji draws every concept as a matrix. Lena translates every matrix into a hospital story. Somewhere between the two, it clicks." },
          { c: 'lena', t: "Correlation versus causation: we once thought a new ward protocol reduced infections. It turned out the new ward also had newer air filters. Same mistake. Different building." },
          { memory: { id: 'c5_lena_group', t: "Matrices and hospital stories", d: "Kenji drew it. Lena explained it. It finally clicked." } }
        ] },
      { t: "Book the free academic coaching sessions.", add: { grades: 2, energy: 2 }, set: { c5_recovery: true, c5_recover_path: 'coach' },
        then: [{ n: "A coach called Mrs. Goh, retired teacher, asks one question: 'When you panic, what do you do first?' You realise the answer is 'multiply whatever's on the page'. You practise doing something else first: writing down what you'd need to know." }] },
      { t: "Thank him, and decide to move on.", add: { energy: 3, confidence: -1 }, set: { c5_recovery: false, c5_recover_path: 'none' },
        then: [{ c: 'menon', t: "Your choice. The door stays open. Literally. It's broken." }] }
    ], q: "Turning it around" },
    { go: 'c5_week6' }
  ],

  c5_memo: [
    { place: 'library' },
    { n: "Three hundred words. One question. You pick the one that hurts most." },
    { if: "S.flags.c5_q1==='revenue' || S.flags.c5_q1==='vague'", then: [{ th: "Question one. Kopi Club. I used revenue instead of margin and ignored churn entirely." }] },
    { if: "!(S.flags.c5_q1==='revenue' || S.flags.c5_q1==='vague') && !(S.flags.c5_q3==='right' || S.flags.c5_q3==='great')", then: [{ th: "Question three. Self-checkout. I didn't read footnote four." }] },
    { choice: [
      { t: "Rebuild the reasoning from scratch, step by step, and say where your first answer went wrong.", add: { grades: 4, confidence: 2 }, set: { c5_recovery: true },
        then: [{ c: 'menon', t: "(two days later, by email) This is what I wanted the first time. You know it now, and you'll remember it longer because it hurt. Memo accepted." }, { memory: { id: 'c5_memo', t: "Three hundred words", d: "What I got wrong, and why. Memo accepted." } }] },
      { t: "Explain that you ran out of time and were exhausted.", add: { grades: 1 },
        then: [
          { c: 'menon', t: "(by email) This explains you, not the question. Try again. I'll take it on Friday." },
          { choice: [
            { t: "Try again: rewrite it properly, reasoning first.", add: { grades: 3, energy: -3 }, set: { c5_recovery: true },
              then: [{ c: 'menon', t: "(Friday) Better. Much better. Accepted." }] },
            { t: "Ask to sit with him for ten minutes first.", add: { grades: 2 }, set: { c5_recovery: true },
              then: [{ n: "He walks you through it in nine minutes, using a coffee cup as a customer. Then you write it yourself. Accepted." }] }
          ], q: "Try again" }
        ] }
    ], q: "The memo" },
    { go: 'c5_week6' }
  ],

  c5_week6: [
    { if: "S.flags.c5_revision_due", then: [
      { fade: "Week 6 · Thursday|Library · 6:00 p.m." },
      { place: 'library' },
      { n: "The group project revision from last week is due tomorrow. Menon's feedback, in full: 'Strengthen the reasoning.' Four words. Infinite pain." },
      { if: "S.flags.c4_team==='sophia'", then: [{ c: 'sophia', t: "The assumptions. We polished the model and never stress-tested it. I've hated that for a week." }] },
      { if: "S.flags.c4_team==='maya'", then: [{ c: 'maya', t: "Seven interviews aren't a market. We said so on a slide and then ignored our own slide." }] },
      { if: "S.flags.c4_team==='alex'", then: [{ c: 'alex', t: "Our product works if you click in the right order. Menon clicked in the wrong order. On purpose. I respect him and I'm furious." }] },
      { choice: [
        { t: "Run the sensitivity test you skipped: what if growth is half the forecast?", add: { grades: 3, energy: -3 }, set: { c5_project_fix: 'sensitivity' },
          then: [{ n: "The recommendation changes from 'invest' to 'pilot first'. It's less exciting and much more defensible. Menon will hate that it's boring. Menon will give it a good grade." }] },
        { t: "Write an honest limitations slide and a small pilot to test the riskiest assumption.", add: { grades: 2, career: 1 }, set: { c5_project_fix: 'pilot' },
          then: [{ n: "One slide, three bullet points, one experiment. It's the most useful slide in the deck." }] },
        { t: "Coordinate: split the fixes, set a 10 p.m. check-in, and make sure everyone's voice is in it.", add: { career: 2, 'maya.trust': 1, 'sophia.trust': 1, 'alex.trust': 1 }, set: { c5_project_fix: 'team' },
          then: [{ n: "By 10:04 p.m. it's done. Nobody stayed past eleven. Somehow that feels like the bigger achievement." }] }
      ], q: "Fixing the project" },
      { sms: 'menon', t: "Revision received. Better. The limitations are now part of the argument rather than an apology for it." }
    ] },
    { if: "S.flags.c5_priya==='ally'", then: [
      { sms: 'priya', t: "Survived midterms? When you have time, not now: Singapore's company registry. A few dollars a search. I'll show you how to read a business profile. Facts only." },
      { set: { c5_priya_registry: true } }
    ] },
    { if: "S.flags.c5_gig==='noah' || S.flags.c5_gig==='hawkr' || S.flags.c5_gig==='tutor'", then: [
      { if: "S.flags.c5_gig==='noah'", then: [{ c: 'noah', e: 'smile', t: "Payday! Rosie insisted on cash in a red packet. It's not even Chinese New Year. She says 'good luck is good luck'." }] },
      { if: "S.flags.c5_gig==='hawkr'", then: [{ sms: 'bee', t: "Your shift pay is in. Uncle Lim asked if 'the honest one' is coming back. Assuming that's you." }] },
      { if: "S.flags.c5_gig==='tutor'", then: [{ sms: 'ethan', t: "got a B+ on my stats midterm!!! my mum wants to book you for next term. she says you're 'a good influence'. please don't tell her about the bubble tea" }] }
    ] },
    { go: 'c5_deepavali' }
  ],

  c5_deepavali: [
    { fade: "Saturday|Deepavali weekend · Little India" },
    { place: 'little_india' },
    { n: "Serangoon Road is a river of light: arches of gold and pink, peacocks made of bulbs, marigold garlands, jasmine in the air, and crowds moving at the exact speed of people who have nowhere better to be." },
    { if: "S.flags.c5_diwali_call", then: [{ n: "This morning you were on the big TV in your parents' living room, waving at twelve relatives at once. Anjali's fiancé waved back with great enthusiasm. Mum cried a little. Papa pretended he didn't." }] },
    { if: "!S.flags.c5_rift_fixed", then: [
      { if: "S.flags.c5_rift==='maya'", then: [{ sms: 'maya', t: "Happy Deepavali. I'm still a bit upset. But my aunt says no fights during Deepavali, and she's scarier than me. So." }] },
      { if: "S.flags.c5_rift==='alex'", then: [{ sms: 'alex', t: "happy deepavali. i'm at the lights. if you're here, i'm near the giant peacock. if you're not, that's fine. mostly." }] },
      { if: "S.flags.c5_rift==='sophia'", then: [{ sms: 'sophia', t: "I scheduled our talk. It's now. I'm at the Tekka Centre entrance. You don't have to come. Happy Deepavali." }] },
      { if: "S.flags.c5_rift==='noah'", then: [{ c: 'noah', e: 'neutral', t: "(at the door, holding two sparklers) Rosie says it's bad luck to stay angry through a festival. I don't believe in luck. I believe in Rosie." }] },
      { choice: [
        { t: "Go and find them. Apologise properly, owning your part.", add: { confidence: 1 }, run: "var k=S.flags.c5_rift; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+3); S.rel[k].friendship=Math.min(100,S.rel[k].friendship+1); }", set: { c5_rift_fixed: true, c5_rift_how: 'deepavali' },
          then: [{ n: "Under a canopy of lights, you say it plainly: what happened, what was yours, and that you're sorry. They listen. Then they hand you a sweet from a paper box, which is how you know." }, { memory: { id: 'c5_peace', t: "Sorry, under the lights", d: "A plain apology on Deepavali, and a sweet from a paper box." } }] },
        { t: "Bring a box of murukku as a peace offering, then say sorry.", run: "var k=S.flags.c5_rift; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+2); S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2); }", set: { c5_rift_fixed: true, c5_rift_how: 'murukku' },
          then: [{ n: "Rosie made the murukku. You're just the courier. They know it. It works anyway. Food has always been the second language of apology here." }] },
        { t: "Leave it for now. It'll blow over.", run: "var k=S.flags.c5_rift; if(S.rel[k]){ S.rel[k].friendship=Math.max(0,S.rel[k].friendship-1); }", set: { c5_rift_fixed: false },
          then: [{ th: "It probably will. Probably. But 'probably' is doing a lot of work in that sentence." }] }
      ], q: "A second chance" }
    ] },
    { c: 'maya', e: 'smile', t: "Everyone! My aunt's open house. Two streets away. She has made enough food for a small army and is personally offended if anyone leaves hungry." },
    { choice: [
      { t: "Go, bringing a box of Rosie's homemade murukku.", add: { 'maya.friendship': 2, 'noah.friendship': 1 }, set: { c5_diwali: 'open_house' },
        then: [{ n: "Maya's aunt takes the box, inspects a piece like a jeweller, bites, and declares, 'Who made this? Bring her next year.' Rosie, informed by text, sends six thumbs-up." }] },
      { t: "Buy a proper box of mithai from a sweet shop on Serangoon Road first.", cost: { money: 25 }, add: { 'maya.friendship': 3, confidence: 1 }, set: { c5_diwali: 'mithai' },
        then: [{ n: "Kaju katli, gulab jamun, a box tied with gold string. Maya's aunt is visibly impressed. 'Finally, somebody's friend with manners,' she says, loudly, to Maya's mother on video call." }] },
      { t: "Walk the lights with whoever's around, then call home at midnight.", add: { energy: 2, confidence: 1 }, set: { c5_diwali: 'lights' },
        then: [{ n: "You walk the whole length of the light-up, eat a samosa that burns your tongue, and send Mum forty photos. She replies to every single one." }] },
      { t: "Stay in tonight. You've earned the sleep.", add: { energy: 8 }, set: { c5_diwali: 'rest' },
        then: [{ place: 'room' }, { n: "Fireworks somewhere far off, a lamp on the windowsill that Noah lit 'for the vibe', and twelve hours of sleep. The best kind of celebration is sometimes horizontal." }] }
    ], q: "Deepavali night" },
    { if: "S.flags.c5_diwali!=='rest'", then: [
      { if: "['dating','slow'].includes(S.flags.relationship) && ['maya','alex','sophia'].includes(S.flags.date_with)", then: [
        { n: "Later, on the walk back under the lights, your partner falls into step with you. The crowd presses close. Someone lights sparklers at the corner." },
        { choice: [
          { t: "Take their hand in the crowd.", run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+3); }", set: { c5_diwali_moment: 'hand' },
            then: [{ n: "They lace their fingers through yours without looking, like they've been waiting for it. The lights overhead do the rest." }, { memory: { id: 'c5_lights', t: "Festival of lights", d: "Their hand in yours on Serangoon Road." } }] },
          { t: "Tell them something true: that this fortnight was easier because of them.", run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+3); }", set: { c5_diwali_moment: 'words' },
            then: [{ n: "They stop walking. In the middle of the crowd. People flow around you like water around a stone. 'Say that again,' they say. 'Slower.'" }] },
          { t: "Keep it easy and friendly in front of everyone. There's time.", run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2); }", set: { c5_diwali_moment: 'easy' },
            then: [{ n: "You share a sparkler with the whole group, and catch their eye over it once. That's enough for tonight. Some things don't need an audience." }] }
        ], q: "Under the lights" }
      ], else: [
        { n: "Maya's aunt corners you by the buffet, holding a plate of biryani like a weapon. 'And you. When are you getting married?'" },
        { choice: [
          { t: "“After I pass Menon's final, Aunty. Priorities.”", add: { confidence: 2, 'maya.friendship': 1 },
            then: [{ n: "She laughs so hard she has to put the biryani down. 'This one is clever! Maya, this one is clever!'" }] },
          { t: "“I'm happy figuring out my own life first, Aunty.”", add: { confidence: 1 },
            then: [{ n: "She pats your cheek. 'Good. Also eat.' She gives you more biryani than a human can physically hold." }] },
          { t: "Deflect to Kenji: “Have you met Kenji? He's very eligible.”", add: { 'maya.friendship': 2 },
            then: [{ n: "Kenji is interrogated for thirty minutes about his salary expectations and leaves with a phone number and four containers of food. He has never looked happier or more frightened." }] }
        ], q: "The aunty question" }
      ] },
      { memory: { id: 'c5_deepavali', t: "Deepavali in Little India", d: "Lights, jasmine, too much food, and people who feel like family." } }
    ] },
    { go: 'c5_end' }
  ],

  c5_end: [
    { fade: "Sunday|Bugis · 11:20 p.m." },
    { place: 'room' },
    { n: "Two weeks ago, a midterm packet landed in your inbox at midnight. Since then: one exam, one dead laptop, one fever or near-fever, one family call, one fight with someone you care about, and a city lit up for a festival of lights." },
    { if: "S.flags.c5_rift_fixed", then: [{ th: "And one apology that actually landed. That might be the thing I'm proudest of." }], else: [{ th: "And one conversation I still haven't had. It's sitting in my chest like a stone." }] },
    { if: "S.flags.c5_recovery", then: [{ th: "A C-minus, then a memo or a study group, then the feeling of finally understanding. Turns out recovering is a skill too." }] },
    { choice: [
      { t: "Write down the lesson: balance is a skill, not a personality.", add: { energy: 3 }, set: { c5_lesson: 'balance' },
        then: [{ n: "You stick it on the fridge, next to Noah's planner. Under it, in Noah's handwriting, a new note appears by morning: 'Also: eat breakfast.'" }] },
      { t: "Write down the lesson: grades are information, not verdicts.", add: { grades: 1, confidence: 1 }, set: { c5_lesson: 'grades' },
        then: [{ n: "You write it on the first page of a new notebook. Menon would hate that you quoted him. Menon would secretly love it." }] },
      { t: "Write down the lesson: people are worth the time.", run: "['maya','alex','sophia','noah'].forEach(function(k){ if(S.rel[k]) S.rel[k].friendship=Math.min(100,S.rel[k].friendship+1); });", set: { c5_lesson: 'people' },
        then: [{ n: "You send a message to the group chat: just a photo of the Deepavali lights and the word 'thanks'. Seven replies in two minutes. Three of them are hearts. One is Kenji's matrix of gratitude." }] }
    ], q: "What this fortnight taught you" },
    { run: "var F=S.flags, e=S.stats.energy; F.c5_health = F.c5_sick ? (e>=55 ? 'tired' : 'sick') : (e<30 ? 'sick' : (e<50 ? 'tired' : 'good')); if(F.c5_recovery===undefined) F.c5_recovery=false; if(!F.c5_priya) F.c5_priya='distant'; if(F.c5_rift_fixed===undefined) F.c5_rift_fixed=false; if(!F.c5_family) F.c5_family='supported'; if(!F.c5_gig) F.c5_gig='none'; if(F.c5_gig_income===undefined) F.c5_gig_income=0;" },
    { if: "S.flags.c5_health==='sick'", then: [{ th: "My body is sending invoices for the last two weeks. I need to pay them in sleep before term gets busier." }] },
    { if: "S.flags.c5_health==='tired'", then: [{ th: "Tired, but the good kind. Mostly the good kind." }] },
    { if: "S.flags.c5_health==='good'", then: [{ th: "Somehow, I feel okay. Actually okay. I should write down how I did that." }] },
    { sms: 'wendy', t: "Career office: January recruitment briefings start after the December break. Those with accepted offers: watch for onboarding emails. Everyone else: you have more time than you think." },
    { memory: { id: 'c5_end_midterms', t: "Midterms & mixed signals", d: "An exam, a fight, a festival, and the slow work of becoming someone who can hold all three." } },
    { set: { c5_complete: true } },
    { n: "You turn off the lamp Noah lit on the windowsill. Then you turn it back on. One more night won't hurt." },
    { end: true }
  ]
});
