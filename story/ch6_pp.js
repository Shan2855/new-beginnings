/* Chapter 6 — Part D: the Pinnacle Pay thread turns from rumour into verifiable public-record evidence (c6_evidence 0–3)
   or the player stays out; Marcus (charming, slippery); May finals and preparation; Noah's graduation; the night before
   the internship; chapter end. A concern supported by public filings, never a proven crime. */
STORY.scenes(6, {
  c6_thread: [
    { fade: "March|Library, level 4 · 7:30 p.m." },
    { place: 'library' },
    { if: "S.flags.c5_priya==='ally' || S.flags.c4_evidence==='public' || S.flags.c4_evidence==='support'", then: [
      { sms: 'priya', t: "Registry session tonight? Library, level 4. Public records only. Facts in one column, assumptions in the other. I'll bring the pencils. You bring the scepticism." },
      { set: { c6_lead: 'priya' } }
    ], else: [
      { n: "In Forensic Analytics, or maybe just in the library, you've started sitting next to Thao, a quiet first-year who audited manufacturers in Vietnam for six years. Tonight she turns her laptop towards you." },
      { c: 'thao', t: "Pinnacle Pay's new accounts. Everybody in second year whispers about them. Nobody reads them. Shall we read them?" },
      { set: { c6_lead: 'thao' } }
    ] },
    { if: "S.flags.c6_job==='pp' || (S.flags.internship==='pp' && !S.flags.c6_withdrew)", then: [{ th: "I start at Pinnacle in June. If I do this at all, it's public information only, and nothing from inside, ever. Not a single document." }] },
    { if: "S.flags.c6_pp_terms==='broad'", then: [{ th: "And I agreed to keep 'past conversations' private. Public filings aren't conversations. Still. I feel the weight of that signature." }] },
    { if: "S.flags.c6_job==='hl'", then: [{ th: "And I'm joining Harbourline, which owns a large stake in Pinnacle. Which makes this either more important or much more awkward. Probably both." }] },
    { choice: [
      { t: "Help, with one rule: public records only, facts in one column.", add: { confidence: 1 }, set: { c6_in: 'yes' }, go: 'c6_ev_registry' },
      { t: "Help quietly: do the reading, keep your name out of it.", set: { c6_in: 'quiet' }, go: 'c6_ev_registry' },
      { t: "Stay out. Your plate is full, and this isn't your fight.", add: { energy: 3 }, set: { c6_in: 'no' }, go: 'c6_thread_out' }
    ], q: "Are you in?" }
  ],

  c6_ev_registry: [
    { if: "S.flags.c6_lead==='priya'", then: [
      { c: 'priya', t: "Singapore's company registry. Every company has a business profile: directors, shareholders, registered address. A few dollars a search. Anyone can do it. I just don't want to be the only one who did." }
    ], else: [
      { c: 'thao', t: "In Singapore there's a public registry. A few dollars for each company profile. Directors, addresses, dates. Auditors love it. It's very boring. Boring is good. Boring is evidence." }
    ] },
    { n: "Pinnacle's annual report lists its three biggest customers by name in the notes. The question is simple: who runs them?" },
    { choice: [
      { t: "Pull the three business profiles yourself and log each source, date and fee.", add: { grades: 1 }, set: { c6_e1: true },
        then: [
          { n: "Three PDFs. Eleven dollars and change. You build a table: company, director, appointment date, document reference." },
          { n: "Two of the three biggest customers share a director with Wee Family Holdings, Marcus's family investment company. It's all there in black and white, in documents anyone can buy." },
          { th: "That's not a crime. It's a related party. The real question is whether the people who invested were told clearly how much revenue came from companies like these." }
        ] },
      { t: "Ask someone you know at Pinnacle to send you the internal customer list.", add: { confidence: -1 }, set: { c6_e1_bad: true },
        then: [
          { if: "S.flags.c6_lead==='priya'", then: [{ c: 'priya', t: "No. Absolutely not. That's confidential, and it would put them at risk. We don't touch anything that isn't public. Ever." }], else: [{ c: 'thao', t: "No. That's confidential. In audit we'd call it a very bad idea with a very long investigation attached. Public only." }] },
          { th: "She's right. I knew it the moment I said it out loud." }
        ] },
      { t: "Search social media for gossip about the customers.",
        then: [{ n: "An hour of rumours, a blurry photo of a yacht, and a forum post in all capitals. Nothing you could ever stand behind." }] }
    ], q: "Who runs the customers?" },
    { go: 'c6_ev_accounts' }
  ],

  c6_ev_accounts: [
    { place: 'library' },
    { n: "Kenji appears, because Kenji can smell a chart from three floors away. 'Are you building a time series? I want to build the time series. Please let me build the time series.'" },
    { if: "S.flags.c6_elective==='forensic'", then: [{ th: "Week four of Forensic Analytics: 'Revenue is an opinion. Cash is a fact.' Let's look at the facts." }] },
    { choice: [
      { t: "Build a revenue-to-cash bridge: receivables and days of sales outstanding over three years.", add: { grades: 2 }, set: { c6_e2: true },
        then: [
          { n: "Kenji's chart, colour-coded, with a small fanfare when it renders. Days of sales outstanding, the average time customers take to pay: 48, then 71, then 163." },
          { c: 'kenji', t: "One hundred and sixty-three days. Customers are taking more than five months to pay. And the slowest payers are... oh. The same two names." },
          { th: "Revenue booked. Cash not arriving. From the two customers with the shared director. Menon's bridge, built out of public numbers." }
        ] },
      { t: "Compare the press releases with the filed accounts instead.", add: { career: 1 },
        then: [{ n: "The press releases are full of 'record growth' and 'transformational partnerships'. Interesting. But a company praising itself isn't evidence of anything. It's marketing." }] },
      { t: "Skip the numbers. The director overlap is enough.",
        then: [{ th: "Is it, though? Overlap tells me who. It doesn't tell me whether it matters. I'll regret skipping this." }] }
    ], q: "Revenue versus cash" },
    { go: 'c6_ev_supplier' }
  ],

  c6_ev_supplier: [
    { n: "One more thread. Pinnacle's biggest supplier for its Vietnam expansion, Saigon Ledger Services, gets paid in advance, every quarter, in growing amounts." },
    { c: 'thao', t: "Vietnam has a national business registry too. It's in Vietnamese, and it's terrible to search. I can read it. If you want." },
    { if: "S.flags.c6_pp_stream==='vietnam'", then: [{ th: "And from June I'll be working on exactly this supplier, inside Pinnacle. Anything I learn there stays there. This is public. That line matters more than anything." }] },
    { choice: [
      { t: "Ask Thao to help read the registry entry, credit her work, and keep her name private unless she agrees otherwise.", set: { c6_e3: true },
        then: [
          { n: "It takes her twenty minutes and three sighs. The supplier's legal representative shares a family name and a registered address with a company owned by Pinnacle's chief financial officer's family." },
          { c: 'thao', t: "This is a match worth asking about. Not a conclusion. Families share surnames. Addresses get reused. But an auditor would ask. Loudly." },
          { c: 'thao', t: "And thank you for asking about my name. In Hanoi, I learned what happens to the junior person whose name is on the email." }
        ] },
      { t: "Ask Thao to phone the supplier, pretending to be a potential customer.", add: { confidence: -1 },
        then: [{ c: 'thao', t: "No. That's pretexting. I'd lose my professional licence, and I'd deserve to. Public records, or nothing." }, { th: "Of course. What was I thinking? I was thinking like a thriller, not like an analyst." }] },
      { t: "Leave the supplier. Two threads are enough for now.",
        then: [{ th: "Maybe. There's always one more thread. Knowing when to stop is a skill too." }] }
    ], q: "The Vietnam supplier" },
    { go: 'c6_ev_memo' }
  ],

  c6_ev_memo: [
    { run: "var F=S.flags; F.c6_evidence = (F.c6_e1?1:0) + (F.c6_e2?1:0) + (F.c6_e3?1:0);" },
    { if: "S.flags.c6_evidence>=3", then: [{ n: "Three findings, all from public records, each with a source and a date. Shared directors. Cash that isn't arriving. A supplier with a family connection. None of it proves wrongdoing. All of it deserves an answer." }] },
    { if: "S.flags.c6_evidence===1 || S.flags.c6_evidence===2", then: [{ n: "Some findings, properly sourced. Not a story. A set of questions that someone with authority should be asking." }] },
    { if: "S.flags.c6_evidence===0", then: [{ n: "After all that, you have rumours, a feeling, and nothing you could put your name to. That's useful information too." }] },
    { if: "S.flags.c5_recording==='kept' || (S.flags.marcus_recording && S.flags.c5_recording!=='deleted')", then: [{ th: "The breakfast recording stays where it is. It's not evidence of anything in the accounts, and dragging it in would make this about me." }] },
    { choice: [
      { t: "Write a two-page fact memo: sources, dates, no adjectives. Share it only with Priya and Menon.", if: "S.flags.c6_evidence>=1", add: { grades: 1, career: 1 }, set: { c6_memo: 'written' },
        then: [{ n: "You delete the word 'suspicious' four times. In the end, the memo has no adjectives at all, just tables and document references. It's the most powerful thing you've ever written, and the most boring." }] },
      { t: "Ask Menon what a proper channel would even look like, before doing anything.", add: { confidence: 1 }, set: { c6_memo: 'ask' },
        then: [
          { place: 'menon_office' },
          { c: 'menon', t: "There are proper channels. The school's ethics office, if a student is worried. A shareholder's compliance or whistleblowing line. The regulator, if it comes to that. Each needs a documented concern, not a theory." },
          { c: 'menon', t: "And none of them needs you to post anything, call anyone a fraud, or be brave in public. Be accurate in private. Accuracy is the bravery." }
        ] },
      { t: "Post a thread online. People deserve to know.", add: { confidence: -1 }, set: { c6_memo: 'stopped', c6_post_risk: true },
        then: [
          { if: "S.flags.c6_lead==='priya'", then: [{ c: 'priya', t: "Please don't. If you post it, it becomes about you, and every fact gets lost in the noise. That's exactly what happened to me. Let it be boring and correct." }], else: [{ c: 'thao', t: "Please don't. Online, the facts become opinions in about four minutes. Then it's about you, not the accounts." }] },
          { n: "You close the draft without posting it. Your heart is pounding as if you had." }
        ] }
    ], q: "What now?" },
    { memory: { id: 'c6_facts', t: "Facts in one column", d: "Public records, sources and dates. Questions, not accusations." } },
    { go: 'c6_marcus' }
  ],

  c6_thread_out: [
    { n: "You tell them you're out. No speech. No guilt." },
    { if: "S.flags.c6_lead==='priya'", then: [{ c: 'priya', t: "That's fair. Honestly. You don't owe this to anyone. I'll still be here if anything changes. So will the filings." }], else: [{ c: 'thao', t: "Okay. It's not everyone's job. Thank you for not pretending to help and then disappearing. That's worse." }] },
    { run: "S.flags.c6_evidence = 0;" },
    { n: "March fills itself anyway. It always does." },
    { choice: [
      { t: "Help the Tans set up digital payments at their stall, so Mr. Tan stops lifting the till drawer.", add: { 'sophia.trust': 3, career: 1 }, set: { c6_out: 'tans' },
        then: [{ place: 'stall' }, { n: "One Saturday, a QR code, a laminated sign and a long argument with Mr. Tan about whether 'phone money' is real money. By lunchtime, half the customers pay by phone. Sophia watches her father's back unclench." }] },
      { t: "Help Noah write a proper business plan for the café contracts.", add: { 'noah.trust': 3, grades: 1 }, set: { c6_out: 'noah' },
        then: [{ place: 'kitchen' }, { n: "Twelve pages. Unit costs, café orders, a realistic forecast and a worst case. Rosie reads it upside down and says, 'Good. Now cook.'" }] },
      { t: "Protect your time: study, sleep, and enjoy your last free term.", add: { energy: 6, grades: 1 }, set: { c6_out: 'rest' },
        then: [{ n: "Long runs on Saturdays, early nights, a library carrel with your name practically on it. It's not exciting. It's the first term you've ever finished without feeling wrung out." }] }
    ], q: "A March of your own" },
    { if: "S.flags.c6_out==='tans'", then: [
      { c: 'sophia', e: 'shy', t: "You didn't have to do that. You just... did. My father said you're 'stubborn like me'. That's his highest compliment. Don't let it go to your head." },
      { choice: [
        { t: "“Tell him I'm coming back to fix the till drawer next.”", add: { 'sophia.friendship': 2 } },
        { t: "Ask Sophia how she's really doing with his health.", add: { 'sophia.trust': 2 }, set: { c6_sophia_truth: true },
          then: [{ c: 'sophia', e: 'sad', t: "Scared. Every day. I want Harbourline so badly partly because it pays enough to make him stop. Nobody knows that. Now you do." }] }
      ], q: "Sophia" }
    ] },
    { if: "S.flags.c6_out==='noah'", then: [
      { c: 'noah', e: 'smile', t: "A worst case. You wrote me a worst case. It's... survivable. I didn't know I needed to see that." },
      { choice: [
        { t: "Tell him the worst case is also the beginning of a real company.", add: { 'noah.trust': 2 } },
        { t: "Ask what would make him choose Penang instead.", add: { 'noah.friendship': 2 }, set: { c6_noah_truth: true },
          then: [{ c: 'noah', e: 'sad', t: "My mum's getting older. My dad won't say it, but he wants me home. That's the honest answer. It's not about the chilli at all." }] }
      ], q: "Noah" }
    ] },
    { if: "S.flags.c6_out==='rest'", then: [
      { sms: 'mum', t: "You sound different on the phone these days. Calmer. Whatever you are doing, keep doing it." },
      { choice: [
        { t: "Tell her it's the sleep. And the friends.", add: { confidence: 1 } },
        { t: "Tell her you're learning to say no to things.", add: { energy: 2 } }
      ], q: "Mum notices" }
    ] },
    { go: 'c6_marcus' }
  ],

  c6_marcus: [
    { fade: "April|Raffles Place · Coffee with Marcus" },
    { place: 'tower' },
    { sms: 'marcus', t: "Coffee? 8 a.m. tomorrow, the place downstairs from my office. Fifteen minutes. My treat, obviously." },
    { if: "S.flags.c6_evidence>=2", then: [{ th: "He knows. People talk. Somebody saw a registry search, or a chart, or a first-year looking pleased with herself." }] },
    { if: "S.flags.c6_job==='pp' || (S.flags.internship==='pp' && !S.flags.c6_withdrew)", then: [{ th: "My future boss, inviting me to coffee six weeks before I start. Nothing unusual. Nothing at all." }] },
    { n: "The café downstairs from Pinnacle's office is all pale wood and expensive silence. Every table has a person in a lanyard explaining something urgent to a laptop. Marcus has the corner table. Of course he does." },
    { n: "Marcus is charming. Of course he is. He remembers your coffee order from October. He asks about your family by name. He laughs at himself before you can." },
    { c: 'marcus', t: "I hear some students have discovered the word 'related'. In Asia, half of all business is family. Our related-party revenue is disclosed in the notes and audited by a perfectly respectable firm. It's all public. You've seen it." },
    { c: 'marcus', t: "I like curious people. I hire them. But curiosity without context hurts people. Priya's career, for example, didn't go the way it should have. I'd hate that for you." },
    { th: "Is that advice or a warning? He's built a sentence that could be either, and he knows it." },
    { choice: [
      { t: "Keep it short and professional. Accept nothing. Leave on time.", add: { confidence: 1 }, set: { c6_marcus: 'distance' },
        then: [{ me: "Thanks for the coffee, Marcus. I have class.", e: 'neutral' }, { c: 'marcus', t: "Of course. Busy people are my favourite people." }, { n: "Fifteen minutes exactly. You leave half the coffee. It was very good coffee." }] },
      { t: "Listen properly, ask open questions, and write careful notes afterwards.", add: { career: 1 }, set: { c6_marcus: 'engaged' },
        then: [
          { me: "Why did customer payment times stretch so much in the last year?", e: 'neutral' },
          { c: 'marcus', t: "Small businesses had a hard year. We carried them. That's what partners do. Our auditors were comfortable." },
          { th: "Some of that is probably true. 'Our auditors were comfortable' is a sentence. It isn't an answer." },
          { n: "On the MRT, you write down every sentence you remember, with the date and time. Not to use against him. To remember accurately." }
        ] },
      { t: "Put the facts to him calmly: the shared directors and 163 days to collect cash.", if: "(S.flags.c6_evidence||0) >= 2", add: { confidence: 2 }, set: { c6_marcus: 'confronted' }, tag: "Facts",
        then: [
          { n: "You say it in four sentences. No adjectives. Document references. He listens without interrupting, which is somehow worse." },
          { c: 'marcus', t: "Interesting homework. Genuinely. You've confused a coincidence with a conspiracy, but it's careful work." },
          { c: 'marcus', t: "A friendly suggestion: be very careful who you show it to. Not everyone will read it as kindly as I do." },
          { n: "He smiles, pays, and leaves first. His coffee is untouched. For the first time since you've known him, he forgot to finish something." }
        ] }
    ], q: "Marcus" },
    { if: "S.flags.c6_job==='pp' || (S.flags.internship==='pp' && !S.flags.c6_withdrew)", then: [
      { th: "Six weeks until I start there. After that conversation." },
      { choice: [
        { t: "Still join in June, with your rules: nothing from inside leaves, nothing from outside comes in.", add: { career: 1 }, set: { c6_pp_join: 'rules' },
          then: [{ th: "I'll do good work. I'll keep notes. I'll keep my two rules on a card in my wallet. If something is wrong, I'll use a proper channel, not a group chat." }] },
        { t: "Withdraw now, politely and in writing, before it starts.", add: { confidence: 2 }, set: { c6_pp_join: 'withdrew', c6_withdrew: true, c6_withdrew_from: 'pp', c6_late_next: 'may' },
          then: [{ n: "A short email to Tasha, copied to Marcus. 'After careful thought, I don't believe I'm the right fit for this role.' True, polite, final." }, { sms: 'tasha', t: "Understood. Thank you for telling us now and not on day one. Best of luck. (Privately: respect.)" }, { go: 'c6_late' }] }
      ], q: "Pinnacle in June?" }
    ], else: [
      { choice: [
        { t: "Tell Priya or Menon about the conversation, accurately and briefly.", if: "S.flags.c6_in==='yes' || S.flags.c6_in==='quiet'", add: { career: 1 }, set: { c6_told: true },
          then: [{ n: "A short message: what he said, when, and nothing else. 'Thank you,' comes back. 'Write it down and keep it. That's all for now.'" }] },
        { t: "Keep it to yourself and get on with term two.", add: { energy: 2 },
          then: [{ th: "Not every conversation needs to be reported. Some just need to be remembered." }] }
      ], q: "Afterwards" }
    ] },
    { go: 'c6_april' }
  ],

  c6_april: [
    { fade: "April|Marina Barrage · Kite-flying Sunday" },
    { place: 'bay' },
    { n: "Marina Barrage on a Sunday afternoon: a grassy roof above the water, families with picnic mats, and a sky full of kites shaped like fish, dragons and, inexplicably, a giant pink octopus." },
    { if: "['dating','slow'].includes(S.flags.relationship) && ['maya','alex','sophia'].includes(S.flags.date_with)", then: [
      { n: "Your partner brought the kite. It's a cheap plastic eagle that refuses to fly, which feels like a metaphor neither of you wants to examine." },
      { if: "S.flags.date_with==='maya'", then: [
        { c: 'maya', e: 'shy', t: "So. My small-weddings idea has a client. An actual couple. A July wedding in a garden in Sentosa. I said yes before I could panic." },
        { c: 'maya', e: 'neutral', t: "Which means this summer, I'll be busy too. Properly busy. I need you to be okay with me not always being the one who makes time. I'm always the one who makes time." }
      ] },
      { if: "S.flags.date_with==='alex'", then: [
        { c: 'alex', e: 'neutral', t: "Okay. No bit. This summer I'm going to work stupid hours on Hawkr. I don't want you to feel like the second start-up in my life." },
        { c: 'alex', e: 'shy', t: "I'm bad at this part. The part where I ask for something. So I'm asking: can we decide what 'us' looks like in July, before July decides for us?" }
      ] },
      { if: "S.flags.date_with==='sophia'", then: [
        { c: 'sophia', e: 'neutral', t: "I've made it to the final round for a summer role. And my father's back is worse. And we're both about to work very long hours." },
        { c: 'sophia', e: 'shy', t: "I plan everything. Let me plan this. Not to control it. Just so I'm not guessing what you need, and you're not guessing what I need." }
      ] },
      { choice: [
        { t: "Agree to one protected day together every week, whatever the summer brings.", run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+3); S.rel[k].romance=Math.min(100,S.rel[k].romance+1); }", set: { c6_heart: 'protected' },
          then: [{ n: "You shake on it, solemnly, like two diplomats. Then you both laugh. It's a small promise. You both intend to keep it, which is the only kind worth making." }] },
        { t: "Be honest: you don't know what the summer will look like, and you'd rather promise less and keep it.", run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+3); }", set: { c6_heart: 'honest' },
          then: [{ n: "They think about it for a long moment. 'Promise less, keep it,' they repeat. 'That's the most romantic unromantic thing anyone's ever said to me.'" }] },
        { t: "Tell them you're proud of what they're building, and ask what they need from you.", run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+2); S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2); }", set: { c6_heart: 'support' },
          then: [{ n: "Nobody has asked them that this year. You can tell by how long it takes them to answer. When they do, it's simple: 'Text me at lunch. Even if it's just a photo of your sandwich.'" }] }
      ], q: "Planning the summer together" },
      { n: "Then, against all odds and physics, the plastic eagle catches a gust and climbs. It wobbles, steadies, and hangs there above the water like it always meant to." },
      { choice: [
        { t: "Kiss them while the eagle's up there.", if: "S.flags.relationship==='dating'", run: "var k=S.flags.date_with; if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+3);", set: { c6_kite: 'kiss' },
          then: [{ n: "A child nearby says 'eww'. Neither of you cares. The eagle stays up for nearly a minute, which is a personal best for the eagle." }, { memory: { id: 'c6_eagle', t: "The plastic eagle", d: "It flew, eventually. So did we." } }] },
        { t: "Hold the string together and let it fly.", run: "var k=S.flags.date_with; if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+2);", set: { c6_kite: 'string' },
          then: [{ n: "Four hands on one cheap string. You don't talk. The eagle doesn't need commentary." }] },
        { t: "Take a ridiculous photo of them chasing the kite when it crashes.", run: "var k=S.flags.date_with; if(S.rel[k]) S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2);", set: { c6_kite: 'photo' },
          then: [{ n: "It crashes into a bush. They chase it in sandals. The photo becomes your phone background for the rest of the year." }] }
      ], q: "The eagle flies" }
    ], else: [
      { if: "(S.flags.c5_signal==='lean' || S.flags.c5_signal==='asked') && S.flags.c5_cand", then: [
        { n: "You're here because someone texted: 'Kites at the Barrage on Sunday? Not a date. Unless it is. No pressure. Bring snacks.' It was the person from under the umbrella in October." },
        { if: "S.flags.c5_cand==='maya'", then: [{ c: 'maya', e: 'shy', t: "I said 'not a date' because I panicked. I've been panicking since October. Mostly in a nice way." }] },
        { if: "S.flags.c5_cand==='alex'", then: [{ c: 'alex', e: 'flirty', t: "For the record, I said 'not a date' to give you an exit. I have since been told by Bee that this is cowardice. Bee is right." }] },
        { if: "S.flags.c5_cand==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I'll be direct. I put 'not a date' in my calendar. Then I deleted 'not'. Then I put it back. I don't know which version is true. Do you?" }] },
        { choice: [
          { t: "“Let's call it a date. I'd like that.”", run: "var k=S.flags.c5_cand; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+3); S.rel[k].trust=Math.min(100,S.rel[k].trust+1); }", set: { c6_spark: 'date' },
            then: [{ n: "They grin so widely they have to look at the kite to recover. The rest of the afternoon is easier than it has any right to be." }, { run: "S.flags.c6_spark_with = S.flags.c5_cand;" }] },
          { t: "“I really like being your friend. Can it be that, happily?”", run: "var k=S.flags.c5_cand; if(S.rel[k]){ S.rel[k].friendship=Math.min(100,S.rel[k].friendship+3); S.rel[k].trust=Math.min(100,S.rel[k].trust+1); }", set: { c6_spark: 'friends' },
            then: [{ n: "A breath. Then a real smile. 'Happily,' they say. 'Thank you for being clear. That's rarer than kites.'" }] },
          { t: "“I'm not ready for anything right now. But I'm glad you asked.”", run: "var k=S.flags.c5_cand; if(S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+2); }", set: { c6_spark: 'not_now' },
            then: [{ n: "'Not now is an answer,' they say. 'A good one, honestly.' And then you fly the kite anyway, because the kite didn't ask anyone's permission." }] }
        ], q: "Not a date?" }
      ], else: [
        { n: "Valentina organised it. Of course she did. Twelve classmates, three picnic mats, four kites and a cooler of drinks with a laminated sign that says 'TAKE ONE, NOT FOUR, KENJI'." },
        { choice: [
          { t: "Teach Kenji to fly a kite. He has never flown one. He has modelled kite aerodynamics.", add: { confidence: 1 }, set: { c6_spark: 'kenji_kite' },
            then: [{ c: 'kenji', t: "The model said this would work. The model did not account for wind. The model is a liar." }, { n: "Ten minutes later, his dragon is the highest kite on the roof. He takes forty photos of it." }] },
          { t: "Lie on the grass with Noah and talk about what happens after May.", add: { 'noah.trust': 2 }, set: { c6_spark: 'noah_talk' },
            then: [{ c: 'noah', e: 'sad', t: "Penang or here. Family or chilli. Everyone keeps saying 'follow your heart'. My heart's an idiot. It wants both." }] },
          { t: "Just watch the sky. Sometimes not doing anything is the whole point.", add: { energy: 5 }, set: { c6_spark: 'sky' },
            then: [{ n: "The pink octopus kite drifts past, absurd and serene. You decide it's the best thing you've seen all year." }] }
        ], q: "A Sunday on the roof" },
        { choice: [
          { t: "Take a group photo before everyone leaves.", add: { 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1 }, memory: { id: 'c6_kites', t: "Kites at the Barrage", d: "Twelve classmates, one octopus kite, and a laminated sign for Kenji." } },
          { t: "Stay until sunset, after the others go.", add: { energy: 2, confidence: 1 },
            then: [{ n: "The water turns gold, then pink, then a deep, glowing blue. The city lights come on across the bay, one by one, like someone remembering things." }] }
        ], q: "Before you go" }
      ] }
    ] },
    { go: 'c6_home' }
  ],

  c6_home: [
    { fade: "April|Bugis · A call home" },
    { place: 'room' },
    { n: "Sunday night, the regular video call. Papa has learned to hold the phone the right way up. Mum has learned to stand further back. Progress on both sides." },
    { c: 'mum', t: "Beta. Papa and I were talking. After you graduate, next year. You will come home? Or stay there? We're not asking for us. Okay, we are asking a little for us." },
    { choice: [
      { t: "“I want to try building a life here, at least for a few years.”", add: { confidence: 1 }, set: { c6_home_plan: 'stay' },
        then: [{ c: 'mum', t: "Okay. A few years. Singapore is not so far. Four hours. Papa says three hours forty minutes. He has checked." }] },
      { t: "“Honestly, I don't know yet. I'll tell you when I do.”", set: { c6_home_plan: 'unsure' },
        then: [{ c: 'mum', t: "Don't know is an honest answer. I prefer it to a fake one. But tell me first. Before Aunty Sunita." }] },
      { t: "“Home, probably. Eventually. I miss you.”", add: { energy: 2 }, set: { c6_home_plan: 'home' },
        then: [{ n: "Mum doesn't say anything for a moment. Papa clears his throat very loudly and says the TV is too loud, even though it's off." }] }
    ], q: "After graduation" },
    { if: "['sp','ib','ai','tech','pp','hl'].includes(S.flags.c6_job) || (S.flags.c6_path==='acc' && ['sp','ib','ai','tech','pp'].includes(S.flags.internship))", then: [
      { c: 'mum', t: "And the internship. Papa told the whole building how much it pays. I told him not to. He told them twice." },
      { choice: [
        { t: "Offer to send a little home each month once you're paid.", set: { c6_send_home: 'monthly' },
          then: [{ c: 'mum', t: "No need. ...Okay, a small amount, for Papa's knee physio. Only small. Only after you've paid rent and eaten properly." }] },
        { t: "Explain you'll save first, then help when you've got a cushion.", add: { grades: 1 }, set: { c6_send_home: 'save_first' },
          then: [{ c: 'mum', t: "Very sensible. Your Papa never saved anything until he was forty. Don't tell him I said that." }] },
        { t: "Tell her you'd like to take them on a trip when the summer's over.", set: { c6_send_home: 'trip' },
          then: [{ c: 'mum', t: "A trip! Papa wants to see the gardens with the big trees. The super trees. He has watched a video eleven times." }] }
      ], q: "Money and home" }
    ], else: [
      { c: 'mum', t: "And the summer. You are working with your friend? Or the professor? Or resting? Papa wants to know what to tell the building." },
      { choice: [
        { t: "Explain honestly why this summer pays less, and why it's still worth it.", add: { confidence: 2 }, set: { c6_send_home: 'explained' },
          then: [{ c: 'mum', t: "You sound sure. When you sound sure, I am sure. Papa will tell the building you are 'in business'. He says it sounds important." }] },
        { t: "Keep it vague: “Working on some projects.”", set: { c6_send_home: 'vague' },
          then: [{ c: 'mum', t: "Projects. Okay. Very mysterious. Your cousin also says 'projects'. Your cousin is unemployed." }] }
      ], q: "Explaining the summer" }
    ] },
    { go: 'c6_may' }
  ],

  c6_may: [
    { fade: "May|Finals, farewells and folders" },
    { place: 'library' },
    { n: "May in Singapore is the hottest month, and it behaves like it knows. The air outside the library is so thick you could slice it. Inside, the aircon is set to 'meat locker', and everyone studies in hoodies in a tropical country." },
    { n: "Term-two finals arrive with the subtlety of a thunderstorm. The second-years are graduating in three weeks. Everyone is studying, packing, crying or all three at once." },
    { choice: [
      { t: "Study steadily, a few hours a day, with proper sleep.", add: { grades: 3, energy: 2 }, set: { c6_finals: 'steady' },
        then: [{ n: "Five lines on an index card again: margin not revenue; households not people; what else changed; compare like with like; read the footnote. Menon's course, in twenty-two words. You pass everything comfortably." }] },
      { t: "Cram everything into the final week.", add: { grades: 2, energy: -8 }, set: { c6_finals: 'cram' },
        then: [{ n: "Five nights, seven energy drinks, one moment where you explain cohort analysis to a pigeon. You pass. You don't remember how." }] },
      { t: "Balance revision with Noah's last weeks in the flat.", add: { grades: 2, 'noah.friendship': 3 }, set: { c6_finals: 'balance' },
        then: [{ c: 'noah', e: 'smile', t: "Quiz me on anything. I graduate in three weeks and I no longer know any finance. I only know chilli. Ask me about chilli." }] }
    ], q: "Term-two finals" },
    { place: 'room' },
    { n: "Then, the small practical question every intern faces: what do you actually wear on day one?" },
    { if: "['noah','hawkr','research','none'].includes(S.flags.c6_job)", then: [{ th: "My summer is more apron, hoodie or highlighter than blazer. Still. One proper outfit for meetings wouldn't hurt." }] },
    { choice: [
      { t: "Buy a few new work outfits at a department store.", cost: { money: 220 }, add: { confidence: 3 }, set: { c6_wardrobe: 'new' },
        then: [{ n: "Two shirts, one jacket, trousers that fit. The tailor at Bugis Junction pins the hems and says 'very professional', which you choose to believe." }] },
      { t: "Thrift and alterations: a vintage shop in Bugis and a good tailor.", cost: { money: 45 }, add: { confidence: 2 }, set: { c6_wardrobe: 'thrift' },
        then: [{ n: "A navy blazer that someone loved for a decade, taken in by an auntie who works faster than any machine. It looks better than new. It has a story." }] },
      { t: "Borrow and remix what you already own. Free.", add: { confidence: 1 }, set: { c6_wardrobe: 'remix' },
        then: [{ n: "Noah lends you a belt. Maya lends you a scarf by courier from wherever she is. Sophia sends a link to an ironing tutorial with the message 'please'. It works." }] }
    ], q: "Day-one clothes" },
    { n: "One last week before it all begins." },
    { choice: [
      { t: "Prepare properly: read up on the team, the sector and the first project.", add: { energy: -3, career: 1 }, inc: ['c6p', 'c6p'], set: { c6_lastweek: 'prep' },
        then: [{ n: "A notebook with three sections: what I know, what I don't, what I'll ask in week one. The third section is the longest. That's correct." }] },
      { t: "Light prep: one evening of reading, then rest.", add: { energy: 3 }, inc: 'c6p', set: { c6_lastweek: 'light' },
        then: [{ n: "You read for one focused evening and then close the laptop. Enough is a number. You found it." }] },
      { t: "Rest completely. You'll learn on the job.", add: { energy: 8 }, set: { c6_lastweek: 'rest' },
        then: [{ n: "You sleep, swim, eat, and spend a whole afternoon at the East Coast doing absolutely nothing. You arrive at June rested, if not exactly prepared." }] }
    ], q: "The last week of May" },
    { go: 'c6_grad' }
  ],

  c6_grad: [
    { fade: "Late May|Graduation day" },
    { place: 'grad_hall' },
    { n: "Noah in a graduation gown that's slightly too long, tripping only twice on the way up. Aunty Rosie in her best batik, cheering louder than everyone's parents combined. And Noah's parents, up from Penang, quiet and proud and slightly overwhelmed." },
    { if: "S.flags.c5_rift==='noah' && !S.flags.c5_rift_fixed", then: [{ th: "We never properly fixed October. Today isn't the day to bring it up. Today is the day to show up." }] },
    { c: 'noah', e: 'laugh', t: "I DID IT. I'm a Master of Business Administration. I administrate businesses now. Mostly a chilli one. Mostly badly." },
    { choice: [
      { t: "Give him the first label you designed for the jars, framed. Free, sentimental, perfect.", add: { 'noah.friendship': 3 }, set: { c6_gift: 'label' },
        then: [{ c: 'noah', e: 'shy', t: "The napkin one. You kept the napkin one. Rosie, look. They kept the napkin one. ...I'm not crying, it's the gown, it's very warm." }] },
      { t: "Give him a proper chef's knife, engraved.", cost: { money: 60 }, add: { 'noah.friendship': 3, 'noah.trust': 1 }, set: { c6_gift: 'knife' },
        then: [{ c: 'rosie', t: "Good knife. Japanese steel. My husband had one like this. Noah, you lose this knife, I lose you." }] },
      { t: "Write him a letter: everything you'd never say out loud.", add: { 'noah.trust': 3 }, set: { c6_gift: 'letter' },
        then: [{ n: "He reads it in the corner of the hall, back turned to everyone. Then he folds it very carefully and puts it in his inside pocket, next to his heart, and doesn't say a word about it. He doesn't need to." }] }
    ], q: "A graduation gift" },
    { n: "Noah's mother finds you by the photo wall. She's small, precise, and holds your hand while she talks, the way Mum does." },
    { c: 'noah', t: "(from across the room, mouthing) Sorry. She's going to ask you something. I'm so sorry." },
    { n: "'Rosie says the chilli is selling,' she says. 'Noah's uncle has a good job for him in Penang. I want to know from someone who isn't his auntie and isn't him. Is this chilli business serious?'" },
    { choice: [
      { t: "“It's real, Aunty. It pays its way, and he's genuinely good at it.”", add: { 'noah.trust': 3 }, set: { c6_noah_mum: 'backed' },
        then: [{ n: "She studies your face for a long time. Then she nods once, exactly like Rosie does. 'Okay,' she says. 'Then I will stop asking Rosie and start asking him.'" }] },
      { t: "“That's his to answer, Aunty. But he's brilliant, and he's thought about it carefully.”", add: { 'noah.trust': 2 }, set: { c6_noah_mum: 'deferred' },
        then: [{ n: "'You protect him,' she says. 'Good. Someone should, here.' She squeezes your hand and goes to find her son." }] },
      { t: "“Honestly? It's risky. But so is every job worth having.”", add: { confidence: 1 }, set: { c6_noah_mum: 'honest' },
        then: [{ n: "'Risky,' she repeats, and to your surprise she smiles. 'His father also did something risky once. He married me.'" }] }
    ], q: "Noah's mother" },
    { if: "S.flags.c5_rift==='noah' && !S.flags.c5_rift_fixed && S.flags.c6_noah_mum==='backed'", then: [
      { c: 'noah', e: 'shy', t: "My mum told me what you said. About the chilli. After October I thought... anyway. Thank you. We're good. We're really good." },
      { set: { c5_rift_fixed_late: true } },
      { add: { 'noah.trust': 2 } }
    ] },
    { n: "Across the hall, another gown: Priya, graduating too, alone except for a younger brother holding a bouquet upside down. She sees you and hesitates, then walks over." },
    { if: "S.flags.c5_priya==='ally' || (S.flags.c6_evidence||0) >= 1", then: [
      { c: 'priya', t: "Last year I thought I'd graduate as 'the difficult one'. Today two people told me my memo on the case competition was the reason they read footnotes now. One of them was a professor." },
      { c: 'priya', t: "I start a new job in July. I'm not saying where yet. Somewhere that pays people to ask questions. Imagine that." }
    ], else: [
      { c: 'priya', t: "Congratulations to your roommate. And thank you for not believing everything people said about me this year. Or for not repeating it, at least. That's more than most." }
    ] },
    { choice: [
      { t: "“You asked a fair question when nobody wanted to hear it. That matters.”", add: { confidence: 1 }, set: { c6_priya_bye: 'respect' },
        then: [{ c: 'priya', t: "...Okay. I'm going to go and cry near the photo wall now. Normal graduation crying. Not because of you. A bit because of you." }] },
      { t: "Ask if you can stay in touch, properly, after she leaves.", add: { career: 1 }, set: { c6_priya_bye: 'touch' },
        then: [{ c: 'priya', t: "Yes. Facts, kopi and terrible career gossip. In that order." }] },
      { t: "Offer to take a photo of her and her brother.", add: { energy: 1 }, set: { c6_priya_bye: 'photo' },
        then: [{ n: "You take eleven. In the last one, her brother finally turns the bouquet the right way up and Priya laughs, properly, for the first time since you've known her." }] }
    ], q: "Priya, graduating" },
    { c: 'noah', e: 'smile', t: "Real news, quickly, before Rosie makes a speech: my uncle's offer in Penang is still open. And a café chain here wants two hundred jars a week. I don't have to decide today. I'm deciding not to decide today. It's a strategy." },
    { memory: { id: 'c6_noah_grad', t: "Noah's graduation", d: "A gown too long, Rosie too loud, and a decision he's allowed to make later." } },
    { go: 'c6_end' }
  ],

  c6_end: [
    { fade: "Sunday night|Bugis · 10:40 p.m. · The night before" },
    { place: 'bedroom' },
    { run: "var F=S.flags; if(!F.c6_job) F.c6_job = (F.internship && ['sp','ib','ai','tech','pp','hawkr','hl','research','noah'].indexOf(F.internship)>=0) ? F.internship : 'none';" },
    { n: "Tomorrow, it starts. A bag by the door. An alarm set twice. A city outside the window doing what it always does: glowing, humming, refusing to sleep." },
    { n: "You lay out tomorrow's clothes on the chair like a child before the first day of school. Lanyard pouch, charger, a notebook with three sections, a pen that works and a backup pen that also works, because you have learned things this year." },
    { n: "In the kitchen, Noah is labelling jars at eleven at night because he says it calms him. Through the wall you can hear him talking to them. 'You're going to a café in Tiong Bahru. Be brave. Be spicy.'" },
    { if: "S.flags.c6_resolution==='save'", then: [{ th: "January's resolution: save a little every month. The fridge sheet says I managed four months out of five. Noah has drawn a star next to it." }] },
    { if: "S.flags.c6_resolution==='sleep'", then: [{ th: "January's resolution: seven hours a night. Noah's fridge sheet says 'mostly'. Mostly is honest." }] },
    { if: "S.flags.c6_resolution==='brave'", then: [{ th: "January's resolution: one scary thing a week. Noah can swim now, badly. I'm the reason. I'm counting that." }] },
    { if: "S.flags.c6_job==='sp'", then: [{ th: "Strand & Pike, 9 a.m. Terrible coffee with Daniel. A partner who hates unexamined assumptions. I'll fit right in." }] },
    { if: "S.flags.c6_job==='ib'", then: [{ th: "Crane Whitfield, 8 a.m. Three shirts ironed. Victor's protected weekend, enforced badly. My balance sheets balance." }] },
    { if: "S.flags.c6_job==='ai'", then: [{ th: "Lumen AI. Two espresso machines with names, a hospital pilot, and Inès saying 'bien' when things go right." }] },
    { if: "S.flags.c6_job==='tech'", then: [{ th: "Tessera. A badge, a laptop, a team, and a free lunch I've been warned about three times." }] },
    { if: "S.flags.c6_job==='pp'", then: [{ th: "Pinnacle Pay. Twelve thousand a month. Two rules on a card in my wallet. Eyes open." }] },
    { if: "S.flags.c6_job==='hawkr'", then: [{ th: "Hawkr. A loft in Bugis, a kettle named 'Series A', Uncle Lim on speed dial, and Alex at the next desk." }] },
    { if: "S.flags.c6_job==='hl'", then: [{ th: "Harbourline Capital. The fortieth floor. Grace asked me to have a real answer for why I said yes. I'm still working on it." }] },
    { if: "S.flags.c6_job==='research'", then: [{ th: "Menon's office, Monday. A stack of annual reports and the instruction to find the ones that are 'lying politely'. A highlighter. Scepticism." }] },
    { if: "S.flags.c6_job==='noah'", then: [{ th: "Rosie's Kitchen, 6 a.m. Not 4 a.m. Noah promised. Partners. A real, small, spicy company." }] },
    { if: "S.flags.c6_job==='none'", then: [{ th: "No office tomorrow. A summer to rest, think and search properly. Wendy's list. My own list. That's a plan too." }] },
    { if: "S.flags.c6_withdrew", then: [{ th: "And I walked away from something this year, honestly and on time. I don't regret it. I'm a little proud of it." }] },
    { if: "['dating','slow'].includes(S.flags.relationship) && ['maya','alex','sophia'].includes(S.flags.date_with)", then: [
      { if: "S.flags.date_with==='maya'", then: [{ sms: 'maya', t: "Big day tomorrow!! Wear the scarf. Text me at lunch. If you don't, I'll assume you've been promoted to CEO and forgotten me." }] },
      { if: "S.flags.date_with==='alex'", then: [{ sms: 'alex', t: "go to sleep. you're going to be great. i'm saying this as someone who is not sleeping and also great" }] },
      { if: "S.flags.date_with==='sophia'", then: [{ sms: 'sophia', t: "I've made you a list of first-day tips. It's twelve items. Item one: you don't need the list. Goodnight." }] }
    ] },
    { if: "S.flags.c5_family==='honest'", then: [{ sms: 'mum', t: "Beta, all the best for tomorrow. Tell me everything after. Even the boring parts. Especially the boring parts." }], else: [{ sms: 'mum', t: "All the best for tomorrow. Eat breakfast. Papa says wear a proper shirt. I said you know. Do you know?" }] },
    { if: "S.flags.c6_evidence>=1", then: [{ sms: 'priya', t: "Big week for both of us. Keep your head down, your notes careful, and your evenings yours. The facts will keep." }] },
    { choice: [
      { t: "Lights out early. Tomorrow-you deserves a rested brain.", add: { energy: 6 }, set: { c6_lastnight: 'sleep' },
        then: [{ n: "You lie in the dark listening to Noah humming in the kitchen and a bus sighing on the road below. Sleep comes faster than you expected." }] },
      { t: "Quick supper at the prata shop with whoever's still awake.", cost: { money: 8 }, add: { energy: 2, 'noah.friendship': 1, confidence: 1 }, set: { c6_lastnight: 'supper' },
        then: [{ place: 'prata' }, { n: "Noah, two other housemates from upstairs and Valentina, who 'was in the area', which nobody believes. Coin prata and teh halia and toasts to 'whatever tomorrow is'." }] },
      { t: "Call someone you love and tell them you're nervous.", add: { confidence: 2 }, set: { c6_lastnight: 'call' },
        then: [{ n: "Saying 'I'm nervous' out loud makes it half the size. They say what people who love you say: you'll be fine, you've worked for this, eat breakfast." }] }
    ], q: "The last night" },
    { place: 'bedroom' },
    { choice: [
      { t: "This summer, learn as much as you possibly can.", add: { career: 1 }, set: { c6_summer: 'learn' } },
      { t: "This summer, protect time for the people who matter.", add: { confidence: 1 }, set: { c6_summer: 'people' } },
      { t: "This summer, save money and build a cushion.", add: { grades: 1 }, set: { c6_summer: 'save' } }
    ], q: "One promise to yourself" },
    { run: "var F=S.flags, j=F.c6_job; var std={sp:8500,ib:10500,ai:7000,tech:9000,pp:12000,hl:10500,research:2200,noah:1800,none:0}; var pay=std[j]||0; if(j===F.c6_ch3_job && j!=='hawkr' && F.intern_pay) pay=F.intern_pay; if(j==='hawkr'){ if(F.c6_hawkr_raised===undefined) F.c6_hawkr_raised = !!(F.vc_contact||F.hawkr_prize||F.sprint_win); pay = F.c6_hawkr_raised ? 1500 : 0; } F.c6_pay=pay; var p=F.c6p||0; F.c6_prep = p>=5 ? 'strong' : (p>=2 ? 'ok' : 'thin'); if(!F.c6_withdrew) F.c6_withdrew=false; if(typeof F.c6_evidence!=='number') F.c6_evidence=0; if(!F.c6_marcus) F.c6_marcus='distance';" },
    { if: "S.flags.c6_prep==='strong'", then: [{ th: "I've prepared properly. Whatever happens tomorrow, it won't be because I didn't do the work." }] },
    { if: "S.flags.c6_prep==='thin'", then: [{ th: "I haven't prepared as much as I meant to. I'll ask good questions. Good questions cover a lot." }] },
    { memory: { id: 'c6_end_eve', t: "The night before", d: "A bag by the door, an alarm set twice, and a summer about to begin." } },
    { set: { c6_complete: true } },
    { n: "You turn off the light. Somewhere below, the city hums its one long note. Tomorrow, you start." },
    { end: true }
  ]
});
