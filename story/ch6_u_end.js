/* Chapter 6 stakes upgrade — Part D: Holi on the lawn, the Pinnacle Pay evidence thread (public records only;
   c6_evidence 0–3, c6_marcus), May finals, the pre-work deadline that collides with Noah's and Priya's graduation
   (u6_deadline), and the pre-internship twist grounded in the accepted employer (u6_twist). Ends the chapter, setting
   c6_pay, c6_prep and the remaining legacy defaults. No internship salary is credited in this chapter. */
STORY.scenes(6, {
  u6_holi: [
    { fade: "March|Campus Green · Holi" },
    { place: 'lawn' },
    { n: "Maya has organised Holi on the Campus Green. Two hundred people in white clothes that will never be white again, buckets of coloured powder, water guns, a dhol drummer, and a sign reading NO MERCY written in pink." },
    { if: "S.flags.u6_result==='reject' || S.flags.u6_second_result==='reject'", then: [{ th: "After the month I've had, being hit in the face with green powder by people who love me is exactly the right kind of violence." }] },
    { if: "S.flags.u6_favour==='maya'", then: [{ n: "You co-ran this. Forty buckets, two hundred kilos of powder, one permit from campus security that took six emails. Maya hugs you so hard you leave a pink outline on each other." }, { add: { 'maya.trust': 2 } }] },
    { c: 'maya', e: 'laugh', t: "Teams! Rule one: nobody is safe. Rule two: Kenji is especially not safe. Rule three: if Sophia's shirt stays white, we have all failed." },
    { choice: [
      { t: "Lead the ambush on Kenji, who has brought safety goggles and a laminated 'tactical plan'.", add: { confidence: 2, energy: -3 }, set: { u6_holi: 'kenji' },
        then: [{ n: "Eleven people, one Kenji. He goes down in a cloud of magenta, shouting 'This was not in the plan!' He emerges purple, grinning, and immediately starts a counter-insurgency." }] },
      { t: "Defend Sophia's white shirt against the entire cohort. A doomed, noble quest.", add: { 'sophia.friendship': 3, energy: -3 }, set: { u6_holi: 'sophia' },
        then: [{ n: "You last nine minutes. In the end Sophia herself throws yellow at you, laughing, and says 'Let it go, it's only a shirt', which from Sophia is a spiritual awakening." }] },
      { t: "Water-gun duel with someone whose eyes keep finding yours.", if: "S.flags.date_with && ['maya','alex','sophia'].indexOf(S.flags.date_with)>=0 && ['dating','slow'].indexOf(S.flags.relationship)>=0", set: { u6_holi: 'duel' },
        run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+2); }",
        then: [{ n: "It starts as a duel. It ends with both of you soaked, coloured like a sunset, laughing too hard to aim, and one very colourful kiss behind the library that Valentina absolutely photographs." }] },
      { t: "Grab the dhol player's spare drum and become the soundtrack.", add: { confidence: 2, 'noah.friendship': 1 }, set: { u6_holi: 'drum' },
        then: [{ n: "You have no idea how to play a dhol. It doesn't matter. Two hundred people dance to your terrible rhythm. Noah dances worst of all, which is saying a great deal." }] }
    ], q: "Holi: no mercy" },
    { n: "As the colour settles, Priya appears at the edge of the green, perfectly clean except for one stripe of blue across her cheek where Maya got her. She's holding a folder." },
    { go: 'u6_thread' }
  ],

  u6_thread: [
    { fade: "March|Library, level 4 · 7:30 p.m." },
    { place: 'library' },
    { if: "S.flags.c5_priya==='ally' || S.flags.c4_evidence==='public' || S.flags.c4_evidence==='support'", then: [
      { c: 'priya', t: "Registry session tonight? Public records only. Facts in one column, assumptions in the other. I'll bring pencils. You bring scepticism." },
      { set: { c6_lead: 'priya' } }
    ], else: [
      { n: "Priya isn't quite ready to ask you. Instead, Thao, the quiet first-year who audited manufacturers in Vietnam for six years, turns her laptop towards you." },
      { c: 'thao', t: "Pinnacle Pay's new accounts. Everybody in second year whispers about them. Nobody reads them. Shall we read them?" },
      { set: { c6_lead: 'thao' } }
    ] },
    { if: "S.flags.c6_job==='pp'", then: [{ th: "I start at Pinnacle in June. If I do this at all, it's public information only. Nothing from inside, ever." }] },
    { if: "S.flags.c6_job==='pp' && S.flags.u6_clause7", then: [{ th: "And I signed Clause 7: 'information obtained prior to employment'. Public filings aren't secrets. But I can feel the weight of that signature from here." }] },
    { if: "S.flags.c6_job==='hl'", then: [{ th: "And I'm joining Harbourline, which owns a big stake in Pinnacle. Which makes this either more important or much more awkward. Probably both." }] },
    { if: "S.flags.c6_elective==='forensic'", then: [{ th: "Week six of Forensic Analytics was literally about this. 'Revenue is an opinion. Cash is a fact.'" }] },
    { choice: [
      { t: "Help, with one rule: public records only, facts in one column.", add: { confidence: 1 }, set: { c6_in: 'yes' }, go: 'u6_ev_registry' },
      { t: "Help quietly: do the reading, keep your name out of it.", set: { c6_in: 'quiet' }, go: 'u6_ev_registry' },
      { t: "Stay out. Your plate is full, and this isn't your fight.", add: { energy: 3 }, set: { c6_in: 'no' }, go: 'u6_thread_out' }
    ], q: "Are you in?" }
  ],

  u6_ev_registry: [
    { if: "S.flags.c6_lead==='priya'", then: [{ c: 'priya', t: "Singapore's company registry. Every company has a business profile: directors, shareholders, address. A few dollars a search. Anyone can do it. I just don't want to be the only one who did." }], else: [{ c: 'thao', t: "There's a public registry. A few dollars a company. Directors, addresses, dates. Very boring. Boring is good. Boring is evidence." }] },
    { n: "Pinnacle's annual report names its two biggest customers in the notes: Orchid Merchant Services and Kestrel Retail Solutions. The question is simple: who runs them?" },
    { choice: [
      { t: "Pull both business profiles yourself and log each source, date and fee.", add: { grades: 1 }, set: { c6_e1: true },
        then: [{ n: "Two PDFs. Seven dollars and change. A table: company, director, appointment date, document reference. Both customers share a director with Wee Family Holdings, Marcus's family investment company. All of it in documents anyone can buy." }, { th: "That isn't a crime. It's a related party. The question is whether investors were told clearly how much revenue came from companies like these." }] },
      { t: "Ask someone you know at Pinnacle to send you the internal customer list.", add: { confidence: -1 }, set: { c6_e1_bad: true },
        then: [{ if: "S.flags.c6_lead==='priya'", then: [{ c: 'priya', t: "No. Absolutely not. That's confidential and it would put them at risk. Public only. Ever." }], else: [{ c: 'thao', t: "No. In audit we'd call that a very bad idea with a very long investigation attached. Public only." }] }, { th: "She's right. I knew it the moment I said it out loud." }] },
      { t: "Search social media for gossip about the customers.",
        then: [{ n: "An hour of rumours, a blurry photo of a yacht, and a forum post in capitals. Nothing you could ever stand behind." }] }
    ], q: "Who runs the customers?" },
    { go: 'u6_ev_bridge' }
  ],

  u6_ev_bridge: [
    { n: "Kenji appears, because Kenji can smell a chart from three floors away. 'Are you building a time series? Please let me build the time series.'" },
    { choice: [
      { t: "Build a revenue-to-cash bridge: receivables and days to collect over three years.", add: { grades: 2 }, set: { c6_e2: true },
        then: [{ n: "Kenji's chart, colour-coded, with a small fanfare when it renders. Days to collect cash: 48, then 71, then 163." }, { c: 'kenji', t: "One hundred and sixty-three days. Customers are taking more than five months to pay. And the slowest payers are... oh. The same two names." }] },
      { t: "Compare the press releases with the filed accounts instead.", add: { career: 1 },
        then: [{ n: "The press releases say 'record growth' and 'transformational partnerships'. A company praising itself isn't evidence of anything. It's marketing." }] },
      { t: "Skip the numbers. The director overlap is enough.",
        then: [{ th: "Is it, though? Overlap tells me who. It doesn't tell me whether it matters." }] }
    ], q: "Revenue versus cash" },
    { go: 'u6_ev_supplier' }
  ],

  u6_ev_supplier: [
    { n: "One more thread. Pinnacle's biggest supplier for its Vietnam expansion, Saigon Ledger Tech, gets paid in advance every quarter, in growing amounts." },
    { c: 'thao', t: "Vietnam has a national business registry too. It's in Vietnamese and terrible to search. I can read it. If you want." },
    { choice: [
      { t: "Ask Thao to read it, credit her work, and keep her name private unless she agrees otherwise.", set: { c6_e3: true },
        then: [{ n: "Twenty minutes and three sighs later: the supplier's legal representative shares a family name and registered address with a company owned by the family of Pinnacle's chief financial officer." }, { c: 'thao', t: "A match worth asking about. Not a conclusion. Families share surnames. Addresses get reused. But an auditor would ask. Loudly. And thank you for asking about my name." }] },
      { t: "Ask Thao to phone the supplier pretending to be a customer.", add: { confidence: -1 },
        then: [{ c: 'thao', t: "No. That's pretexting. I'd lose my licence, and I'd deserve to. Public records, or nothing." }] },
      { t: "Leave the supplier. Two threads are enough for now.",
        then: [{ th: "Knowing when to stop is a skill too. I think." }] }
    ], q: "The Vietnam supplier" },
    { run: "var F=S.flags; F.c6_evidence = (F.c6_e1?1:0) + (F.c6_e2?1:0) + (F.c6_e3?1:0);" },
    { if: "S.flags.c6_evidence>=3", then: [{ n: "Three findings, all from public records, each with a source and a date. Shared directors. Cash that isn't arriving. A supplier with a family connection. None of it proves wrongdoing. All of it deserves an answer." }] },
    { if: "S.flags.c6_evidence===1 || S.flags.c6_evidence===2", then: [{ n: "Some findings, properly sourced. Not a story. A set of questions someone with authority should be asking." }] },
    { if: "S.flags.c6_evidence===0", then: [{ n: "After all that, rumours and a feeling. Nothing you could put your name to. That's useful information too." }] },
    { choice: [
      { t: "Write a two-page fact memo, no adjectives, and share it only with Priya and Menon.", if: "S.flags.c6_evidence>=1", add: { grades: 1, career: 1 }, set: { c6_memo: 'written' },
        then: [{ n: "You delete the word 'suspicious' four times. The final memo has no adjectives at all, just tables and document references. The most powerful and most boring thing you've ever written." }] },
      { t: "Ask Menon what a proper channel would even look like.", add: { confidence: 1 }, set: { c6_memo: 'ask' },
        then: [{ place: 'menon_office' }, { c: 'menon', t: "The school's ethics office, if a student is worried. A shareholder's compliance or whistleblowing line. The regulator, if it comes to that. Each needs a documented concern, not a theory. Be accurate in private. Accuracy is the bravery." }] },
      { t: "Post a thread online. People deserve to know.", add: { confidence: -1 }, set: { c6_memo: 'stopped' },
        then: [{ if: "S.flags.c6_lead==='priya'", then: [{ c: 'priya', t: "Please don't. If you post it, it becomes about you, and every fact gets lost. That's exactly what happened to me. Let it be boring and correct." }], else: [{ c: 'thao', t: "Please don't. Online, the facts become opinions in four minutes. Then it's about you." }] }, { n: "You close the draft without posting it. Your heart pounds as if you had." }] }
    ], q: "What now?" },
    { memory: { id: 'u6_facts', t: 'Facts in one column', d: 'Public records, sources and dates. Questions, not accusations.' } },
    { go: 'u6_marcus' }
  ],

  u6_thread_out: [
    { n: "You tell them you're out. No speech. No guilt." },
    { if: "S.flags.c6_lead==='priya'", then: [{ c: 'priya', t: "That's fair. You don't owe this to anyone. The filings will still be there." }], else: [{ c: 'thao', t: "Okay. It's not everyone's job. Thank you for not pretending to help and then disappearing. That's worse." }] },
    { run: "S.flags.c6_evidence = 0;" },
    { choice: [
      { t: "Help the Tans set up digital payments at their stall, so Mr. Tan stops lifting the till drawer.", add: { 'sophia.trust': 3, career: 1 }, set: { c6_out: 'tans' },
        then: [{ place: 'stall' }, { n: "One Saturday, a QR code, a laminated sign and a long argument with Mr. Tan about whether 'phone money' is real money. By lunchtime half the customers pay by phone. Sophia watches her father's back unclench." }] },
      { t: "Help Noah write a proper business plan for the café contracts.", add: { 'noah.trust': 3, grades: 1 }, set: { c6_out: 'noah' },
        then: [{ place: 'kitchen' }, { n: "Twelve pages. Unit costs, café orders, a realistic forecast and a worst case. Rosie reads it upside down and says, 'Good. Now cook.'" }] },
      { t: "Protect your time: sleep, study, and enjoy your last free term.", add: { energy: 6, grades: 1 }, set: { c6_out: 'rest' },
        then: [{ n: "Long Saturday runs, early nights, a library carrel with your name practically on it. Not exciting. The first term you've ever finished without feeling wrung out." }] }
    ], q: "A March of your own" },
    { if: "S.flags.c6_lead==='priya'", then: [{ n: "A week later, Priya leaves a coffee on your library desk with a note: 'No pressure. Just thank you for being honest.'" }] },
    { choice: [
      { t: "Ask Priya how she's actually doing, separate from the filings.", add: { confidence: 1 }, set: { u6_priya_check: true },
        then: [{ c: 'priya', t: "Tired. Graduating. Scared of leaving and relieved to go. Nobody's asked me that in a year. Thank you." }] },
      { t: "Send Thao a link to an audit-analytics meetup you think she'd love.", set: { u6_thao_link: true },
        then: [{ sms: 'thao', t: "I went. I spoke for twenty minutes about inventory provisions. Three people asked for my number. One was a recruiter. Thank you." }] },
      { t: "Leave it entirely. Out means out.", add: { energy: 2 }, set: { u6_out_full: true } }
    ], q: "Staying out, kindly" },
    { go: 'u6_marcus' }
  ],

  u6_marcus: [
    { fade: "April|Tanglin · An invitation you didn't ask for" },
    { place: 'club' },
    { if: "S.flags.c6_in==='no'", then: [{ c: 'marcus', t: "I hear you turned down an invitation to spend your evenings reading about my company. Sensible. Most people who read about us only understand half of it. Lunch is on me, as a thank-you for your restraint." }], else: [{ if: "S.flags.c6_job==='pp'", then: [{ c: 'marcus', t: "My newest summer associate. I hear you've been spending evenings in the library with a highlighter. Very thorough. I like thorough. In moderation." }], else: [{ c: 'marcus', t: "No hard feelings about February. I hear you've been spending evenings in the library. Reading about us? Flattering. Also, I'd prefer you asked me directly." }] }] },
    { choice: [
      { t: "Keep it short and professional. Accept nothing. Leave on time.", add: { confidence: 1 }, set: { c6_marcus: 'distance' },
        then: [{ n: "Twelve minutes, one lime soda, no promises. He watches you go with the expression of a man revising a spreadsheet." }] },
      { t: "Listen properly, ask open questions, and write careful notes afterwards.", add: { career: 1 }, set: { c6_marcus: 'engaged' },
        then: [{ n: "He talks about growth, about patience, about 'people who don't understand payments'. You write it all down on the MRT, word for word, with the date." }] },
      { t: "Put your public-record findings to him calmly, one fact at a time, and ask for his explanation.", if: "(S.flags.c6_evidence||0) >= 2", add: { confidence: 2 }, set: { c6_marcus: 'confronted' }, tag: "Facts",
        then: [{ n: "For the first time since you've known him, Marcus doesn't have a line ready. Three full seconds of silence." }, { c: 'marcus', t: "Related parties are disclosed where required. Our auditors are very happy. I'd be careful, if I were you, about confusing a pattern with a story." }, { th: "He didn't say it was wrong. He said I should be careful. Those are different sentences." }] }
    ], q: "Marcus" },
    { fade: "April|The last free weekend" },
    { n: "One weekend left before finals swallow everything. The group chat has three competing proposals, and Valentina has made a poll with eleven options, four of which are jokes and one of which is 'karaoke, obviously'." },
    { choice: [
      { t: "Cycle Pulau Ubin with whoever's awake at 7 a.m.: S$12 for the bumboat and bike.", cost: { money: 12 }, add: { energy: 3, 'alex.friendship': 1, 'maya.friendship': 1 }, set: { u6_weekend: 'ubin' },
        then: [{ place: 'bay' }, { n: "Four bikes, one flat tyre, and a wild boar that refuses to move off the path and stares at Kenji with deep contempt. Coconuts at a kampong stall. Nobody checks their email for nine hours." }] },
      { t: "Valentina's karaoke: S$25, three hours, no mercy.", cost: { money: 25 }, add: { confidence: 2, energy: -2 }, set: { u6_weekend: 'karaoke' },
        then: [{ place: 'karaoke' }, { n: "Kenji sings a power ballad with his eyes closed. Sophia does a rap verse nobody knew she knew. Valentina makes everyone do the duet song in pairs, and for one chorus the room goes completely quiet." }] },
      { t: "Cook a massive lunch for the flat and anyone who turns up. Free, if Rosie lends you the pot.", add: { 'noah.friendship': 2, energy: -1 }, set: { u6_weekend: 'lunch' },
        then: [{ place: 'flat' }, { n: "Nine people, one pot, and a biryani you learned over a video call with Mum. Everyone has seconds. Noah has fourths. Rosie inspects it, eats some, and says 'okay, can'." }] }
    ], q: "The last free weekend" },
    { go: 'u6_may' }
  ],

  u6_may: [
    { fade: "May|Term-two finals" },
    { place: 'exam_hall' },
    { n: "Finals. The same hall, the same Antarctic aircon, the same invigilator, who now nods at you like a fellow veteran." },
    { if: "S.flags.u6_start==='early'", then: [{ th: "And Strand & Pike starts on the nineteenth. Finals in the morning, onboarding emails in the afternoon. Brave. Slightly unwise." }, { add: { energy: -4 } }] },
    { choice: [
      { t: "Grind: three weeks of revision, no social life.", add: { grades: 3, energy: -6 }, set: { u6_finals: 'grind' } },
      { t: "Balanced: revision by day, one evening off a week.", add: { grades: 2 }, set: { u6_finals: 'balanced' } },
      { t: "Trust what you know. Sleep, eat, walk. Save yourself for June.", add: { energy: 6, grades: 1 }, set: { u6_finals: 'rest' } }
    ], q: "Term-two finals" },
    { place: 'bedroom' },
    { n: "Then, the email. Every new job sends one: the pre-work." },
    { if: "S.flags.c6_job==='sp'", then: [{ sms: 'daniel', t: "Pre-work: a two-page primer on hospital patient flow. Due Friday 11:59 p.m. Meera reads them. Meera remembers them." }] },
    { if: "S.flags.c6_job==='ib'", then: [{ sms: 'victor', t: "Pre-work: model attached, three errors hidden in it. Find them. Friday, midnight. I'll know if you didn't." }] },
    { if: "S.flags.c6_job==='ai'", then: [{ sms: 'ines', t: "Pre-work: a one-page pilot plan for the hospital. Friday midnight. Be specific with me." }] },
    { if: "S.flags.c6_job==='tech'", then: [{ sms: 'hana', t: "Pre-work: a short product requirements doc for your team's first feature. Friday, end of day." }] },
    { if: "S.flags.c6_job==='pp'", then: [{ sms: 'tasha', t: "Pre-work: review the Vietnam supplier onboarding pack. Friday midnight. (It's long. Sorry.)" }] },
    { if: "S.flags.c6_job==='hawkr'", then: [{ sms: 'bee', t: "Pre-work: stall-churn analysis by district. Friday. Dev has already made you a dashboard. He's emotional." }] },
    { if: "S.flags.c6_job==='hl'", then: [{ sms: 'grace', t: "Pre-work: a one-page view on any listed company. Friday midnight. Surprise me with something true." }] },
    { if: "S.flags.c6_job==='research'", then: [{ sms: 'menon', t: "Pre-work: a literature review on related-party disclosure. Friday. Three pages. No adjectives." }] },
    { if: "S.flags.c6_job==='noah'", then: [{ c: 'noah', t: "Pre-work, but for us: the delivery schedule and costing for all twelve cafés. Ms. Ang needs it by Friday midnight or we lose the slot." }] },
    { if: "S.flags.c6_job==='none'", then: [{ sms: 'wendy', t: "The full-time early application window closes Friday at midnight. If you're searching this summer, be first in the queue." }] },
    { th: "Friday. Friday at midnight. Friday, which is Noah's graduation. And Priya's. And the party." },
    { choice: [
      { t: "Finish it on Wednesday night, skipping Valentina's farewell karaoke.", add: { energy: -6 }, inc: ['c6p', 'c6p'], set: { u6_deadline: 'met', u6_dl_how: 'early' },
        then: [{ n: "Wednesday, 2:40 a.m. Submitted. Valentina sends nine videos of a karaoke night you missed, including Kenji singing a power ballad with his eyes closed. You watch all nine. You regret nothing. Mostly." }] },
      { t: "Go to the graduation and the party, leave at ten, finish by midnight.", add: { energy: -4 }, inc: 'c6p', set: { u6_deadline: 'met', u6_dl_how: 'leave' } },
      { t: "Give Friday to your friends completely. Submit on Saturday with an honest note.", add: { 'noah.trust': 2 }, set: { u6_deadline: 'missed', u6_dl_how: 'friends' } }
    ], q: "Friday at midnight" },
    { go: 'u6_grad' }
  ],

  u6_grad: [
    { fade: "Friday|Graduation hall · 2:00 p.m." },
    { place: 'grad_hall' },
    { n: "Noah in a gown. Noah in a mortarboard that keeps sliding over one eye. Noah walking across a stage, shaking a hand, and doing a tiny, completely unauthorised fist pump that the whole hall sees." },
    { if: "S.flags.u6_heart==='surprise' && !S.flags.u6_partner", then: [{ n: "In the third row, his mother films on an iPad held at arm's length. She does not stop filming for one second. She is crying. She will deny this." }] },
    { if: "S.flags.c6_job==='noah'", then: [{ c: 'noah', e: 'laugh', t: "I'm a graduate AND I have a business partner. My mother has told the entire kopitiam in Penang. Twice." }] },
    { choice: [
      { t: "Give him an engraved pen that says CHIEF EXECUTIVE OFFICER: S$30.", cost: { money: 30 }, add: { 'noah.friendship': 3 }, set: { u6_grad_gift: 'pen' },
        then: [{ c: 'noah', e: 'surprised', t: "I'm going to sign everything with this. Invoices. Birthday cards. My will." }] },
      { t: "Give him a jar label you designed: ROSIE & NOAH, EST. BLOCK 14. Free, and he cries.", add: { 'noah.friendship': 3, 'noah.trust': 1 }, set: { u6_grad_gift: 'label' },
        then: [{ c: 'noah', e: 'sad', t: "You put the singed-banner font on it. I'm not crying. Rosie's not here, so I can't blame the onions." }] },
      { t: "Just hug him, hard, for a long time.", add: { 'noah.friendship': 2 }, set: { u6_grad_gift: 'hug' } }
    ], q: "Noah, graduate" },
    { n: "Priya graduates too, three names after Noah. No fist pump. A small, private smile, and her mother in the front row holding a sign that says MY DAUGHTER ASKED GOOD QUESTIONS." },
    { if: "S.flags.c6_evidence>=1 || S.flags.c5_priya==='ally'", then: [
      { c: 'priya', t: "I'm leaving Singapore in a week. Before I go: the file. Everything I've gathered, all public, sources and dates. I don't want it to die in my laptop. And I don't want to hand anyone a burden they didn't ask for." },
      { choice: [
        { t: "Take it. Promise to keep it boring and correct.", add: { confidence: 1 }, set: { u6_file: 'kept' },
          then: [{ c: 'priya', t: "Boring and correct. That's all I ever wanted it to be. Thank you." }] },
        { t: "Suggest she gives it to Menon and the ethics office, where it belongs.", add: { career: 1 }, set: { u6_file: 'menon' },
          then: [{ c: 'priya', t: "...You're right. A proper channel. I'll go on Monday. Will you come with me? Just to sit there?" }, { me: "Of course.", e: 'smile' }] },
        { t: "Gently decline. You can't carry it this summer.", set: { u6_file: 'declined' },
          then: [{ c: 'priya', t: "That's honest. It's also allowed. I'll find the right place for it." }] }
      ], q: "Priya's file" }
    ] },
    { place: 'rooftop' },
    { n: "The party: Rosie's rooftop, fairy lights, satay from three different stalls because nobody could agree, and Valentina's speaker playing the duet song for the fourth time." },
    { if: "S.flags.u6_dl_how==='leave'", then: [{ n: "At ten you slip away. Noah sees you at the door, nods, and mouths 'go'. You finish at 11:51 p.m. on your bed with salt from the satay still on your fingers. Submitted." }] },
    { if: "S.flags.u6_dl_how==='friends'", then: [{ n: "You stay until the last stick of satay. At 2 a.m. Noah, still in half his gown, gives a speech to the water tank about 'friends who stay'. You send your pre-work on Saturday at noon with an honest one-line apology." }, { add: { confidence: 1 } }] },
    { if: "S.flags.u6_dl_how==='early'", then: [{ n: "You stay all night, with nothing due. Noah calls it 'the most strategic friendship move of the decade'." }, { add: { 'noah.friendship': 1 } }] },
    { n: "Earlier, around nine, Valentina had turned the music down and announced 'speeches', and every head had turned to you, because apparently you're the one who knows everyone." },
    { choice: [
      { t: "Give a speech about Noah: the rice-cooker cake, the singed banner, the jar labels.", add: { 'noah.friendship': 2, confidence: 1 }, set: { u6_party: 'speech' },
        then: [{ n: "You get through the rice-cooker cake before your voice goes. Noah gets through it before his does. Rosie finishes the speech for you: 'He is a good boy. Okay. Eat.'" }] },
      { t: "Pull Priya into the middle and make everyone sing for her too.", add: { confidence: 1 }, set: { u6_party: 'priya' },
        then: [{ n: "Priya, who has spent two years being careful, is serenaded off-key by thirty people. She laughs so hard her mortarboard falls off the roof. Somebody will find it in the morning." }] },
      { t: "Dodge the speech and start the dancing instead.", add: { energy: -1 }, set: { u6_party: 'dance' },
        then: [{ n: "It works. Within a minute, nobody remembers speeches were a thing. Kenji dances like a man executing a well-documented plan." }] }
    ], q: "Speeches" },
    { go: 'u6_twist' }
  ],

  u6_twist: [
    { fade: "Sunday night|Bugis · 10:40 p.m. · The night before" },
    { place: 'bedroom' },
    { n: "A bag by the door. An alarm set twice. A notebook with three sections and a backup pen that works, because you've learned things this year. Then your phone lights up with the one message that changes the shape of tomorrow." },
    { if: "S.flags.c6_job==='sp'", then: [{ sms: 'daniel', t: "Heads-up before tomorrow. Your first case: commercial due diligence for Harbourline Capital. The company being examined is Pinnacle Pay. I thought you'd want to know tonight, not at 9 a.m." }, { set: { u6_twist: 'sp_pinnacle_dd' } }] },
    { if: "S.flags.c6_job==='ib'", then: [{ sms: 'victor', t: "First deal for you: Pinnacle Pay's Series C. Pitch book due Thursday. Marcus Wee asked for you by name. Interesting, that." }, { set: { u6_twist: 'ib_pinnacle_deal' } }] },
    { if: "S.flags.c6_job==='ai'", then: [{ sms: 'ines', t: "News. Pinnacle Pay has offered to lead our delayed funding round. Generous terms. Very generous. I'd like your view on Monday. Honestly." }, { set: { u6_twist: 'ai_pinnacle_investor' } }] },
    { if: "S.flags.c6_job==='tech'", then: [{ sms: 'hana', t: "FYI: our team's launch depends on a new payments partner. Contract signs this week. It's Pinnacle Pay. Just so you have context going in." }, { set: { u6_twist: 'tech_partner' } }] },
    { if: "S.flags.c6_job==='pp' && !(S.flags.u6_file==='menon' && S.flags.c6_evidence>=2)", then: [{ sms: 'tasha', t: "Change of plan for tomorrow! Marcus has assigned you directly to the Saigon Ledger Tech supplier-payments workstream, reporting to the CFO. (He was very specific about it being you.)" }, { set: { u6_twist: 'pp_vietnam' } }, { if: "S.flags.u6_clause7", then: [{ th: "The supplier Thao looked up. Inside the room. Under a contract whose Clause 7 reaches back to everything I knew before I joined." }] }] },
    { if: "S.flags.c6_job==='pp' && S.flags.u6_file==='menon' && S.flags.c6_evidence>=2", then: [{ sms: 'tasha', t: "Heads-up: Harbourline has commissioned an independent review of some of our accounts. Everyone's being told to cooperate fully. Also, your workstream has been 'paused pending review'. See you tomorrow!" }, { set: { u6_twist: 'pp_review' } }] },
    { if: "S.flags.c6_job==='hawkr'", then: [{ sms: 'bee', t: "Pinnacle Pay offered to run all our payments at half our current fees. 90-day settlement for the stalls. I want to sign tomorrow morning. Tell me I'm a genius." }, { set: { u6_twist: 'hawkr_pinnacle' } }] },
    { if: "S.flags.c6_job==='hl'", then: [{ sms: 'grace', t: "Your first assignment: portfolio monitoring for Pinnacle Pay. The board wants fresh eyes. I asked for yours. Come and see me at 9." }, { set: { u6_twist: 'hl_pinnacle' } }] },
    { if: "S.flags.c6_job==='research'", then: [{ sms: 'menon', t: "Your first case study for the summer: related-party revenue in a Singapore fintech. You'll recognise the name. Public sources only. 9 a.m." }, { set: { u6_twist: 'research_case' } }] },
    { if: "S.flags.c6_job==='noah'", then: [{ c: 'noah', e: 'surprised', t: "(through the door) So. Rosie signed something. A 'letter of intent'. A Pinnacle Pay sales guy gave her a free card terminal. Settlement in ninety days. She thinks it's very modern. Please look at it before tomorrow." }, { set: { u6_twist: 'noah_terminal' } }] },
    { if: "S.flags.c6_job==='none'", then: [{ sms: 'grace', t: "Grace Lee, Harbourline. I'd like to meet this week. About full-time recruiting. And, separately, about a portfolio company I believe you've read about. Coffee, Tuesday?" }, { set: { u6_twist: 'priya_file' } }] },
    { if: "S.flags.c6_evidence>=1", then: [{ th: "Pinnacle. Again. Like the whole year has been one long footnote, and tomorrow I finally have to read it out loud." }], else: [{ th: "Pinnacle Pay. The company Priya kept asking about. I stayed out. It didn't stay out of me." }] },
    { choice: [
      { t: "Reply tonight: disclose what you already know, in writing, and ask how to handle the conflict properly.", add: { confidence: 2 }, set: { u6_twist_resp: 'disclose' },
        then: [{ n: "Three careful paragraphs. What you've read, that it's all public, that you'd like guidance before you touch anything. Sent at 11:12 p.m. It's the most grown-up email you've ever written." }] },
      { t: "Say nothing yet. Start tomorrow, watch carefully, and write everything down.", add: { career: 1 }, set: { u6_twist_resp: 'watch' },
        then: [{ n: "You open a fresh section in the notebook and write the date at the top. Then one line: 'Facts in one column.'" }] },
      { t: "Ask to be kept away from anything that touches Pinnacle.", set: { u6_twist_resp: 'step_back' },
        then: [{ n: "A short, polite message. 'Given my prior reading, I'd prefer not to work on anything involving Pinnacle Pay.' The reply comes in four minutes: 'Understood. Let's discuss tomorrow.' Discuss. Not 'agreed'." }] }
    ], q: "The message the night before" },
    { go: 'u6_end' }
  ],

  u6_end: [
    { run: "var F=S.flags, j=F.c6_job; if(!j){ j = ['sp','ib','ai','tech','pp','hawkr','hl','research','noah'].indexOf(F.internship)>=0 ? F.internship : 'none'; F.c6_job=j; } var std={sp:8500,ib:10500,ai:7000,tech:9000,pp:12000,hl:10500,research:2200,noah:1800,none:0,hawkr:0}; var pay=std[j]||0; if(j===F.c6_ch3_job && j!=='hawkr' && typeof F.intern_pay==='number' && F.intern_pay>0) pay=F.intern_pay; if(j==='ai' && F.u6_ai_pay) pay=F.u6_ai_pay; if(j==='pp' && (F.u6_terms==='accepted' || F.u6_terms==='renegotiated')) pay = F.c6_ch3_job==='pp' ? 14000 : 13500; if(j==='hawkr'){ if(F.c6_hawkr_raised===undefined) F.c6_hawkr_raised = !!(F.vc_contact||F.hawkr_prize||F.sprint_win); pay = F.c6_hawkr_raised ? 1500 : 0; } F.c6_pay=pay; var p=F.c6p||0; F.c6_prep = p>=5 ? 'strong' : (p>=2 ? 'ok' : 'thin'); if(!F.c6_withdrew) F.c6_withdrew=false; if(typeof F.c6_evidence!=='number') F.c6_evidence=0; if(!F.c6_marcus) F.c6_marcus='distance'; if(!F.u6_audition) F.u6_audition='none:skip'; if(!F.u6_terms) F.u6_terms='refused'; if(!F.u6_deadline) F.u6_deadline='met'; if(!F.u6_heart) F.u6_heart='solo'; if(!F.u6_twist) F.u6_twist='priya_file';" },
    { if: "S.flags.u6_partner || (['dating','slow'].indexOf(S.flags.relationship)>=0 && ['maya','alex','sophia'].indexOf(S.flags.date_with)>=0)", then: [
      { if: "S.flags.date_with==='maya'", then: [{ sms: 'maya', t: "Big day tomorrow!! Wear the scarf. Text me at lunch. If you don't, I'll assume you've been promoted to CEO and forgotten me." }] },
      { if: "S.flags.date_with==='alex'", then: [{ sms: 'alex', t: "go to sleep. you're going to be great. i'm saying this as someone who is not sleeping and also great" }] },
      { if: "S.flags.date_with==='sophia'", then: [{ sms: 'sophia', t: "I've made you a list of first-day tips. Twelve items. Item one: you don't need the list. Goodnight." }] }
    ] },
    { if: "S.flags.c5_family==='honest' || S.flags.u6_dec==='home'", then: [{ sms: 'mum', t: "Beta, all the best for tomorrow. Tell me everything after. Even the boring parts. Especially the boring parts." }], else: [{ sms: 'mum', t: "All the best for tomorrow. Eat breakfast. Papa says wear a proper shirt. I said you know. Do you know?" }] },
    { choice: [
      { t: "Lights out early. Tomorrow-you deserves a rested brain.", add: { energy: 6 }, set: { c6_lastnight: 'sleep' },
        then: [{ n: "You lie in the dark listening to Noah humming in the kitchen and a bus sighing on the road below. Sleep comes faster than you expected." }] },
      { t: "Quick supper at the prata shop with whoever's still awake: S$8.", cost: { money: 8 }, add: { energy: 2, 'noah.friendship': 1, confidence: 1 }, set: { c6_lastnight: 'supper' },
        then: [{ place: 'prata' }, { n: "Noah, Valentina (who 'was in the area', which nobody believes) and Kenji, who orders for everyone using a decision matrix. Toasts with teh halia to 'whatever tomorrow is'." }] },
      { t: "Call someone you love and tell them you're nervous.", add: { confidence: 2 }, set: { c6_lastnight: 'call' },
        then: [{ n: "Saying 'I'm nervous' out loud makes it half the size. They say what people who love you say: you'll be fine, you've worked for this, eat breakfast." }] }
    ], q: "The last night" },
    { memory: { id: 'u6_end_eve', t: 'The night before', d: 'A bag by the door, an alarm set twice, and one message that changed the shape of tomorrow.' } },
    { set: { c6_complete: true, u6_complete: true } },
    { n: "You turn off the light. The phone glows once more on the desk, face down, and then goes dark. Tomorrow, you start. Tomorrow, you find out what you've walked into." },
    { end: true }
  ]
});
