/* Chapter 5 stakes upgrade — "Midterms & Mixed Signals", Part A.
   Entered from the Case Cup pilot (u5_cup_close → u5_sunday). New scenes only; legacy c5_* scenes stay addressable.
   Spine: Sunday (four people want the same Tuesday) → Monday (Menon's clinic is ALSO Tuesday; Kenji's surprising offer;
   Priya) → Tuesday: the collision (u5_collision) and the promise scenes → the night before.
   Part B (ch5_u_exam.js): the misread message, the exam, the real conversation, the Cup payoff, Deepavali, results, end.
   New flags: u5_promise, u5_p (whose Tuesday collides), u5_partner, u5_heart_who, u5_collision, u5_clinic, u5_rival_offer,
   u5_kenji_deal, u5_drill_fin / u5_drill_size / u5_drill_stats / u5_footnote (exam unlocks earned in the story). */
(function () {
  const P = window.PLACES, C = window.CAST;
  if (!P.bazaar) P.bazaar = { label: 'Little India · Deepavali bazaar', sheet: 'locations', cell: [1, 1], tint: 'neon', blur: 3 };
  if (!P.tiffin) P.tiffin = { label: 'Kallang · Tiffin Theory kitchen', sheet: 'locations', cell: [1, 1], tint: 'warm', blur: 2 };
  if (!C.nurul) C.nurul = { name: 'Nurul Rahman', color: '#9a5a2a', role: 'Founder, Tiffin Theory (meal prep)',
    bio: 'Former night-shift nurse who started cooking for her ward and now feeds eleven offices. Laughs loudly, negotiates quietly. Her whiteboard says CASH IS A FEELING.' };
  if (!C.msang) C.msang = { name: 'Ms. Ang', color: '#5a5a7a', role: 'Buyer, Tembusu Lane café group',
    bio: 'Buys for twelve neighbourhood cafés. Tastes everything twice. Has heard every pitch and enjoys about one a year.' };
})();

STORY.scenes(5, {
  u5_sunday: [
    /* Compatibility anchor: the legacy Chapter 5 graph (c5_open onward) stays registered and addressable for saves made
       inside it. This flag is never set by the story; the step only keeps c5_open referenced for lint and tooling. */
    { if: "S.flags.u5_use_legacy_graph===true", go: 'c5_open' },
    { fade: "Week 5 · Sunday|Bugis · 8:40 a.m. · Rain" },
    { place: 'room' },
    { run: "var F=S.flags, d=F.date_with, three=['maya','alex','sophia']; F.u5_partner=(['dating','slow'].indexOf(F.relationship)>=0 && three.indexOf(d)>=0)?d:null; F.u5_heart_who=F.u5_partner || (three.indexOf(F.u5_cup_crush)>=0?F.u5_cup_crush:null);" },
    { n: "Rain hammers the window like it also has a deadline. Noah is at the kitchen table in a towel turban, eating kaya toast over a printed copy of your midterm packet. You did not print your midterm packet." },
    { c: 'noah', e: 'smirk', t: "Second-years are legally required to frighten first-years. Four questions. Wednesday, nine a.m. Menon wrote 'reasoning over answers' in bold. The man has never used bold in his life." },
    { if: "S.flags.u5_cup_result==='winner'", then: [{ c: 'noah', e: 'laugh', t: "Also, you're famous. Someone posted Lena's ugly whiteboard chart with the caption 'the cash timeline that beat Kenji'. Kenji has commented 'interesting' four times." }] },
    { if: "S.flags.u5_cup_result==='runner'", then: [{ c: 'noah', t: "Also, the Cup photos are up. You're at the back of Kenji's trophy picture, looking like someone calculating exactly which question cost you." }] },
    { if: "S.flags.u5_cup_result==='lost'", then: [{ c: 'noah', t: "And yes, Valentina posted the Cup results. I muted her for you. You're welcome. Toast?" }] },
    { if: "S.flags.u5_cup_night==='karaoke'", then: [{ c: 'noah', e: 'laugh', t: "The duet video has eleven hundred views. Someone set it to a nature-documentary voice-over. It's art." }] },
    { if: "S.flags.c4_midterm_plan==='study'", then: [{ th: "I revised last weekend. Which means I now know precisely how much I don't know. Apparently that's progress." }] },
    { if: "S.flags.c4_midterm_plan==='rest'", then: [{ th: "I rested last weekend. My body thanks me. My notes are not speaking to me." }] },
    { choice: [
      { t: "Open the packet and skim all four topics before breakfast.", add: { grades: 1, energy: -2 }, set: { u5_sunday: 'packet', u5_packet: true },
        then: [{ n: "Four topics, no questions: unit economics, market sizing, causation, cohorts. And a footnote on every page, like landmines in a nice garden." }, { th: "At least now I know what I'm afraid of." }] },
      { t: "Steal Noah's toast and ask why he's awake this early on a Sunday.", add: { energy: 3, 'noah.friendship': 2 }, set: { u5_sunday: 'toast' },
        then: [{ c: 'noah', e: 'smile', t: "Because Rosie and I have a pitch on Tuesday and I've been awake since four practising the word 'scalable' in the mirror. Take the one with more butter. I'm generous in a crisis." }] },
      { t: "Reply to the message you didn't open last night.", if: "S.flags.u5_heart_who", add: { confidence: 2 }, set: { u5_sunday: 'text' },
        then: [
          { if: "S.flags.u5_heart_who==='maya'", then: [{ sms: 'maya', t: "You replied!! I was going to pretend I never sent that. The cake plan stands. After midterms. I have already chosen the cake. It's a serious cake." }] },
          { if: "S.flags.u5_heart_who==='alex'", then: [{ sms: 'alex', t: "morning. i've spent forty minutes composing a casual message. this is it. this is the casual message" }] },
          { if: "S.flags.u5_heart_who==='sophia'", then: [{ sms: 'sophia', t: "Good morning. I've put our coffee in my calendar for after midterms. That's a joke. Mostly. It is in my calendar." }] },
          { th: "Ten seconds of grinning at a phone. Worth it. Now: midterms." }
        ] },
      { t: "Run the canal in the rain before the day starts.", add: { energy: 2, confidence: 1 }, set: { u5_sunday: 'run' },
        then: [{ n: "You run the Rochor canal in a downpour. An uncle sheltering under a void deck applauds you sarcastically. You decide to take it as genuine." }] }
    ], q: "Sunday, midterm week" },
    { place: 'bedroom' },
    { n: "By ten, your phone has turned into a request queue. Every single request has the same day on it." },
    { sms: 'maya', t: "TUESDAY NIGHT. Riya is doing a live sangeet run-through on video with thirty relatives and has decided I am giving a speech. I need one person in the room who laughs at the right moments and tells me the truth afterwards. PLEASE." },
    { sms: 'alex', t: "tuesday night. angel investor, live demo of the hawkr checkout. i need one human who isn't bee or dev to break it before she does. you break things beautifully. that's a compliment" },
    { sms: 'sophia', t: "Proposal: Tuesday evening, joint revision. I do finance, you do statistics. Location: my parents' stall in Toa Payoh. Don't ask why. Reply by noon." },
    { c: 'noah', t: "(from the kitchen) And Tuesday night Rosie and I have a pitch slot at the Deepavali bazaar. A buyer from the Tembusu Lane café group is coming. Twelve cafés. If she says yes, the chilli stops being a hobby. I need a Chief Margin Officer. I have laminated a badge." },
    { if: "S.flags.u5_partner", then: [{ th: "And I promised someone one real evening a week. It turns out every evening this week is Tuesday." }] },
    { th: "Four Tuesdays. One Tuesday. And the exam is Wednesday at nine." },
    { choice: [
      { t: "Maya: be the laugh track and the honest editor.", set: { u5_promise: 'maya' }, add: { 'maya.trust': 2 },
        then: [{ sms: 'maya', t: "YOU ANGEL. Wear something my aunties will approve of. Kidding. Mostly." }] },
      { t: "Alex: break his checkout before the investor does.", set: { u5_promise: 'alex' }, add: { 'alex.trust': 2 },
        then: [{ sms: 'alex', t: "legend. dev is surviving on energy drinks and spite. bring snacks" }] },
      { t: "Sophia: write the statistics half, apparently at a hawker stall.", set: { u5_promise: 'sophia' }, add: { 'sophia.trust': 2 },
        then: [{ sms: 'sophia', t: "Excellent. Bring highlighters. My mother will judge how you hold a tray. That isn't a metaphor." }] },
      { t: "Noah: Chief Margin Officer, laminated badge and all.", set: { u5_promise: 'noah' }, add: { 'noah.trust': 2 },
        then: [{ c: 'noah', e: 'smile', t: "YES. Rosie! We have a CMO! ...She says the badge is crooked. It is not crooked. It's dynamic." }] },
      { t: "Nobody. Tuesday night belongs to the exam. Say so kindly.", set: { u5_promise: 'none' }, add: { confidence: 1 },
        then: [{ n: "Four careful messages. Four thumbs-up. One of them, you suspect, is a slightly sad thumbs-up." }, { c: 'noah', t: "Respect. Rosie and I will be fine. Probably. Rosie will be fine definitely." }] }
    ], q: "Who gets your Tuesday night?" },
    { if: "S.flags.u5_partner && S.flags.u5_partner===S.flags.u5_promise", then: [{ th: "Which also counts as our evening. I'm choosing to call that efficient rather than unromantic." }] },
    { if: "S.flags.u5_partner && S.flags.u5_partner!==S.flags.u5_promise", then: [
      { if: "S.flags.u5_partner==='maya'", then: [{ sms: 'maya', t: "Fair!! I'll survive thirty relatives alone. Just remember I'm also a person who likes you, not only a calendar entry. 💛" }] },
      { if: "S.flags.u5_partner==='alex'", then: [{ sms: 'alex', t: "totally fine. completely fine. i'll just tell the investor my partner is busier than her. power move" }] },
      { if: "S.flags.u5_partner==='sophia'", then: [{ sms: 'sophia', t: "Understood. I respect prioritisation. I'm noting that I respect it slightly less when I'm not the priority." }] }
    ] },
    { go: 'u5_monday' }
  ],

  u5_monday: [
    { fade: "Monday|Seminar room 3-1 · 8:25 a.m." },
    { place: 'classroom' },
    { n: "Kenji slides into the seat next to you, phone face down as if it might bite him." },
    { c: 'kenji', t: "(whispering) Someone in the other section says they have 'the actual questions'. It's in a Telegram group. I have not joined. I have looked at the join button for eleven minutes." },
    { choice: [
      { t: "“Don't. If it's real, it's cheating. If it's fake, it's a waste of a morning.”", add: { confidence: 1 }, set: { c5_leak: 'refuse' },
        then: [{ c: 'kenji', t: "Yes. Correct. I needed someone to say it in a firm voice. I've deleted Telegram. I may reinstall it for my grandmother." }] },
      { t: "Quietly tell the programme office there may be a leak.", add: { career: 1 }, set: { c5_leak: 'report' },
        then: [{ n: "The programme office thanks you, takes a screenshot and says they'll look into it. No names, no drama. It takes four minutes." }] },
      { t: "Have a quick look. Just to see.", add: { confidence: -1, energy: -2 }, set: { c5_leak: 'looked' },
        then: [{ n: "It's last year's paper with the dates changed, plus an advert for a crypto course. Twenty minutes gone, and you feel slightly grubby. Kenji looks at you with enormous disappointment." }] }
    ], q: "The 'leaked' paper" },
    { c: 'menon', t: "A rumour says my midterm has leaked. It has not. I wrote it on Saturday night. My cat hasn't seen it, and she sees everything." },
    { if: "S.flags.c5_leak==='report'", then: [{ c: 'menon', t: "Thank you to whoever told the programme office instead of the group chat. That is what a proper channel looks like. Remember it." }, { add: { career: 1 } }] },
    { c: 'menon', t: "Tomorrow at seven, room 2-4, I will mark three anonymous answers from last year. Live. Out loud. It is optional." },
    { c: 'menon', t: "Those who come will understand exactly how I think. Those who don't will find out on Wednesday, which is also educational, but more expensive." },
    { th: "Tuesday. Seven p.m. Of course it is." },
    { if: "S.flags.u5_promise && S.flags.u5_promise!=='none'", then: [{ th: "Exactly when I promised to be somewhere else. Fine. Future-me will sort it out. Future-me is a genius." }] },
    { go: 'u5_kenji' }
  ],

  u5_kenji: [
    { fade: "Monday|Bugis kopitiam · 12:40 p.m." },
    { place: 'kopitiam' },
    { n: "Kenji sits down opposite you without asking and sets out, in order: two kopi, a laser pointer, and a single printed slide. The slide is titled PROPOSAL." },
    { if: "S.flags.u5_cup_result==='winner'", then: [{ c: 'kenji', t: "You beat me on Saturday. I have spent thirty-one hours being upset about it. I have now decided to stop being upset and start being strategic." }] },
    { if: "S.flags.u5_cup_result==='runner'", then: [{ c: 'kenji', t: "We beat you on Saturday by one question. I have been thinking about that question too. Mostly about how you nearly got it." }] },
    { if: "S.flags.u5_cup_result==='lost'", then: [{ c: 'kenji', t: "You came third on Saturday. Your whiteboard chart, however, came first. I'm a man who separates the result from the signal." }] },
    { if: "S.flags.u5_cup_result==='spectator' || S.flags.u5_cup_result==='declined'", then: [{ c: 'kenji', t: "You didn't even enter on Saturday. That is either cowardice or wisdom. I'd like to find out which." }] },
    { c: 'kenji', t: "I run a small business. CaseCraft. I coach undergraduates for consulting interviews. Forty-two paying students. Thirty-five dollars a session. Revenue last month: one thousand four hundred and seventy dollars." },
    { th: "Kenji. Kenji, who brought a laser pointer to orientation, has a profitable side business. I need a moment." },
    { c: 'kenji', t: "My frameworks are excellent. My students are terrified of me. I need a co-coach who makes nineteen-year-olds feel brave. Ninety dollars a session. The first one is Thursday, after the exam." },
    { c: 'kenji', t: "And in January, the Inter-University Case Championship. Five thousand dollars. I want you on my team. Not Sophia's. Not Lena's. Exclusivity is a sign of commitment." },
    { choice: [
      { t: "Shake on it: Thursday's session, and his team in January.", set: { u5_rival_offer: 'joined', u5_kenji_deal: 'flat' }, add: { career: 1, confidence: 1 },
        then: [{ c: 'kenji', t: "Excellent. I have already made you a lanyard. It says CO-FOUNDER (PENDING). The brackets are important." }] },
      { t: "Counter: thirty percent of the session's revenue instead of a flat fee, and no exclusivity. January teams get picked on merit.", set: { u5_rival_offer: 'countered' }, add: { confidence: 2 },
        then: [
          { if: "S.flags.u5_cup_reputation==='gracious' || S.flags.u5_cup_reputation==='team' || S.flags.u5_cup_result==='winner'", then: [
            { set: { u5_kenji_deal: 'share' } },
            { c: 'kenji', t: "Thirty percent of a forty-two-student session is... more than ninety. You have negotiated upwards. I'm furious. I'm impressed. Deal." }
          ], else: [
            { set: { u5_kenji_deal: 'flat' } },
            { if: "S.flags.u5_cup_reputation==='rival'", then: [{ c: 'kenji', t: "No exclusivity: fine. Revenue share: no. On Saturday you told me exactly which part of my analysis was weak. My trust in you is currently also weak. Ninety, flat." }], else: [{ c: 'kenji', t: "No exclusivity: fine. Revenue share: we've known each other six weeks. Trust compounds. Ninety, flat, for now." }] }
          ] }
        ] },
      { t: "Decline: you'd rather beat him in January than join him.", set: { u5_rival_offer: 'declined', u5_kenji_tone: 'rival' }, add: { confidence: 2 },
        then: [{ c: 'kenji', t: "Then January will be interesting. I'll bring two laser pointers." }] },
      { t: "Decline kindly: no new commitments in exam week, but you'll cheer for CaseCraft.", set: { u5_rival_offer: 'declined', u5_kenji_tone: 'kind' }, add: { energy: 2 },
        then: [{ c: 'kenji', t: "A rejection with a compliment attached. That is the most Singaporean thing anyone has ever done to me. Thank you." }] }
    ], q: "Kenji's surprising offer" },
    { go: 'u5_priya' }
  ],

  u5_priya: [
    { fade: "Monday|Bugis kopitiam · 4:30 p.m." },
    { n: "Priya is at the corner table: two kopi peng sweating in front of her, and a printout folded into quarters so nobody can read it." },
    { if: "S.flags.priya_burned", then: [{ c: 'priya', t: "I'll be honest. After what happened with Marcus, part of me didn't want to message you. Another part thinks people deserve a second conversation." }] },
    { c: 'priya', t: "Pinnacle Pay filed its accounts last week. Public. Anyone can download them. Revenue up forty-one percent. Cash collected from customers up six." },
    { c: 'priya', t: "That proves nothing on its own. Growing companies get paid late all the time. But it's the same shape as last year, and last year nobody wanted to hear it." },
    { if: "S.flags.c4_case==='strong'", then: [{ th: "Revenue up, cash flat: Menon's cold call from last week, with a real company's name on it." }] },
    { choice: [
      { t: "“Show me how you read a filing. Facts in one column, assumptions in the other.”", add: { grades: 1, career: 1 }, set: { c5_priya: 'ally', c5_priya_how: 'method' },
        then: [{ n: "She unfolds the printout. Two columns in neat pencil. FACT: receivables tripled in two years. FACT: three of the top customers were registered in the same year. ASSUMPTION: nothing about who owns them. Yet." }] },
      { t: "“I think you're asking a fair question. What would actually help?”", add: { confidence: 1 }, set: { c5_priya: 'ally', c5_priya_how: 'support' },
        then: [{ c: 'priya', t: "Nothing dramatic. Don't repeat the rumour version. And if someone calls me difficult in front of you, say I asked a question. That's all I did." }] },
      { t: "Apologise properly for giving Marcus her name.", if: "S.flags.priya_burned", add: { confidence: 2 }, set: { c5_priya: 'ally', c5_priya_how: 'apology', c5_priya_apology: true },
        then: [{ me: "I gave him your name because it was easy and I was scared of losing an offer. That's not an excuse. I'm sorry.", e: 'sad' }, { c: 'priya', t: "Thank you. Most people explain. You just apologised. That's rarer than you'd think." }] },
      { t: "“I'm sorry. I can't take anything else on this week.”", add: { energy: 2 }, set: { c5_priya: 'distant' },
        then: [{ c: 'priya', t: "Fair. Honestly. The filings will still be there. That's the nice thing about public records. They wait." }] }
    ], q: "Priya's filing" },
    { if: "S.flags.marcus_recording", then: [{ th: "The breakfast recording is still on my phone. It isn't evidence of anything in the accounts. Priya would say: keep it private, or let it go. Never post it." }] },
    { if: "S.flags.internship==='pp'", then: [{ c: 'priya', t: "And you accepted their internship. I'm not telling you to quit. I'm telling you to read every page they ask you to sign. Every page." }, { set: { c5_pp_warned: true } }] },
    { run: "var F=S.flags; F.u5_marcus_invite = F.c4_marcus_event==='yes' || F.c4_marcus_event==='open' || F.internship==='pp';" },
    { if: "S.flags.u5_marcus_invite", then: [{ sms: 'marcus', t: "Small gathering tomorrow, 7 p.m., Tanglin. Two fund partners, three founders, very good satay. Your name's on the list. Midterms are temporary. Networks are forever." }, { th: "Also Tuesday. Also seven. Is everyone in Singapore coordinating against me?" }] },
    { go: 'u5_tuesday' }
  ],

  u5_tuesday: [
    { fade: "Tuesday|Maya's flat · 2:00 p.m." },
    { place: 'gamenight' },
    { n: "Group revision at Maya's. Snacks sorted by colour. Sophia has brought her own chair. Alex has brought a speaker and been told to put it away. Lena and Kenji share the sofa with three highlighters each, and Valentina has a ring light 'for the cohort vlog', which nobody asked for and everybody secretly wants to be in." },
    { c: 'maya', e: 'smile', t: "Rules. Phones in the bowl. Forty minutes on, ten off. Anyone who says 'it depends' without saying on what does the dishes." },
    { choice: [
      { t: "Teach the statistics section out loud, with examples.", add: { grades: 1, energy: -2, career: 1 }, set: { u5_group: 'teach', u5_drill_stats: true },
        then: [{ c: 'lena', t: "Wait. So a cohort table is just following each batch of customers over time? Like following patients after discharge? Okay. That I understand." }] },
      { t: "Run a flashcard quiz and keep score. Ruthlessly.", add: { grades: 1, 'maya.friendship': 1, 'alex.friendship': 1 }, set: { u5_group: 'quiz' },
        then: [{ n: "It becomes competitive within four minutes. Sophia wins. Kenji demands a recount. Alex answers every question with 'synergies' and is somehow right twice." }] },
      { t: "Keep morale up: snacks, stretching breaks, terrible puns.", add: { energy: 2, 'maya.friendship': 2 }, set: { u5_group: 'morale' },
        then: [{ c: 'maya', e: 'laugh', t: "If you make one more 'standard deviation' joke I'm putting you in the bowl with the phones." }] }
    ], q: "Your role in the group" },
    { n: "At 5:40 p.m. the phone bowl starts vibrating like a pot about to boil over." },
    { if: "S.flags.u5_promise==='none'", then: [
      { c: 'noah', e: 'sad', t: "(on the phone, much too calm) Rosie slipped on the kitchen floor. She's fine, she's furious, and her ankle is the size of a mango. The bazaar is tonight. The buyer is coming at seven-thirty. I'll manage. I'm not asking. I'm just... telling someone." },
      { set: { u5_noah_unasked: true, u5_rosie_ankle: true } }
    ] },
    { if: "S.flags.u5_promise==='maya'", then: [{ sms: 'maya', t: "Riya moved the run-through to SEVEN because of the time difference. Thirty relatives. One uncle has already unmuted himself to cough. Where are you??" }] },
    { if: "S.flags.u5_promise==='alex'", then: [{ sms: 'alex', t: "investor moved to 7. dev just found a bug in the bug fix. come now? please? i'm being very calm" }] },
    { if: "S.flags.u5_promise==='sophia'", then: [{ sms: 'sophia', t: "My father's back went again. I'm running the stall from six. Come at seven? I'll explain there. Bring the statistics. And your patience." }] },
    { if: "S.flags.u5_promise==='noah'", then: [{ c: 'noah', e: 'surprised', t: "(on the phone) The buyer's coming EARLY. Seven-thirty! Rosie is ironing the tablecloth. While wearing it. Don't ask." }] },
    { run: "var F=S.flags; F.u5_p = (F.u5_promise && F.u5_promise!=='none') ? F.u5_promise : 'noah';" },
    { if: "S.flags.u5_marcus_invite", then: [{ sms: 'marcus', t: "Tanglin, 7 p.m. The satay is on the grill. Bring curiosity." }] },
    { th: "Menon's clinic: seven. The other thing: also seven. One of me." },
    { go: 'u5_collision' }
  ],

  u5_collision: [
    { place: 'campus' },
    { n: "6:15 p.m., the campus green. Room 2-4 is a three-minute walk. Everything else is twenty-five minutes away by MRT, more if the Downtown Line is feeling dramatic." },
    { if: "S.flags.u5_noah_unasked", then: [{ th: "Noah didn't ask. Noah never asks. That's exactly why it matters." }] },
    { if: "S.flags.c4_menon==='people'", then: [{ th: "Last week I told Menon that people come first. This is the week that sentence costs something." }] },
    { choice: [
      { t: "Go to Maya. All of it. Skip Menon's clinic.", if: "S.flags.u5_p==='maya'", set: { u5_collision: 'promise', u5_clinic: 'none' }, go: 'u5_p_maya' },
      { t: "Go to Alex. All of it. Skip Menon's clinic.", if: "S.flags.u5_p==='alex'", set: { u5_collision: 'promise', u5_clinic: 'none' }, go: 'u5_p_alex' },
      { t: "Go to Sophia. All of it. Skip Menon's clinic.", if: "S.flags.u5_p==='sophia'", set: { u5_collision: 'promise', u5_clinic: 'none' }, go: 'u5_p_sophia' },
      { t: "Go to the bazaar. Noah didn't ask. Go anyway, and skip the clinic.", if: "S.flags.u5_p==='noah' && S.flags.u5_noah_unasked", set: { u5_collision: 'promise', u5_clinic: 'none' }, go: 'u5_p_noah' },
      { t: "Go to the bazaar. All of it. Skip Menon's clinic.", if: "S.flags.u5_p==='noah' && !S.flags.u5_noah_unasked", set: { u5_collision: 'promise', u5_clinic: 'none' }, go: 'u5_p_noah' },
      { t: "Menon's clinic, then the library. Send an honest message instead of showing up.", set: { u5_collision: 'exam', u5_clinic: 'full' }, go: 'u5_clinic' },
      { t: "Negotiate: the first half of the clinic, a dash across town, and someone to cover the gap.", set: { u5_collision: 'helped', u5_clinic: 'half' }, go: 'u5_helped' },
      { t: "Take Marcus up on Tanglin instead. One hour. 'Networks are forever.'", if: "S.flags.u5_marcus_invite", set: { u5_collision: 'dropped', u5_dropped: 'marcus', u5_clinic: 'none' }, add: { career: 2, energy: -3 }, go: 'u5_marcus' },
      { t: "Neither. You're running on fumes. Phone off, lights off, asleep by seven like a toddler.", set: { u5_collision: 'dropped', u5_dropped: 'sleep', u5_clinic: 'none' }, add: { energy: 12 }, go: 'u5_letdown' }
    ], q: "Seven p.m.: the collision" }
  ],

  u5_helped: [
    { n: "You type fast. The trick is to make the imperfect version good enough." },
    { choice: [
      { t: "Ask Lena to take clinic notes for the second half. She owes you a Cup.", if: "S.flags.u5_cup_entered", set: { u5_helper: 'lena' },
        then: [{ sms: 'lena', t: "I'll take notes like a nurse doing a handover. Every symptom, no opinions. Go." }] },
      { t: "Ask Kenji to record the second half for his new co-coach.", if: "S.flags.u5_rival_offer==='joined' || S.flags.u5_rival_offer==='countered'", set: { u5_helper: 'kenji' },
        then: [{ sms: 'kenji', t: "Recording. In stereo. With timestamps. This is what partnership means." }] },
      { t: "Ask Valentina to hold the fort at the other end until you arrive. Gloriously.", set: { u5_helper: 'valentina' },
        then: [{ sms: 'valentina', t: "Stalling is my love language. I'm bringing sequins and a speaker. Nobody will notice you're late. Everybody will notice ME." }] },
      { t: "Nobody. Text that you'll be late and own it yourself.", set: { u5_helper: 'none' }, add: { confidence: 1 } }
    ], q: "Who covers the gap?" },
    { go: 'u5_clinic' }
  ],

  u5_clinic: [
    { place: 'classroom' },
    { n: "Room 2-4. Forty people who made the same choice as you, sitting unusually straight. Menon projects three anonymous answers from last year onto the wall like evidence at a trial." },
    { c: 'menon', t: "Answer one. 'Revenue in the pilot stores grew twelve percent; therefore the pilot worked.' Who can tell me what this student forgot to read?" },
    { n: "His eyes travel along the rows and stop. On you." },
    { choice: [
      { t: "“The footnote. Who chose the pilot stores, and what else changed there?”", add: { grades: 2 }, set: { u5_footnote: true, u5_clinic_q: 'footnote' },
        then: [{ c: 'menon', t: "Yes. Read the footnote. I'll keep saying it until one of you has it tattooed." }] },
      { t: "“They used revenue instead of margin.”", add: { grades: 1 }, set: { u5_drill_fin: true, u5_clinic_q: 'margin' },
        then: [{ c: 'menon', t: "Also a sin, and a popular one. But not this answer's sin. Look again at the footnote. Always the footnote." }] },
      { t: "Admit you don't know yet, and ask what he would check first.", add: { grades: 1, confidence: 1 }, set: { u5_drill_stats: true, u5_clinic_q: 'asked' },
        then: [{ c: 'menon', t: "An honest question. Rarer than a right answer. I would check who chose the stores. Write that down." }, { set: { u5_footnote: true } }] }
    ], q: "Menon's cold call" },
    { if: "S.flags.u5_clinic==='full'", then: [
      { c: 'menon', t: "Answer three received full marks with the wrong number. Because I could follow every step. Remember that tomorrow." },
      { n: "You fill three pages. In the margin, in your own handwriting: 'He marks the question you ask before the answer you give.'" },
      { set: { u5_drill_stats: true } }
    ], else: [
      { n: "At 7:45, mid-sentence, you slide out of the back door with the apologetic crouch of someone leaving a cinema. Menon doesn't look up. You are almost certain he noticed." }
    ] },
    { if: "S.flags.u5_collision==='exam'", go: 'u5_letdown' },
    { go: 'u5_ride' }
  ],

  u5_ride: [
    { place: 'mrt' },
    { if: "S.flags.u5_helper==='lena'", then: [{ sms: 'lena', t: "Second half notes: he says answer three got full marks with the wrong number because he could follow every step. Also he made a joke. I think. Hard to tell." }, { set: { u5_drill_stats: true } }] },
    { if: "S.flags.u5_helper==='kenji'", then: [{ sms: 'kenji', t: "Audio attached. 47 minutes. Key insight at 31:12: 'I mark the question you ask before the answer you give.' I have made it my lock screen." }, { set: { u5_drill_stats: true } }] },
    { choice: [
      { t: "Grab a cab: S$22, and twenty minutes saved.", cost: { money: 22 }, set: { u5_ride_how: 'cab' },
        then: [{ n: "The driver has opinions about every political party in four countries. You agree with all of them. You arrive with fifteen minutes to spare." }] },
      { t: "MRT, then run the last stretch. Free, sweaty, thirty-five minutes.", add: { energy: -4 }, set: { u5_ride_how: 'mrt', u5_late: true },
        then: [{ n: "You arrive damp, breathless and forty minutes late, holding your laptop bag like a rugby ball." }] }
    ], q: "Across town, fast" },
    { if: "S.flags.u5_p==='maya'", go: 'u5_p_maya' },
    { if: "S.flags.u5_p==='alex'", go: 'u5_p_alex' },
    { if: "S.flags.u5_p==='sophia'", go: 'u5_p_sophia' },
    { go: 'u5_p_noah' }
  ],

  u5_p_maya: [
    { place: 'gamenight' },
    { if: "S.flags.u5_collision==='helped' && S.flags.u5_helper==='valentina'", then: [{ n: "Valentina is giving a live tutorial on draping a dupatta to thirty relatives. The relatives are thrilled. Maya mouths 'thank you' and 'where were you' in the same breath." }] },
    { if: "S.flags.u5_collision==='helped' && S.flags.u5_late", then: [{ n: "You missed the first twenty minutes. Maya has already delivered her speech once, including the joke about her uncle's hair. The uncle laughed. Then, quietly, he put on a cap." }, { set: { u5_maya_hair: 'told' } }] },
    { n: "Maya's laptop sits on a stack of cookbooks. On screen: thirty relatives in nine kinds of lighting. One uncle has pointed his camera at his ceiling fan. Riya waves with both hands like she's landing a plane." },
    { if: "!S.flags.u5_maya_hair", then: [
      { n: "Maya reads her speech in a practice run while the relatives eat. It's warm and funny, and right in the middle is a joke about her uncle's hair." },
      { choice: [
        { t: "Be honest: the hair joke will hurt him. Keep everything else exactly as it is.", add: { 'maya.trust': 3 }, set: { u5_maya_hair: 'cut' },
          then: [{ c: 'maya', e: 'sad', t: "Ugh. You're right. He combs it so carefully." }, { c: 'maya', e: 'smile', t: "Cut. Thank you for telling me now, not after four hundred people in February." }] },
        { t: "Tell her it's perfect. She's stressed enough already.", add: { 'maya.friendship': 2 }, set: { u5_maya_hair: 'kept' },
          then: [{ c: 'maya', e: 'laugh', t: "Really? Even the hair joke? ...You're sweet. Possibly too sweet." }] },
        { t: "Write a new joke together, about Riya's legendary smoke-alarm dinner.", add: { 'maya.friendship': 2, 'maya.trust': 1, energy: -2 }, set: { u5_maya_hair: 'cowrite' },
          then: [{ c: 'maya', e: 'laugh', t: "The smoke-alarm incident! She'll kill me. She'll love it. She'll kill me lovingly." }] }
      ], q: "Maya's speech" }
    ] },
    { n: "Then the call freezes. Maya's face is stuck mid-word, mouth open, like a portrait of someone who's just seen the bill. Thirty relatives can now only see you." },
    { n: "Aunty Kamala leans towards her camera until she is mostly nostril. 'Beta. Who is this? Maya's friend? Maya's friend-friend?'" },
    { choice: [
      { t: "“The joke consultant, Aunty. Fully licensed.”", add: { confidence: 2, 'maya.friendship': 2 }, set: { u5_aunty: 'joke' },
        then: [{ n: "Thirty relatives laugh at once, with a four-second delay from Delhi. It sounds like applause rolling across a continent." }] },
      { t: "“Someone who wants Maya's speech to be perfect for Riya.”", add: { 'maya.trust': 2 }, set: { u5_aunty: 'sincere' },
        then: [{ n: "Aunty Kamala nods slowly, the nod of someone filing a report. Riya puts both hands on her heart." }] },
      { t: "“Her partner, Aunty.” Plainly. Kindly.", if: "S.flags.u5_partner==='maya'", set: { u5_aunty: 'partner' },
        run: "var r=S.rel.maya; if(r){ r.romance=Math.min(100,r.romance+3); r.trust=Math.min(100,r.trust+2); }",
        then: [{ n: "Silence across nine time zones. Then Riya screams. Maya's frozen face unfreezes exactly in time to hear it." }, { c: 'maya', e: 'shy', t: "...Well. That's one way to tell my entire family. I'm going to need a minute. And possibly a hug." }, { memory: { id: 'u5_aunties', t: 'Thirty relatives, one answer', d: "Maya's family found out on a frozen video call. Riya screamed. In a good way." } }] },
      { t: "Freeze. Hold perfectly still and pretend your connection died too.", add: { energy: 1 }, set: { u5_aunty: 'freeze' },
        then: [{ n: "It works for nine seconds. Then you blink. Aunty Kamala, triumphant: 'Beta. You blinked.'" }] }
    ], q: "Thirty relatives, one question" },
    { th: "Riya's friends, the uncles, the aunties who decide everything: Maya didn't write one speech, she segmented the audience. Huh. That's question two in a sari." },
    { set: { u5_drill_size: true, u5_p_done: true } },
    { go: 'u5_night' }
  ],

  u5_p_alex: [
    { place: 'cafe' },
    { if: "S.flags.u5_collision==='helped' && S.flags.u5_helper==='valentina'", then: [{ n: "Valentina has charmed the investor's assistant into a ten-minute coffee delay by describing, in detail, a wedding she once produced on a yacht. Alex looks at you like you've walked out of a burning building carrying a puppy." }] },
    { n: "A café table, three laptops and a checkout flow held together with hope. Dev is apologising to his code. Bee is reading the investor's LinkedIn profile aloud for the fourth time." },
    { if: "S.flags.u5_collision==='helped' && S.flags.u5_late", then: [{ n: "There's no time left for proper testing. You get one shot at breaking it." }] },
    { choice: [
      { t: "Go ugly: lose signal on purpose, tap 'Pay' twice, switch apps mid-payment.", add: { 'alex.trust': 3, career: 1 }, set: { c5_found_bug: true, u5_alex_test: 'ugly' },
        then: [{ n: "It charges you twice. Dev goes pale, apologises to his laptop, and fixes it in eleven minutes flat." }, { c: 'alex', e: 'surprised', t: "You just saved us from double-charging an angel investor. During a demo. I'm naming a variable after you." }] },
      { t: "Test the normal path carefully and write numbered notes.", add: { 'alex.friendship': 2 }, set: { u5_alex_test: 'notes' },
        then: [{ c: 'alex', e: 'smile', t: "Notes! With numbers! Bee is weeping. Dev wants to frame them." }] }
    ], q: "Break Hawkr before she does" },
    { n: "Seven-thirty. The investor, a precise woman in a linen blazer, orders char kway teow through the app. It works. Then she puts down the phone." },
    { n: "'What's your take rate, and how much cash do you have left?' Bee opens her mouth. Nothing comes out." },
    { choice: [
      { t: "Catch Bee's eye and nod: answer it straight.", add: { 'alex.trust': 2, career: 1 }, set: { c5_demo: 'straight' },
        then: [{ c: 'bee', t: "Fifteen percent. Five months of runway. And a plan for both." }, { n: "The investor writes one word on her pad and underlines it. Later, Alex swears the word was 'honest'." }] },
      { t: "Step in with the unit economics: take rate, contribution per order, payback on each stall.", add: { career: 2, 'alex.friendship': 1 }, set: { c5_demo: 'numbers', u5_drill_fin: true },
        then: [{ n: "Seventy cents of contribution per order after delivery and payment fees. Each stall pays back its sign-up cost in about seven weeks. The investor stops looking at Bee and starts looking at you. Then, pointedly, back at Bee." }, { th: "Margin, not revenue. If I remember one thing tomorrow, let it be that." }] },
      { t: "Stay at the back. It's their company.", add: { 'alex.trust': 1 }, set: { c5_demo: 'back' },
        then: [{ n: "Bee recovers, eventually. It isn't pretty. But it's hers." }] }
    ], q: "The runway question" },
    { if: "!S.flags.u5_hawkr_paid", then: [{ add: { money: 50 }, set: { u5_hawkr_paid: true, u5_gig_hawkr: 50 } }, { c: 'bee', t: "You're being paid for the testing shift. Fifty dollars. Don't argue. We have thirty-one thousand in the bank and every dollar has a name. This one's yours." }] },
    { set: { u5_p_done: true } },
    { go: 'u5_night' }
  ],

  u5_p_sophia: [
    { place: 'stall' },
    { if: "S.flags.u5_collision==='helped' && S.flags.u5_late", then: [{ n: "By the time you get there, Sophia has served the dinner rush alone. She doesn't say anything about it. She hands you an apron instead, which is worse." }] },
    { if: "S.flags.u5_collision==='helped' && S.flags.u5_helper==='valentina'", then: [{ n: "Valentina got there first, and has sold eleven plates of curry chicken by telling every customer it's 'the hottest stall in Toa Payoh'. Mrs. Tan is torn between horror and admiration." }] },
    { n: "Toa Payoh hawker centre, dinner rush. Sophia is behind the counter of her parents' economic-rice stall in an apron that says BOSS. It belongs to her father, who is upstairs lying flat on a plank on doctor's orders." },
    { c: 'mrstan', t: "You're the classmate. Hold this. No, not like that. Like you respect the rice." },
    { c: 'sophia', e: 'shy', t: "I didn't explain on Sunday because if I'd written 'my father's back went and I can't leave the stall', it would have become a whole thing. Now it's a whole thing anyway. Revise?" },
    { choice: [
      { t: "Write the statistics half properly, between customers, with a worked example for each formula.", add: { grades: 2, 'sophia.trust': 3, energy: -2 }, set: { u5_drill_stats: true, u5_soph: 'thorough' },
        then: [{ c: 'sophia', t: "This cohort example is better than mine. If you tell anyone I said that, I'll deny it in writing." }] },
      { t: "Do the statistics quickly, then take over the till so Sophia can do her own revision.", add: { 'sophia.trust': 2, 'sophia.friendship': 2, energy: -3 }, set: { u5_soph: 'till' },
        then: [{ n: "You learn the price of every dish in eleven minutes. Mrs. Tan corrects you twice, then stops correcting you. From her, that's a medal." }] },
      { t: "Add a 'common mistakes' box: correlation, cohorts, and footnotes.", add: { grades: 1, 'sophia.friendship': 2 }, set: { u5_drill_stats: true, u5_footnote: true, u5_soph: 'mistakes' },
        then: [{ c: 'sophia', t: "A mistakes box. That's... thoughtful. Kenji would have drawn a two-by-two matrix. Thank you." }] }
    ], q: "Revision at the counter" },
    { n: "At ten the shutters come down. Sophia sits on an upturned crate and says, very quietly, the thing she has been not saying." },
    { c: 'sophia', e: 'sad', t: "My mother wants me to defer a term. Run the stall until Papa's back is better. My five-year plan doesn't have a page for that." },
    { choice: [
      { t: "Listen. Don't fix it. Ask what she'd want if nobody were watching.", add: { 'sophia.trust': 3 }, set: { u5_soph_talk: 'listen' },
        then: [{ c: 'sophia', e: 'sad', t: "If nobody were watching? I'd finish the MBA and pay for a proper helper here. And I'd stop feeling guilty every time I'm in a lecture instead of behind this counter." }, { c: 'sophia', t: "...Nobody's ever asked me that. Thank you." }] },
      { t: "Problem-solve: digital payments so her father stops lifting the till, a part-time helper, a rota.", add: { 'sophia.trust': 1, career: 1 }, set: { u5_soph_talk: 'fix' },
        then: [{ c: 'sophia', t: "...That's actually useful. I hate that it's useful. Thank you." }] },
      { t: "Say something honest and a little brave.", if: "S.flags.u5_heart_who==='sophia'", set: { u5_soph_talk: 'spark' },
        run: "var r=S.rel.sophia; if(r){ r.romance=Math.min(100,r.romance+3); r.trust=Math.min(100,r.trust+1); }",
        then: [{ me: "Your five-year plan doesn't have a page for me either. I'm still here.", e: 'smile' }, { c: 'sophia', e: 'shy', t: "...That's either the best or the worst line I've ever heard. Stay until the bus comes. Then we'll decide which." }] }
    ], q: "The page that isn't in the plan" },
    { set: { u5_p_done: true } },
    { go: 'u5_night' }
  ],

  u5_p_noah: [
    { place: 'bazaar' },
    { if: "S.flags.u5_noah_unasked", then: [
      { n: "Noah sees you arrive and doesn't say anything for a full three seconds, which for Noah is a medical event." },
      { c: 'noah', e: 'sad', t: "I said I wasn't asking." },
      { me: "You weren't. I came anyway.", e: 'smile' },
      { set: { u5_noah_showed: true } }
    ] },
    { if: "S.flags.u5_collision==='helped' && S.flags.u5_helper==='valentina'", then: [{ n: "Valentina has already turned the stall into an event. There is a queue. There is a playlist. There is, inexplicably, a smoke machine." }] },
    { n: "Little India, the Deepavali bazaar. Marigolds, fairy lights, a man selling light-up cow horns, and a folding table under a hand-painted banner: ROSIE & NOAH." },
    { if: "S.flags.u5_rosie_ankle", then: [{ n: "Rosie sits on a stool with her ankle up on a cooler box, issuing orders like a general who has been wounded but refuses to leave the field." }], else: [{ n: "Rosie stands behind the jars with her arms crossed, guarding them like they're her grandchildren. Which, emotionally, they are." }] },
    { if: "S.flags.u5_collision==='helped' && S.flags.u5_late", then: [{ n: "The buyer is already there, mid-tasting. Noah is mid-panic. You slide behind the table as if you'd been there all along." }] },
    { c: 'msang', t: "I'll be honest. I like it. I need twelve cafés' worth every month, thirty percent below your retail price, and payment sixty days after delivery." },
    { th: "A jar costs four dollars to make. Retail is eight. Thirty percent off is five-sixty. And sixty days of waiting, when Noah has about six hundred dollars in the business account." },
    { if: "S.flags.u5_cup_strategy==='cash' || S.flags.u5_cup_strategy==='negotiate'", then: [{ th: "Saturday's case, almost exactly. Profit you can't collect is just a nicer way of running out of cash." }] },
    { choice: [
      { t: "Counter: fifteen percent off, payment in fourteen days, and a three-month trial at four cafés first.", add: { career: 2, 'noah.trust': 3 }, set: { u5_noah_deal: 'trial', u5_drill_fin: true },
        then: [{ c: 'msang', t: "...You've done this before. Four cafés. Fourteen days. If it sells, we talk about twelve." }, { n: "Noah grips the edge of the table as if it might float away." }] },
      { t: "Take it. Twelve cafés is twelve cafés.", add: { 'noah.friendship': 2 }, set: { u5_noah_deal: 'thin' },
        then: [{ c: 'rosie', t: "Five-sixty and wait two months? Then we cook for free until Chinese New Year!" }, { th: "A dollar-sixty a jar and sixty days of waiting. Noah's account can't float that. I've just learned the cash-flow lesson twice in one week." }] },
      { t: "Hold the price, offer her baristas a free tasting week, and ask for weekly payment.", add: { confidence: 2, 'noah.friendship': 1 }, set: { u5_noah_deal: 'tasting', u5_drill_fin: true },
        then: [{ n: "Ms. Ang tastes it again. Goes quiet. Tastes it a third time." }, { c: 'msang', t: "Two cafés. Full price. Weekly. My baristas will riot if I say no." }] }
    ], q: "The buyer's terms" },
    { n: "At nine-forty a small child with a sparkler gets too close to the banner. ROSIE & NOAH becomes ROSIE & NO." },
    { choice: [
      { t: "Grab the ice from the cooler box and put it out. Calmly. Heroically.", add: { confidence: 2 }, set: { u5_banner: 'saved' },
        then: [{ n: "Applause from three neighbouring stalls and one very impressed cow-horn seller." }, { c: 'rosie', t: "Good. Now the banner is honest. Noah always says no to me." }] },
      { t: "Leave the singed banner up. It's a marketing story now.", add: { career: 1, 'noah.friendship': 2 }, set: { u5_banner: 'kept' },
        then: [{ n: "Ms. Ang photographs it. 'This is going on a café wall.' By midnight, the photo has more likes than the Cup results." }] }
    ], q: "ROSIE & NO" },
    { if: "!S.flags.u5_noah_paid", then: [{ add: { money: 60 }, set: { u5_noah_paid: true, u5_gig_noah: 60 } }, { c: 'rosie', t: "Sixty dollars. Cash. Red packet. It's not Chinese New Year, I don't care. Good luck is good luck." }] },
    { set: { u5_p_done: true } },
    { go: 'u5_night' }
  ],

  u5_marcus: [
    { place: 'club' },
    { n: "Tanglin. Ceiling fans, white tablecloths, a man explaining crypto to another man who owns a port. The satay genuinely is very good. That's the problem with Marcus: the satay is always very good." },
    { c: 'marcus', t: "You came. In exam week. I'll remember that." },
    { c: 'marcus', t: "I hear you've been having kopi with Priya. Lovely person. Very... thorough." },
    { choice: [
      { t: "“We're classmates. We talk about lots of things.”", add: { confidence: 1 }, set: { c5_marcus_q: 'deflect' },
        then: [{ c: 'marcus', t: "Of course you do. Of course." }, { n: "He changes the subject so smoothly that you don't notice it happened until you're on the MRT." }] },
      { t: "“She says your receivables are growing much faster than your cash. Are they?”", if: "S.flags.c5_priya==='ally'", add: { confidence: 2 }, set: { c5_marcus_q: 'asked' }, tag: "Direct",
        then: [{ c: 'marcus', t: "They are. We give small merchants ninety-day terms. That's how you win a market. Every great company looks scary on paper for a while." }, { c: 'marcus', t: "I like that you asked me instead of whispering. Most people whisper." }, { th: "A good answer. Maybe even a true one. It just doesn't explain who the customers are." }] },
      { t: "Ask him how he started the company.", add: { career: 1 }, set: { c5_marcus_q: 'charm' },
        then: [{ n: "For twenty minutes he tells you about sleeping in his car, his mother's provision shop, the first investor who laughed at him. He's funny. He's generous. You find yourself liking him, which is the unsettling part." }] }
    ], q: "Marcus asks a question" },
    { n: "At 8:05 you leave. On the MRT you check your phone. One new message." },
    { go: 'u5_letdown' }
  ],

  u5_letdown: [
    { place: 'bedroom' },
    { if: "S.flags.u5_dropped==='sleep'", then: [{ n: "You wake at 11:02 p.m. with a pillow crease across your face and the strange, total clarity of someone who has actually slept. Then you check your phone." }] },
    { if: "S.flags.u5_collision==='exam'", then: [{ n: "At 9:30 you send the message you've been drafting since 6:15. It's honest. It's kind. It's still a no." }] },
    { if: "S.flags.u5_p==='maya'", then: [{ sms: 'maya', t: "All good! 👍 Riya says hi." }, { th: "One exclamation mark. Maya uses a minimum of three. And a thumbs-up. Maya thinks thumbs-ups are 'what you send your landlord'." }] },
    { if: "S.flags.u5_p==='alex'", then: [{ sms: 'alex', t: "no worries. demo happened. we'll be fine" }, { th: "No joke. Alex has never once sent a message without a joke in it." }] },
    { if: "S.flags.u5_p==='sophia'", then: [{ sms: 'sophia', t: "Understood." }, { th: "One word. With a full stop. From someone who once sent me four paragraphs about a font." }] },
    { if: "S.flags.u5_p==='noah'", then: [{ sms: 'noah', t: "ok" }, { th: "Noah has never sent a message with fewer than three emoji. 'ok.' Lowercase. No emoji. I feel that in my teeth." }] },
    { set: { u5_letdown: true } },
    { choice: [
      { t: "Take it at face value. They said it's fine. Back to the notes.", add: { grades: 1 }, set: { u5_letdown_reply: 'face' } },
      { t: "Call now, just for two minutes, to say sorry properly.", add: { energy: -3 }, set: { u5_letdown_reply: 'call' },
        run: "var k=S.flags.u5_p; if(S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+1);",
        then: [{ n: "Two minutes becomes six. They're tired and short with you, but they pick up. That's something." }] },
      { t: "Send a long, heartfelt voice note.", set: { u5_letdown_reply: 'voice' },
        then: [{ n: "Four minutes and twelve seconds. You listen back once and decide never to listen back again." }] }
    ], q: "One message back" },
    { go: 'u5_night' }
  ],

  u5_night: [
    { fade: "Tuesday|11:05 p.m. · The night before" },
    { place: 'bedroom' },
    { n: "Your notes are spread across the bed in a pattern that made sense two hours ago. The exam starts in ten hours." },
    { if: "S.flags.u5_collision==='promise'", then: [{ th: "I gave tonight away. The exam gets whatever's left. Let's find out what's left." }] },
    { if: "S.flags.u5_collision==='helped'", then: [{ th: "Half a clinic and half an evening. Two halves. Somehow that adds up to more than one, and also less." }] },
    { choice: [
      { t: "One last pass through your notes, then lights out by midnight.", add: { grades: 1, energy: 4 }, set: { c5_eve: 'sleep' },
        then: [{ n: "You write five lines on an index card: margin, not revenue; segment before you multiply; what else changed; compare like with like; read the footnote. Then you sleep." }] },
      { t: "Pull an all-nighter. There's still so much to cover.", add: { grades: 3, energy: -15 }, set: { c5_eve: 'allnighter' },
        then: [{ n: "2 a.m.: confident. 4 a.m.: the formulas look like a language you used to speak. 6 a.m.: the birds outside are mocking you personally." }] },
      { t: "Supper at the 24-hour prata shop with Noah, then early bed.", cost: { money: 6 }, add: { energy: 6, 'noah.friendship': 2 }, set: { c5_eve: 'supper' },
        then: [{ place: 'prata' }, { c: 'noah', e: 'smile', t: "Coin prata, teh halia, and one rule: no exam talk. Tell me something stupid instead." }, { n: "You talk about nothing for an hour. It's the best revision you've done all week." }] }
    ], q: "The night before" },
    { place: 'bedroom' },
    { if: "S.flags.u5_partner", then: [
      { if: "S.flags.u5_partner==='maya'", then: [{ sms: 'maya', t: "Do you want me to come over and quiz you, or leave you alone? Both answers are correct. Unlike tomorrow." }] },
      { if: "S.flags.u5_partner==='alex'", then: [{ sms: 'alex', t: "i can come over with snacks and flashcards or disappear like a ninja. your call. both are romantic in their way" }] },
      { if: "S.flags.u5_partner==='sophia'", then: [{ sms: 'sophia', t: "I could come over and we revise in silence together. Or I leave you alone. I'm asking, not assuming. I'm working on that." }] },
      { choice: [
        { t: "“Come over. Twenty minutes, then I'm kicking you out.”", add: { energy: -2, confidence: 1 }, set: { c5_eve_partner: 'visit' },
          run: "var k=S.flags.u5_partner; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+2); }",
          then: [{ n: "Twenty minutes becomes thirty. They quiz you on cohort analysis, kiss you once on the forehead like a blessing, and leave exactly when they said they would." }] },
        { t: "“Leave me alone, kindly. I'll call you after.”", set: { c5_eve_partner: 'space' },
          run: "var k=S.flags.u5_partner; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+2); }",
          then: [{ n: "A heart comes back. Then: 'Proud of you already. Go to sleep.' You don't, quite. But you smile at the ceiling." }] }
      ], q: "A message the night before" }
    ], else: [
      { sms: 'mum', t: "All the best for tomorrow beta. Eat almonds in the morning. Soaked ones. Papa says don't overthink. Papa overthinks everything." },
      { choice: [
        { t: "Send a voice note back, and a photo of your ridiculous colour-coded notes.", add: { confidence: 2 }, set: { c5_mum_warm: true },
          then: [{ sms: 'mum', t: "So many colours! You were like this in Class 5 also. Sleep now. Love you." }] },
        { t: "Reply with a quick thumbs-up and go back to work.", add: { grades: 1 },
          then: [{ th: "I'll call her properly after the exam. I will." }] }
      ], q: "Mum's text" }
    ] },
    { go: 'u5_wed' }
  ]
});
