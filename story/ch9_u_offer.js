/* Chapter 9 (stakes upgrade) — Part D: Monday's results, rejection and recovery, the Northlight renege dilemma, the family
   call (with the u7_spend payoff), relationship plans, the decision, negotiation, the package, leaving cleanly, the final
   payslip (guarded by c9_paid; future salary and signing bonuses are never credited), Noah, and the commitment carried
   into graduation (u9_commitment). Sets c9_offer, c9_salary, c9_negotiated, c9_family, c9_together, c9_paid, c9_complete,
   u9_overcommit, u9_case (already set), u9_commitment, u9_complete. */
(function () {
  var J = function (map) { return Object.keys(map).map(function (k) { return { if: "S.flags.u9_job==='" + k + "'", then: map[k] }; }); };
  var bump = function (ax, n) { return "var k=S.flags.u9_partner; if(k && S.rel[k]) S.rel[k]." + ax + "=Math.min(100,S.rel[k]." + ax + "+" + n + ");"; };

  STORY.scenes(9, {
    /* ---------- Monday: the result ---------- */
    u9_results: [
      { fade: "Monday|Results day" },
      { place: 'room' },
      { n: "Monday, 8:40 a.m. Twenty minutes until the email. Your body has decided to do something with them whether you approve or not." },
      { choice: [
        { t: "Make breakfast properly, for once. Eggs, toast, the works.", add: { energy: 3 },
          then: [{ n: "Noah wanders in, sees eggs, and sits down without a word. You make more. Neither of you mentions the time." }] },
        { t: "Reread your deck one last time, as if that could change anything.", add: { confidence: -1, grades: 1 },
          then: [{ th: "Slide nine has a typo. It has had a typo since Wednesday. Nobody noticed. I will notice forever." }] },
        { t: "Go for a run round the block and leave the phone on the bed.", add: { energy: 1, confidence: 2 },
          then: [{ n: "Eleven minutes, one near-miss with a cyclist, one auntie who shouts encouragement. You come back sweaty, oddly calm, and two minutes late for your own result." }] }
      ], q: "Twenty minutes" },
      { run: "var F=S.flags, j=F.u9_job; var fin=(F.u9_stand||0)+(F.u9_cs||0)+(F.u9_dry?1:-1)+(F.u9_split?-2:0)+(F.u9_held===false?-1:0); var bar=11+(F.u9_twist==='shared'?1:0); F.u9_final=fin; F.u9_bar=bar; F.u9_win=fin>=bar; F.u9_close=!F.u9_win && fin>=bar-3; F.u9_paused=(j==='pp' && !!F.c9_review); if(F.u9_paused) F.u9_win=false; F.c9_good=!!F.u9_win; F.u9_cond=!!(F.u9_win && F.u9_doubt && !(F.u9_dry && F.u9_twist==='flagged')); F.u9_ret_sal=({sp:120000,ib:150000,ai:96000,tech:132000,hl:144000,pp:168000})[j]||0; if(F.u9_cond) F.u9_ret_sal=Math.round(F.u9_ret_sal*0.9); F.u9_ret_bonus=(F.u9_win && F.u7_manager==='trust') ? 10000 : 0; F.u9_o_ret=!!(F.u9_corp && F.u9_win); F.u9_o_kh=!!(j==='none' && F.u9_win); F.u9_o_study=!!((j==='research' && F.u9_win) || S.stats.grades>=60 || F.c5_midterm==='top' || F.c4_project_result==='excellent'); F.u9_startup_strong=!!((j==='hawkr' || j==='noah') && F.u9_win);" },
      { n: "Monday, 9:02 a.m. You've been awake since six, holding your phone like it might bite. It buzzes. It bites." },
      { if: "S.flags.u9_paused", then: [
        { sms: 'recruiter', t: "Pinnacle Pay Talent: Due to an ongoing independent review, all graduate hiring decisions are paused, including the Graduate Associate role. Thank you for your contribution this summer." },
        { th: "Paused. Not because of anything I did badly. Because people are finally looking properly. That's the right outcome and it still feels like falling down a staircase." },
        { sms: 'celeste', t: "Paused for me too. Neither of us won. Weirdly I'm okay? Mostly I'm glad someone's checking. Lunch still on. Split it." }
      ] },
      { if: "S.flags.u9_win", then: [
        ...J({
          sp: [{ sms: 'daniel', t: "Daniel Ho: It's you. Meera said, and I quote, 'obviously'. Full-time Associate. Call me before you tell anyone, I want to hear you scream." }],
          ib: [{ sms: 'victor', t: "Victor Lim: The seat is yours. You were accurate under pressure. That is the entire job. Formal offer this afternoon." }],
          ai: [{ sms: 'ines', t: "Inès: IT'S YOU. I screamed. Footnote Eleven made a noise too but that might have been the milk frother. Head of Strategy & Pricing, title negotiable, chaos guaranteed." }],
          tech: [{ sms: 'hana', t: "Hana Park: Return offer, Associate Product Manager. Leadership asked who wrote the stop rule. I told them. Congratulations." }],
          hl: [{ sms: 'arjun', t: "Arjun Rao: The committee changed its conditions because of your memo. Then it asked for you by name. Associate role, formal letter to follow." }],
          pp: [{ sms: 'recruiter', t: "Pinnacle Pay Talent: Congratulations! Marcus would like you to join as Graduate Associate. Please confirm within 72 hours." }, { th: "The biggest number on my phone, from the company with the question mark over it. And I won it by refusing to drop the slide they wanted gone." }],
          research: [{ sms: 'menon', t: "Menon: The research associate post is yours, and I will support a PhD application. Ms. Wong was excellent. You were more interesting. Do not let it go to your head. It has gone to mine slightly." }],
          noah: [{ sms: 'rosie', t: "ROSIE: GREENLEAF CHOOSE US!!! On YOUR payment terms! Twelve shops first, not forty! Lim Brothers very angry! I am making celebration sambal. Extra spicy. For enemies." }],
          hawkr: [{ sms: 'bee', t: "Bee: TIDEWATER PICKED US. Adaeze's email: 'Finally, a deck that knows the difference between GMV and revenue.' Condition: you're full-time from graduation. I'm framing it. I'm framing everything." }],
          none: [{ sms: 'wendy', t: "Wendy: KAMPUNG HEALTH WANTS YOU. Graduate Strategy Associate, S$110,000. Mrs. Tan called them herself, apparently. I'm laminating EVERYTHING." }]
        }),
        { if: "S.flags.u9_cond", then: [
          { n: "The formal letter arrives at noon. You read it twice. Then a third time, slowly, because one paragraph is different from the one Celeste's friend got last year." },
          { n: "'This offer is made subject to a six-month performance review. The starting base reflects the review period.' Ten per cent lower than the standard package." },
          { th: "June. My manager hasn't forgotten June. I won the slot and I'm still on probation in their head." }
        ] },
        { if: "S.flags.u9_ret_bonus>0", then: [{ th: "And a S$10,000 signing bonus that nobody else in the class got. My manager went to bat for me. After June, after everything. Paid with the first salary, a year from now. Still: someone went to bat." }] }
      ] },
      { if: "!S.flags.u9_win && !S.flags.u9_paused", then: [
        ...J({
          sp: [{ sms: 'daniel', t: "Daniel Ho: It's Celeste. I'm sorry. It was close, and I mean close, not polite-close. Call me when you're ready. I have notes and they're good ones." }],
          ib: [{ sms: 'victor', t: "Victor Lim: The seat goes to Ms. Wong. You were not wrong. She was more right, faster. Ask me for detail; I'll give it." }],
          ai: [{ sms: 'ines', t: "Inès: It's Celeste. I'm devastated and I'm allowed to say that. Your pricing logic is going in the board deck anyway, with your name on it. Call me." }],
          tech: [{ sms: 'hana', t: "Hana Park: The APM slot goes to Celeste. Your stop rule stays in the launch doc. That's not a consolation prize. It's a record." }],
          hl: [{ sms: 'arjun', t: "Arjun Rao: The committee chose Ms. Wong. Your memo was thorough. Hers was decisive. Happy to explain the difference." }],
          pp: [{ sms: 'recruiter', t: "Pinnacle Pay Talent: Thank you for your participation. We have offered the Graduate Associate role to another candidate." }],
          research: [{ sms: 'menon', t: "Menon: The post goes to Ms. Wong. It was not an easy decision, and I do not enjoy difficult decisions as much as people assume." }],
          noah: [{ sms: 'rosie', t: "Rosie: Lim Brothers get the shelf. Noah is sad. I am... a little relieved? Forty shops is a lot of chilli. We talk tonight." }],
          hawkr: [{ sms: 'bee', t: "Bee: Tidewater picked Tapau. Adaeze said our numbers were 'honest but not yet compelling'. Six weeks of runway. I'm going to sit in a cupboard for a minute." }],
          none: [{ sms: 'wendy', t: "Wendy: Kampung Health chose Celeste. They called me to say it was very close. I don't laminate close. But I remember it." }]
        }),
        { th: "No. The word sits in my chest like a swallowed ice cube. A no from one place is information, not a verdict. I'll believe that in about a week." },
        { if: "S.flags.u9_twist==='shared'", then: [{ sms: 'celeste', t: "I got it. I don't feel great about how much of your finding was in my deck. I credited you on the slide and I told them again today. Lunch is on me. Forever, probably." }] }
      ] },
      { if: "S.flags.u9_win", then: [
        { choice: [
          { t: "Call your manager: thank them, and ask what they'll need from you in year one.", add: { career: 2 }, set: { u9_react: 'call' },
            then: [{ n: "Ten minutes, mostly them talking. They tell you the one thing that tipped it. It's not the analysis. It's what you did when the room pushed back. You write that down too." }] },
          { t: "Tell the people you love before anyone official.", add: { confidence: 1, 'noah.friendship': 2 }, set: { u9_react: 'people' },
            then: [{ c: 'noah', e: 'laugh', t: "(from the kitchen, at a volume that wakes Rosie) I KNEW IT. I KNEW IT. I'M MAKING CELEBRATION TOAST. IT WILL BE BURNT. THAT'S THE CELEBRATION." }] },
          { t: "Ask for everything in writing, and a week to decide properly.", add: { grades: 1 }, set: { u9_react: 'written' },
            then: [{ n: "It feels oddly ungrateful to ask. It isn't. They say yes immediately, and you get a PDF and a deadline: next Monday." }] }
        ], q: "You won" }
      ], else: [
        { choice: [
          { t: "Ask for a proper call: specific feedback, and whether there's any other path.", set: { u9_react: 'feedback' }, add: { career: 1 }, go: 'u9_followup' },
          { t: "Congratulate Celeste first. Properly, publicly.", set: { u9_react: 'gracious' }, add: { confidence: 2, career: 1 },
            then: [
              { me: "(message) Congratulations. You earned it. I'm going to need a rematch at some point in our careers, and I'm going to win it.", e: 'smile' },
              { sms: 'celeste', t: "That is the classiest message I've ever received and I hate that it came from you. Rematch accepted. Lifetime series." },
              { go: 'u9_followup' }
            ] },
          { t: "Close the laptop. Walk to the river and back without your phone.", set: { u9_react: 'walk' }, add: { energy: 4 },
            then: [{ n: "Bugis to the river and back. Fifty minutes. Somewhere around Fort Canning the ice cube melts a little. You come home hungry, which Noah takes as proof of survival." }, { go: 'u9_followup' }] }
        ], q: "The no" }
      ] },
      { go: 'u9_after_results' }
    ],

    /* ---------- Recovering from the no ---------- */
    u9_followup: [
      { place: 'room' },
      { n: "Monday afternoon. The no is real. So is the rest of your life, which, inconveniently, still needs planning." },
      { if: "S.flags.u9_close", then: [{ th: "Close, they said. Close means there's a gap. A gap is something you can close." }] },
      { choice: [
        { t: "Write a short follow-up that fixes the exact weakness they named, and ask about a contract-to-permanent path.", if: "S.flags.u9_close && S.flags.u9_job!=='pp'",
          then: [{ check: { stat: ['grades', 'career'], dc: 44, label: 'Follow-up',
            pass: [
              { n: "Two pages, no excuses: their critique, your fix, the revised number. You send it at 6 p.m. At 9:40 p.m., a reply you read standing up." },
              ...J({
                sp: [{ sms: 'daniel', t: "Daniel Ho: Meera read it twice. She's creating a six-month contract-to-permanent associate role. Ninety per cent of standard pay, full review in March. This almost never happens." }],
                ib: [{ sms: 'victor', t: "Victor Lim: That's the analysis I wanted on Thursday. Six-month contract, permanent seat on review. Don't make me regret it." }],
                ai: [{ sms: 'ines', t: "Inès: I fought the board and I WON. Six-month contract, then permanent if we're both happy. Ninety per cent pay. One hundred per cent chaos." }],
                tech: [{ sms: 'hana', t: "Hana Park: We can offer a six-month contract APM role, converting on review. It's real. It's not a consolation." }],
                hl: [{ sms: 'arjun', t: "Arjun Rao: The committee will take a six-month contract associate with a permanent review. Your follow-up made the case." }],
                research: [{ sms: 'menon', t: "Menon: A half-time research post, and my support for your PhD application. Your follow-up corrected a flaw I had not noticed. I noticed that." }],
                noah: [{ sms: 'rosie', t: "Rosie: GreenLeaf buyer read your letter! Five-shop trial, our terms! Not forty. Five. Five is good number. Five I can cook." }],
                hawkr: [{ sms: 'bee', t: "Bee: Adaeze read your follow-up and will re-review us in January if you're full-time. Not a yes. A door. I'm standing in it." }],
                none: [{ sms: 'wendy', t: "Wendy: Kampung Health is offering a six-month contract role, permanent on review! Mrs. Tan called again. That woman is a force of nature." }]
              }),
              { set: { u9_recovered: true } },
              { run: "var F=S.flags; if(F.u9_corp){ F.u9_o_ret=true; F.u9_ret_terms='contract'; F.u9_ret_sal=Math.round((({sp:120000,ib:150000,ai:96000,tech:132000,hl:144000,pp:168000})[F.u9_job]||0)*0.9); } if(F.u9_job==='none'){ F.u9_o_kh=true; F.u9_kh_contract=true; } if(F.u9_job==='research') F.u9_o_study=true; if(F.u9_job==='noah'||F.u9_job==='hawkr') F.u9_startup_door=true;" },
              { memory: { id: 'u9_comeback', t: "Two pages, no excuses", d: "You lost the slot, fixed the gap, and earned a second door." } }
            ],
            fail: [
              { n: "You send it. The reply is kind and final: 'Thank you, this is thoughtful. Our decision stands, and we'll keep you in mind.' You did the right thing. It just didn't work this time." },
              { set: { u9_recovered: false } }
            ] } }] },
        { t: "Ask for a referral to another team or firm that might need exactly your skills.", if: "S.flags.u6_cup_referral || S.flags.u5_founder_intro || S.flags.c5_priya==='ally' || S.stats.career>=45", set: { u9_o_alt: true },
          run: "var F=S.flags; F.u9_alt=(['sp','ai','hawkr','noah'].indexOf(F.u9_job)>=0) ? 'tech' : 'sp'; F.u9_alt_sal=(F.u9_alt==='tech') ? 132000 : 120000;",
          then: [
            { n: "Three messages, carefully worded, to people who've seen your work. By Wednesday, one of them has turned into a call." },
            { if: "S.flags.u9_alt==='tech'", then: [{ sms: 'hana', t: "Hana Park: I heard about the final round. Your name came up from two people. We have an APM opening on payments after graduation. S$132,000. Interested?" }],
              else: [{ sms: 'daniel', t: "Daniel Ho: Meera heard about your summer from someone who doesn't hand out compliments. Associate role after graduation, S$120,000, if you're open to consulting." }] },
            { th: "A no from one door, a knock on another. This city really is a village with a skyline." }
          ] },
        { t: "Call Wendy and build a real search plan. Twenty targets, not two hundred.", set: { u9_wendy_plan: true }, add: { career: 1, confidence: 1 },
          then: [{ c: 'wendy', t: "Right. Most of your class will still be searching in January. You're not behind. You're on a different timetable. Twenty targets. Three coffee chats a week. Go." }] }
      ], q: "What next" },
      { go: 'u9_after_results' }
    ],

    /* ---------- The Northlight dilemma ---------- */
    u9_after_results: [
      { if: "S.flags.u9_nl==='signed' && S.flags.u9_o_ret", go: 'u9_renege' },
      { if: "S.flags.u9_nl==='signed' && !S.flags.u9_o_ret", then: [
        { th: "And Northlight. Signed on Friday, because of a deadline. On Friday it felt like cowardice. Today it feels like the smartest thing I've done all year." }
      ] },
      { if: "S.flags.u9_nl==='extended'", then: [{ th: "Northlight's offer is still alive until Tuesday noon. Whatever I choose, I choose it with two real options. That's a luxury most of my class doesn't have." }] },
      { go: 'u9_family' }
    ],

    u9_renege: [
      { place: 'room' },
      { n: "You won. And on Friday you signed with Northlight. Both of those things are now true, in writing, on your phone." },
      { th: "There's no version of this where nobody is disappointed. There's only the version where I'm honest fast." },
      { choice: [
        { t: "Honour Northlight. You signed. Your word means something.", set: { u9_o_ret: false, u9_overcommit: true, u9_kept_nl: true }, add: { confidence: 1 },
          then: [
            { n: "You call your manager to decline the slot. The silence on the line is long enough to hear the office air-conditioning." },
            { n: "\"I'm disappointed,\" they say. \"And I respect it. Most people would've reneged on Northlight and never told us.\" Celeste gets the call an hour later. She texts you a single question mark, then a single heart." }
          ] },
        { t: "Withdraw from Northlight, honestly and immediately, and take the return offer.", set: { u9_reneged: true, u9_overcommit: true, u9_nl: 'reneged' }, add: { career: -2 },
          then: [
            { me: "(email) I owe you a direct apology. I signed on Friday under a deadline, before a result I was waiting for. I've now accepted another offer. I should have asked for more time instead of signing. I'm sorry for the trouble this causes.", e: 'neutral' },
            { sms: 'recruiter', t: "Northlight Advisory: Noted. We appreciate the honesty, if not the outcome. Our community is small. Best of luck." },
            { th: "'Our community is small.' Five words, perfectly polite, that I'll hear in my head every time I walk past Marina One." }
          ] },
        { t: "Ask for a day, and tell your manager the whole truth about the Northlight signature.", go: 'u9_renege_truth' }
      ], q: "Two signatures" },
      { go: 'u9_family' }
    ],

    u9_renege_truth: [
      { n: "You call your manager and tell them everything: the exploding deadline, the signature, the panic." },
      { if: "S.flags.u7_manager==='trust'", then: [
        { n: "\"Thank you for telling me. That was a pressure tactic, and you're not the first. Withdraw from them cleanly, today, and come to us. I'd rather have someone who tells me the awkward thing.\"" },
        { set: { u9_reneged: true, u9_overcommit: true, u9_nl: 'reneged', u9_renege_clean: true } },
        { me: "(email to Northlight) I owe you a direct apology. I signed under a deadline before a result I was waiting for, and I've accepted another offer. I'm sorry.", e: 'neutral' },
        { sms: 'recruiter', t: "Northlight Advisory: Understood. Thank you for being direct. It happens more than people admit." }
      ] },
      { if: "S.flags.u7_manager==='doubt'", then: [
        { n: "A long pause. \"I appreciate the honesty. I'm also hearing that you weren't sure about us. After June, I need people who are sure. I think you should honour Northlight.\"" },
        { set: { u9_o_ret: false, u9_overcommit: true, u9_kept_nl: true } },
        { th: "Honesty cost me the slot. Lying might have cost me more, later. I'll never know. That's the part that stings." }
      ] },
      { if: "S.flags.u7_manager!=='trust' && S.flags.u7_manager!=='doubt'", then: [
        { check: { stat: ['confidence', 'career'], dc: 48, label: 'Honesty under pressure',
          pass: [{ n: "\"Okay. That's a mess, but it's an honest mess. Withdraw from them cleanly and the offer stands.\"" }, { set: { u9_reneged: true, u9_overcommit: true, u9_nl: 'reneged', u9_renege_clean: true } }, { sms: 'recruiter', t: "Northlight Advisory: Understood. Thank you for being direct." }],
          fail: [{ n: "\"I need to think about whether this is someone who's committed to us.\" By evening: 'On reflection, we think Northlight is the right fit for you.' Polite. Final." }, { set: { u9_o_ret: false, u9_overcommit: true, u9_kept_nl: true } }] } }
      ] },
      { go: 'u9_family' }
    ],

    /* ---------- Monday night: the family call ---------- */
    u9_family: [
      { fade: "Monday|8:00 p.m. · Video call" },
      { place: 'bedroom' },
      { n: "Mum's face fills the screen, too close, as usual. Behind her, Papa on the sofa pretending to watch cricket and listening to every word." },
      { if: "S.flags.c5_family==='pressure'", then: [{ c: 'mum', t: "Beta! So? Result? Mrs. Kapoor's son got his in June. June! I'm not saying anything. I'm just saying." }] },
      { if: "S.flags.c5_family==='honest'", then: [{ c: 'mum', t: "Since you told me the truth in October, I promised myself fewer questions. So. One question. How are you, really?" }] },
      { if: "S.flags.c5_family!=='pressure' && S.flags.c5_family!=='honest'", then: [{ c: 'mum', t: "There you are! Eat something while we talk. I can see you're not eating. I can always see." }] },
      { choice: [
        { t: "Tell her the whole truth: the result, the offers, the parts that scare you.", add: { confidence: 1 }, set: { u9_fam_honest: true },
          then: [{ c: 'mum', t: "Okay. Okay. That's a lot. Thank you for telling me the real version, not the brochure." }] },
        { t: "Only the good parts. She worries enough.", add: { energy: 1 },
          then: [{ c: 'mum', t: "Very good. Very good. You sound tired, though. I can hear tired through a phone. It's a mother skill." }] },
        { t: "Ask about her and Papa first.", add: { energy: 2 }, set: { u9_fam_asked: true },
          then: [{ c: 'mum', t: "Papa's knee operation is in November. Routine. He's being a baby. He's googled every complication and read them aloud at dinner." }] }
      ], q: "How you start" },
      { if: "!S.flags.u9_fam_asked", then: [{ c: 'mum', t: "Also, Papa's knee operation is in November. Routine. Don't panic. He's panicking enough for the whole family." }] },
      { if: "S.flags.u7_spend==='home'", then: [
        { c: 'mum', t: "And beta. The money you sent in June. Papa used it for the pre-surgery scan we kept postponing. The doctor said it caught things early enough for the simple operation, not the complicated one." },
        { n: "Behind her, Papa stops pretending to watch cricket. He leans into the frame, clears his throat twice, says \"Thank you\" very formally, and leaves again." },
        { th: "I sent that money thinking it was small. It wasn't small." },
        { memory: { id: 'u9_scan', t: "The simple operation", d: "June's money paid for a scan that came just in time. Papa said thank you, very formally." } }
      ] },
      { if: "S.flags.u7_spend==='invest' && !S.flags.u9_invest_paid", then: [
        { run: "var F=S.flags; var a=Math.max(0,F.u7_spend_amt||300); var good=!!(F.u9_win || F.u9_backed==='noah' || F.u9_backed==='alex' || F.chilli_prize || F.hawkr_prize); var back=good ? Math.round(a*1.35) : Math.round(a*0.6); F.u9_invest_paid=true; F.u9_invest_back=back; F.u9_invest_good=good; if(back>0){ if(window.NB && window.NB.effects) window.NB.effects({money: back}); else S.stats.money += back; }" },
        { if: "S.flags.u9_invest_good", then: [{ n: "Mid-call, your banking app pings: the side investment you made in June has paid out. More than you put in. You show Mum the screen. She screenshots your screen with her phone, which is not how screenshots work." }],
          else: [{ n: "Mid-call, your banking app pings: the side investment you made in June has been wound down. You get back a little over half. Mum sees your face and says, kindly, \"That's tuition. Everybody pays tuition.\"" }] }
      ] },
      { if: "S.flags.u9_partner", then: [
        { c: 'mum', t: "And this person you mention without mentioning. When do we meet them? On video, at least. I'll dress nicely." },
        { choice: [
          { t: "Tell her about them properly, and promise a video call.", add: { confidence: 1 }, set: { u9_fam_partner: 'open' }, run: bump('trust', 2),
            then: [{ c: 'mum', t: "Finally! I'll tell your father. He'll pretend he's not interested. He's already interested." }] },
          { t: "\"Soon, Mum. When it's the right time.\"", set: { u9_fam_partner: 'later' },
            then: [{ c: 'mum', t: "Hm. The right time. Your father said that for two years before he introduced me to his mother." }] }
        ], q: "The question" }
      ] },
      { c: 'mum', t: "Your cousin's company in Pune is hiring. Good salary. Near home. Papa says I shouldn't mention it. I'm mentioning it." },
      { choice: [
        { t: "\"My life is here, for now. I'll come home for Papa's surgery, and I'll keep coming home.\"", set: { u9_fam_choice: 'here' }, add: { confidence: 1 } },
        { t: "\"Honestly, I've been thinking about coming home after graduation.\"", set: { u9_fam_choice: 'home' }, add: { energy: 2 } },
        { t: "\"Mum, please. Let me plan my own life.\"", set: { u9_fam_choice: 'boundary' }, add: { confidence: 2 } }
      ], q: "Home" },
      { run: "var F=S.flags; if(F.u9_fam_choice==='home') F.c9_family='home_pull'; else if(F.u9_fam_choice==='boundary') F.c9_family = (F.c5_family==='honest' && F.u9_fam_honest) ? 'blessing' : 'tension'; else F.c9_family = (F.c5_family==='pressure' && !F.u9_fam_honest && F.u7_spend!=='home') ? 'tension' : 'blessing';" },
      { if: "S.flags.c9_family==='blessing'", then: [{ c: 'mum', t: "Then do it properly, beta. Wherever you are. We're proud of you. Papa, say it. ...He's nodding. That's him saying it." }] },
      { if: "S.flags.c9_family==='home_pull'", then: [{ c: 'mum', t: "Really? You mean it? Don't say it if you don't mean it. I'm cleaning your room tonight. I'm cleaning it right now. Hold on." }, { th: "I said it out loud. Now I have to find out whether I meant it." }] },
      { if: "S.flags.c9_family==='tension'", then: [{ c: 'mum', t: "Fine. Fine. I'm only your mother. I only want what's good for you." }, { n: "The call ends a little too fast. You sit in the dark for a while afterwards, holding the phone." }] },
      { choice: [
        { t: "Send S$500 home towards Papa's surgery.", cost: { money: 500 }, set: { c9_sent_home: true }, add: { confidence: 1 }, tag: "S$500",
          then: [{ sms: 'mum', t: "Beta, you didn't have to. Papa says thank you and also that you should have bought yourself shoes. We love you." }] },
        { t: "Book a flight home for the surgery in November.", cost: { money: 420 }, set: { c9_flight_home: true }, tag: "S$420",
          then: [{ sms: 'mum', t: "You're coming!! I'm making a list of what you'll eat. It's a long list. It has sub-lists." }] },
        { t: "Text her later: 'Love you. Sorry I was short.'", if: "S.flags.c9_family==='tension'", add: { confidence: 1 }, set: { c9_fam_repair: true },
          then: [{ sms: 'mum', t: "Love you too. I was also short. We are a short family. Eat something." }] },
        { t: "Leave it there for tonight.", add: { energy: 2 } }
      ], q: "After the call" },
      { memory: { id: 'u9_mum_call', t: "Monday, eight o'clock", d: "Mum, too close to the camera. Papa pretending to watch cricket." } },
      { go: 'u9_heart' }
    ],

    /* ---------- Tuesday: the heart ---------- */
    u9_heart: [
      { if: "S.flags.u9_partner", go: 'u9_heart_partner' },
      { if: "S.flags.u9_crush", go: 'u9_heart_crush' },
      { go: 'u9_heart_single' }
    ],

    u9_heart_partner: [
      { fade: "Tuesday|Gardens by the Bay · 8:30 p.m." },
      { place: 'gardens' },
      { run: "var F=S.flags, k=F.u9_partner, r=S.rel[k]||{trust:0}; var backed=(F.u8_support==='friend' && F.c8_truth===k); if(k==='maya') F.u9_p_stays=!!(F.maya_wedding_help || F.c8_truth==='maya' || r.trust>=45 || backed); if(k==='alex') F.u9_p_stays=!!(F.hawkr_prize || (F.u9_job==='hawkr' && F.u9_win) || F.u9_backed==='alex' || backed); if(k==='sophia') F.u9_p_stays=!!(F.c8_truth==='sophia' || F.sophia_hospital || backed);" },
      { n: "The Supertrees light up on schedule, purple and gold, and a hundred tourists say 'wow' at the same moment. You find the bench at the edge of the grove that gets the breeze." },
      { if: "S.flags.c7_promise==='broken' || S.flags.u7_evening==='missed'", then: [
        { if: "S.flags.u8_repair==='done'", then: [{ th: "June still sits between us a little, even after we talked it through in July. Less every week. Repair is a verb, not a moment." }],
          else: [
            { if: "S.flags.u9_partner==='maya'", then: [{ c: 'maya', e: 'sad', t: "Before anything else: in June, when you missed the thing you promised. I said it was fine. It wasn't fine. I want us to be people who say that." }] },
            { if: "S.flags.u9_partner==='alex'", then: [{ c: 'alex', e: 'neutral', t: "Quick honest thing first. In June, when you cancelled on me, I made a joke. It wasn't a joke. I'm trying this new thing where I say stuff." }] },
            { if: "S.flags.u9_partner==='sophia'", then: [{ c: 'sophia', e: 'neutral', t: "I need to say this first, or I'll think about it all night. In June you broke a promise. I understood why. I still minded." }] },
            { choice: [
              { t: "\"You're right. I'm sorry. Here's what I'll do differently.\"", run: bump('trust', 4), set: { u9_repaired: true } },
              { t: "Explain why work had to come first that week.", add: { career: 1 },
                then: [{ n: "They listen. They understand. Understanding isn't quite the same as feeling better." }] }
            ], q: "First, June" }
          ] }
      ] },
      { if: "S.flags.u9_wed_night==='met'", then: [{ th: "Last Wednesday's twenty minutes. Exactly twenty. I think it mattered more than I knew." }] },
      { if: "S.flags.u9_partner==='maya'", then: [
        { c: 'maya', e: 'neutral', t: "So. My news. A wedding company in Mumbai offered me a senior planner job after graduation. Real money. My parents would throw a party, and my parents' parties have elephants." },
        { if: "S.flags.u9_p_stays", then: [{ c: 'maya', e: 'smile', t: "And I'm turning it down. Valentina and I are starting our own small events company here. Weddings for people who don't want the big fat version. I decided before I told you, because it had to be mine." }],
          else: [{ c: 'maya', e: 'sad', t: "And I'm taking it. For a year, at least. I need to know I can do this properly, close to home, before I build my own. I decided before I told you, because it had to be mine." }] }
      ] },
      { if: "S.flags.u9_partner==='alex'", then: [
        { c: 'alex', e: 'neutral', t: "Okay. No bit. A start-up in Jakarta offered me head of product. Actual salary. Health insurance. A chair that isn't a beanbag." },
        { if: "S.flags.u9_p_stays", then: [{ c: 'alex', e: 'smile', t: "I said no. Hawkr has a real shot now, and I'd never forgive myself if I left the week before it worked. Or failed. Either way, I want to be there." }],
          else: [{ c: 'alex', e: 'sad', t: "I said yes. Hawkr's out of road. I need a year of a real salary to stop counting in weeks. I decided before telling you, so you wouldn't have to carry it." }] }
      ] },
      { if: "S.flags.u9_partner==='sophia'", then: [
        { c: 'sophia', e: 'neutral', t: "Harbourline offered me a twelve-month rotation in Hong Kong. The fast track. Everything my notebook said I wanted at nineteen." },
        { if: "S.flags.u9_p_stays", then: [{ c: 'sophia', e: 'shy', t: "I'm turning it down. Singapore role instead. Ba's back isn't getting better, and I don't want to manage my family from an airport. I decided myself. That matters to me." }],
          else: [{ c: 'sophia', e: 'sad', t: "I'm taking it. Ma told me to. Ba told me to. For once, I'm listening. I decided myself. That matters to me." }] }
      ] },
      { if: "S.flags.u9_p_stays", then: [
        { choice: [
          { t: "\"Then let's build something here. Together, and both of us still ourselves.\"", set: { c9_together: 'sg' }, run: bump('romance', 3) + bump('trust', 2),
            then: [{ n: "They take your hand. Nobody says 'forever'. Somebody says 'next year', and that feels bigger." }] },
          { t: "\"I'm not sure I'm staying in Singapore myself. Can we try, wherever I land?\"", set: { c9_together: 'distance' }, run: bump('trust', 3),
            then: [{ n: "A long pause. \"Yes. If we're honest the whole way. That's the deal.\"" }] },
          { t: "\"I think we want different lives. I'd rather say that now, kindly.\"", set: { c9_together: 'apart', relationship: 'friends' },
            then: [{ n: "It hurts, and it's clean. They nod slowly. \"I think I knew. Thank you for not making me guess.\" You sit together until the lights go off anyway." }] }
        ], q: "Next year" }
      ], else: [
        { choice: [
          { t: "\"Go. We'll do long-distance properly: calls, visits, honesty.\"", set: { c9_together: 'distance' }, run: bump('trust', 4) + bump('romance', 2),
            then: [{ n: "They laugh with relief and a little terror. \"A shared calendar. Weekly. Non-negotiable.\"" }] },
          { t: "\"Go. And I think we should let each other go, kindly.\"", set: { c9_together: 'apart', relationship: 'friends' },
            then: [{ n: "Their eyes fill. So do yours. \"Okay. Kindly. I can do kindly.\" It's the saddest good decision you've ever made." }] },
          { t: "\"I wish you'd stay.\"", add: { confidence: 1 },
            then: [
              { n: "They hold your hand tighter. \"I know. I'm still going. Not because of you. For me.\"" },
              { choice: [
                { t: "\"Then let's try long-distance.\"", set: { c9_together: 'distance' }, run: bump('trust', 2) },
                { t: "\"Then I think this is goodbye, for us. Not for the friendship.\"", set: { c9_together: 'apart', relationship: 'friends' } }
              ], q: "Their decision, your answer" }
            ] }
        ], q: "Next year" }
      ] },
      { if: "S.flags.c9_together==='sg' || S.flags.c9_together==='distance'", then: [
        { n: "Later, at the door of your block, they pause. \"Do you want me to stay tonight? No pressure. Either answer is a good one.\"" },
        { choice: [
          { t: "\"Stay.\"", set: { u9_stayed: true },
            then: [{ fade: "Later|" }, { place: 'bedroom' }, { n: "Morning arrives through the blinds the way it always does here: a bus sighing, a kopitiam waking up, someone you love stealing the blanket." }, { c: 'noah', t: "(from the kitchen) MAKING EGGS FOR THREE AGAIN. STILL NOT ASKING QUESTIONS." }] },
          { t: "\"Not tonight. But thank you for asking.\" A long goodnight kiss.",
            then: [{ n: "They smile all the way to the lift and wave through the closing doors like an idiot. You wave back, also like an idiot." }] }
        ], q: "Goodnight" }
      ] },
      { memory: { id: 'u9_supertrees', t: "Under the Supertrees", d: "Two people with their own plans, deciding what to build together." } },
      { go: 'u9_decide' }
    ],

    u9_heart_crush: [
      { fade: "Tuesday|Marina Bay · 9:10 p.m." },
      { place: 'bay' },
      { if: "S.flags.u9_crush==='maya'", then: [{ c: 'maya', e: 'smile', t: "Walk with me? I need to complain about Monday, and you're the best person to complain to. Also about Saturday. Mostly about Saturday." }] },
      { if: "S.flags.u9_crush==='alex'", then: [{ c: 'alex', e: 'smile', t: "I owe you a walk. I keep saying 'we should walk sometime' like an uncle. Let's actually walk." }] },
      { if: "S.flags.u9_crush==='sophia'", then: [{ c: 'sophia', e: 'neutral', t: "I scheduled thirty minutes for a walk. With you. I'm aware of how that sounds. I'm doing it anyway." }] },
      { n: "You walk the whole promenade. The conversation is easy, then suddenly not easy, in the good way." },
      { if: "S.flags.u9_flirt_mutual", then: [{ th: "Saturday's dance is sitting between us like a third person who won't stop smiling." }] },
      { choice: [
        { t: "Tell them, simply, that you'd like to see where this goes.", req: { confidence: 40 }, set: { u9_spoke: true }, tag: "Honest" },
        { t: "Say nothing. The friendship is precious as it is.", add: { energy: 2 }, set: { c9_together: 'single' },
          then: [{ n: "You keep the moment and let it be what it is. Some feelings don't need a plan to be real." }] }
      ], q: "Say it?" },
      { if: "S.flags.u9_spoke", then: [
        { run: "var F=S.flags, k=F.u9_crush; F.u9_yes = !!(S.rel[k] && (S.rel[k].romance + (F.u9_flirt_mutual ? 4 : 0)) >= 22);" },
        { if: "S.flags.u9_yes", then: [
          { if: "S.flags.u9_crush==='maya'", then: [{ c: 'maya', e: 'shy', t: "Oh thank god. I've been rehearsing this since Celine Dion. You stole my lines. I'll allow it." }] },
          { if: "S.flags.u9_crush==='alex'", then: [{ c: 'alex', e: 'shy', t: "...Yeah. Me too. Slowly? I'd like to do this slowly and properly. I've never done anything slowly in my life." }] },
          { if: "S.flags.u9_crush==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I had a list of reasons this was a bad idea. I've realised they were all reasons I was scared. Yes. Slowly. Yes." }] },
          { run: "var F=S.flags, k=F.u9_crush; F.date_with=k; F.relationship='slow'; F.u9_partner=k; F.c9_partner=k; F.c9_together='sg'; var r=S.rel[k]; if(r){ r.romance=Math.min(100,r.romance+4); r.trust=Math.min(100,r.trust+3); }" },
          { memory: { id: 'u9_said_it', t: "Slowly, properly", d: "A walk along the bay, and a feeling finally said out loud." } }
        ], else: [
          { n: "They stop walking. Their face is kind, which is how you know." },
          { if: "S.flags.u9_crush==='maya'", then: [{ c: 'maya', e: 'sad', t: "I love you, a lot. As my person I complain to. I don't want to lose that by pretending it's something else. Is that okay?" }] },
          { if: "S.flags.u9_crush==='alex'", then: [{ c: 'alex', e: 'sad', t: "You're one of my favourite people. I just don't feel it that way, and you deserve someone who does, not someone guessing." }] },
          { if: "S.flags.u9_crush==='sophia'", then: [{ c: 'sophia', e: 'sad', t: "I value you too much to say yes when I'm not sure. I'm not sure. I'm sorry." }] },
          { n: "It stings, and then, surprisingly quickly, it doesn't. You walk the rest of the way arguing about the best prata in Bugis. The friendship holds." },
          { run: "var k=S.flags.u9_crush; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+3);" },
          { set: { c9_together: 'single' } }
        ] }
      ] },
      { go: 'u9_decide' }
    ],

    u9_heart_single: [
      { fade: "Tuesday|East Coast · 9:00 p.m." },
      { place: 'eastcoast' },
      { n: "Noah, Valentina, Kenji and a disposable barbecue that is mostly smoke. Cargo ships lit up like a floating city. Nobody has a plan beyond the next satay stick." },
      { c: 'valentina', t: "A toast! To being single in August, the best month to be single. Nobody is getting married. Everybody is too tired." },
      { if: "S.flags.u9_flirt==='noah_val'", then: [{ n: "Noah and Valentina are sitting slightly too close for two people who are 'just friends who share a lot of'. You say nothing. You are a saint." }] },
      { choice: [
        { t: "Toast to it, and mean it.", add: { confidence: 2, energy: 2 }, set: { u9_single_toast: true },
          then: [{ th: "I like my life. My own time, my own plans, my friends at a terrible barbecue. That isn't a waiting room. That's a life." }] },
        { t: "Admit to Noah you sometimes wonder if you're missing something.", add: { 'noah.trust': 3 },
          then: [{ c: 'noah', t: "Everyone wonders. People in relationships wonder too, about different things. Eat your satay." }] },
        { t: "Organise beach charades. Kenji goes first.", add: { 'noah.friendship': 2, energy: -2 },
          then: [{ n: "Kenji acts out 'discounted cash flow' with such commitment that a passing jogger stops to guess. The jogger gets it. Kenji is furious and delighted." }] }
      ], q: "Single in August" },
      { set: { c9_together: 'single' } },
      { memory: { id: 'u9_east_coast', t: "A barbecue that was mostly smoke", d: "Single, among friends, and genuinely fine about it." } },
      { go: 'u9_decide' }
    ],

    /* ---------- Wednesday: the decision ---------- */
    u9_decide: [
      { fade: "Wednesday|The decision" },
      { place: 'room' },
      { if: "!S.flags.c9_together", then: [{ set: { c9_together: 'single' } }] },
      { run: "var F=S.flags, R=S.rel, j=F.u9_job; F.u9_o_nl=(F.u9_nl==='signed' || F.u9_nl==='extended'); F.u9_o_hawkr=!!(j==='hawkr' || ((F.hawkr_prize || F.c8_truth==='alex' || F.u9_backed==='alex') && (F.alex_team==='you' || ((R.alex&&R.alex.trust)||0)>=30))); F.u9_o_noah=!!(j==='noah' || F.chilli_prize || F.u9_backed==='noah' || ((R.noah&&R.noah.trust)||0)>=35); F.u9_o_own=!!(F.u9_adaeze_meet || ((F.vc_contact || F.sprint_win) && F.u9_adaeze)); F.u9_locked_nl=(F.u9_nl==='signed' && !F.u9_reneged);" },
      { n: "Wednesday. Every option written on one page on your desk. Some have numbers. Some have names. One has a doodle of a chilli." },
      { if: "S.flags.u9_o_hawkr && S.flags.u9_job!=='hawkr'", then: [{ sms: 'alex', t: "Bee, Dev and I want you as a co-founder. Real title, 8% of Hawkr. Salary: lol. Adaeze might take us seriously if you're in. Think about it?" }] },
      { if: "S.flags.u9_o_noah && S.flags.u9_job!=='noah'", then: [
        { if: "S.flags.c9_noah==='go'", then: [{ sms: 'noah', t: "Serious question: come build the chilli business with me. Penang and Singapore. 20%. Rosie will 'supervise'. Terrifying. Think about it." }],
          else: [{ sms: 'noah', t: "Serious question: Rosie wants to make the chilli company official after you graduate. You, me, her. 20% for you. Think about it." }] }
      ] },
      { if: "S.flags.u9_adaeze_meet", then: [
        { place: 'cowork' },
        { n: "Tuesday at ten, as promised, you sat across from Adaeze in a Tanjong Pagar shophouse full of blinking routers." },
        { c: 'adaeze', t: "Tell me the problem, not the product. Who has it, how often, and what do they do today instead?" },
        { choice: [
          { t: "Hawker stalls losing money on delivery commissions they can't see.", set: { c9_venture: 'hawker' },
            then: [{ c: 'adaeze', t: "Small customers, real pain, low budgets. Hard. Interesting. You've clearly sat at a stall." }] },
          { t: "A tool that screens companies for revenue quality and related-party risk.", set: { c9_venture: 'screen' },
            then: [{ c: 'adaeze', t: "I would have paid for that last year. Several investors would. Hm." }] },
          { t: "Pricing analytics for small food brands selling into supermarkets.", set: { c9_venture: 'pricing' },
            then: [{ c: 'adaeze', t: "Specific. Testable. Not glamorous. I like not glamorous." }] }
        ], q: "The problem" },
        { place: 'room' }
      ] },
      { choice: [
        { t: "Call Wendy: what does a good decision look like?", add: { career: 1 }, set: { u9_advice: 'wendy' },
          then: [{ c: 'wendy', t: "Three questions. What will you learn in the first two years? From whom? Can you afford it, in money and in sleep? Salary is the fourth question, never the first." }] },
        { t: "Ask Noah what he'd do in your place.", add: { 'noah.friendship': 1 }, set: { u9_advice: 'noah' },
          then: [{ c: 'noah', t: "Pick the one where you like the people. Every job is mostly the people. Also I picked chilli oil, so maybe don't take career advice from me." }] },
        { t: "Ask your partner what they honestly think.", if: "S.flags.u9_partner && S.flags.c9_together!=='apart'", set: { u9_advice: 'partner' }, run: bump('trust', 2),
          then: [{ n: "They think for a long time. \"Pick the one you'd still be glad about if nothing else worked out. Don't pick it for me. I'll figure out my part.\"" }] },
        { t: "Ask Celeste. She knows exactly what you're weighing.", if: "S.flags.u9_celeste_friend || S.flags.u9_react==='gracious' || S.flags.u9_thu==='celeste'", set: { u9_advice: 'celeste' },
          then: [{ c: 'celeste', t: "Honestly? Pick the thing you'd fight for. I've spent my whole life winning things I didn't want. Don't be me. Be a better, shorter me." }] }
      ], q: "One last opinion" },
      { if: "S.flags.u9_locked_nl", then: [
        { th: "No decision to make, really. I signed Northlight. That was the decision. Now I just need to understand what I signed." },
        { set: { u9_pick: 'other', u9_pick_who: 'northlight' } },
        { go: 'u9_package' }
      ] },
      { choice: [
        { t: "Accept the return offer.", if: "S.flags.u9_o_ret", set: { u9_pick: 'return' }, tag: "Return offer", go: 'u9_neg' },
        { t: "Accept Northlight's offer.", if: "S.flags.u9_o_nl && !S.flags.u9_reneged", set: { u9_pick: 'other', u9_pick_who: 'northlight' }, tag: "Northlight", go: 'u9_neg' },
        { t: "Accept Kampung Health's offer.", if: "S.flags.u9_o_kh", set: { u9_pick: 'other', u9_pick_who: 'kampung' }, tag: "Kampung Health", go: 'u9_neg' },
        { t: "Accept the referral offer from Daniel or Hana.", if: "S.flags.u9_o_alt", set: { u9_pick: 'other', u9_pick_who: 'alt' }, tag: "Referral", go: 'u9_neg' },
        { t: "Co-found Hawkr with Alex, Bee and Dev.", if: "S.flags.u9_o_hawkr", set: { u9_pick: 'startup', c9_startup: 'hawkr' }, tag: "Start-up", go: 'u9_package' },
        { t: "Build the chilli company with Noah and Rosie.", if: "S.flags.u9_o_noah", set: { u9_pick: 'startup', c9_startup: 'noah' }, tag: "Start-up", go: 'u9_package' },
        { t: "Start your own venture through Tidewater's pre-seed programme.", if: "S.flags.u9_o_own", set: { u9_pick: 'startup', c9_startup: 'own' }, tag: "Your venture", go: 'u9_package' },
        { t: "Stay on with Menon: research associate, and a PhD application.", if: "S.flags.u9_o_study", set: { u9_pick: 'study' }, tag: "Research", go: 'u9_package' },
        { t: "Say no to everything for now and search properly for the right role.", set: { u9_pick: 'search' }, tag: "Keep searching", go: 'u9_package' }
      ], q: "Your decision" }
    ],

    /* ---------- Negotiation ---------- */
    u9_neg: [
      { place: 'cafe' },
      { run: "var F=S.flags; var w=F.u9_pick_who; F.u9_base = F.u9_pick==='return' ? F.u9_ret_sal : (w==='northlight' ? 126000 : (w==='kampung' ? (F.u9_kh_contract ? 99000 : 110000) : (F.u9_alt_sal||120000))); F.u9_bonus = F.u9_pick==='return' ? (F.u9_ret_bonus||0) : (w==='northlight' ? 12000 : 0); F.u9_raise=0; F.c9_negotiated=false; F.u9_lev = [F.u9_o_ret, F.u9_o_nl && !F.u9_reneged, F.u9_o_kh, F.u9_o_alt, F.u9_o_hawkr||F.u9_o_noah||F.u9_o_own, F.u9_o_study].filter(Boolean).length >= 2;" },
      { n: "The café downstairs. A flat white, the offer letter, a blank email. A year ago you did this for a summer. Now it's for a career." },
      { c: 'noah', e: 'smirk', t: "(on the phone) Same rules as last year. They expect it. Be kind. Never lie about another offer. This city is still a village with a skyline." },
      { if: "S.flags.u9_cond || S.flags.u9_ret_terms==='contract'", then: [{ th: "My offer has conditions. Negotiating from probation feels like haggling from a dentist's chair. Still. Asking costs nothing if I ask well." }] },
      { choice: [
        { t: "Mention your real second option, politely, and ask if there's flexibility.", req: { flag: 'u9_lev', why: 'Needs: a second real option' }, tag: "Leverage",
          then: [{ check: { stat: 'career', dc: 44, label: 'Career',
            pass: [{ n: "A reply within the hour: 'We'd very much like you to join. We can increase the base by S$8,000.'" }, { run: "S.flags.u9_raise=8000; S.flags.c9_negotiated=true;" }, { add: { confidence: 3 } }],
            fail: [{ n: "'Thank you for letting us know. Our graduate packages are standardised, but we hope you'll join us.' Polite, firm, no harm done." }] } }] },
        { t: "Calmly tell them what you need to say yes. You can afford to walk away; your buffer says so.", if: "S.flags.u7_spend==='buffer'", tag: "Buffer",
          then: [{ check: { stat: 'confidence', dc: 42, label: 'Calm',
            pass: [{ n: "You don't oversell. You don't need to. 'We can add S$6,000 and move your start to September.' Calm, it turns out, is expensive to argue with." }, { run: "S.flags.u9_raise=6000; S.flags.c9_negotiated=true; S.flags.u9_late_start=true;" }, { add: { confidence: 2 } }],
            fail: [{ n: "'We understand. The package is the package.' You shrug, genuinely fine, and they notice that too." }] } }] },
        { t: "Ask for a S$5,000 signing bonus and a September start instead of more base.",
          then: [{ check: { stat: 'confidence', dc: 50, label: 'Confidence',
            pass: [{ n: "'We can do a S$5,000 signing bonus, paid with your first salary, and a September start.' Two months to breathe after graduation." }, { run: "S.flags.u9_bonus=(S.flags.u9_bonus||0)+5000; S.flags.c9_negotiated=true; S.flags.u9_late_start=true;" }, { add: { confidence: 2 } }],
            fail: [{ n: "'The start date is fixed for the graduate class. We appreciate you asking.' Asking cost you nothing." }] } }] },
        { t: "Hint at an offer you don't really have.", tag: "Risky",
          then: [{ check: { stat: 'confidence', dc: 66, label: 'Confidence',
            pass: [{ n: "It works. 'We can add S$5,000.' You feel clever for a day, then remember who recruiters have lunch with." }, { run: "S.flags.u9_raise=5000; S.flags.c9_negotiated=true; S.flags.u9_bluff=true;" }],
            fail: [{ n: "'Which firm? Happy to compare notes; we know most recruiters in town.' Your stomach drops. The offer stays, but every email after that is a degree cooler." }, { set: { u9_bluff_caught: true } }, { add: { confidence: -3, career: -2 } }] } }] },
        { t: "Accept the package as offered. It's fair, and you're grateful.", add: { energy: 2 },
          then: [{ n: "Sometimes the right number is the one already on the page." }] }
      ], q: "Negotiate?" },
      { go: 'u9_package' }
    ],

    /* ---------- The package, signed or chosen ---------- */
    u9_package: [
      { run: "var F=S.flags; F.c9_offer=F.u9_pick||'search'; if(F.c9_offer==='other' && F.u9_pick_who==='northlight'){ if(F.u9_base==null) F.u9_base=126000; if(F.u9_bonus==null) F.u9_bonus=12000; } F.c9_salary=(F.c9_offer==='return' || F.c9_offer==='other') ? ((F.u9_base||0)+(F.u9_raise||0)) : 0; if(F.c9_negotiated!==true) F.c9_negotiated=false; F.c9_employer = F.c9_offer==='return' ? F.u9_job : (F.c9_offer==='other' ? (F.u9_pick_who==='alt' ? F.u9_alt : F.u9_pick_who) : null); F.c9_late_start=!!F.u9_late_start;" },
      { if: "S.flags.c9_offer==='return' || S.flags.c9_offer==='other'", then: [
        { n: "The final letter arrives as a PDF with a name you'll see a thousand times: Offer of Employment. You read every line, because Menon trained you, and because last year you nearly missed a clause." },
        { if: "S.flags.c9_salary>=150000", then: [{ n: "Base salary: a number that would have made first-year you lie down on the floor of the MRT." }],
          else: [{ n: "Base salary: enough to live properly, send some home and stop doing maths in the supermarket. Not quite enough to stop doing maths in the supermarket emotionally." }] },
        { if: "S.flags.u9_bonus>0", then: [{ n: "Signing bonus: paid with the first salary, after you start next year. Not now. You check twice. Not now." }] },
        { n: "Medical and dental, eighteen days' leave, a learning budget, a start date next July. And one sentence about a six-month notice period that you underline in pencil." },
        { if: "S.flags.u9_late_start", then: [{ n: "Start date: September. Two months between the gown and the job. You've never had two months of nothing in your adult life. It sounds terrifying. You can't wait." }] },
        { if: "S.flags.c9_employer==='pp'", then: [{ th: "Pinnacle Pay. With a review that may or may not come. I'll keep my eyes open and my notes in a drawer." }] },
        { if: "S.flags.c9_employer==='northlight'", then: [{ th: "Northlight. 'We pay well because we don't wait for people.' I'll find out what that means in July." }] },
        { if: "S.flags.u9_ret_terms==='contract' || S.flags.u9_kh_contract", then: [{ th: "Six months to prove it, then permanent. A second chance in writing. I intend to make it boring for them, in the best way." }] },
        { memory: { id: 'u9_signed', t: "A borrowed pen", d: "You signed a full-time offer, for the career you chose." } }
      ] },
      { if: "S.flags.c9_offer==='startup'", then: [
        { if: "S.flags.c9_startup==='hawkr'", then: [
          { place: 'c7_hawkr' },
          { c: 'alex', e: 'laugh', t: "You absolute lunatic. Again. Welcome to being broke together. Again." },
          { if: "S.flags.u9_job==='hawkr' && S.flags.u9_win", then: [{ c: 'bee', t: "Tidewater leads our pre-seed: S$400,000 if you're full-time from graduation. Not a fortune. A chance." }],
            else: [{ c: 'bee', t: "No investor yet. Prize money, savings and Dev's terrible optimism. We try again in January with better numbers." }] },
          { if: "S.flags.u9_startup_door", then: [{ c: 'bee', t: "And Adaeze's January re-review is real now. Your follow-up letter got us that. Don't waste it." }] }
        ] },
        { if: "S.flags.c9_startup==='noah'", then: [
          { place: 'kitchen' },
          { c: 'rosie', t: "Okay! Three partners. One recipe. Zero fighting. ...Okay, a little fighting. Healthy fighting." },
          { c: 'noah', e: 'surprised', t: "You said yes. You actually said yes. I need to sit on a sack of chillies for a moment." }
        ] },
        { if: "S.flags.c9_startup==='own'", then: [
          { place: 'cowork' },
          { if: "!S.flags.c9_venture", then: [{ set: { c9_venture: 'hawker' } }] },
          { c: 'adaeze', t: "Tidewater's programme: S$50,000 for 7%, a desk, and me being rude about your metrics every Monday. Starts after graduation. Your second year is for talking to a hundred customers." },
          { set: { c9_tidewater: true } }
        ] },
        { n: "Salary: none. Equity: real, and worth exactly nothing until it isn't." },
        { memory: { id: 'u9_founder', t: "Salary: lol", d: "You chose to build something of your own, with people you trust." } }
      ] },
      { if: "S.flags.c9_offer==='study'", then: [
        { place: 'menon_office' },
        { c: 'menon', t: "Good. Your second year will now be harder: classes, research and applications. I will be unreasonable about your methods. You will thank me in about six years." },
        { memory: { id: 'u9_research', t: "The questions are your own", d: "You chose research with Menon, and a PhD application." } }
      ] },
      { if: "S.flags.c9_offer==='search'", then: [
        { place: 'hall' },
        { c: 'wendy', t: "A real plan. Twenty target organisations, not two hundred. Three coffee chats a week. One skill to strengthen. Review it all in January." },
        { choice: [
          { t: "Build the target list around what you loved this summer.", add: { career: 2 }, set: { c9_search_plan: 'focused' } },
          { t: "Cast a wider net: different sectors, different countries.", add: { career: 1, confidence: 1 }, set: { c9_search_plan: 'wide' } },
          { t: "Ask Wendy for alumni who started late and did well.", add: { confidence: 2 }, set: { c9_search_plan: 'alumni' } }
        ], q: "Your search" },
        { memory: { id: 'u9_search', t: "Twenty, not two hundred", d: "No offer signed yet, and a plan you actually believe in." } }
      ] },
      { run: "var F=S.flags; var n=0; if(F.u9_o_ret && F.c9_offer!=='return') n++; if(F.u9_o_nl && !F.u9_reneged && F.c9_employer!=='northlight') n++; if(F.u9_o_kh && F.c9_employer!=='kampung') n++; if(F.u9_o_alt && F.u9_pick_who!=='alt') n++; if(F.u9_o_hawkr && F.c9_startup!=='hawkr') n++; if(F.u9_o_noah && F.c9_startup!=='noah') n++; F.u9_declines=n;" },
      { if: "S.flags.u9_declines>0", then: [
        { n: "Which leaves the other part of a decision that nobody teaches you: telling everyone else no." },
        { choice: [
          { t: "Call each of them personally, today. Thank them, and say no clearly.", set: { u9_clean: 'call' }, add: { career: 2, energy: -3 },
            then: [{ n: "Four calls, one of which involves someone crying (you). Every single person thanks you for calling instead of emailing. One says, 'Come back to us in three years.' You write that down." }] },
          { t: "Send short, warm, clear emails.", set: { u9_clean: 'email' }, add: { career: 1 },
            then: [{ n: "Three paragraphs each: thank you, no, I hope we cross paths. Clean. Done. Your inbox exhales." }] },
          { t: "Don't say no yet. Keep them warm, just in case.", set: { u9_clean: 'ghost' }, add: { energy: 2 },
            then: [{ th: "Not a lie. Just... not an answer. Yet. I'm sure nobody will mind waiting. Nobody ever minds waiting." }] }
        ], q: "Leaving cleanly" }
      ] },
      { if: "S.flags.u9_partner && S.flags.c9_together!=='apart'", then: [
        { sms: 'me', t: "Decided. Tell you everything tonight." },
        { if: "S.flags.u9_partner==='maya'", then: [{ sms: 'maya', t: "PROUD OF YOU. Dinner. I'm buying. Wear something that says 'adult with a plan'." }] },
        { if: "S.flags.u9_partner==='alex'", then: [{ sms: 'alex', t: "Proud of you. Genuinely. No bit. Okay, small bit: I'm bringing a cake shaped like a contract." }] },
        { if: "S.flags.u9_partner==='sophia'", then: [{ sms: 'sophia', t: "Proud of you. I've written it in my notebook. In pen. That's the highest compliment I have." }] }
      ] },
      { if: "S.flags.c9_family==='blessing'", then: [{ sms: 'mum', t: "Papa read your message out loud at the vegetable shop. The vegetable man says congratulations. He doesn't know what an MBA is. He's very proud anyway." }] },
      { if: "S.flags.c9_family==='home_pull'", then: [{ sms: 'mum', t: "Very proud. And your room is clean. Just saying. Just saying." }] },
      { if: "S.flags.c9_family==='tension'", then: [{ sms: 'mum', t: "Your father says congratulations. Also from me. We can talk properly later." }] },
      { if: "S.flags.u9_verdict_due", go: 'u9_verdict' },
      { go: 'u9_lastday' }
    ],

    /* ---------- Friday: the last day, the last payslip ---------- */
    u9_lastday: [
      { fade: "Friday, 29 August|The last day of summer" },
      { if: "S.flags.u9_corp", then: [{ place: 'office' }, { n: "Your desk is empty except for a visitor badge and a mug someone has written your name on in marker. People drift by to say goodbye. A few mean it extra." }] },
      { if: "S.flags.u9_job==='research'", then: [{ place: 'menon_office' }, { n: "Menon hands you a box of index cards. 'For your next question.' Then he returns to marking, which is how he says goodbye." }] },
      { if: "S.flags.u9_job==='noah'", then: [{ place: 'kitchen' }, { n: "Rosie's Kitchen smells of shallots and victory, or shallots and defiance, depending on Monday. Rosie has written 'Thank you, partner' on a jar label, slightly misspelled." }] },
      { if: "S.flags.u9_job==='hawkr'", then: [{ place: 'c7_hawkr' }, { n: "Bee has made a cake. Dev has made a speech. It's mostly about printers. Alex cries a little and blames the air-conditioning." }] },
      { if: "S.flags.u9_job==='none'", then: [{ place: 'stall' }, { n: "Your plan is still taped beside the till, a little greasy now. Mrs. Tan gives you a tiffin carrier of curry chicken and refuses to discuss it." }] },
      { if: "S.flags.u9_job==='pp' && S.flags.c9_review", then: [{ n: "Marcus is in board meetings all day. The MOVE FAST wall has a new, smaller sign beside it about an independent review." }] },
      { if: "S.flags.u9_helped==='ally' || S.flags.u9_team_repair", then: [{ n: "The teammate from June stops by with a sticky note: 'Owe you one. Or we're even. Let's argue about it at someone's wedding.'" }] },
      { run: "var F=S.flags; if(!F.c9_paid){ var net=Math.max(0,(F.c9_pay||0)-1150); F.c9_paid=true; F.c9_net=net; if(net>0){ if(window.NB && window.NB.effects) window.NB.effects({money: net}); else S.stats.money += net; } }" },
      { if: "S.flags.c9_net>0", then: [
        { n: "At 4:12 p.m. your banking app pings: the final August payslip, minus this month's S$1,150 rent. The last paycheque of the summer. Earned, every dollar." },
        { choice: [
          { t: "Move most of it into savings and don't look at it again.", add: { confidence: 1 }, set: { c9_money: 'save' } },
          { t: "Shout the team a goodbye round of kopi and kaya toast.", cost: { money: 60 }, add: { career: 1, confidence: 1 }, set: { c9_money: 'treat' }, tag: "S$60" },
          { t: "Pay for a short course you've been putting off.", cost: { money: 350 }, add: { grades: 2, career: 1 }, set: { c9_money: 'course' }, tag: "S$350" }
        ], q: "The last payslip" }
      ], else: [
        { n: "No payslip today. Your summer paid you in other things: a reference, a skill, a story you can tell in an interview without exaggerating." },
        { th: "And rent is still due. One more year of counting carefully. I'm good at it now." }
      ] },
      { choice: [
        { t: "Write a short, specific thank-you note to the person who taught you most.", add: { career: 2 }, set: { c9_thanks: true } },
        { t: "Leave a clean handover document so whoever comes next starts ahead.", add: { career: 1, grades: 1 }, set: { u9_handover_doc: true },
          then: [{ n: "Four pages: where everything lives, what's half-done, who to ask. Nobody asked you to. Somebody will bless you in October without knowing your name." }] },
        { t: "Take a photo with everyone before they leave.", add: { confidence: 1 }, memory: { id: 'u9_team_photo', t: "The summer team", d: "Everyone in one frame, slightly sweaty, genuinely happy." } }
      ], q: "Leaving well" },
      { go: 'u9_end' }
    ],

    /* ---------- Saturday: Noah, and the promise you carry ---------- */
    u9_end: [
      { if: "S.flags.c9_noah==='go'", then: [
        { fade: "Saturday, 30 August|Changi Airport · 6:20 a.m." },
        { place: 'airport' },
        { n: "Departures. Noah has two suitcases, a box of chilli jars wrapped in T-shirts and the face of someone trying very hard to be casual." },
        { c: 'noah', e: 'sad', t: "Okay. This is me being normal about it. I'm being so normal. Look how normal." },
        { if: "S.flags.u9_flirt==='noah_val'", then: [{ n: "Valentina is here too, at 6:20 a.m., which is suspicious for a woman who has publicly described mornings as 'a hate crime'." }] },
        { choice: [
          { t: "Hug him for a long time. Say nothing clever.", add: { 'noah.friendship': 4, 'noah.trust': 2 } },
          { t: "Give him the burnt toast from three Mondays ago, wrapped in foil, as a trophy.", add: { 'noah.friendship': 3, confidence: 1 },
            then: [{ c: 'noah', e: 'laugh', t: "You KEPT it? You absolute psychopath. I love it. It's going on my wall in Penang." }] },
          { t: "Promise to visit Penang before Christmas.", add: { 'noah.trust': 4 }, set: { c9_penang_promise: true },
            then: [{ c: 'noah', e: 'smile', t: "I'm holding you to it. I'll make you work the stall. Unpaid." }] }
        ], q: "Departures" },
        { n: "He walks through the gate, turns around twice, and the third time just raises a jar of chilli oil above his head like a trophy. Then he's gone." }
      ], else: [
        { fade: "Saturday|Bugis · 10:40 p.m." },
        { place: 'corridor' },
        { n: "The corridor outside your flat, the city lights beyond the railing. Noah has brought two cans of something fizzy and the folding chairs Rosie pretends not to own." },
        { c: 'noah', e: 'smile', t: "One more year in this flat. Then who knows. To one more year." },
        { choice: [
          { t: "\"To one more year.\"", add: { 'noah.friendship': 3 } },
          { t: "\"To whatever comes after.\"", add: { 'noah.trust': 2, confidence: 1 } }
        ], q: "A toast" }
      ] },
      { n: "Later, alone, you open your notes app. There's one more thing to decide before the summer ends: what you're promising, and to whom, before next May." },
      { choice: [
        { t: "Promise them: Singapore, together, whatever next year throws at you.", if: "S.flags.c9_together==='sg'", set: { u9_commitment: 'partner_sg' },
          then: [{ th: "A promise about a city. It sounds small. It's the biggest one I've made here." }] },
        { t: "Promise them: by graduation, you'll decide together who moves.", if: "S.flags.c9_together==='distance'", set: { u9_commitment: 'distance' },
          then: [{ th: "Nine months of video calls, and then a decision. We've put a date on it. Dates make things real." }] },
        { t: "Promise Mum you'll seriously consider coming home after graduation.", set: { u9_commitment: 'home' },
          then: [{ sms: 'mum', t: "Seriously consider? I'll take seriously consider. I'm writing it down. Papa is a witness." }] },
        { t: "Promise your co-founders you'll go full-time the day you graduate.", if: "S.flags.c9_offer==='startup'", set: { u9_commitment: 'cofounder' },
          then: [{ th: "The day I graduate, the safety net goes. I said it out loud. Now I have to mean it." }] },
        { t: "Promise Alex or Noah a real answer about joining them, at graduation.", if: "(S.flags.u9_o_hawkr || S.flags.u9_o_noah) && S.flags.c9_offer!=='startup'", set: { u9_commitment: 'cofounder_maybe' },
          then: [{ th: "Not yes. Not no. A date. They deserve that much." }] },
        { t: "Promise Menon a PhD application by December, and mean it.", if: "S.flags.c9_offer==='study'", set: { u9_commitment: 'thesis' } },
        { t: "Promise yourself: a job you actually want by graduation, or a new plan.", if: "S.flags.c9_offer==='search'", set: { u9_commitment: 'search' } },
        { t: "Promise yourself you'll repair things with Northlight, however long it takes.", if: "S.flags.u9_reneged", set: { u9_commitment: 'bridge' } },
        { t: "Promise yourself one thing only: a month off after graduation, before anything else.", set: { u9_commitment: 'self' },
          then: [{ th: "One month that belongs to nobody. Not a career move. Not a plan. Just mine." }] }
      ], q: "Before next May" },
      { if: "S.flags.c9_offer==='return' || S.flags.c9_offer==='other'", then: [{ th: "A job waiting at the end of next year. I chose it. Not because it was expected. Because I wanted it, conditions and all." }] },
      { if: "S.flags.c9_offer==='startup'", then: [{ th: "No salary, real partners and a very real chance of failing. My mother will need to sit down. So will I." }] },
      { if: "S.flags.c9_offer==='study'", then: [{ th: "More questions instead of answers. Somehow that feels like the bravest option of all." }] },
      { if: "S.flags.c9_offer==='search'", then: [{ th: "No offer signed. A plan, though. And for the first time, waiting doesn't feel like failing." }] },
      { if: "S.flags.u9_overcommit", then: [{ th: "And one thing I'll carry: I tried to hold too much at once, and something slipped. Next time I'll choose sooner, and say it out loud." }] },
      { if: "S.flags.u9_clean==='ghost'", then: [{ th: "There are still two emails I haven't answered. They're starting to feel heavier than emails should." }] },
      { run: "var F=S.flags; if(!F.u9_commitment) F.u9_commitment='self'; if(!F.c9_together) F.c9_together='single'; if(!F.c9_family) F.c9_family='blessing'; if(!F.c9_mystery) F.c9_mystery='unresolved'; if(typeof F.u9_overcommit!=='boolean') F.u9_overcommit=false; if(!F.u9_case) F.u9_case='ok';" },
      { memory: { id: 'u9_end_offer', t: "The Offer", d: "One slot, one week, one decision. You chose what came next, and what you'd promise before May." } },
      { set: { c9_complete: true, u9_complete: true } },
      { n: "Outside, the city hums. Next year is already on its way: one more year of classes, a promise you've just made, and a graduation gown you haven't ordered yet." },
      { end: true }
    ]
  });
})();
