/* Chapter 2 — Part D: Friday. Noah's news, Marcus's deadline, the cohort vote, the 5 p.m. team deadline,
   and the cliffhanger (three variants). */
STORY.scenes(2, {
  friday: [
    { fade: "Friday|Bugis · 7:45 a.m." },
    { place: 'kopitiam' },
    { n: "Friday. The kopitiam uncle has your order ready before you sit down. You have officially become a regular. It took five days." },
    { if: "S.flags.noah_interview", then: [
      { c: 'noah', e: 'surprised', t: "So. Okay. So. They called last night." },
      { if: "S.flags.told_noah_chilli", then: [
        { c: 'noah', e: 'laugh', t: "They offered me the job. Operations lead. Good salary. Real salary. AND — I talked about the chilli like you said — their head of product wants to stock it in their stores." },
        { c: 'noah', e: 'sad', t: "Catch: the job starts January, full-time. If I take it, Noah's Ark Chilli becomes a weekend thing forever. If I don't, I'm a second-year with a chilli kitchen and no salary." },
        { choice: [
          { t: "\"Take the job. Build the chilli on weekends until it can pay you.\"", add: { 'noah.trust': 3 }, set: { noah_path: 'job' },
            then: [{ c: 'noah', e: 'smile', t: "The sensible answer. My mum would kiss you. ...Yeah. Probably. Let me sleep on it." }] },
          { t: "\"Turn it down. Bet on yourself. You'll never be this free again.\"", add: { 'noah.trust': 4, 'noah.friendship': 2 }, set: { noah_path: 'chilli' },
            then: [{ c: 'noah', e: 'surprised', t: "You — okay, that's terrifying. And exactly what I wanted someone to say." }, { if: "S.flags.noah_invest===500", then: [{ c: 'noah', e: 'laugh', t: "Says the investor with five percent. Very convenient advice." }] }] },
          { t: "\"Ask them for both: stock the chilli as your condition for joining.\"", req: { career: 28 }, add: { 'noah.trust': 5, career: 2 }, set: { noah_path: 'both' }, tag: "Negotiate",
            then: [{ c: 'noah', e: 'surprised', t: "You can — can I do that? Can people just ask for things?" }, { me: "That's literally what this degree is for.", e: 'smirk' }] }
        ] }
      ], else: [
        { c: 'noah', e: 'sad', t: "They said I was 'technically excellent but lacked passion for the brand'. I talked about supply chains for forty minutes. I didn't mention chilli once." },
        { c: 'noah', t: "So. Still the second-year with no job. Classic." },
        { choice: [
          { t: "\"Then the passion goes into the kitchen. Let's make Noah's Ark real.\"", add: { 'noah.trust': 4 }, set: { noah_path: 'chilli' },
            then: [{ c: 'noah', e: 'smile', t: "...Okay. Okay. If I'm going to be unemployed, I'll be unemployed with a hundred jars." }] },
          { t: "Buy him breakfast and let him be sad for a bit.", cost: { money: 8 }, add: { 'noah.friendship': 4 }, set: { noah_path: 'searching' } }
        ] }
      ] }
    ], else: [
      { if: "S.flags.chilli_ready", then: [
        { c: 'noah', e: 'laugh', t: "Two cafés took the first hundred jars. TWO. One of them asked for a logo. I don't have a logo. I have a napkin." },
        { if: "S.flags.noah_invest===500", then: [{ c: 'noah', t: "Investor update: you've made S$34. Please don't spend it all at once." }, { add: { money: 34 } }] },
        { set: { chilli_order: 'won' } }
      ], else: [
        { c: 'noah', e: 'smile', t: "Big day for you. Vote at ten, teams due at five. I'll be at the kitchen being emotionally supportive from a distance." }
      ] }
    ] },
    { if: "S.flags.marcus_fellowship==='pending'", then: [
      { sms: 'recruiter', t: "Marcus Wee: Friday. Decision on the fellowship? S$1,500/month. The next person on the list is very keen." },
      { choice: [
        { t: "Accept. The money changes your year.", add: { career: 3 }, set: { marcus_fellowship: 'fast' },
          then: [{ sms: 'me', t: "I'm in. Thank you." }, { sms: 'recruiter', t: "Marcus: Smart. Contract Monday. Welcome aboard." }, { if: "S.flags.menon_warned", then: [{ th: "Menon said be careful who you say it to. I just signed up to work for the person I said it about." }] }] },
        { t: "Decline. Something doesn't sit right.", add: { confidence: 2 }, set: { marcus_fellowship: 'declined' },
          then: [{ sms: 'me', t: "Thank you, but I'll pass for now." }, { sms: 'recruiter', t: "Marcus: Your call. People usually regret it. Good luck with Harbourline." }, { th: "Good luck with Harbourline. Why did that sound like a threat?" }] }
      ] }
    ] },
    { go: 'campaign' }
  ],

  vote: [
    { place: 'hall' },
    { n: "10 a.m. The orientation hall again. Ninety phones, one online poll: 'Industry Project — which team lead do you back for the Harbourline pitch slot?'" },
    { n: "The rule, as Menon explained it with visible distaste: the cohort votes. The winning lead gets first pick of the Harbourline brief and presents first. Both teams still compete. But first is an advantage, and everyone knows it." },
    { run: "var F=S.flags, s=0; if(F.pitch_win) s++; if(F.menon2==='star') s+=2; else if(F.menon2==='solid') s++; else if(F.menon2==='disaster') s--; if(F.karaoke) s++; if(F.covered_ktv) s++; if(F.sophia_knows_leak) s--; if(F.viral_duet) s++; if(F.said_footnote11) s++; s+=(F.vote_bonus||0); F.vote_score=s; F.vote_win = s>=3;" },
    { n: "The results go up on the screen." },
    { if: "S.flags.vote_win", then: [
      { n: "Fifty-two votes to thirty-eight. Your name, in Menon's least favourite font." },
      { n: "Half the room cheers. The other half looks at Sophia. She's very still. Then she claps — exactly three times, precisely, like a metronome." },
      { add: { confidence: 4, career: 3 } },
      { memory: { id: 'vote_win', t: "Fifty-two to thirty-eight", d: "The cohort backed you for the Harbourline slot." } }
    ], else: [
      { n: "Fifty-one votes to thirty-nine. Sophia." },
      { n: "She doesn't smile. She just nods once, as if this was in the notebook all along. Maybe it was." },
      { th: "Okay. Second. We still compete. Second just means we have to be better." },
      { add: { confidence: -2 } },
      { if: "S.flags.menon2==='disaster'", then: [{ th: "Monday cost me this. One bad cold call and the whole cohort decided." }] }
    ] },
    { if: "S.flags.ch2_kiss==='sophia' || S.flags.ch1_kiss==='sophia'", then: [
      { n: "Across the hall, Sophia catches your eye. For one second she's not your rival. Then she is again." }
    ] },
    { go: 'deadline' }
  ],

  deadline: [
    { fade: "Friday|Team sheets due 5:00 p.m." },
    { place: 'library' },
    { if: "S.flags.team_maya==='maybe'", then: [
      { n: "At 2 p.m., Maya finds you in the library and sits down across the table, very formally, like she's about to read a verdict." },
      { if: "S.rel.maya.trust >= 15 || S.flags.maya_status==='start' || S.flags.ch2_kiss==='maya'", then: [
        { c: 'maya', e: 'smile', t: "I've decided. I'm joining you. Not because I'm 'the friend'. Because this week you started actually seeing me." },
        { set: { team_maya: 'you' } }
      ], else: [
        { c: 'maya', e: 'sad', t: "I've decided. I'm going with Sophia. She asked me what I wanted to do. She gave me the presenting role in writing." },
        { c: 'maya', t: "It's not personal. It's... a little personal. We're still friends. We're definitely still friends. I'm going to cry in the bathroom now." },
        { set: { team_maya: 'sophia' } }, { add: { 'maya.friendship': -2 } }
      ] }
    ] },
    { if: "!S.flags.team_maya", then: [{ set: { team_maya: 'sophia' } }] },
    { if: "!S.flags.team_kenji", then: [{ set: { team_kenji: 'sophia' } }] },
    { if: "!S.flags.team_jun", then: [{ set: { team_jun: 'sophia' } }] },
    { if: "!S.flags.team_val || S.flags.team_val==='pending'", then: [{ set: { team_val: 'sophia' } }] },
    { run: "var F=S.flags; F.team_n = ['team_maya','team_kenji','team_jun','team_val','team_alex'].filter(function(k){return F[k]==='you';}).length;" },
    { n: "You open the submission form. Team lead: {name}. Members:" },
    { if: "S.flags.team_maya==='you'", then: [{ n: "Maya — presenter." }] },
    { if: "S.flags.team_alex==='you'", then: [{ n: "Alex — client strategy, food metaphors." }] },
    { if: "S.flags.team_kenji==='you'", then: [{ n: "Kenji — financial model, fanfare included." }] },
    { if: "S.flags.team_val==='you'", then: [{ n: "Valentina — storytelling and stagecraft, glitter included." }] },
    { if: "S.flags.team_jun==='you'", then: [{ n: "Jun Hao — project management, 5 a.m. starts." }] },
    { if: "S.flags.team_n < 3", then: [
      { th: "Teams need four people. I have {name} and not enough names. It's 4:15." },
      { choice: [
        { t: "Message Sophia: merge teams. One super-team.", req: { 'sophia.trust': 14 }, set: { team_merge: true }, tag: "Alliance",
          then: [
            { sms: 'me', t: "Merge? One team. Two leads. We stop fighting each other and beat everyone else." },
            { n: "Three minutes. Five. Eight." },
            { if: "S.flags.merge_floated || S.flags.notebook==='returned' || S.flags.ch1_kiss==='sophia' || S.flags.ch2_kiss==='sophia'", then: [
              { sms: 'sophia', t: "Menon will hate it. Harbourline will be confused. Everyone will talk." },
              { sms: 'sophia', t: "Yes." },
              { memory: { id: 'merge', t: "The merger", d: "Two rivals, one team. Menon will hate it." } }
            ], else: [
              { sms: 'sophia', t: "No. I don't merge with people who need rescuing. Find your own team." },
              { set: { team_merge: false } },
              { th: "Ouch. Okay. Plan B." }
            ] }
          ] },
        { t: "Ask the two first-years nobody picked: Lena and Omar.", add: { confidence: 2 }, set: { team_underdog: true },
          then: [
            { n: "Lena: ex-nurse from Manila, quiet, terrifyingly calm under pressure. Omar: ex-teacher from Cairo who explains things so clearly that people cry. Nobody asked them because nobody noticed them." },
            { c: 'maya', e: 'smile', t: "(text) Lena and Omar? Oh, those two are secretly brilliant. Underdog team. I love it. I'm scared for Sophia." },
            { memory: { id: 'underdogs', t: "Lena and Omar", d: "Nobody picked them. You did." } }
          ] },
        { t: "Submit what you have and hope the programme office allows it.", add: { confidence: -2 }, set: { team_short: true },
          then: [{ n: "An auto-reply: 'Teams under four will be assigned members at random on Monday.' Random. Great." }] }
      ] },
      { if: "S.flags.team_merge===false", then: [
        { choice: [
          { t: "Ask Lena and Omar.", set: { team_underdog: true }, add: { confidence: 2 },
            then: [{ n: "They say yes in one message each. Lena: 'Yes.' Omar: 'Yes, and thank you for asking. Nobody does.'" }] },
          { t: "Submit short and take the random assignment.", set: { team_short: true } }
        ] }
      ] }
    ] },
    { go: 'alex_deadline' }
  ],

  alex_deadline: [
    { if: "S.flags.team_alex==='you'", then: [{ set: { alex_team: 'you' } }, { go: 'team_meet' }] },
    { if: "S.flags.team_merge", then: [{ set: { alex_team: 'merged' } }, { go: 'team_meet' }] },
    { n: "4:52 p.m. Every team sheet is in except two: yours, and Sophia's. Both have an empty line where one name should be." },
    { n: "Alex hasn't signed with anyone." },
    { if: "S.flags.team_alex==='maybe'", then: [
      { choice: [
        { t: "Text him one last time. Say the true thing.", req: { 'alex.trust': 15 }, tag: "Trust",
          then: [
            { sms: 'me', t: "No pitch. No pressure. I want you on my team because I like who you are when you stop performing. That's it." },
            { n: "4:57. Typing. Stops. Typing." },
            { sms: 'alex', t: "...that's a cheat code and you know it." },
            { sms: 'alex', t: "signed. don't make me regret it." },
            { set: { team_alex: 'you', alex_team: 'you' } }, { add: { 'alex.trust': 4, 'alex.romance': 2 } }
          ] },
        { t: "Let him decide on his own.", set: { alex_team: 'sophia' },
          then: [{ n: "4:59. Sophia's sheet updates. One more name. You don't have to look to know which." }] }
      ] }
    ], else: [
      { n: "4:59. Sophia's sheet updates. One more name. You don't have to look." },
      { set: { alex_team: 'sophia' } }
    ] },
    { if: "!S.flags.alex_team", then: [{ set: { alex_team: 'sophia' } }] },
    { go: 'team_meet' }
  ],

  cliff: [
    { fade: "Friday night|Your room · 11:20 p.m." },
    { place: 'bedroom' },
    { n: "The week is over. You survived Menon. Or you didn't, quite. You built a team. Or most of one. Your bank balance has a story to tell." },
    { if: "S.flags.wk_tutor", then: [{ th: "Tutoring paid. Rent next month won't be a crisis. Probably." }] },
    { if: "S.flags.marcus_fellowship==='fast'", then: [{ th: "And from next month, S$1,500 from Marcus Wee. Every month. As long as I don't pull on any threads." }] },
    { if: "S.flags.insight_week==='yes'", then: [{ sms: 'recruiter', t: "Grace Lee: Congratulations. You have a place on Harbourline's insight week. Details Monday." }, { add: { career: 4 } }] },
    { if: "S.flags.strand_interest==='strong'", then: [{ sms: 'recruiter', t: "Daniel Ho: Enjoyed our chat. If Harbourline doesn't work out — or even if it does — my door's open." }] },
    { set: { ch2_end: true } },
    { run: "S.flags.ch2_end = S.flags.alex_team || 'none';" },
    { if: "S.flags.alex_team==='sophia'", then: [
      { n: "11:47 p.m. Your phone lights up. Alex." },
      { sms: 'alex', t: "Before you hear it from her: Sophia asked me first. I said yes." },
      { sms: 'alex', t: "And there's something else." },
      { if: "S.flags.ch1_kiss==='alex' || S.flags.ch2_kiss==='alex'", then: [{ sms: 'alex', t: "It's about us. And about her. I can't do this over text. Can we talk tonight? Please." }], else: [{ sms: 'alex', t: "It's not about the project. Can we talk tonight? I don't want you to think it's what it looks like." }] },
      { th: "What does it look like, Alex?" },
      { memory: { id: 'alex_text', t: "11:47 p.m.", d: "\"Sophia asked me first. And there's something else.\"" } }
    ] },
    { if: "S.flags.alex_team==='you'", then: [
      { n: "11:47 p.m. Your phone lights up. Sophia." },
      { sms: 'sophia', t: "Congratulations. You took the one person I needed." },
      { if: "S.flags.ch1_kiss==='sophia' || S.flags.ch2_kiss==='sophia'", then: [{ sms: 'sophia', t: "And I can't tell if I'm angry about the project or about him. That's never happened to me before. I don't like it." }], else: [{ sms: 'sophia', t: "You don't know what you've started." }] },
      { n: "Then, at 11:52, a calendar invitation. From: Marcus Wee. Title: 'Breakfast. Saturday. Just us.'" },
      { if: "S.flags.said_footnote11", then: [{ n: "No location. Just a note: 'Let's talk about footnote eleven before someone else does.'" }] },
      { memory: { id: 'sophia_text', t: "\"You don't know what you've started.\"", d: "Sophia lost Alex to your team. Then Marcus sent an invitation." } }
    ] },
    { if: "S.flags.alex_team==='merged'", then: [
      { n: "11:47 p.m. An email. Prof. R. Menon. SUBJECT: An unusual choice." },
      { n: "\"Two team leads have merged. In eleven years, this has never happened. I dislike it intensely. Harbourline has asked to meet your merged team on Monday.\"" },
      { n: "\"So has Pinnacle Pay. That is not a coincidence. Come to my office first. Close the door.\"" },
      { memory: { id: 'menon_door', t: "\"Close the door.\"", d: "Harbourline and Pinnacle Pay both want to meet the merged team." } }
    ] },
    { n: "Outside, the city glows. Somewhere down there, a kopitiam uncle is already making tomorrow's first kopi." },
    { end: true }
  ]
});
