/* Chapter 9 (stakes upgrade) — Part B: the Pinnacle Pay folder. The concern is related-party revenue (shared directors;
   revenue growing far faster than cash collected). It is never treated as a proven crime. Resolution is verifiable public
   evidence through proper channels (Dr. Farah Aziz at the school's Ethics & Integrity Office, Elaine Chua at Harbourline's
   compliance channel), or handing it to Priya and Menon, or stepping back. Allies can be protected or exposed.
   Sets c9_mystery ('reported' / 'handed_over' / 'stepped_back' / 'unresolved'), c9_review, c9_channel, u9_ev, u9_names. */
STORY.scenes(9, {
  u9_priya: [
    { fade: "Friday|Bugis kopitiam · 4:00 p.m." },
    { place: 'kopitiam' },
    { run: "var F=S.flags; F.u9_ev=(F.c6_evidence||0) + (F.c4_evidence==='public' ? 1 : 0) + (F.c5_priya==='ally' ? 1 : 0) + ((F.u9_job==='pp' && (F.u9_twist==='flagged' || F.u9_twist==='both' || F.u9_twist==='shared')) ? 1 : 0); F.u9_priya_guarded = !!F.priya_burned && F.c5_priya!=='ally'; F.u9_priya_ok = !F.u9_priya_guarded; F.u9_vn=0;" },
    { sms: 'priya', t: "Pinnacle Pay filed its annual accounts. They're public now. Kopitiam, 4 p.m.? I'll buy the kopi this time. Bring whatever you have." },
    { n: "Priya is already there: two kopi-o, a printed stack with coloured tabs, and the expression of someone who has rehearsed this conversation on the MRT." },
    { if: "S.flags.u9_priya_guarded", then: [
      { c: 'priya', t: "I'll be honest. I remember what happened last year. I'm here because the documents matter more than whether I trust you." },
      { choice: [
        { t: "Apologise properly, without excuses.", add: { confidence: 1 }, set: { u9_priya_ok: true, u9_apology: true },
          then: [{ c: 'priya', t: "...Thank you. That's the first time anyone has said that without a 'but' at the end. Okay. Let's work." }] },
        { t: "Keep it professional. Focus on the documents.", add: { grades: 1 },
          then: [{ c: 'priya', t: "Fine. Professional works. It's mostly what I want from people now anyway." }] }
      ], q: "Priya" }
    ], else: [
      { if: "S.flags.c5_priya==='ally'", then: [{ c: 'priya', e: 'smile', t: "You were one of the few people who didn't call me 'difficult' when I left the room. I noticed. I keep a list. It's short." }] }
    ] },
    { c: 'priya', t: "Rules. If anyone can't check it with public documents, we don't say it. Questions, not accusations. If it's real, the documents carry it. If they don't, we were wrong, and that's allowed." },
    { if: "S.flags.u9_job==='pp'", then: [{ th: "And I've seen it from the inside this week: Thai 'merchants' registered at Orchid's address. I didn't go looking. It was in the deck they asked me to make." }] },
    { if: "(S.flags.c6_evidence||0)>=2", then: [{ th: "I already have more than I expected: filings, notes, dates. A rumour turned into a folder." }] },
    { if: "S.flags.c6_evidence===1", then: [{ th: "I have one piece. A good one. Not enough on its own." }] },
    { if: "!S.flags.c6_evidence", then: [{ th: "I have almost nothing. A feeling, a footnote and a phone call from Grace I've never quite forgotten." }] },
    { choice: [
      { t: "\"Let's verify it properly. Together.\"", if: "S.flags.u9_priya_ok", set: { u9_path: 'together' }, add: { energy: -2 }, go: 'u9_verify' },
      { t: "\"I'll go through the filings myself and bring you what I find.\"", set: { u9_path: 'solo' }, add: { energy: -2 }, go: 'u9_verify' },
      { t: "\"Take what I have. You and Menon lead; I'll back you.\"", set: { u9_path: 'handover' }, go: 'u9_handover' },
      { t: "\"I can't carry this right now. I'm sorry.\"", set: { u9_path: 'step' }, go: 'u9_step' }
    ], q: "What do you do?" }
  ],

  u9_verify: [
    { place: 'library' },
    { if: "(S.flags.u9_vn||0) >= 2", go: 'u9_marcus' },
    { if: "(S.flags.u9_vn||0)===0", then: [
      { n: "The library, level four, Friday evening. The same table where you prepared for Menon's cold calls in first year. Now the spreadsheet has a different title: 'Facts only'." },
      { if: "S.flags.u9_path==='together'", then: [{ c: 'priya', t: "Every line gets a source anyone can check. And no adjectives. Adjectives are how people get sued." }] }
    ] },
    { choice: [
      { t: "Search the company registry for Pinnacle Pay's three biggest customers.", if: "!S.flags.u9_v_acra", set: { u9_v_acra: true }, inc: ['u9_vn', 'u9_ev'], add: { grades: 1, energy: -3 }, tag: "Public filings",
        then: [
          { n: "Four hours and S$33 in registry fees that Priya refuses to let you pay. Two of the three biggest customers, Orchid Merchant Services and Kestrel Retail Solutions, list directors who also sit on Pinnacle Pay's holding company." },
          { th: "Not proof of anything wrong on its own. Related parties are legal. Undisclosed ones are a question." }
        ] },
      { t: "Read the audited accounts line by line: revenue, receivables, cash from operations.", if: "!S.flags.u9_v_accounts", set: { u9_v_accounts: true }, inc: 'u9_vn', add: { energy: -4 }, tag: "Accounts",
        then: [
          { check: { stat: 'grades', dc: 50, label: 'Accounting',
            pass: [
              { n: "Revenue up 140%. Cash collected from customers up 11%. Receivables more than tripled. The related-party note is one vague sentence long." },
              { inc: 'u9_ev' },
              { th: "Menon's first-year cold call, in real life: growth and cash are different stories." }
            ],
            fail: [
              { n: "You misread a deferred-revenue line and chase nothing for an hour. Then you find the simple version: cash grew far slower than revenue. Useful. You just can't explain the detail yet." },
              { if: "S.flags.u9_path==='together'", then: [{ c: 'priya', t: "Receivables. Page forty-seven. That's the bridge. It took me a month the first time." }, { inc: 'u9_ev' }] }
            ] } }
        ] },
      { t: "Ask Thao to help with Vietnam's business registry for the supplier.", if: "!S.flags.u9_v_vn", set: { u9_v_vn: true, u9_thao_helped: true }, inc: ['u9_vn', 'u9_ev'], add: { energy: -2 }, tag: "Supplier",
        then: [
          { c: 'thao', t: "Saigon Ledger Tech. One of its directors co-founded Pinnacle Pay and left 'to pursue other interests' two years ago. I translated it twice to be sure. Please don't put my name on anything. My visa is very boring and I'd like it to stay that way." },
          { th: "A supplier linked to a founder, customers linked to insiders, and cash that doesn't arrive. Each piece is explainable. Together, they need explaining." }
        ] },
      { t: "Ask Menon to test your reasoning, without telling him what you hope he'll say.", if: "!S.flags.u9_v_menon", set: { u9_v_menon: true, u9_menon_check: true }, inc: 'u9_vn', add: { grades: 2 }, tag: "Method",
        then: [
          { place: 'menon_office' },
          { c: 'menon', t: "You have connections and a gap between revenue and cash. You have not found intent. Write what you can show. Leave the rest to people whose job it is to investigate." },
          { if: "S.flags.c4_menon==='evidence'", then: [{ c: 'menon', t: "You told me once that evidence comes before conclusions. Here is where we find out whether you meant it." }] },
          { if: "S.flags.c4_menon==='people'", then: [{ c: 'menon', t: "You told me once that people who raise concerns deserve protection. Use the proper channels. They exist for exactly this." }] },
          { place: 'library' }
        ] },
      { t: "Listen to the old recording of Marcus again.", if: "S.flags.marcus_recording && !S.flags.u9_v_rec", set: { u9_v_rec: true }, inc: 'u9_vn', tag: "Recording",
        then: [
          { n: "His voice, from a year ago, confident and vague. At midnight it sounds damning. In daylight, it's a man boasting at a party." },
          { th: "It would make this story about me, not the documents. Leave it out." }
        ] },
      { t: "That's enough. Write up what you have.", if: "(S.flags.u9_vn||0) >= 1", go: 'u9_marcus' }
    ], q: "Sources (choose up to two)" },
    { go: 'u9_verify' }
  ],

  u9_handover: [
    { place: 'menon_office' },
    { n: "Menon's office, door closed. Priya sits very upright. You put everything you have on the desk, which is either a folder or a single page, depending on how this year has gone." },
    { if: "(S.flags.c6_evidence||0)>=2", then: [{ c: 'menon', t: "This is careful work. Dates, sources, no adjectives. Thank you." }],
      else: [{ c: 'menon', t: "It isn't much alone. Combined with Priya's work, it may justify a proper review. That is all it needs to do." }] },
    { c: 'priya', t: "We'll take it to the Ethics & Integrity Office, and Menon will copy Harbourline's compliance channel. Your name stays out unless you want it in." },
    { choice: [
      { t: "\"Use my name. I'll answer any questions they have.\"", add: { confidence: 2 }, set: { u9_named: true } },
      { t: "\"Keep my name out. I trust you both.\"", add: { energy: 2 } }
    ], q: "Your name" },
    { c: 'menon', t: "One question before anything is sent. Thao's translation of the Vietnamese registry. Priya's notes from last year. Your summer observations. What goes in?" },
    { choice: [
      { t: "Public documents only. Anyone can check them; nobody gets exposed.", add: { grades: 1 }, set: { u9_hand_scope: 'public' },
        then: [{ c: 'menon', t: "Correct, and slightly less persuasive. Correct is usually slightly less persuasive. That is why it lasts." }] },
      { t: "Everything, including what people told you privately. It's stronger.", set: { u9_hand_scope: 'all', u9_ally_exposed: true },
        then: [{ c: 'priya', e: 'neutral', t: "Including my notes? I said you could use them to check things, not to submit them. ...Fine. It's done. But I'd have liked to be asked." }] }
    ], q: "What goes in" },
    { set: { c9_mystery: 'handed_over', c9_channel: 'menon', u9_names: 'theirs' } },
    { go: 'u9_outcome' }
  ],

  u9_marcus: [
    { if: "S.flags.u9_job==='pp' || S.flags.c6_marcus==='engaged'", then: [
      { place: 'club' },
      { n: "Saturday morning, a summons disguised as an invitation: brunch at Marcus's club in Tanglin. The tablecloths are thicker than your mattress." },
      { c: 'marcus', t: "I hear you've been reading our filings. Good. Curious people go far. I'd love to mentor you properly next year. Loyal people get looked after here." },
      { th: "Not a threat. Not nothing, either." }
    ], else: [
      { if: "S.flags.c6_marcus==='confronted'", then: [
        { sms: 'marcus', t: "Last time we spoke, you made some accusations. I hear you're still asking questions. My door is open if you'd like the facts from the source. Be careful with your reputation." }
      ], else: [
        { sms: 'marcus', t: "Hi {name}. A little bird says you're interested in Pinnacle Pay's numbers. Happy to walk you through them over coffee. No need to rely on gossip." }
      ] }
    ] },
    { choice: [
      { t: "Ask him, calmly, about the customers that share directors with his holding company.", req: { confidence: 45 }, add: { confidence: 2 }, set: { u9_asked_marcus: true },
        then: [
          { c: 'marcus', t: "Strategic partnerships. Every growing company has them. You're young. You'll understand how the real world works." },
          { th: "He didn't say they were disclosed. He didn't say what the terms are. He said I'm young." },
          { inc: 'u9_ev' }
        ] },
      { t: "Listen, say little, and write down exactly what he said afterwards, with the date.", add: { grades: 1 }, set: { u9_marcus_note: true },
        then: [{ n: "On the MRT home you type his words into your notes app, with the date and time. Not a recording. An honest record of what was said, by whom, where." }] },
      { t: "Decline politely, in writing. Keep it professional.", add: { energy: 2 },
        then: [{ me: "(email) Thank you, Marcus. I'll pass this time, but I appreciate the offer.", e: 'neutral' }] }
    ], q: "Marcus" },
    { go: 'u9_report' }
  ],

  u9_report: [
    { place: 'room' },
    { fade: "Saturday|Bugis · 1:40 p.m." },
    { n: "A document titled 'Facts only'. Two pages or six, and every line has a source beside it." },
    { choice: [
      { t: "Facts only: who the directors are, what the accounts show, and the questions that need answering.", add: { grades: 2 }, set: { u9_memo: 'facts' },
        then: [{ n: "It's dull to read. It's meant to be. Dull and accurate travels further than exciting and wrong." }] },
      { t: "Add your own conclusion: this looks like fraud.", add: { confidence: 1 }, set: { u9_memo: 'spec' },
        then: [{ th: "It feels good to type the word. It also turns facts into an accusation I can't prove." }] }
    ], q: "Writing the memo" },
    { if: "S.flags.u9_memo==='spec' && (S.flags.u9_path==='together' || S.flags.u9_menon_check)", then: [
      { n: "You send Priya the draft. Her reply arrives in under a minute: 'Delete the F-word. Not that one. The other one.'" },
      { choice: [
        { t: "Take it out. She's right.", set: { u9_memo: 'facts' }, add: { grades: 1 } },
        { t: "Keep it. Someone should say it plainly.", add: { confidence: 1 } }
      ], q: "Priya's edit" }
    ] },
    { n: "Then the question nobody warned you about: whose names go on it?" },
    { if: "S.flags.u9_thao_helped", then: [{ th: "Thao asked to stay out of it. Her visa, her career, her choice." }] },
    { c: 'priya', t: "(on the phone) My new audit firm doesn't know about last year. I'd like to keep it that way unless it truly matters. Your call. I mean that." },
    { choice: [
      { t: "Only your own name. Everyone who helped stays out of it.", set: { u9_names: 'mine' }, add: { confidence: 1 },
        then: [{ th: "If anyone asks where it came from, it came from me. The documents came from the public record. That's the whole point." }] },
      { t: "Use the confidential channel without any names, including yours.", set: { u9_names: 'none' }, add: { energy: 1 },
        then: [{ th: "Anonymous is safer. It's also easier to ignore. Both of those things are true." }] },
      { t: "Name everyone who helped. More names, more credibility.", set: { u9_names: 'all', u9_ally_exposed: true },
        then: [
          { n: "You send it. Priya's reply takes an hour, which is how you know." },
          { sms: 'priya', t: "I asked you not to. I understand why you did. I'm going to need a few weeks before I can say it's fine." },
          { add: { confidence: -1 } }
        ] }
    ], q: "Names" },
    { n: "Now: where does it go?" },
    { choice: [
      { t: "Harbourline's compliance channel. Harbourline is Pinnacle Pay's significant shareholder.", set: { c9_mystery: 'reported', c9_channel: 'harbourline' }, add: { confidence: 2 }, tag: "Report" },
      { t: "The school's Ethics & Integrity Office, because Marcus mentors students through the alumni programme.", set: { c9_mystery: 'reported', c9_channel: 'school' }, add: { confidence: 1, grades: 1 }, tag: "Report" },
      { t: "Both, with the same memo, so nobody can say it went to the wrong place.", req: { confidence: 45 }, set: { c9_mystery: 'reported', c9_channel: 'both' }, add: { confidence: 2 }, tag: "Report" },
      { t: "Give it to Priya and Menon to report together.", set: { c9_mystery: 'handed_over', c9_channel: 'menon' }, add: { energy: 2 } },
      { t: "Not yet. Sleep on it, maybe find more first.", set: { c9_mystery: 'unresolved' }, add: { energy: 3 } }
    ], q: "The channel" },
    { if: "S.flags.c9_mystery==='unresolved'", then: [
      { n: "You close the laptop. The folder goes in a drawer. Some nights you'll think about it; some nights you won't." },
      { set: { c9_review: false } },
      { go: 'u9_party' }
    ] },
    { if: "S.flags.c9_channel==='school' || S.flags.c9_channel==='both'", then: [
      { place: 'ethics_office' },
      { c: 'drfarah', t: "Thank you for coming in on a Saturday. I'm going to write down what you say, what you can show, and what you're inferring. Three different columns." },
      { if: "S.flags.u9_memo==='spec'", then: [{ c: 'drfarah', t: "This word. 'Fraud'. Can you show it? ...No. Then it goes in the third column, and the third column is the one people stop reading." }] },
      { if: "S.flags.u9_names==='all'", then: [{ c: 'drfarah', t: "And these names. Did they agree to be listed? ...I'll protect them as best I can. Names don't make facts truer. They only make people easier to find." }] },
      { c: 'drfarah', t: "I can't promise an outcome. I can promise this will be handled properly, and that raising a concern in good faith will not count against you here." }
    ] },
    { if: "S.flags.c9_channel==='harbourline' || S.flags.c9_channel==='both'", then: [
      { place: 'boardroom' },
      { c: 'elaine', t: "We take every report through this channel seriously, students included. You don't need to prove anything. Tell us what you saw and where it can be checked." },
      { if: "S.flags.u9_job==='pp' || S.flags.u9_job==='hl'", then: [{ c: 'elaine', t: "And to be clear: your summer role and any offer decision are separate from this. Retaliation would breach our policy, and I enforce our policies." }] }
    ] },
    { go: 'u9_outcome' }
  ],

  u9_outcome: [
    { run: "var F=S.flags; var s=(F.u9_ev||0) + (F.u9_memo==='spec' ? -1 : 1) + (F.u9_menon_check ? 1 : 0) + (F.u9_marcus_note ? 1 : 0); if(F.c9_mystery==='handed_over') s += 1; if(F.u9_names==='none') s -= 1; F.u9_strength=s; F.c9_review = s >= 4; F.u9_review = F.c9_review; F.u9_verdict_due=true;" },
    { fade: "Saturday|5:12 p.m." },
    { place: 'room' },
    { n: "An automatic reply, then a human one: 'Received. Your reference is NB-0829. We will respond within one week. Please keep this confidential while we assess it.'" },
    { th: "One week. The same week as the offers. Everything in my life has decided to resolve at once, like the last ten minutes of a K-drama." },
    { if: "S.flags.hl_call || S.flags.grace_condition || S.flags.u9_job==='hl'", then: [
      { sms: 'grace', t: "Grace Lee: I won't pretend I don't know something was submitted today. I can't discuss it. I'll say only this: a year ago I framed things badly. I'm sorry." },
      { choice: [
        { t: "Reply: \"Thank you. That means more than you'd think.\"", add: { career: 1 } },
        { t: "Reply: \"What protects the people who raise concerns at Harbourline?\"", add: { grades: 1 },
          then: [{ sms: 'grace', t: "A channel that goes to compliance, not the deal team. A policy against retaliation we enforce. And people like you, testing whether we mean it." }] }
      ], q: "Grace" }
    ] },
    { go: 'u9_party' }
  ],

  /* The verdict email, delivered in the last week (called from ch9_u_offer.js). */
  u9_verdict: [
    { fade: "Thursday|The email" },
    { place: 'room' },
    { set: { u9_verdict_due: false } },
    { if: "S.flags.c9_review", then: [
      { if: "S.flags.c9_mystery==='stepped_back'", then: [
        { n: "A forwarded email from Priya: she and Menon reported it themselves, properly." },
        { th: "It happened without me. That's fine. The right people looked. I didn't have to carry it to make it real." }
      ] },
      { n: "'Following concerns raised through appropriate channels, the board of Harbourline Capital will commission an independent review, by an external accounting firm, of revenue recognition and related-party transactions at Pinnacle Pay. Mr. Marcus Wee has stepped back from the alumni mentoring programme while it runs. No conclusions have been reached.'" },
      { th: "No conclusions have been reached. Exactly right. All anyone asked for was for someone qualified to look." },
      { if: "S.flags.c9_mystery!=='stepped_back' && S.flags.u9_priya_ok && !S.flags.u9_ally_exposed", then: [{ sms: 'priya', t: "They're doing it. A real review. I've read the email nine times. Thank you for doing it properly." }] },
      { if: "S.flags.u9_ally_exposed", then: [{ sms: 'priya', t: "They're doing it. Thank you. I'm still a bit angry with you about the names. Both of those things are true." }] },
      { memory: { id: 'u9_review', t: "No conclusions have been reached", d: "An independent review, because the facts were careful enough to be taken seriously." } }
    ], else: [
      { if: "S.flags.c9_mystery==='stepped_back'", then: [
        { n: "Nothing changes that you can see. Pinnacle Pay announces a Bangkok office. Marcus posts a sunrise with a caption about resilience." }
      ], else: [
        { n: "'Thank you for raising your concern. We have logged it and will assess it in line with our procedures.'" },
        { th: "Logged. Not ignored, not acted on. The evidence was thinner than it felt at midnight." },
        { if: "S.flags.u9_memo==='spec'", then: [{ th: "And I called it fraud. I can't prove that. Maybe that's why it reads like an opinion instead of a question." }] },
        { if: "S.flags.u9_names==='none'", then: [{ th: "Anonymous, with nobody to call back for questions. Safer. Easier to file away, too." }] },
        { sms: 'priya', t: "Logged is not nothing. It's on record now, with a date. If more comes out later, that matters." },
        { memory: { id: 'u9_logged', t: "On record", d: "The concern was logged. Sometimes that's where the long work begins." } }
      ] }
    ] },
    { go: 'u9_lastday' }
  ],

  u9_step: [
    { place: 'kopitiam' },
    { c: 'priya', e: 'neutral', t: "That's allowed, you know. You don't owe anyone a crusade. Especially not this week." },
    { choice: [
      { t: "\"I'll still support you, privately, whatever you decide.\"", add: { confidence: 1 }, set: { u9_step_support: true },
        then: [{ c: 'priya', t: "That's more than most people offered me last year." }] },
      { t: "\"I need to protect my own next year. I hope you understand.\"", add: { energy: 3 },
        then: [{ c: 'priya', t: "I do. Really." }] },
      { t: "Buy the kopi and ask how she's actually doing.", add: { energy: 1 }, set: { u9_step_support: true },
        then: [{ n: "For half an hour nobody mentions accounts. Priya talks about her audit job and a flatmate who labels his eggs. She laughs twice." }] }
    ], q: "Stepping back" },
    { set: { c9_mystery: 'stepped_back', c9_channel: 'none' } },
    { run: "var F=S.flags; F.c9_review = !!((F.u9_step_support && ((F.c6_evidence||0) >= 2 || F.c5_priya==='ally')) || (F.c5_priya==='ally' && (F.c6_evidence||0) >= 1)); F.u9_review=F.c9_review; F.u9_verdict_due=true;" },
    { memory: { id: 'u9_stepped_back', t: "Not your crusade", d: "You stepped back, and treated the person who didn't with kindness." } },
    { n: "Stepping back gives you back an evening you didn't know you'd been spending on worry. Valentina, sensing weakness, texts you the party playlist." },
    { choice: [
      { t: "Put the evening into Thursday-proofing your career instead: interview practice and reading.", add: { career: 2, energy: -2 } },
      { t: "Spend it with friends. Hawker dinner, your shout.", cost: { money: 40 }, add: { 'maya.friendship': 2, 'alex.friendship': 2, energy: 2 }, tag: "S$40" },
      { t: "Sleep. Actually sleep.", add: { energy: 8 } }
    ], q: "Your evening back" },
    { go: 'u9_party' }
  ]
});
