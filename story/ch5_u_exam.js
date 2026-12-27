/* Chapter 5 stakes upgrade — Part B: the misread message (u5_misread), the exam, the real conversation
   (u5_misread_fixed), Kenji's first paid session, the Case Cup payoff (u5_founder_intro: Nurul Rahman of Tiffin Theory),
   Deepavali (Mum's call + Maya's open house, partner / crush / friends variants), results and recoveries, and the career
   message that ends the chapter. Sets every legacy c5_* output in u5_end. */
STORY.scenes(5, {
  u5_wed: [
    { fade: "Wednesday|Examination hall · 8:41 a.m." },
    { place: 'exam_hall' },
    { run: "var F=S.flags, p=F.u5_p, c=F.u5_collision, h=F.u5_heart_who, who=null, kind=null; if(c==='exam'||c==='dropped'){ who=p; kind='letdown'; } else if(c==='helped' && F.u5_late){ who=p; kind='late'; } else if(h && h!==p){ who=h; kind=F.u5_partner?'partner':'crush'; } else { var best=null, v=-1; ['maya','alex','sophia','noah'].forEach(function(k){ if(k===p) return; var x=(S.rel[k]&&S.rel[k].friendship)||0; if(x>v){ v=x; best=k; } }); who=best||'noah'; kind='sincere'; } F.u5_misread=who; F.u5_misread_kind=kind; F.u5_misread_fixed=false;" },
    { n: "Nineteen minutes before the doors open. Ninety people in the corridor pretending to read notes they can no longer see. Your phone buzzes once. You know before you look that you shouldn't look. You look." },
    { if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", then: [
      { if: "S.flags.u5_misread==='maya'", then: [{ sms: 'maya', t: "Can we talk after your exam. Not now. Good luck." }] },
      { if: "S.flags.u5_misread==='alex'", then: [{ sms: 'alex', t: "hey. can we talk after your exam. not a big deal. maybe a medium deal" }] },
      { if: "S.flags.u5_misread==='sophia'", then: [{ sms: 'sophia', t: "We should talk after your exam. Focus now. I mean that." }] },
      { if: "S.flags.u5_misread==='noah'", then: [{ sms: 'noah', t: "talk later? good luck. eat something" }] }
    ] },
    { if: "S.flags.u5_misread_kind==='partner'", then: [
      { if: "S.flags.u5_misread==='maya'", then: [{ sms: 'maya', t: "Can we talk after your exam? It's important. Not bad important. I think. Good luck!!!" }] },
      { if: "S.flags.u5_misread==='alex'", then: [{ sms: 'alex', t: "after your exam can we talk? like properly talk. nothing bad. probably. good luck" }] },
      { if: "S.flags.u5_misread==='sophia'", then: [{ sms: 'sophia', t: "After your exam we need to have a conversation. It's not a crisis. Please don't read this as a crisis. Good luck." }] }
    ] },
    { if: "S.flags.u5_misread_kind==='crush'", then: [
      { if: "S.flags.u5_misread==='maya'", then: [{ sms: 'maya', t: "So about Saturday... can we talk after your exam? Before this gets weird? Good luck!!" }] },
      { if: "S.flags.u5_misread==='alex'", then: [{ sms: 'alex', t: "about saturday. can we talk after your exam? i said a thing and i've been thinking about the thing" }] },
      { if: "S.flags.u5_misread==='sophia'", then: [{ sms: 'sophia', t: "About Saturday. I'd like to talk after your exam. I have a clarification to make." }] }
    ] },
    { if: "S.flags.u5_misread_kind==='sincere'", then: [
      { if: "S.flags.u5_misread==='maya'", then: [{ sms: 'maya', t: "Saw Valentina's photos from last night. Looked fun! Glad someone had a good Tuesday." }] },
      { if: "S.flags.u5_misread==='alex'", then: [{ sms: 'alex', t: "saw the photos from last night. looked like a good night. glad you had one" }] },
      { if: "S.flags.u5_misread==='sophia'", then: [{ sms: 'sophia', t: "I saw the photos from last night. Glad you had a good evening." }] },
      { if: "S.flags.u5_misread==='noah'", then: [{ sms: 'noah', t: "saw the pics from last night. glad you had fun" }] }
    ] },
    { th: "That's either nothing or it's everything. And I have eighteen minutes." },
    { choice: [
      { t: "Read it the worst way and fire back: “If you're upset, just say so.”", set: { u5_misread_read: 'defensive' }, inc: 'm5_lost',
        run: "var k=S.flags.u5_misread; if(S.rel[k]) S.rel[k].trust=Math.max(0,S.rel[k].trust-2);",
        then: [{ n: "Sent. Instantly regretted. The reply bubble appears, disappears, appears. Then the invigilator calls your row." }] },
      { t: "Phone off. Whatever it is, it'll still be true at noon.", add: { confidence: 1 }, set: { u5_misread_read: 'later' },
        then: [{ n: "You press the button until the screen goes black. It doesn't help as much as it should. It helps a little." }] },
      { t: "Ask, don't assume: “Can I call you at 12:15? I want to hear it properly.”", add: { energy: -1 }, set: { u5_misread_read: 'ask' },
        run: "var k=S.flags.u5_misread; if(S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+1);",
        then: [{ n: "A reply in four seconds: '12:15. Go. Kill it.' Your shoulders come down an inch." }] }
    ], q: "8:41 a.m. One message, eighteen minutes" },
    { n: "Ninety desks in rows. An invigilator with the energy of a prison warden and the cardigan of a grandmother. The aircon is set to 'Antarctic research station'." },
    { if: "S.flags.c5_eve==='allnighter'", then: [{ th: "I've been awake for twenty-six hours. The numbers on the page are breathing." }] },
    { if: "S.flags.u5_clinic==='full'", then: [{ th: "'He marks the question you ask before the answer you give.' Okay. Questions first." }] },
    { n: "Question one. “Kopi Club sells a coffee subscription: S$20 a month at a 40% gross margin. Monthly churn is 10%. Acquiring a subscriber through social ads costs S$100. The founder wants to double her ad budget. Advise her.”" },
    { choice: [
      { t: "“Each subscriber earns S$8 of margin a month and stays about ten months: roughly S$80 of value against S$100 to acquire. Doubling ads doubles the losses. Fix churn or acquisition cost first.”", inc: ['m5', 'm5'], set: { c5_q1: 'right' } },
      { t: "Same logic, plus payback: S$100 ÷ S$8 is 12.5 months, longer than the average subscriber stays. Test referrals and an annual plan before scaling.", req: { flag: 'u5_drill_fin', why: 'Earned by doing real unit economics this week' }, inc: ['m5', 'm5', 'm5'], add: { grades: 1 }, set: { c5_q1: 'great' }, tag: "Earned" },
      { t: "“S$20 × 12 months is S$240 a year per subscriber, well above S$100. Double the budget.”", set: { c5_q1: 'revenue' } },
      { t: "“Ads are expensive. Grow through word of mouth instead.”", inc: 'm5', set: { c5_q1: 'vague' } }
    ], q: "Q1 · Unit economics" },
    { if: "S.flags.c5_q1==='great' && (S.flags.c5_demo==='numbers' || S.flags.u5_noah_deal)", then: [{ th: "Seventy cents an order. Four dollars a jar. Turns out you learn margin fastest when it's somebody's rent." }] },
    { if: "S.flags.u5_misread_read==='defensive'", then: [{ th: "'If you're upset, just say so.' Why did I write that? Focus. Question two." }] },
    { n: "Question two. “A start-up wants to offer laundry pickup and delivery to Singapore households. Estimate the annual market and say what would change your estimate.”" },
    { choice: [
      { t: "“About 1.4 million resident households; perhaps a fifth are busy dual-income or expat households who'd pay. If 5% adopt at S$60 a month, roughly S$10 million a year. Adoption is the biggest uncertainty: pilot it in two estates.”", inc: ['m5', 'm5'], set: { c5_q2: 'right' } },
      { t: "The same top-down estimate, segmented by who actually pays, then cross-checked bottom-up: a van does about forty pickups a day, so the volume needs roughly seventy vans. Plausible.", req: { flag: 'u5_drill_size', why: 'Earned by segmenting a real audience this week' }, inc: ['m5', 'm5', 'm5'], add: { grades: 1 }, set: { c5_q2: 'great' }, tag: "Earned" },
      { t: "“5.9 million people × S$15 a week × 52 weeks ≈ S$4.6 billion.”", set: { c5_q2: 'everyone' } },
      { t: "“It's impossible to estimate without survey data.”", set: { c5_q2: 'refuse' } }
    ], q: "Q2 · Market sizing" },
    { n: "Somewhere to your left: click-click-click-click. Kenji, shaking a dead pen at the ceiling like it owes him money. He looks at you with the eyes of a drowning man." },
    { choice: [
      { t: "Slide him your backup pen. Thirty seconds. Worth it.", set: { u5_pen: true },
        then: [{ n: "He bows over the desk. Actually bows. The invigilator narrows her eyes at both of you, then decides a pen is not a crime." }] },
      { t: "Eyes on your own paper. He's a grown man with a laser pointer.", add: { confidence: 1 }, set: { u5_pen: false },
        then: [{ n: "Thirty seconds later the invigilator hands him a pencil the length of a fingernail. He writes the rest of the exam like a man carving a tombstone." }] }
    ], q: "Kenji's pen" },
    { n: "Seventy minutes gone. Two questions left, and question four looks long." },
    { choice: [
      { t: "Move on now. Come back to polish if there's time.", add: { confidence: 1 }, set: { c5_pace: 'disciplined' } },
      { t: "Perfect question two first. Precision matters.", set: { c5_pace: 'perfect' }, then: [{ th: "Better. Much better. And now there's less clock." }] }
    ], q: "The clock" },
    { n: "Question three. “RetailCo put self-checkout in 20 of its 100 stores. Those stores' sales rose 12% this year; the other 80 rose 3%. The COO wants self-checkout everywhere. Advise her.”" },
    { n: "Footnote 4, in tiny print: “Pilot stores were chosen by regional managers. Most are newer stores in malls near recently opened MRT stations.”" },
    { choice: [
      { t: "“Not yet. The pilot stores weren't random, and new MRT stations bring footfall. Compare each pilot store with a similar store, before and after, or randomise the next rollout.”", inc: ['m5', 'm5'], set: { c5_q3: 'right' } },
      { t: "Same, plus a mechanism test: did queue-abandonment fall and transactions per hour rise in pilot stores, beyond the footfall trend?", req: { flag: 'u5_footnote', why: 'Earned at Menon\u2019s clinic or by writing the mistakes box' }, inc: ['m5', 'm5', 'm5'], add: { grades: 1 }, set: { c5_q3: 'great' }, tag: "Earned" },
      { t: "“Twelve percent against three is a huge gap. Roll it out.”", set: { c5_q3: 'naive' } },
      { t: "“Older customers dislike self-checkout. Don't do it.”", set: { c5_q3: 'anecdote' } }
    ], q: "Q3 · Correlation and causation" },
    { if: "S.flags.c5_pace==='perfect' || S.flags.c5_eve==='allnighter'", then: [
      { check: { stat: 'energy', dc: 40, label: 'Energy',
        pass: [{ th: "Breathe. I've got enough left. Twenty-five minutes for the last one. Fine. Fine." }],
        fail: [{ n: "You're slower than you should be. The last answer ends up as three rushed bullet points and an arrow." }, { inc: 'm5_lost' }] } }
    ] },
    { n: "Question four. “A meal-kit app reports that customers who joined in January kept 40% of subscriptions after three months; March joiners kept 55%. The app changed its onboarding in February. Did the new onboarding work?”" },
    { choice: [
      { t: "“Possibly, but check what else changed: a different channel or promotion in March? Festive spending in January? Compare retention by channel within each cohort, or A/B test the onboarding.”", inc: ['m5', 'm5'], set: { c5_q4: 'right' } },
      { t: "The same, plus how you'd read it: a cohort table by channel, and a split test where half of April's joiners get the old onboarding.", req: { flag: 'u5_drill_stats', why: 'Earned by teaching or writing statistics this week' }, inc: ['m5', 'm5', 'm5'], add: { grades: 1 }, set: { c5_q4: 'great' }, tag: "Earned" },
      { t: "“Yes. Retention rose fifteen points after the change.”", set: { c5_q4: 'naive' } },
      { t: "“Two cohorts are too few to conclude anything.”", inc: 'm5', set: { c5_q4: 'caution' } }
    ], q: "Q4 · Cohort retention" },
    { n: "“Pens down.” The invigilator says it like a judge passing sentence. Ninety people exhale at once." },
    { run: "var F=S.flags; var s=(F.m5||0)-(F.m5_lost||0); s += F.u5_clinic==='full'?2:(F.u5_clinic==='half'?1:0); if(F.c5_eve==='sleep') s+=1; if(F.c4_case==='strong') s+=1; if(F.u5_packet) s+=1; F.c5_score=s; F.c5_midterm = s>=9 ? 'top' : (s>=5 ? 'pass' : 'struggle');" },
    { go: 'u5_post' }
  ],

  u5_post: [
    { place: 'campus' },
    { n: "Outside, the sun is outrageous. The cohort clusters on the steps in small, loud groups, already dissecting every question." },
    { c: 'kenji', t: "Question one: I got eighty dollars of lifetime value. Who got eighty? Raise your hand if you got eighty. Why is nobody raising their hand?" },
    { if: "S.flags.u5_pen", then: [{ c: 'kenji', t: "(quietly, to you) I owe you a pen. Also, possibly, my academic career. I'll be returning the pen. The career I'm keeping." }] },
    { choice: [
      { t: "Join the post-mortem and compare answers.", add: { energy: -2 }, set: { c5_postmortem: 'compare' },
        then: [{ if: "S.flags.c5_q1==='right' || S.flags.c5_q1==='great'", then: [{ th: "Eighty. I got eighty. Okay. Okay!" }, { add: { confidence: 1 } }], else: [{ th: "Eighty. Margin times lifetime. I used revenue. Oh no." }, { add: { confidence: -2 } }] }] },
      { t: "Refuse to discuss it. It's done. Chicken rice.", add: { energy: 3, confidence: 1 }, set: { c5_postmortem: 'refuse' },
        then: [{ c: 'alex', e: 'laugh', t: "Most emotionally mature thing anyone's said today. I'm coming with you." }] },
      { t: "Go straight home and sleep.", add: { energy: 8 }, set: { c5_postmortem: 'sleep' },
        then: [{ n: "You're asleep on top of the covers by 1 p.m., still in your shoes, like a fallen soldier. You set an alarm for the call first. Of course you did." }] }
    ], q: "After the exam" },
    { run: "var e=S.stats.energy; S.flags.c5_health = e<25 ? 'sick' : (e<45 ? 'tired' : 'good');" },
    { if: "S.flags.c5_health==='sick'", go: 'u5_sick' },
    { go: 'u5_talk' }
  ],

  u5_sick: [
    { n: "By evening you're shivering in thirty-degree heat. Your head is full of wet cotton. Your throat has sandpaper ambitions." },
    { c: 'noah', e: 'surprised', t: "(through the door) You sound like a haunted fridge. Are you okay? That's rhetorical. You're not okay." },
    { choice: [
      { t: "Student health clinic in the morning. Covered by your fees.", add: { energy: 6 }, set: { c5_sick: 'clinic' },
        then: [{ place: 'clinic' }, { n: "A forty-minute wait, a kind doctor, a viral fever, and a lecture about sleep. 'You MBA students think rest is optional. It's not a module you can drop.'" }] },
      { t: "The 24-hour GP in Bugis tonight: faster, S$45.", cost: { money: 45 }, add: { energy: 8 }, set: { c5_sick: 'gp' },
        then: [{ place: 'clinic' }, { n: "Fluorescent lights, a doctor who has seen a hundred students this month, medicine and a stern instruction to sleep." }] },
      { t: "Panadol, water, and tough it out.", add: { energy: 2 }, set: { c5_sick: 'tough' },
        then: [{ n: "Noah leaves a bowl of porridge outside your door with a note: 'Not optional. Signed, the management.'" }] }
    ], q: "A fever" },
    { add: { 'noah.trust': 2 } },
    { go: 'u5_talk' }
  ],

  u5_talk: [
    { if: "S.flags.u5_misread==='maya'", go: 'u5_mt_maya' },
    { if: "S.flags.u5_misread==='alex'", go: 'u5_mt_alex' },
    { if: "S.flags.u5_misread==='sophia'", go: 'u5_mt_sophia' },
    { go: 'u5_mt_noah' }
  ],

  u5_mt_maya: [
    { fade: "Wednesday|Campus Green · 12:15 p.m." },
    { place: 'lawn' },
    { if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", then: [
      { c: 'maya', e: 'sad', t: "Last night Aunty Kamala asked where my 'smart friend' was. Then she asked, in front of thirty people, why I never have anyone who shows up for me. I laughed. I'm very good at laughing." },
      { if: "S.flags.u5_letdown_reply==='face'", then: [{ c: 'maya', t: "And you didn't even notice the thumbs-up. I sent you a THUMBS-UP. That's basically a distress flare." }] }
    ] },
    { if: "S.flags.u5_misread_kind==='partner'", then: [{ c: 'maya', e: 'shy', t: "My parents want to meet you. On video. On Deepavali. I've been trying to say it for a week and then I typed 'can we talk' like a psychopath. Your face right now. Oh no. I'm so sorry." }] },
    { if: "S.flags.u5_misread_kind==='crush'", then: [{ c: 'maya', e: 'shy', t: "On Saturday I said yes to cake far too fast, and then I lay awake wondering whether you were just being nice. So. Were you just being nice?" }] },
    { if: "S.flags.u5_misread_kind==='sincere'", then: [{ c: 'maya', e: 'sad', t: "I meant it. It looked fun. I was on the phone half the night with my mother. She wants me home for good after the MBA, and Riya's wedding is the trial run. I didn't want to be the sad message in your exam week. So I was the weird one instead." }] },
    { if: "S.flags.u5_misread_read==='defensive'", then: [{ c: 'maya', t: "And then at 8:43 you replied 'If you're upset, just say so.' So now I'm upset AND I've been worried about your exam all morning." }] },
    { choice: [
      { t: "Own your part, plainly, and don't explain it away.", if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", add: { 'maya.trust': 3 }, set: { u5_misread_fixed: true, u5_talk: 'owned' },
        then: [{ me: "I chose the exam over the thing I promised you, and then I took your thumbs-up at face value because it was convenient. I'm sorry.", e: 'sad' }, { c: 'maya', e: 'smile', t: "...Okay. That's a proper apology. Aunty Kamala would approve. She'd also ask your salary." }] },
      { t: "Explain why last night had to go the way it did.", if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", set: { u5_talk: 'explained' },
        then: [{ c: 'maya', t: "I know. I know it was important. I'm not saying you were wrong. I'm saying it hurt. Those can both be true and I'm tired." }] },
      { t: "“I'd love to meet them.” Mean it.", if: "S.flags.u5_misread_kind==='partner'", set: { u5_misread_fixed: true, u5_talk: 'yes' }, run: "var r=S.rel.maya; if(r){ r.romance=Math.min(100,r.romance+3); r.trust=Math.min(100,r.trust+2); }",
        then: [{ c: 'maya', e: 'laugh', t: "Really? Okay. Rules: Papa will ask about your five-year plan. Mama will ask if you eat. Lie about neither. Deepavali morning. Wear colour." }] },
      { t: "“That's big. Can I say yes for New Year instead of this weekend?”", if: "S.flags.u5_misread_kind==='partner'", add: { 'maya.trust': 1 }, set: { u5_talk: 'later' },
        then: [{ c: 'maya', e: 'sad', t: "That's fair. It is big. I'll tell them 'soon'. They'll hear 'never'. That's my problem, not yours." }] },
      { t: "“Not just being nice. I'd like the cake. And the date.”", if: "S.flags.u5_misread_kind==='crush'", set: { u5_misread_fixed: true, u5_talk: 'yes' }, run: "var r=S.rel.maya; if(r){ r.romance=Math.min(100,r.romance+3); }",
        then: [{ c: 'maya', e: 'shy', t: "Okay. Okay! Good. After Deepavali. I'll choose the cake. You choose the conversation. Not résumés." }] },
      { t: "“Honestly? I don't know yet. Can we go and find out, slowly?”", if: "S.flags.u5_misread_kind==='crush'", add: { 'maya.trust': 2 }, set: { u5_misread_fixed: true, u5_talk: 'slow' },
        then: [{ c: 'maya', e: 'smile', t: "Slowly I can do. I'm a planner. Slowly is just a plan with more snacks." }] },
      { t: "Gently: you meant it as friends, and you'd hate to lose that.", if: "S.flags.u5_misread_kind==='crush'", add: { 'maya.friendship': 2 }, set: { u5_misread_fixed: true, u5_talk: 'friends', u5_crush_off: true },
        then: [{ c: 'maya', e: 'smile', t: "Oh, thank God. I mean, ouch. I mean, thank God for clarity. Friends. Best kind. We're still getting the cake." }] },
      { t: "Listen. Ask what she actually wants, not what her mother wants.", if: "S.flags.u5_misread_kind==='sincere'", add: { 'maya.trust': 3 }, set: { u5_misread_fixed: true, u5_talk: 'listen' },
        then: [{ c: 'maya', e: 'sad', t: "What I want? To decide in May, not now. To not be the daughter who left. To not be the daughter who came back because she was told to. ...Thank you for asking. Nobody asks." }] },
      { t: "Make a joke to get her laughing again.", set: { u5_talk: 'joke' },
        then: [{ c: 'maya', e: 'laugh', t: "Stop. Stop it. ...Okay, that was funny. But we're not done. We're just paused." }] }
    ], q: "Maya, for real" },
    { c: 'maya', t: "Can I ask you something? Not now. Sometime. Whether I should go home after all this." },
    { choice: [
      { t: "“Ask me now. I'll tell you what I think, and then what I'd want.”", add: { 'maya.trust': 2 }, set: { u5_question: 'asked' },
        then: [{ c: 'maya', t: "...Not yet. But knowing you'd answer is most of it." }] },
      { t: "“Sometime. When you're ready, I'm here.”", set: { u5_question: 'avoided' },
        then: [{ th: "She smiles. It doesn't quite reach her eyes. Somewhere, a question gets filed for later." }] }
    ], q: "The question under the question" },
    { go: 'u5_thursday' }
  ],

  u5_mt_alex: [
    { fade: "Wednesday|Bugis · Hawkr's café table · 12:15 p.m." },
    { place: 'cafe' },
    { if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", then: [
      { if: "!S.flags.c5_demo", then: [{ set: { u5_demo_alone: true } }, { c: 'alex', e: 'sad', t: "The checkout double-charged the investor. In front of her. She laughed. It was the worst laugh I've ever heard. She said 'call me when it works'." }], else: [{ c: 'alex', e: 'sad', t: "It went fine. Mostly. I just kept looking at the door." }] },
      { c: 'alex', t: "I'm not angry. I'm... I ask people for things maybe twice a year. This was one of the twice." }
    ] },
    { if: "S.flags.u5_misread_kind==='partner'", then: [{ c: 'alex', e: 'shy', t: "If Bee closes the round, she wants me in Jakarta for three months to open the market. March to May. I didn't know how to say that to you without it sounding like goodbye. It isn't goodbye. I think. Help." }] },
    { if: "S.flags.u5_misread_kind==='crush'", then: [{ c: 'alex', e: 'shy', t: "On Saturday you said you liked the person behind the jokes. Nobody says that. I've been trying to work out whether you meant it or whether I need a better personality." }] },
    { if: "S.flags.u5_misread_kind==='sincere'", then: [{ c: 'alex', e: 'sad', t: "I meant it. Glad someone had a good night. Ours was the lead investor emailing to say she's 'pausing new commitments'. Five months of cash. My dad's friend has a bank job for me if this dies. I haven't told Bee I know that." }] },
    { if: "S.flags.u5_misread_read==='defensive'", then: [{ c: 'alex', t: "Also, 'if you're upset, just say so'? At 8:43? I wrote you a whole joke back. I deleted it. It was a good joke. You owe me that joke." }] },
    { choice: [
      { t: "Own it: you asked for nothing and he asked for one thing, and you weren't there.", if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", add: { 'alex.trust': 3 }, set: { u5_misread_fixed: true, u5_talk: 'owned' },
        then: [{ c: 'alex', e: 'smile', t: "...Okay. That actually helps. Next demo you're coming, and I'm making you sign a contract. In crayon." }] },
      { t: "Explain why the exam had to come first.", if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", set: { u5_talk: 'explained' },
        then: [{ c: 'alex', t: "Yeah. Makes sense. Everything makes sense. That's sort of the problem." }] },
      { t: "“Go to Jakarta. We'll figure it out. Three months isn't goodbye.”", if: "S.flags.u5_misread_kind==='partner'", set: { u5_misread_fixed: true, u5_talk: 'yes' }, run: "var r=S.rel.alex; if(r){ r.trust=Math.min(100,r.trust+3); r.romance=Math.min(100,r.romance+2); }",
        then: [{ c: 'alex', e: 'surprised', t: "You're... okay. You're not doing the thing where you're fine but not fine? ...You're not. Wow. I don't know what to do with a healthy relationship. I'll google it." }] },
      { t: "“I need a day to feel it before I say something smart.”", if: "S.flags.u5_misread_kind==='partner'", add: { 'alex.trust': 1 }, set: { u5_talk: 'later' },
        then: [{ c: 'alex', t: "Honest. Take the day. I'll be here, pretending to work." }] },
      { t: "“I meant it. I'd like to know that person better. Dinner?”", if: "S.flags.u5_misread_kind==='crush'", set: { u5_misread_fixed: true, u5_talk: 'yes' }, run: "var r=S.rel.alex; if(r){ r.romance=Math.min(100,r.romance+3); }",
        then: [{ c: 'alex', e: 'shy', t: "Dinner. Yes. I know a place. I know every place. I'll pick one where I can't hide behind the menu." }] },
      { t: "“I meant it. I'm just not sure what it means yet. Can we find out slowly?”", if: "S.flags.u5_misread_kind==='crush'", add: { 'alex.trust': 2 }, set: { u5_misread_fixed: true, u5_talk: 'slow' },
        then: [{ c: 'alex', e: 'smile', t: "Slowly. Revolutionary. I've never done anything slowly in my life. Let's try." }] },
      { t: "Gently: you meant it as a friend, and a good one.", if: "S.flags.u5_misread_kind==='crush'", add: { 'alex.friendship': 2 }, set: { u5_misread_fixed: true, u5_talk: 'friends', u5_crush_off: true },
        then: [{ c: 'alex', e: 'smile', t: "A good friend who sees the person behind the jokes. Honestly? Rarer than a date. I'll take it." }] },
      { t: "Ask him the real question: what would he do if Hawkr died tomorrow?", if: "S.flags.u5_misread_kind==='sincere'", add: { 'alex.trust': 3 }, set: { u5_misread_fixed: true, u5_talk: 'listen' },
        then: [{ c: 'alex', e: 'sad', t: "Take the bank job. Hate it. Be good at it. Start something again in two years. ...Saying it out loud makes it smaller. Thanks." }] },
      { t: "Crack a joke to break the tension.", set: { u5_talk: 'joke' },
        then: [{ c: 'alex', e: 'laugh', t: "Okay, that's good. That's very good. You're deflecting with comedy. That's MY move. I'm both flattered and concerned." }] }
    ], q: "Alex, without the jokes" },
    { c: 'alex', t: "Can I ask you something sometime? Whether you think I'm a founder or just a guy who likes saying 'founder'." },
    { choice: [
      { t: "“Ask now. I'll answer honestly.”", add: { 'alex.trust': 2 }, set: { u5_question: 'asked' },
        then: [{ c: 'alex', t: "...Not today. Today I just wanted to know you'd answer." }] },
      { t: "“Sometime. Not on four hours' sleep.”", set: { u5_question: 'avoided' },
        then: [{ th: "He laughs. The question doesn't go anywhere. It just waits." }] }
    ], q: "The question under the question" },
    { go: 'u5_thursday' }
  ],

  u5_mt_sophia: [
    { fade: "Wednesday|Library, level 4 · 12:15 p.m." },
    { place: 'library' },
    { if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", then: [{ c: 'sophia', e: 'neutral', t: "I asked you to the stall because I couldn't say why on text. My father's back went. My mother wants me to defer a term. I said it anyway, eventually. To an empty stool." }] },
    { if: "S.flags.u5_misread_kind==='partner'", then: [{ c: 'sophia', e: 'shy', t: "My mother asked who I keep texting during dinner. I told her. She wants you at the stall on Saturday. With a tray. That's not a crisis. I put 'not a crisis' in the message. You still look like I've announced a merger." }] },
    { if: "S.flags.u5_misread_kind==='crush'", then: [{ c: 'sophia', e: 'shy', t: "Clarification. On Saturday, when I said 'coffee, no pitch decks', I meant a date. I'm bad at subtext. Valentina told me I had to clarify. I'm clarifying." }] },
    { if: "S.flags.u5_misread_kind==='sincere'", then: [{ c: 'sophia', e: 'sad', t: "I meant 'glad'. I was at the stall until midnight because my father's back went again, and I was jealous of anyone who had an evening. That's not your fault. It's just true." }] },
    { if: "S.flags.u5_misread_read==='defensive'", then: [{ c: 'sophia', t: "And 'if you're upset, just say so'? I did say so. In one word. With a full stop. That's how I say so." }] },
    { choice: [
      { t: "Own your part, without excuses.", if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", add: { 'sophia.trust': 3 }, set: { u5_misread_fixed: true, u5_talk: 'owned' },
        then: [{ c: 'sophia', e: 'smile', t: "...Accepted. Formally. I'll write it in the notebook. Under 'people who apologise properly'. It's a short list." }] },
      { t: "Explain why the exam came first.", if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", set: { u5_talk: 'explained' },
        then: [{ c: 'sophia', t: "Logical. I'd have done the same. I'm discovering I don't like being on the receiving end of my own logic." }] },
      { t: "“Tell your mother I'll be there. I'll practise holding a tray.”", if: "S.flags.u5_misread_kind==='partner'", set: { u5_misread_fixed: true, u5_talk: 'yes' }, run: "var r=S.rel.sophia; if(r){ r.romance=Math.min(100,r.romance+3); r.trust=Math.min(100,r.trust+2); }",
        then: [{ c: 'sophia', e: 'laugh', t: "You can't practise. It's instinct. She'll know in four seconds. ...I'm glad you said yes so fast. I had a contingency plan. I'm glad I won't need it." }] },
      { t: "“Can it be after the hunt season? I want to meet her properly, not in a panic.”", if: "S.flags.u5_misread_kind==='partner'", add: { 'sophia.trust': 1 }, set: { u5_talk: 'later' },
        then: [{ c: 'sophia', t: "That's reasonable. I'll schedule it. She'll call it 'never'. She calls everything after Sunday 'never'." }] },
      { t: "“Good clarification. Yes. A date.”", if: "S.flags.u5_misread_kind==='crush'", set: { u5_misread_fixed: true, u5_talk: 'yes' }, run: "var r=S.rel.sophia; if(r){ r.romance=Math.min(100,r.romance+3); }",
        then: [{ c: 'sophia', e: 'shy', t: "Good. Excellent. I'll book somewhere. With a backup. I mean... yes. Good." }] },
      { t: "“I like you. I'd like to go slowly and find out what that means.”", if: "S.flags.u5_misread_kind==='crush'", add: { 'sophia.trust': 2 }, set: { u5_misread_fixed: true, u5_talk: 'slow' },
        then: [{ c: 'sophia', e: 'smile', t: "Slowly. A phased rollout. I can respect a phased rollout." }] },
      { t: "Gently: you'd meant it as rivals-who-are-friends.", if: "S.flags.u5_misread_kind==='crush'", add: { 'sophia.friendship': 2 }, set: { u5_misread_fixed: true, u5_talk: 'friends', u5_crush_off: true },
        then: [{ c: 'sophia', e: 'smile', t: "Noted. Clean data. Honestly, I prefer clean data to hope. Coffee still stands. As rivals." }] },
      { t: "Listen. Ask what she'd want if nobody were watching.", if: "S.flags.u5_misread_kind==='sincere'", add: { 'sophia.trust': 3 }, set: { u5_misread_fixed: true, u5_talk: 'listen' },
        then: [{ c: 'sophia', e: 'sad', t: "Finish. Pay for a helper. Stop feeling guilty in every lecture. ...You're annoyingly good at that question." }] },
      { t: "Make a joke about her five-year plan.", set: { u5_talk: 'joke' },
        then: [{ c: 'sophia', e: 'smirk', t: "Funny. Unhelpful. Funny. I'll laugh later, in private, and deny it." }] }
    ], q: "Sophia, unguarded" },
    { c: 'sophia', t: "Sometime I'd like to ask you whether I'm allowed to change the plan. Not today. Today I have a seminar." },
    { choice: [
      { t: "“You're allowed. Ask me properly anyway, whenever you want.”", add: { 'sophia.trust': 2 }, set: { u5_question: 'asked' },
        then: [{ c: 'sophia', t: "...Thank you. Noted. Underlined." }] },
      { t: "“Sometime. Go to your seminar.”", set: { u5_question: 'avoided' },
        then: [{ th: "She goes. The question stays, folded into a notebook neither of us mentions." }] }
    ], q: "The question under the question" },
    { go: 'u5_thursday' }
  ],

  u5_mt_noah: [
    { fade: "Wednesday|Bugis · Your kitchen · 12:15 p.m." },
    { place: 'room' },
    { if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", then: [
      { if: "!S.flags.u5_noah_deal", then: [{ set: { u5_noah_deal: 'solo_thin' } }, { c: 'noah', e: 'sad', t: "The buyer came. I froze. Rosie did the talking from a stool. We got twelve cafés at a price that loses money every time someone enjoys it. I wanted you there because you do the numbers voice." }], else: [{ c: 'noah', e: 'sad', t: "We got there. You got there. Late. I'm being petty about forty minutes. I know I am." }] },
      { c: 'noah', t: "I never ask. I asked. That's the whole thing." }
    ] },
    { if: "S.flags.u5_misread_kind==='sincere'", then: [{ c: 'noah', e: 'sad', t: "I meant it. Glad you had fun. Yesterday I got my third 'not this time' from a final round. I graduate in May. My mother keeps asking if the chilli is 'real business or hobby'. I don't know. I was just... quiet. Quiet looks like sarcasm on text." }] },
    { if: "S.flags.u5_misread_read==='defensive'", then: [{ c: 'noah', t: "Also, 'if you're upset, just say so' is a sentence I'm framing. In a bad way. Like a warning." }] },
    { choice: [
      { t: "Own it. No excuses.", if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", add: { 'noah.trust': 3 }, set: { u5_misread_fixed: true, u5_talk: 'owned' },
        then: [{ c: 'noah', e: 'smile', t: "...Okay. Apology accepted. Emoji restored. 🌶️🌶️🌶️ There. That's the whole relationship back." }] },
      { t: "Explain why the exam had to come first.", if: "S.flags.u5_misread_kind==='letdown' || S.flags.u5_misread_kind==='late'", set: { u5_talk: 'explained' },
        then: [{ c: 'noah', t: "No, it makes sense. You'd be crazy not to. I just wanted someone to be crazy for me once. Ignore me. I'm tired." }] },
      { t: "Ask what he'd choose if nobody in Penang were watching.", if: "S.flags.u5_misread_kind==='sincere'", add: { 'noah.trust': 3 }, set: { u5_misread_fixed: true, u5_talk: 'listen' },
        then: [{ c: 'noah', e: 'sad', t: "The chilli. Obviously the chilli. With Rosie. And I'd stop applying to jobs I'm applying for so my mother can say a company name at dinner." }] },
      { t: "Make him laugh. He looks like he needs it.", set: { u5_talk: 'joke' },
        then: [{ c: 'noah', e: 'laugh', t: "Okay, that's good. You're deploying comedy on a sad man. It's working. I hate that it's working." }] }
    ], q: "Noah, quiet" },
    { c: 'noah', t: "Can I ask you something sometime? Whether you think I'm brave or just stubborn." },
    { choice: [
      { t: "“Ask now. Brave. Next question.”", add: { 'noah.trust': 2 }, set: { u5_question: 'asked' },
        then: [{ c: 'noah', e: 'smile', t: "That was suspiciously fast. I'm keeping it anyway." }] },
      { t: "“Sometime. Over prata. Not over kaya toast.”", set: { u5_question: 'avoided' },
        then: [{ th: "He nods. Some questions need a different table." }] }
    ], q: "The question under the question" },
    { go: 'u5_thursday' }
  ],

  u5_thursday: [
    { if: "S.flags.u5_rival_offer==='joined' || S.flags.u5_rival_offer==='countered'", go: 'u5_casecraft' },
    { go: 'u5_cup_pay' }
  ],

  u5_casecraft: [
    { fade: "Thursday|Seminar room 2-1 · 4:00 p.m." },
    { place: 'classroom' },
    { n: "A borrowed seminar room. Twenty-three undergraduates in blazers their parents bought in sizes they're meant to grow into. Kenji stands at the front holding a laser pointer like a lightsaber." },
    { c: 'kenji', t: "Today: profitability frameworks. Revenue minus cost. Any questions? No? Good. Silence is alignment." },
    { n: "Silence is not alignment. Silence is twenty-three people too scared to ask anything." },
    { choice: [
      { t: "Throw out the slide. Run a live case: why is the bubble-tea shop downstairs always empty?", add: { confidence: 2, career: 1 }, set: { u5_cc_style: 'live' },
        then: [{ n: "Ten minutes later they're arguing about rent, foot traffic and whether taro is a flavour or a personality. Kenji is taking notes. On his own session." }] },
      { t: "Tell them about the Case Cup, including the parts that went wrong.", add: { confidence: 1 }, set: { u5_cc_style: 'story' },
        then: [{ n: "You get to the laptop freezing and the room leans in. A hand goes up: 'What did you do?' Then every hand goes up." }] },
      { t: "Back Kenji's framework and make them practise it in pairs.", add: { career: 1 }, set: { u5_cc_style: 'support' },
        then: [{ c: 'kenji', t: "(afterwards, quietly) You made my framework look friendly. Nobody has ever done that. Not even my mother." }] }
    ], q: "Twenty-three terrified undergraduates" },
    { n: "Afterwards a student called Darren hangs back. 'My friend says I should write that I led the hall committee. I was treasurer for two months. Is that lying?'" },
    { choice: [
      { t: "“Say what you did, with a number. 'Treasurer, two months, cut costs by 12%.' Stronger than 'led'.”", add: { career: 1 }, set: { u5_cc_honest: true },
        then: [{ n: "He writes it down. Then he crosses out 'led' on his printed CV with a pen, which is very satisfying to watch." }] },
      { t: "“Everyone inflates a little. Just don't get caught.”", add: { confidence: -1 }, set: { u5_cc_honest: false },
        then: [{ c: 'kenji', t: "(overhearing, very quietly) We do not teach that here." }, { th: "He's right. I hate that he's right." }] }
    ], q: "“Is that lying?”" },
    { if: "!S.flags.u5_cc_paid && S.flags.u5_kenji_deal==='share'", then: [{ add: { money: 120 }, set: { u5_cc_paid: true, u5_gig_cc: 120 } }, { c: 'kenji', t: "One hundred and twenty dollars. Thirty percent. I did the maths three times hoping it would be less. It wasn't. Well negotiated. I'm still upset." }] },
    { if: "!S.flags.u5_cc_paid", then: [{ add: { money: 90 }, set: { u5_cc_paid: true, u5_gig_cc: 90 } }, { n: "Ninety dollars lands by PayNow with the reference CO-FOUNDER (PENDING)." }] },
    { go: 'u5_cup_pay' }
  ],

  u5_cup_pay: [
    { if: "S.flags.u5_cup_result==='winner'", go: 'u5_founder' },
    { if: "S.flags.u5_cup_result==='runner'", go: 'u5_memo' },
    { if: "S.flags.u5_cup_result==='lost'", go: 'u5_lena' },
    { go: 'u5_free' }
  ],

  u5_free: [
    { fade: "Thursday|Clarke Quay · 9:00 p.m." },
    { place: 'clarke' },
    { n: "The cohort's unofficial post-midterm night. Valentina has reserved 'a modest table', which turns out to be the entire upper deck of a riverside bar and a man with a saxophone." },
    { c: 'valentina', t: "Tonight we do not say 'margin'. We do not say 'footnote'. Anyone who says 'cohort' buys a round. Kenji, I'm looking at you." },
    { choice: [
      { t: "Stay for one round: S$18, and dance badly to the saxophone.", cost: { money: 18 }, add: { 'maya.friendship': 1, 'alex.friendship': 1, confidence: 2, energy: -3 }, set: { u5_free: 'out' },
        then: [{ n: "Kenji says 'cohort' within four minutes and buys a round with the dignity of a man paying a fine. The saxophonist plays the Cup duet song by request. Someone requested it. You know who." }] },
      { t: "Lime soda, the best seat on the deck, and two hours of people-watching.", add: { energy: 2, 'sophia.friendship': 1 }, set: { u5_free: 'soda' },
        then: [{ n: "From up here the river looks like spilled gold. Sophia sits beside you and narrates everyone's body language like a nature documentary. She's devastatingly accurate." }] },
      { t: "Skip it. Help Noah label jars at home instead.", add: { 'noah.friendship': 2, energy: 1 }, set: { u5_free: 'noah' },
        then: [{ place: 'kitchen' }, { c: 'noah', e: 'smile', t: "Four hundred labels. Rosie's handwriting font. You missed a saxophone, I hear. You chose wisely." }] }
    ], q: "Post-midterm night" },
    { go: 'u5_deepavali' }
  ],

  u5_memo: [
    { fade: "Thursday|Bugis · 10:50 p.m." },
    { place: 'bedroom' },
    { n: "Grace's message from Saturday night is still pinned: send a stronger one-page cash-flow memo after midterms, if you're still interested." },
    { th: "Midterms are after. I am, technically, after. I'm also very, very tired." },
    { choice: [
      { t: "Write it now: a deposit, a smaller pilot, a weekly cash forecast, and the condition to walk away.", add: { energy: -6, career: 2 }, set: { u5_memo: 'strong' },
        then: [{ n: "One page. Four boxes. No adjectives. At 1:12 a.m. you press send and lie very still, as if moving might unsend it." }, { sms: 'grace', t: "This is the memo I wanted on Saturday. The founder is Nurul Rahman, Tiffin Theory. She'll have coffee with you tomorrow at 12:30. Not an interview. Not a promise. A door." }, { go: 'u5_founder' }] },
      { t: "Send a quick version tonight: the revenue upside and one chart.", add: { energy: -2 }, set: { u5_memo: 'quick' },
        then: [{ sms: 'grace', t: "Thanks. Cash is still the missing piece. The door stays open in January." }, { th: "Same mistake as Saturday, in a nicer font." }] },
      { t: "Not tonight. Sleep, Deepavali, and maybe January.", add: { energy: 5 }, set: { u5_memo: 'skip' },
        then: [{ th: "The door isn't closed. It's just not getting walked through tonight." }] }
    ], q: "Second place: one more memo" },
    { go: 'u5_deepavali' }
  ],

  u5_founder: [
    { fade: "Friday|Tiffin Theory · Kallang · 12:30 p.m." },
    { place: 'tiffin' },
    { if: "S.flags.u5_cup_result==='winner'", then: [{ sms: 'grace', t: "Introduction made, as promised. Nurul Rahman, Tiffin Theory. Not an internship offer. A proper introduction. Use it well." }] },
    { n: "Tiffin Theory is a converted shophouse kitchen: six induction hobs, a wall of stacked tiffin carriers in four colours, and a whiteboard that says CASH IS A FEELING in someone's furious handwriting." },
    { c: 'nurul', t: "You're the one who told me to take the smaller contract. Do you know how annoying it is to be told you're wrong by students in front of an audience? I took it. They paid on Friday. First time in three months I slept." },
    { choice: [
      { t: "Ask about the whiteboard. Why is cash a feeling?", add: { career: 2 }, set: { u5_nurul_q: 'problem' },
        then: [{ c: 'nurul', t: "Because on paper I'm profitable and in my stomach I'm terrified. Big clients pay in sixty days. My fishmonger wants cash on Tuesday. The gap between those two is where small businesses die." }] },
      { t: "Ask how she started. The real version.", add: { confidence: 1 }, set: { u5_nurul_q: 'story' },
        then: [{ c: 'nurul', t: "Night-shift nurse. I cooked for my ward because the canteen closed at nine. Then the next ward wanted some. Then the hospital's finance team. Your teammate Lena reminded me of myself. That's half of why I liked your answer." }] },
      { t: "Ask directly whether she has an internship.", set: { u5_nurul_q: 'job' },
        then: [{ c: 'nurul', t: "No. I have a kitchen, eleven staff and a bank manager who sighs when I call. If I ever hire an MBA, it'll be because they solved something first. Ask me a better question." }] }
    ], q: "Lunch with a founder" },
    { c: 'nurul', t: "Here's my actual problem. A hospital canteen contract: three hundred meals a day, from January. They pay in sixty days. I pay suppliers in seven. Say yes, I'm rich on paper and broke in real life. Say no, I stay small forever." },
    { choice: [
      { t: "Propose a 30% deposit or invoice financing, start at a hundred meals, and step up monthly.", add: { career: 3 }, set: { u5_nurul: 'impressed' },
        then: [{ n: "She writes '30% DEPOSIT / STEP UP' under CASH IS A FEELING. Then she underlines it twice." }, { c: 'nurul', t: "In January I'll want someone to help me build this. Paid, properly. I'll tell Grace. Don't get famous before then." }] },
      { t: "Tell her to say no. Small and alive beats big and bankrupt.", add: { career: 1 }, set: { u5_nurul: 'warm' },
        then: [{ c: 'nurul', t: "Safe. Honest. Not quite enough. But I like that you didn't pretend to know more than you do." }] },
      { t: "Tell her to say yes and solve the cash later. Growth is the point.", set: { u5_nurul: 'cool' },
        then: [{ c: 'nurul', t: "That's exactly what my bank manager says right before he sighs." }] }
    ], q: "Three hundred meals a day" },
    { set: { u5_founder_intro: true } },
    { memory: { id: 'u5_founder', t: 'Lunch at Tiffin Theory', d: "Grace's introduction: Nurul Rahman, a founder with a cash-flow problem and a whiteboard that says CASH IS A FEELING." } },
    { go: 'u5_deepavali' }
  ],

  u5_lena: [
    { fade: "Thursday|Bugis kopitiam · 6:00 p.m." },
    { place: 'kopitiam' },
    { n: "Lena has booked a corner table and brought a printed copy of the Cup scoring sheet, which she obtained by asking Grace nicely, then asking again less nicely." },
    { c: 'lena', t: "In the ward, when something went wrong, we did a debrief. No blame. What happened, why, what changes. Fifteen minutes. Then we never speak of third place again." },
    { choice: [
      { t: "Go first: name the exact moment your answer went soft.", add: { confidence: 2, career: 1 }, set: { u5_cup_lesson: 'owned' },
        then: [{ c: 'lena', t: "The final question. We sold. We didn't show the downside. Good. Now I don't have to say it." }] },
      { t: "Rebuild the cash timeline properly, on a napkin, right now.", add: { grades: 2 }, set: { u5_cup_lesson: 'numbers' },
        then: [{ n: "It takes three napkins. On the third, it's obvious. Lena photographs it for 'the archive'." }] },
      { t: "Ask Lena what she'd change about the team. Honestly.", add: { career: 1 }, set: { u5_cup_lesson: 'team' },
        then: [{ c: 'lena', t: "You, listening earlier. Me, speaking earlier. Two small things. That's usually what it is." }] }
    ], q: "The debrief" },
    { if: "S.flags.u5_cup_reputation==='gracious'", then: [{ sms: 'kenji', t: "As promised, my cash forecast template. Don't tell anyone I helped. Also, your whiteboard chart was the clearest thing in the room. I'm only saying it because it's true." }, { add: { grades: 1 } }] },
    { c: 'lena', t: "January. The Inter-University Championship. I'm entering. I want a rematch with the universe. Think about it." },
    { set: { u5_lena_rematch: true } },
    { go: 'u5_deepavali' }
  ],

  u5_deepavali: [
    { fade: "Saturday|Deepavali · 9:30 a.m." },
    { place: 'room' },
    { n: "A video call. Mum's face too close to the camera, Papa's ear in the corner, a pressure cooker whistling four hours away by plane. Everyone at home is in new clothes. You are wearing a T-shirt that says I SURVIVED ORIENTATION." },
    { c: 'mum', t: "Happy Deepavali, beta! Show me your clothes. ...That is not clothes. That is a shirt." },
    { if: "S.flags.c5_mum_warm", then: [{ c: 'mum', t: "I showed your colourful notes to Aunty Sunita. She said 'so organised'. I said yes, from me." }] },
    { c: 'mum', t: "Your cousin Anjali brought her fiancé. Everyone is asking where you are. You are not coming home, hm? Not even next year?" },
    { choice: [
      { t: "Be honest: it's term time, flights are expensive, and you miss them anyway.", inc: 'fam_h',
        then: [{ c: 'mum', t: "Expensive, yes. Missing, also yes. Okay. Put me on the big screen at your friend's party. I want to see who is feeding you." }] },
      { t: "“Next year, definitely.” Change the subject fast.", inc: 'fam_d',
        then: [{ c: 'mum', t: "Next year, next year. You said next year last year. Okay. Fine." }] },
      { t: "Tell her about the person you're seeing.", if: "S.flags.u5_partner", inc: 'fam_h', set: { c5_told_mum: true },
        then: [{ n: "A silence. Papa's ear moves closer to the camera. Then Mum, carefully: 'Are they kind to you?'" }, { me: "Yes. Very.", e: 'smile' }, { c: 'mum', t: "Then the first question is answered. The other forty-seven I will ask later." }] },
      { t: "Tell her your friends here are celebrating with you. You won't be alone.", inc: 'fam_h',
        then: [{ c: 'mum', t: "Friends! Good. Send photos. Make sure someone gives you proper sweets, not chocolate." }] }
    ], q: "Deepavali morning" },
    { c: 'mum', t: "Papa wants to send money. For Deepavali. Don't argue. He has opened the banking app. He is pressing buttons with one finger." },
    { choice: [
      { t: "“I'm managing, but it's tight. If I need help, I promise I'll ask.”", inc: 'fam_h',
        then: [{ c: 'mum', t: "Tight is honest. Okay. Papa, close the app. But promise means promise." }] },
      { t: "“I'm completely fine, Mum. Don't send anything.”", inc: 'fam_d',
        then: [{ c: 'mum', t: "Completely fine. Hm. Everyone's children are completely fine." }] },
      { t: "Accept graciously: “Thank you. Sweets and vegetables.”", inc: 'fam_s',
        then: [{ if: "!S.flags.c5_mum_money", then: [{ add: { money: 200 }, set: { c5_mum_money: 200 } }] }, { n: "Two hundred dollars arrives with the note SWEETS. AND VEGETABLES. LOVE PAPA. Papa writes all his bank notes in capitals." }] }
    ], q: "Papa's banking app" },
    { run: "var F=S.flags, h=F.fam_h||0, d=F.fam_d||0; F.c5_family = h>=2 ? 'honest' : (F.fam_s ? 'supported' : (d>=2 ? 'pressure' : 'supported'));" },
    { if: "S.flags.c5_family==='pressure'", then: [{ c: 'mum', t: "Okay, okay. I'll stop asking. For now. You know I only ask because I'm far away." }, { th: "I know. That's what makes it hard." }] },
    { memory: { id: 'u5_mum_deepavali', t: 'Not clothes. A shirt.', d: "Deepavali morning on a video call: Mum, Papa's ear, and a pressure cooker four hours away." } },

    { fade: "Saturday|Maya's flat · Deepavali open house · 7:00 p.m." },
    { place: 'gamenight' },
    { n: "Maya's flat has been transformed: diyas on every surface, a rangoli at the door, her aunt Kamala (visiting from Delhi, in person and therefore twice as powerful) commanding the kitchen, and forty people in a flat built for six." },
    { if: "S.flags.u5_misread==='maya' && !S.flags.u5_misread_fixed", then: [{ n: "Maya greets you warmly. Politely. A little too politely. You both notice." }] },
    { choice: [
      { t: "Rent a proper kurta from a Serangoon Road tailor for the night: S$30.", cost: { money: 30 }, add: { confidence: 2 }, set: { u5_outfit: 'rented' },
        then: [{ n: "Deep blue, gold thread, fits like it was waiting for you. Aunty Kamala looks you up and down and says 'Hm.' Maya translates: 'That's a ten.'" }] },
      { t: "Borrow a kurta from Maya's cousin. Free. Slightly too short.", add: { 'maya.friendship': 1 }, set: { u5_outfit: 'borrowed' },
        then: [{ n: "It stops a good three inches above where it should. Alex calls it 'capri couture'. You own it. By the end of the night two uncles have asked where you bought it." }] },
      { t: "Wear the I SURVIVED ORIENTATION shirt. Commit to the bit.", add: { confidence: 1 }, set: { u5_outfit: 'shirt' },
        then: [{ n: "Aunty Kamala stares at the shirt for a long time, then at you. 'Did you?' she asks. It's a genuinely good question." }] }
    ], q: "What to wear to a Deepavali party" },
    { choice: [
      { t: "Bring a proper box of mithai from Serangoon Road: S$25.", cost: { money: 25 }, add: { 'maya.friendship': 3, confidence: 1 }, set: { u5_bring: 'mithai' },
        then: [{ n: "Aunty Kamala opens it, inspects the kaju katli like a jeweller, and nods once. You have passed something. You're not sure what." }] },
      { t: "Bring a tin of Rosie's chilli murukku. Free, and dangerously spicy.", add: { 'maya.friendship': 2, 'noah.friendship': 1 }, set: { u5_bring: 'murukku' },
        then: [{ n: "Within ten minutes, three uncles are crying and asking for the recipe. Rosie, by text: 'NO RECIPE. ONLY ORDERS.'" }] },
      { t: "Bring homemade ladoos. Your first attempt. They are... geological.", add: { confidence: 2, 'maya.friendship': 1 }, set: { u5_bring: 'ladoo' },
        then: [{ n: "Alex taps one on the table. It makes a noise. Aunty Kamala eats one whole, without expression, and says 'Effort.' It's the kindest review you've ever had." }] }
    ], q: "Don't arrive empty-handed" },
    { n: "Meanwhile: Kenji has brought a printed handout titled DEEPAVALI: AN OPTIMISATION. Alex is attempting jalebi and has produced a single jalebi the size of a steering wheel. Valentina is filming it like a nature documentary. Jun Hao laughs his once-a-day laugh, and the room goes quiet in awe." },
    { c: 'maya', e: 'laugh', t: "Rangoli contest! Pairs! Twenty minutes! Aunty Kamala judges, and her decisions are final, eternal and frequently unfair!" },
    { choice: [
      { t: "Pair with Maya. The host deserves a winner.", add: { 'maya.friendship': 2 }, set: { u5_rangoli_with: 'maya' } },
      { t: "Pair with Alex, who is already sketching something insane.", add: { 'alex.friendship': 2 }, set: { u5_rangoli_with: 'alex' } },
      { t: "Pair with Sophia, who has brought a ruler.", add: { 'sophia.friendship': 2 }, set: { u5_rangoli_with: 'sophia' } },
      { t: "Pair with Noah. He's colour-blind and very confident.", add: { 'noah.friendship': 2 }, set: { u5_rangoli_with: 'noah' } },
      { t: "Pair with Kenji, your new business partner, and his handout.", if: "S.flags.u5_rival_offer==='joined' || S.flags.u5_rival_offer==='countered'", set: { u5_rangoli_with: 'kenji' } }
    ], q: "Choose your rangoli partner" },
    { choice: [
      { t: "Classic: a peacock in marigold and blue. Do it beautifully.", set: { u5_rangoli_plan: 'classic' } },
      { t: "Ambitious: let your partner's wild idea run, whatever it is.", set: { u5_rangoli_plan: 'wild' },
        then: [
          { if: "S.flags.u5_rangoli_with==='alex'", then: [{ n: "Alex's idea: a working QR code in coloured powder. It scans. It opens a playlist called 'for the judges'. Aunty Kamala is visibly moved and refuses to admit it." }] },
          { if: "S.flags.u5_rangoli_with==='kenji'", then: [{ n: "Kenji's idea: a rangoli shaped like a Gantt chart. Each colour is a project phase. It is hideous. It is, technically, flawless." }] },
          { if: "S.flags.u5_rangoli_with==='sophia'", then: [{ n: "Sophia's idea: perfect symmetry, measured with a ruler, corrected with tweezers. Forty people stop to watch. Nobody breathes near it." }] },
          { if: "S.flags.u5_rangoli_with==='noah'", then: [{ n: "Noah's idea: a chilli. A giant red chilli. Except he's colour-blind, so it's green. He calls it 'unripe and full of potential'." }] },
          { if: "S.flags.u5_rangoli_with==='maya'", then: [{ n: "Maya's idea: a portrait of Aunty Kamala in rangoli. A bold, dangerous, deeply strategic move." }] }
        ] },
      { t: "Sabotage-proof: guard your rangoli from Valentina's camera crew and the toddler.", set: { u5_rangoli_plan: 'defend' },
        then: [{ n: "A small nephew with a sparkler circles your design like a shark. You defend it for twenty minutes with your body. Your rangoli survives. Kenji's does not." }] }
    ], q: "Twenty minutes, one floor" },
    { run: "var F=S.flags, w=F.u5_rangoli_with, p=F.u5_rangoli_plan, s=0; if(p==='wild' && (w==='alex'||w==='maya'||w==='sophia')) s+=2; if(p==='classic') s+=1; if(p==='defend') s+=1; if(F.u5_bring==='mithai') s+=1; if(w==='kenji' && p!=='wild') s+=1; F.u5_rangoli = s>=2 ? 'won' : 'lost';" },
    { if: "S.flags.u5_rangoli==='won'", then: [
      { n: "Aunty Kamala walks the floor three times, hands behind her back. She stops at yours. 'This one.' Forty people cheer. Kenji files a verbal appeal. It is denied." },
      { add: { confidence: 2 } },
      { memory: { id: 'u5_rangoli', t: 'Rangoli champions', d: "Aunty Kamala's decision was final, eternal and, for once, in your favour. The prize: a tin of her gulab jamun." } }
    ], else: [
      { n: "Aunty Kamala chooses Lena and Omar's understated lotus. 'Restraint,' she says, looking directly at you. Everybody laughs, including you. Mostly you." }
    ] },
    { n: "Then, inevitably, Aunty Kamala turns to you with a plate of samosas and a look you've seen on every aunty in every country. 'And you? When are YOU getting married?'" },
    { choice: [
      { t: "“The day you give me your gulab jamun recipe, Aunty.”", add: { confidence: 1 }, set: { u5_aunty_q: 'joke' },
        then: [{ n: "She narrows her eyes. 'Then never.' The room explodes. It's the best answer of the night, and you know it." }] },
      { t: "“When it's right, Aunty. I'm building a life here first.”", add: { confidence: 2 }, set: { u5_aunty_q: 'honest' },
        then: [{ n: "She considers this, and pats your cheek. 'Good. Build first. Then marry someone who helps carry the bricks.'" }] },
      { t: "Point at Kenji: “Ask him. He has a handout.”", set: { u5_aunty_q: 'kenji' },
        then: [{ n: "Kenji is interrogated for nine full minutes. He emerges with three phone numbers and a dazed expression. 'I didn't ask for any of these,' he whispers." }] }
    ], q: "The aunty question" },
    { place: 'little_india' },
    { n: "Near midnight, a few of you walk down to Serangoon Road under the Deepavali lights: arches of gold and pink, marigolds underfoot, the smell of jasmine and frying and fireworks somewhere in the distance." },
    { if: "S.flags.u5_partner", go: 'u5_lights_partner' },
    { if: "S.flags.u5_heart_who && !S.flags.u5_crush_off", go: 'u5_lights_crush' },
    { go: 'u5_lights_friends' }
  ],

  u5_lights_partner: [
    { if: "S.flags.u5_partner==='maya'", then: [
      { if: "S.flags.u5_talk==='yes'", then: [{ n: "Maya's phone rings. Delhi. Her parents, in their Deepavali best, holding the phone too close. 'So you are the one,' says her father, unreadable. Then her mother waves a sweet at the camera, as if she could hand it to you through the screen." }, { set: { u5_met_parents: 'maya' } }], else: [{ c: 'maya', e: 'smile', t: "My parents asked about you again today. I said 'soon'. They heard 'never'. We'll work on it." }] }
    ] },
    { if: "S.flags.u5_partner==='alex'", then: [{ c: 'alex', e: 'shy', t: "That QR code? Well, if you didn't see it, I made one anyway. It's a playlist. Every song is one I thought of you during. It's forty songs. I need you to not count." }] },
    { if: "S.flags.u5_partner==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "My mother sent kueh for you. She's never sent kueh for anyone. She said, and I quote, 'for the one who holds the tray properly'. That's basically a blessing in my family." }] },
    { choice: [
      { t: "Take their hand in the crowd.", set: { c5_diwali_moment: 'hand' }, run: "var k=S.flags.u5_partner; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+3); }",
        then: [{ n: "They lace their fingers through yours without looking, like they'd been waiting. The lights overhead do the rest." }] },
      { t: "Tell them something true: this week was survivable because of them.", set: { c5_diwali_moment: 'words' }, run: "var k=S.flags.u5_partner; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+3); }",
        then: [{ n: "They stop walking. A family with sparklers flows around you like water around stones. 'Say that again,' they say. So you do." }] },
      { t: "Keep it easy and playful in front of everyone. There's time.", set: { c5_diwali_moment: 'easy' }, run: "var k=S.flags.u5_partner; if(S.rel[k]){ S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2); }",
        then: [{ n: "You argue about the best sweet on Serangoon Road for six blocks. Neither of you wins. Both of you are smiling the whole time." }] }
    ], q: "Under the lights" },
    { memory: { id: 'u5_lights', t: 'Festival of lights', d: "Serangoon Road at midnight, someone you love beside you, and the whole week finally quiet." } },
    { go: 'u5_results' }
  ],

  u5_lights_crush: [
    { run: "var F=S.flags; F.u5_lights_who=F.u5_heart_who;" },
    { if: "S.flags.u5_lights_who==='maya'", then: [{ n: "Maya drifts to your side as the group stretches out along the road. Her bangles catch the light. 'I've been a host for six hours,' she says. 'I'd like to be a guest for ten minutes.'" }] },
    { if: "S.flags.u5_lights_who==='alex'", then: [{ n: "Alex falls into step beside you, holding the last surviving piece of the steering-wheel jalebi like a trophy. 'I'll share it,' he says, 'but only with someone who'll pretend it's good.'" }] },
    { if: "S.flags.u5_lights_who==='sophia'", then: [{ n: "Sophia ends up beside you, a little apart from the others, looking up at the arches as if she's counting the bulbs. She probably is. 'Four thousand, roughly,' she says. 'I'm not counting. I'm estimating. It's different.'" }] },
    { choice: [
      { t: "Ask them, simply, on a proper date. No exams, no recruiting.", set: { u5_lights: 'asked' },
        then: [{ if: "(S.rel[S.flags.u5_lights_who]||{}).romance >= 6 || S.flags.u5_talk==='yes' || S.flags.u5_talk==='slow'", then: [
          { set: { u5_spark: true } },
          { run: "var k=S.flags.u5_lights_who; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+3); }" },
          { n: "They look at you for a long moment under four thousand lights, roughly. Then: 'Yes. After the January madness. Somewhere with no laptops.' The fireworks somewhere behind you are, frankly, a little much." }
        ], else: [
          { set: { u5_spark: false } },
          { n: "They smile, warm and a little careful. 'Ask me again when the hunt season is over? I like you. I just want to like you when I'm not terrified.' It isn't a no. It feels like a door left open on purpose." }
        ] }] },
      { t: "Flirt, lightly, and let them decide what it means.", set: { u5_lights: 'flirt' }, run: "var k=S.flags.u5_lights_who; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+2); }",
        then: [{ n: "You trade lines all the way to the MRT, each one a little braver. At the gantry they say 'goodnight' like it has a sequel." }] },
      { t: "Keep it a friends' night. Some nights should just be good.", set: { u5_lights: 'friends' }, run: "var k=S.flags.u5_lights_who; if(S.rel[k]){ S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2); }",
        then: [{ n: "You rejoin the group. Somebody starts a terrible singalong. It is, in its way, perfect." }] }
    ], q: "Four thousand lights, roughly" },
    { memory: { id: 'u5_lights', t: 'Festival of lights', d: "Serangoon Road at midnight, and a conversation that felt like it had a sequel." } },
    { go: 'u5_results' }
  ],

  u5_lights_friends: [
    { n: "Noah climbs onto the base of a lamp post to take a group photo, is told to get down by an auntie, and takes it from the ground instead. In the photo everyone is mid-laugh and nobody is looking at the camera. It's the best photo of the term." },
    { choice: [
      { t: "Walk back with Noah and ask him the real question about May.", add: { 'noah.trust': 3 }, set: { u5_friend_bond: 'noah' },
        then: [{ c: 'noah', e: 'smile', t: "The real question? Whether I'm allowed to bet on chilli. I think I am. I think I needed someone to hear me say it under nice lights." }] },
      { t: "Buy everyone teh tarik from the last stall still open: S$14.", cost: { money: 14 }, add: { 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1, 'noah.friendship': 1 }, set: { u5_friend_bond: 'group' },
        then: [{ n: "Eight cups of teh tarik pulled a metre high. Kenji proposes a toast 'to the cohort, a high-performing team'. Everyone groans. Everyone drinks." }] },
      { t: "Make a Deepavali wish out loud, the way Aunty Kamala told you to.", add: { confidence: 2 }, set: { u5_friend_bond: 'wish' },
        then: [{ n: "'I wish,' you say, 'that next year we're all still this stupid together.' Nobody laughs. Then everybody does. Then Maya hugs you so hard your ladoo-damaged teeth hurt." }] }
    ], q: "Midnight on Serangoon Road" },
    { memory: { id: 'u5_lights', t: 'Festival of lights', d: "Serangoon Road at midnight with the people who've become your people." } },
    { go: 'u5_results' }
  ],

  u5_results: [
    { fade: "Week 6 · Monday|Seminar room 3-1 · 8:30 a.m." },
    { place: 'classroom' },
    { n: "Menon returns the papers face down. Ninety people hold their breath at once, which is bad for the air conditioning." },
    { c: 'menon', t: "One sentence per question. Margin, not revenue. Households, not people. The footnote, always the footnote. And a change is not a cause until you've asked what else changed. That's the course. The rest is detail." },
    { if: "S.flags.c5_q1==='great' || S.flags.c5_q2==='great' || S.flags.c5_q3==='great' || S.flags.c5_q4==='great'", then: [{ th: "In the margin of my paper, next to one answer, he's written 'yes' and underlined it. Menon wrote 'yes'." }] },
    { c: 'menon', t: "Turn your papers over." },
    { if: "S.flags.c5_midterm==='top'", then: [
      { n: "An A. In red ink: 'Clear, honest reasoning. See me.'" },
      { add: { grades: 4, confidence: 3, career: 1 } },
      { if: "S.flags.u5_misread==='sophia' && !S.flags.u5_misread_fixed", then: [{ n: "Across the room, Sophia turns her paper over, sees something, and closes her eyes for a second. She doesn't look at you." }], else: [{ c: 'sophia', e: 'smirk', t: "(leaning over) What did you get? ...Fine. Congratulations. I got the same. We're tied. I hate ties." }] },
      { choice: [
        { t: "Menon asks you to co-lead next week's review session. Accept.", add: { career: 2, confidence: 2, energy: -4 }, set: { c5_ta: true },
          then: [{ c: 'menon', t: "Good. You'll find teaching it is how you finally learn it. Bring examples. Not jokes. Fine, one joke." }] },
        { t: "Suggest Lena co-lead with you. She explains cohorts better than anyone.", add: { career: 1, confidence: 1 }, set: { c5_ta: 'lena' },
          then: [{ c: 'menon', t: "Generous and correct. A rare combination. Both of you, then." }] },
        { t: "Decline politely. You need the week back.", add: { energy: 4 }, set: { c5_ta: false },
          then: [{ c: 'menon', t: "Knowing what you can't carry is also a skill. Noted. Favourably." }] }
      ], q: "Menon's request" }
    ] },
    { if: "S.flags.c5_midterm==='pass'", then: [
      { n: "A solid B. In red ink: 'Good structure. Question by question, you were one assumption away from excellent.'" },
      { add: { grades: 2, confidence: 1 } },
      { choice: [
        { t: "Go to office hours anyway, to understand the assumption you missed.", add: { grades: 2, energy: -2 }, set: { c5_office: true },
          then: [{ place: 'menon_office' }, { c: 'menon', t: "You came about a B. Nobody comes about a B. Sit. Let me show you the assumption." }] },
        { t: "Find Lena. She looked shaken. Go through it together.", add: { grades: 1, confidence: 1 }, set: { c5_helped_lena: true },
          then: [{ c: 'lena', t: "You didn't have to. I'm glad you did. Let's be one assumption away from excellent together." }] },
        { t: "Take the B and the win. Move on.", add: { energy: 3 } }
      ], q: "With a B" }
    ] },
    { if: "S.flags.c5_midterm==='struggle'", then: [
      { n: "A C-minus. In red ink: 'The reasoning is in there. Come and find it with me.'" },
      { add: { confidence: -3 } },
      { th: "A C-minus. I left a career for this. I moved countries for this." },
      { if: "S.flags.u5_collision==='promise'", then: [{ th: "And I'd make the same Tuesday choice again. I think. That's the annoying part." }] },
      { choice: [
        { t: "Write Menon a resubmission memo: rebuild one answer from scratch and say exactly where it went wrong.", add: { grades: 4, confidence: 2, energy: -3 }, set: { c5_recovery: true, c5_recover_path: 'memo' },
          then: [{ sms: 'menon', t: "This is what I wanted the first time. You'll remember it longer because it hurt. Memo accepted. Grade revised." }, { memory: { id: 'u5_memo', t: 'Three hundred words', d: 'What I got wrong, why, and how I would reason it now. Menon accepted it.' } }] },
        { t: "Join Lena and Kenji's study group, the one with the matrices and the hospital stories.", add: { grades: 3, confidence: 2 }, set: { c5_recovery: true, c5_recover_path: 'group' },
          then: [{ n: "Kenji draws it. Lena explains it. On the second evening, it finally clicks, loudly, in front of everyone." }] },
        { t: "Book the free academic coaching sessions.", add: { grades: 2, energy: 2 }, set: { c5_recovery: true, c5_recover_path: 'coach' },
          then: [{ n: "A patient coach, a whiteboard, and the slow relief of a problem getting smaller." }] },
        { t: "Thank him, and decide to move on.", add: { energy: 3, confidence: -1 }, set: { c5_recovery: false, c5_recover_path: 'none' } }
      ], q: "Turning it around" }
    ] },
    { go: 'u5_end' }
  ],

  u5_end: [
    { run: "var F=S.flags; F.c5_week = (F.u5_clinic==='full'?3:(F.u5_clinic==='half'?2:0)) + (F.u5_packet?1:0) + (F.u5_soph==='thorough'?2:0) + (F.c5_eve==='allnighter'?2:0); var inc={tutor:F.u5_gig_cc||0, noah:F.u5_gig_noah||0, hawkr:F.u5_gig_hawkr||0}; var best='none', v=0; ['tutor','noah','hawkr'].forEach(function(k){ if(inc[k]>v){ v=inc[k]; best=k; } }); F.c5_gig=best; F.c5_gig_income=inc.tutor+inc.noah+inc.hawkr; F.c5_focus = F.u5_collision==='exam' ? 'study' : (F.u5_collision==='dropped' ? (F.u5_dropped==='sleep'?'rest':'gig') : (F.c5_gig!=='none' && F.u5_collision!=='promise' ? 'gig' : 'friends')); F.c5_rift = F.u5_misread || null; F.c5_rift_fixed = !!F.u5_misread_fixed; if(!F.c5_priya) F.c5_priya='distant'; if(F.c5_recovery===undefined) F.c5_recovery=false; if(!F.c5_health) F.c5_health='good'; if(!F.c5_family) F.c5_family='supported'; if(!F.u5_rival_offer) F.u5_rival_offer='declined'; if(!F.u5_founder_intro) F.u5_founder_intro=false;" },
    { fade: "Monday|Bugis · 11:52 p.m." },
    { place: 'bedroom' },
    { n: "The week is over. On your desk: a marked paper, a cab receipt or a red packet or nothing at all, and a single marigold from Serangoon Road that you don't remember picking up." },
    { if: "S.flags.u5_rangoli==='won'", then: [{ th: "Rangoli champion. I'm putting it on my CV. Kenji says I can't. Kenji is wrong." }] },
    { if: "S.flags.u5_collision==='promise' && S.flags.c5_midterm!=='top'", then: [{ th: "I gave Tuesday away and paid for it in marks. I'm still not sure it was the wrong trade." }] },
    { if: "S.flags.u5_collision==='exam' && !S.flags.u5_misread_fixed", then: [{ th: "I protected the exam. The exam was fine. Somebody wasn't." }] },
    { if: "S.flags.u5_nurul==='impressed'", then: [{ sms: 'nurul', t: "The hospital agreed to a 30% deposit. I didn't even have to sigh. January: I'll need you. Paid, properly. Don't get famous before then." }] },
    { n: "At 11:58 p.m. your phone lights up one last time." },
    { if: "['sp','ib','ai','tech','pp','hawkr'].indexOf(S.flags.internship)>=0", then: [
      { if: "S.flags.internship==='sp'", then: [{ sms: 'daniel', t: "Late, sorry. There have been some changes to the summer programme that affect your offer. Nothing's been withdrawn. Please call me before Friday. It's better by phone." }] },
      { if: "S.flags.internship==='ib'", then: [{ sms: 'victor', t: "Changes to the summer class. They affect you. Call my assistant to book ten minutes. Don't email." }] },
      { if: "S.flags.internship==='ai'", then: [{ sms: 'ines', t: "I need to talk to you about your summer offer. It's not a disaster. It's not nothing. Call me? Tomorrow? Bring your negotiation brain." }] },
      { if: "S.flags.internship==='tech'", then: [{ sms: 'hana', t: "Hi. Something's changed with your team for the summer. Your offer stands. The rest is complicated. Can we talk this week?" }] },
      { if: "S.flags.internship==='pp'", then: [{ sms: 'tasha', t: "Hi! Exciting news: Marcus wants to upgrade your offer! New contract attached, please sign by Friday. (Honestly, read it first.)" }] },
      { if: "S.flags.internship==='hawkr'", then: [{ sms: 'bee', t: "Big news about the raise and about your summer. Good and scary. Mostly scary. Loft, tomorrow, 9 a.m.?" }] },
      { th: "Changes. What kind of changes?" }
    ], else: [
      { sms: 'wendy', t: "Late, sorry. The main recruiting round opens on 8 January. Also, a firm called the career office today and asked about you by name. I'm not allowed to say which. I can say I've never seen them do that before." },
      { th: "Asked about me by name. Who?" }
    ] },
    { choice: [
      { t: "Reply now: you'll call first thing tomorrow.", add: { career: 1 }, set: { u5_msg: 'call' },
        then: [{ n: "Sent. You lie awake running scenarios like Kenji running a sensitivity table." }] },
      { t: "Reply asking for the details in writing.", add: { confidence: 1 }, set: { u5_msg: 'writing' },
        then: [{ n: "Sent. Negotiation Lab would be proud. Sleep would be prouder." }] },
      { t: "Don't reply. It's midnight. Tomorrow-you can handle it.", add: { energy: 4 }, set: { u5_msg: 'sleep' },
        then: [{ n: "You put the phone face down. It glows through the wood of the desk for a while. Then it doesn't." }] }
    ], q: "A message at 11:58 p.m." },
    { memory: { id: 'u5_end_midterms', t: 'Midterms & mixed signals', d: "One Tuesday, two places, a misread message, a festival of lights, and a career message at midnight." } },
    { set: { c5_complete: true, u5_complete: true } },
    { end: true }
  ]
});
