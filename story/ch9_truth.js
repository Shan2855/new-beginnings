/* Chapter 9 — Part C: the Pinnacle Pay concern resolves through verifiable public evidence and responsible reporting.
   The concern is related-party revenue (shared directors; revenue growing far faster than cash collected). It is never
   presented as a proven crime. Sets c9_mystery ('reported' / 'handed_over' / 'stepped_back' / 'unresolved') and
   c9_review (true when Harbourline commissions an independent review). Stepping back is a valid choice. */
STORY.scenes(9, {
  c9_priya: [
    { place: 'kopitiam' },
    { run: "var F=S.flags; F.c9_ev=(F.c6_evidence||0) + (F.c4_evidence==='public' ? 1 : 0) + (F.c5_priya==='ally' ? 1 : 0) + (F.c9_hl_pattern ? 1 : 0); F.c9_priya_guarded = !!F.priya_burned && F.c5_priya!=='ally'; F.c9_priya_ok = !F.c9_priya_guarded;" },
    { sms: 'priya', t: "Pinnacle Pay filed its annual accounts last week. They're public. Kopitiam, 4 p.m.? I'll buy the kopi this time." },
    { n: "Priya is already there, two kopi-o on the table and a printed stack of paper with coloured tabs. She looks less tired than she did a year ago. Less tired, and more careful." },
    { if: "S.flags.c9_priya_guarded", then: [
      { c: 'priya', t: "I'll be honest. I still remember what happened last year. I'm here because the documents matter more than whether I trust you." },
      { choice: [
        { t: "Apologise properly, without excuses.", add: { confidence: 1 }, set: { c9_priya_ok: true, c9_apology: true },
          then: [{ c: 'priya', t: "...Thank you. That's the first time anyone has said that without a 'but' at the end. Okay. Let's work." }] },
        { t: "Keep it professional. Focus on the documents.", add: { grades: 1 },
          then: [{ c: 'priya', t: "Fine. Professional works. It's mostly what I want from people now anyway." }] }
      ], q: "Priya" }
    ], else: [
      { if: "S.flags.c5_priya==='ally'", then: [{ c: 'priya', e: 'smile', t: "You were one of the few people this year who didn't call me 'difficult' when I left the room. I noticed." }] }
    ] },
    { c: 'priya', t: "I'm not interested in rumours. I'm interested in what anyone can check. If we can't show it with public documents, we don't say it." },
    { c: 'priya', t: "Last year I raised it too fast, to the wrong people, with too few page numbers. It cost me more than it cost anyone at Pinnacle Pay. I've had a year to think about why." },
    { c: 'priya', t: "So this time: filings, dates, page numbers. Questions, not accusations. If it's real, the documents will carry it. If they don't, we were wrong, and that's allowed too." },
    { if: "S.flags.c6_evidence>=2", then: [{ th: "I already have more than I expected: filings, notes, dates. This summer turned a rumour into a folder." }] },
    { if: "S.flags.c6_evidence===1", then: [{ th: "I have one piece. A good one. Not enough on its own." }] },
    { if: "!S.flags.c6_evidence", then: [{ th: "I have almost nothing. A feeling, a footnote and a phone call from Grace that I've never quite forgotten." }] },
    { if: "S.flags.c9_breach", then: [{ th: "And a screenshot of a confidential dashboard on my phone that I really, really shouldn't have." }] },
    { choice: [
      { t: "\"Let's verify it properly. Together.\"", if: "S.flags.c9_priya_ok", set: { c9_path: 'together' }, add: { energy: -2 }, go: 'c9_verify' },
      { t: "\"I'll go through the filings myself and bring you what I find.\"", set: { c9_path: 'solo' }, add: { energy: -2 }, go: 'c9_verify' },
      { t: "\"Take what I have. You and Menon lead; I'll back you.\"", set: { c9_path: 'handover' }, go: 'c9_handover' },
      { t: "\"I need to step back from this. I'm sorry.\"", set: { c9_path: 'step' }, go: 'c9_step' }
    ], q: "What do you do?" }
  ],

  c9_verify: [
    { place: 'library' },
    { if: "(S.flags.c9_vn||0) >= 2", go: 'c9_marcus' },
    { if: "(S.flags.c9_vn||0)===0", then: [
      { n: "The library, level four. The same table where you prepared for Menon's cold calls in first year. Now the spreadsheet has a different title: 'Facts only'." },
      { if: "S.flags.c9_path==='together'", then: [{ c: 'priya', t: "Rule one: every line needs a source anyone can check. Rule two: no adjectives." }] }
    ] },
    { choice: [
      { t: "Search the company registry for Pinnacle Pay's three biggest customers.", if: "!S.flags.c9_v_acra", set: { c9_v_acra: true }, inc: ['c9_vn', 'c9_ev'], add: { grades: 1, energy: -3 }, tag: "Public filings",
        then: [
          { n: "It takes four hours and S$33 in registry fees that Priya refuses to let you pay. Two of the three biggest customers, Orchid Merchant Services and Kestrel Retail Solutions, list directors who are also directors of Pinnacle Pay's holding company." },
          { th: "Not proof of anything wrong on its own. Related parties are legal. Undisclosed ones are a different question." }
        ] },
      { t: "Read the audited accounts line by line: revenue, receivables, cash from operations.", if: "!S.flags.c9_v_accounts", set: { c9_v_accounts: true }, inc: 'c9_vn', add: { energy: -4 }, tag: "Accounts",
        then: [
          { check: { stat: 'grades', dc: 50, label: 'Accounting',
            pass: [
              { n: "Revenue up 140%. Cash collected from customers up 11%. Receivables more than tripled. The related-party note is one vague sentence long." },
              { inc: 'c9_ev' },
              { th: "Menon's cold call from first year, in real life: growth and cash are different stories." }
            ],
            fail: [
              { n: "You misread a deferred-revenue line and spend an hour chasing nothing. Then you find the simple version: cash collected grew far more slowly than revenue. It's a useful finding; you just can't explain the detail yet." },
              { if: "S.flags.c9_path==='together'", then: [{ c: 'priya', t: "Receivables. Page 47. That's the bridge. Don't worry, it took me a month the first time." }, { inc: 'c9_ev' }] }
            ] } }
        ] },
      { t: "Check Vietnam's national business registration portal for the supplier.", if: "!S.flags.c9_v_vn", set: { c9_v_vn: true }, inc: ['c9_vn', 'c9_ev'], add: { energy: -3 }, tag: "Supplier",
        then: [
          { n: "Saigon Ledger Tech, Pinnacle Pay's largest supplier. Translation app open, you find it: one of its directors co-founded Pinnacle Pay and left 'to pursue other interests' two years ago." },
          { if: "S.flags.c4_case==='strong' || S.flags.c4_project_result==='excellent'", then: [{ th: "A supplier connected to a founder, customers connected to insiders, and cash that doesn't arrive. Each piece is explainable. Together, they need explaining." }] }
        ] },
      { t: "Ask Menon to test your reasoning, without telling him what you hope he'll say.", if: "!S.flags.c9_v_menon", set: { c9_v_menon: true, c9_menon_check: true }, inc: 'c9_vn', add: { grades: 2 }, tag: "Method",
        then: [
          { place: 'menon_office' },
          { c: 'menon', t: "You have found connections and a gap between revenue and cash. You have not found intent. Write what you can show. Leave the rest for people whose job it is to investigate." },
          { if: "S.flags.c4_menon==='evidence'", then: [{ c: 'menon', t: "You told me once that evidence comes before conclusions. Here is where we find out if you meant it." }] },
          { if: "S.flags.c4_menon==='people'", then: [{ c: 'menon', t: "You told me once that people who raise concerns deserve protection. Use the proper channels. They exist for exactly this." }] },
          { place: 'library' }
        ] },
      { t: "Listen to the old recording of Marcus again.", if: "S.flags.marcus_recording && !S.flags.c9_v_rec", set: { c9_v_rec: true }, inc: 'c9_vn', tag: "Recording",
        then: [
          { n: "His voice, from a year ago, confident and vague. It sounds damning at midnight. In daylight, it's a man boasting at a party." },
          { if: "S.flags.c9_path==='together'", then: [{ c: 'priya', t: "Keep it out of this. A recording of a private conversation proves less than you think, and it makes the story about us instead of the documents." }],
            else: [{ th: "It makes the story about me, not the documents. Leave it out." }] }
        ] },
      { t: "That's enough. Write up what you have.", if: "(S.flags.c9_vn||0) >= 1", go: 'c9_marcus' }
    ], q: "Sources (choose up to two)" },
    { go: 'c9_verify' }
  ],

  c9_handover: [
    { place: 'menon_office' },
    { n: "Menon's office, with the door closed. Priya sits upright. You put everything you have on the desk, which is either a folder or a single page, depending on how this year has gone." },
    { if: "S.flags.c6_evidence>=2", then: [{ c: 'menon', t: "This is careful work. Dates, sources, no adjectives. Thank you." }],
      else: [{ c: 'menon', t: "It isn't much on its own. Combined with Priya's work, it may be enough to justify a proper review. That is all it needs to do." }] },
    { if: "S.flags.c9_breach", then: [
      { c: 'menon', t: "And this screenshot? From inside Pinnacle Pay? No. We will not use confidential company data. Delete it, and think about whether you need to tell your manager." },
      { choice: [
        { t: "Delete it and tell your manager you accessed and shared something you shouldn't have.", add: { confidence: 1, career: -2 }, set: { c9_breach_owned: true },
          then: [{ n: "It's one of the worst conversations of your summer. HR records a written warning. Nobody shouts. You sleep better than you expected." }] },
        { t: "Delete it quietly.", add: { energy: -2 },
          then: [{ th: "Gone from my phone. Not quite gone from my head." }] }
      ], q: "The screenshot" }
    ] },
    { c: 'priya', t: "We'll take it to the school's ethics office, and Menon will copy Harbourline's whistleblowing channel. Your name stays out of it unless you want it in." },
    { choice: [
      { t: "\"Use my name. I'll answer any questions they have.\"", add: { confidence: 2 }, set: { c9_named: true } },
      { t: "\"Keep my name out. I trust you both.\"", add: { energy: 2 } }
    ], q: "Your name" },
    { set: { c9_mystery: 'handed_over' } },
    { go: 'c9_outcome' }
  ],

  c9_marcus: [
    { if: "S.flags.c9_job==='pp' || S.flags.c6_marcus==='engaged'", then: [
      { place: 'club' },
      { n: "Marcus invites you to lunch at his club in Tanglin. The tablecloths are thicker than your mattress." },
      { c: 'marcus', t: "I hear you've been reading our filings. Good. Curious people go far. I'd love to mentor you properly next year. There might even be a role." }
    ], else: [
      { if: "S.flags.c6_marcus==='confronted'", then: [
        { sms: 'marcus', t: "Last time we spoke, you made some accusations. I hear you're still asking questions. My door is open if you'd like to get the facts from the source. Be careful with your reputation." }
      ], else: [
        { sms: 'marcus', t: "Hi {name}. A little bird says you're interested in Pinnacle Pay's numbers. Happy to have coffee and walk you through them. No need to rely on gossip." }
      ] }
    ] },
    { choice: [
      { t: "Ask him, calmly and directly, about the customers that share directors with his holding company.", req: { confidence: 45 }, add: { confidence: 2 }, set: { c9_asked_marcus: true },
        then: [
          { c: 'marcus', t: "Those are strategic partnerships. Every growing company has them. You're young. You'll understand how the real world works." },
          { th: "He didn't say they were disclosed. He didn't say what the terms are. He said I'm young." },
          { inc: 'c9_ev' }
        ] },
      { t: "Listen, say little, and write down exactly what he said afterwards.", add: { grades: 1 }, set: { c9_marcus_note: true },
        then: [{ n: "Back on the MRT, you type his words into your notes app, with the date and time. Not a recording. Just an honest record of what was said." }] },
      { t: "Decline politely, in writing. Keep it professional.", add: { energy: 2 },
        then: [{ me: "(email) Thank you for the offer, Marcus. I'll pass on lunch, but I appreciate it.", e: 'neutral' }] }
    ], q: "Marcus" },
    { if: "S.flags.c9_job==='pp' || S.flags.c6_marcus==='engaged'", then: [
      { c: 'marcus', t: "Think about the mentoring. Opportunities like this don't come twice." },
      { th: "That sounded like an offer. It also sounded like a fence." }
    ] },
    { go: 'c9_report' }
  ],

  c9_report: [
    { place: 'room' },
    { fade: "Wednesday|Bugis · 11:40 p.m." },
    { n: "Your laptop glows. A document titled 'Facts only' sits open. It's either two pages or six, and every line has a source next to it." },
    { if: "S.flags.c9_breach", then: [
      { th: "The screenshot. It would make the memo stronger. It would also make it wrong." },
      { choice: [
        { t: "Delete it, leave it out, and tell your manager you shared something you shouldn't have.", add: { confidence: 1, career: -2 }, set: { c9_breach_owned: true },
          then: [{ n: "HR records a written warning. It stings. It also means nobody can ever say your concern was built on stolen data." }] },
        { t: "Delete it and leave it out. Say nothing.", add: { energy: -1 } }
      ], q: "The screenshot" }
    ] },
    { choice: [
      { t: "Facts only: who the directors are, what the accounts show, and the questions that need answering.", add: { grades: 2 }, set: { c9_memo: 'facts' },
        then: [{ n: "It's dull to read. It's meant to be. Dull and accurate travels further than exciting and wrong." }] },
      { t: "Add your own conclusion: this looks like fraud.", add: { confidence: 1 }, set: { c9_memo: 'spec' },
        then: [{ th: "It feels good to type the word. It also turns a set of facts into an accusation I can't prove." }] }
    ], q: "Writing the memo" },
    { if: "S.flags.c9_memo==='spec'", then: [
      { if: "S.flags.c9_path==='together' || S.flags.c9_menon_check", then: [
        { n: "You send Priya the draft. Her reply arrives in under a minute: 'Delete the F-word. Not that one. The other one.'" },
        { choice: [
          { t: "Take it out. She's right.", set: { c9_memo: 'facts' }, add: { grades: 1 } },
          { t: "Keep it. Someone should say it plainly.", add: { confidence: 1 } }
        ], q: "Priya's edit" }
      ] }
    ] },
    { n: "Now: where does it go?" },
    { choice: [
      { t: "Harbourline's whistleblowing channel. Harbourline is Pinnacle Pay's significant shareholder.", set: { c9_mystery: 'reported', c9_channel: 'harbourline' }, add: { confidence: 2 }, tag: "Report" },
      { t: "The school's Ethics & Integrity Office, because Marcus mentors students through the alumni programme.", set: { c9_mystery: 'reported', c9_channel: 'school' }, add: { confidence: 1, grades: 1 }, tag: "Report" },
      { t: "Both, with the same memo, so nobody can say it went to the wrong place.", req: { confidence: 45 }, set: { c9_mystery: 'reported', c9_channel: 'both' }, add: { confidence: 2 }, tag: "Report" },
      { t: "Give it to Priya and Menon to report together.", set: { c9_mystery: 'handed_over', c9_channel: 'menon' }, add: { energy: 2 } },
      { t: "Not yet. Sleep on it, and maybe find more first.", set: { c9_mystery: 'unresolved' }, add: { energy: 3 } }
    ], q: "The channel" },
    { if: "S.flags.c9_mystery==='unresolved'", then: [
      { n: "You close the laptop. The folder stays in a drawer. Some nights you'll think about it; some nights you won't." },
      { go: 'c9_grace' }
    ] },
    { if: "S.flags.c9_channel==='school' || S.flags.c9_channel==='both'", then: [
      { place: 'ethics_office' },
      { c: 'drfarah', t: "Thank you for coming in. I'm going to write down what you say, what you can show, and what you're inferring. Those are three different columns." },
      { c: 'drfarah', t: "I can't promise you an outcome. I can promise that this will be handled properly, and that raising a concern in good faith will not count against you here." }
    ] },
    { if: "S.flags.c9_channel==='harbourline' || S.flags.c9_channel==='both'", then: [
      { place: 'boardroom' },
      { c: 'elaine', t: "We take every report through this channel seriously, including from students. You don't need to prove anything. You need to tell us what you saw and where it can be checked." },
      { if: "S.flags.c9_job==='hl'", then: [{ c: 'elaine', t: "And to be clear: your summer role and any offer decision are completely separate from this. Retaliation would be a breach of our own policy." }] }
    ] },
    { go: 'c9_outcome' }
  ],

  c9_outcome: [
    { run: "var F=S.flags; var s=(F.c9_ev||0) + (F.c9_memo==='spec' ? -1 : 1) + (F.c9_menon_check ? 1 : 0) + (F.c9_marcus_note ? 1 : 0); if(F.c9_mystery==='handed_over') s += 1; F.c9_strength=s; F.c9_review = s >= 4;" },
    { fade: "Nine days later|An email" },
    { place: 'room' },
    { if: "S.flags.c9_review", then: [
      { n: "The email is short, careful and very real." },
      { n: "'Following concerns raised through appropriate channels, the board of Harbourline Capital has commissioned an independent review, by an external accounting firm, of revenue recognition and related-party transactions at Pinnacle Pay. Pending the review, Mr. Marcus Wee has stepped back from the alumni mentoring programme. No conclusions have been reached.'" },
      { th: "No conclusions have been reached. That's exactly right. That's all we ever asked for: for someone qualified to look." },
      { if: "S.flags.c9_priya_ok", then: [{ sms: 'priya', t: "They're doing it. A real review. I've read the email nine times. Thank you for doing it properly." }],
        else: [{ sms: 'priya', t: "Saw the email. Thank you. I mean it." }] },
      { memory: { id: 'c9_review', t: "No conclusions have been reached", d: "An independent review, because the facts were careful enough to be taken seriously." } }
    ], else: [
      { n: "'Thank you for raising your concern. We have logged it and will assess it in line with our procedures. We may contact you for further information.'" },
      { th: "Logged. Not ignored, not acted on. The evidence was thinner than it felt at midnight." },
      { if: "S.flags.c9_memo==='spec'", then: [{ th: "And I called it fraud. I can't prove that. Maybe that's why it reads like an opinion instead of a question." }] },
      { sms: 'priya', t: "Logged is not nothing. It's on record now, with a date. If more comes out later, that matters." },
      { memory: { id: 'c9_logged', t: "On record", d: "The concern was logged. Sometimes that's where the long work begins." } }
    ] },
    { go: 'c9_grace' }
  ],

  c9_step: [
    { place: 'kopitiam' },
    { c: 'priya', e: 'neutral', t: "That's allowed, you know. You don't owe anyone a crusade." },
    { choice: [
      { t: "\"I'll still support you, privately, whatever you decide.\"", add: { confidence: 1 }, set: { c9_step_support: true },
        then: [{ c: 'priya', t: "That's more than most people offered me last year." }] },
      { t: "\"I need to protect my own next year. I hope you understand.\"", add: { energy: 3 },
        then: [{ c: 'priya', t: "I do. I really do." }] },
      { t: "Pay for the kopi and listen to how she's doing instead.", add: { energy: 1 }, set: { c9_step_support: true },
        then: [{ n: "For half an hour, nobody mentions accounts. Priya talks about her new audit job and her terrible new flatmate. She laughs twice." }] }
    ], q: "Stepping back" },
    { set: { c9_mystery: 'stepped_back' } },
    { run: "var F=S.flags; F.c9_review = (F.c9_step_support && ((F.c6_evidence||0) >= 2 || F.c5_priya==='ally')) || (F.c5_priya==='ally' && (F.c6_evidence||0) >= 1);" },
    { if: "S.flags.c9_review", then: [
      { fade: "Two weeks later|A forwarded email" },
      { n: "Priya and Menon reported it themselves, through the proper channels. Harbourline's board has commissioned an independent review of Pinnacle Pay's revenue and related-party transactions. Marcus has stepped back from the alumni mentoring programme while it runs." },
      { th: "It happened without me. That's fine. The right people looked. I didn't have to carry it to make it real." }
    ], else: [
      { n: "Weeks pass. Nothing changes that you can see. Pinnacle Pay announces a new office in Bangkok. Marcus posts a photo of a sunrise." }
    ] },
    { memory: { id: 'c9_stepped_back', t: "Not your crusade", d: "You stepped back, and treated the person who didn't with kindness." } },
    { n: "Stepping back frees up evenings you didn't know you'd been spending on worry." },
    { choice: [
      { t: "Put the time into your own next step: interview practice and reading.", add: { career: 2, energy: -2 } },
      { t: "Spend it with friends. Say yes to every hawker dinner this week.", cost: { money: 40 }, add: { 'maya.friendship': 2, 'alex.friendship': 2, energy: 2 }, tag: "S$40" },
      { t: "Sleep. Actually sleep.", add: { energy: 8 } }
    ], q: "Your evenings back" },
    { go: 'c9_grace' }
  ],

  c9_grace: [
    { if: "!S.flags.hl_call && S.flags.c9_job!=='hl' && !S.flags.grace_condition", go: 'c9_weekend' },
    { place: 'city' },
    { n: "A call from a number you saved a year ago. Grace Lee." },
    { if: "S.flags.c9_mystery==='reported' || S.flags.c9_mystery==='handed_over'", then: [
      { if: "S.flags.grace_condition==='refused'", then: [{ c: 'grace', t: "You told me last year that someone should be asking. Someone did. Several people, carefully. I wanted to say thank you." }] },
      { if: "S.flags.grace_condition==='accepted' || S.flags.grace_condition==='thinking'", then: [{ c: 'grace', t: "A year ago, I told you to think about your reputation. I framed that badly. I'm sorry. The firm should welcome questions like yours, and now it is." }] },
      { if: "S.flags.grace_condition!=='refused' && S.flags.grace_condition!=='accepted' && S.flags.grace_condition!=='thinking'", then: [{ c: 'grace', t: "I can't discuss specifics. I will say that people who raise concerns properly make this industry better." }] }
    ], else: [
      { c: 'grace', t: "I won't pretend I don't know what's being discussed in certain offices this month. Whatever you decided to do, or not do, is your business. I hope you're well." }
    ] },
    { choice: [
      { t: "Thank her, and leave it there.", add: { career: 1 } },
      { t: "Ask what protects people who raise concerns at Harbourline.", add: { grades: 1, career: 1 },
        then: [{ c: 'grace', t: "A confidential channel that goes to compliance, not to the deal team. A policy against retaliation that we enforce. And, apparently, people like you who test whether we mean it." }] },
      { t: "Tell her honestly how hard this year was.", req: { confidence: 40 }, add: { confidence: 2 },
        then: [{ c: 'grace', t: "I believe you. For what it's worth, hard and right often arrive together." }] }
    ], q: "Grace" },
    { go: 'c9_weekend' }
  ]
});
