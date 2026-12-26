/* Chapter 6 — The Internship Hunt. January → late May.
   Part A (this file): new places/cast, the December recap, term two, the split between onboarding prep (accepted
   Chapter 3 offers) and the January hunt (hold/none/missing), Chinese New Year, Valentine's week, and the part-two dispatcher.
   Other parts: ch6_onboard.js (sector-specific prep, Pinnacle paperwork, Hawkr's raise, honest withdrawal, late options),
   ch6_hunt.js (applications, interviews, contingencies, offers), ch6_pp.js (the Pinnacle Pay evidence thread, Marcus,
   May, Noah's graduation, the night before the internship, chapter end).
   Contract outputs: c6_job, c6_pay, c6_withdrew, c6_evidence, c6_marcus, c6_prep, c6_complete (+ internship only on a
   deliberate change). No internship salary is credited in this chapter. */
(function () {
  const P = window.PLACES, C = window.CAST;
  if (!P.grad_hall) P.grad_hall = { label: 'SMU · Graduation hall', sheet: 'locations', cell: [1, 2], tint: 'warm', blur: 2 };
  if (!P.startup_loft) P.startup_loft = { label: 'Bugis · Start-up co-working loft', sheet: 'locations', cell: [1, 1], tint: 'indoor', blur: 2 };
  if (!C.bee) C.bee = { name: 'Bee', color: '#7a4a2a', role: 'Co-founder, Hawkr', bio: 'Ex-logistics manager. Runs Hawkr on spreadsheets, kopi and refusal to quit.' };
  if (!C.dev) C.dev = { name: 'Dev', color: '#3a5a4a', role: 'Co-founder and engineer, Hawkr', bio: 'Ex-engineer. Apologises to his code when it breaks.' };
  if (!C.thao) C.thao = { name: 'Thao', color: '#5a6a3a', role: 'First-year, ex-auditor from Hanoi', bio: 'Six years auditing manufacturers in Vietnam. Reads balance sheets like novels and registries like gossip columns. Very quiet until she is very right.' };
  if (!C.tasha) C.tasha = { name: 'Tasha', color: '#6a4a5a', role: 'People team, Pinnacle Pay', bio: 'Pinnacle Pay HR. Efficient, friendly, and visibly tired of forwarding emails from the founder.' };
  if (!C.meera) C.meera = { name: 'Meera', color: '#5a3a3a', role: 'Partner, Strand & Pike', bio: 'Fifty, kind eyes, a stopwatch she never touches. Hates unexamined assumptions.' };
})();

STORY.add(6, {
  start: 'c6_open',
  scenes: {
    c6_open: [
      { fade: "January|Term two · Week one" },
      { place: 'room' },
      { run: "var F=S.flags; F.c6_ch3_job = F.internship || 'none'; F.c6_path = ['sp','ib','ai','tech','pp','hawkr'].indexOf(F.internship)>=0 ? 'acc' : 'hunt'; F.c6p = F.c6p || 0;" },
      { n: "Term one ended in a blur of finals, farewell suppers and Noah's annual attempt to bake a Christmas cake in a rice cooker. It went exactly as well as last year, according to Noah. Nobody remembers last year." },
      { if: "S.flags.c5_midterm==='top' || S.flags.c5_recovery", then: [{ n: "Your term-one results arrived on Christmas Eve. Better than you feared. Menon's comment at the bottom: 'Improving. Keep asking why.'" }, { add: { confidence: 2 } }], else: [{ n: "Your term-one results arrived on Christmas Eve. Fine. Respectable. The kind of grades nobody frames and nobody worries about." }] },
      { th: "December. What did I actually do with it?" },
      { choice: [
        { t: "Flew home for three weeks. Mum cried at arrivals.", cost: { money: 480 }, add: { energy: 8, confidence: 2 }, set: { c6_dec: 'home' },
          then: [
            { n: "Three weeks of home food, Papa's terrible jokes, cousins asking about Singapore salaries and Aunty Sunita's very tall engineer nephew, who turned out to be lovely and equally uninterested." },
            { if: "S.flags.c5_family==='honest'", then: [{ n: "On the last night, Mum sat on the edge of your bed like she did when you were small and said, 'You've become someone who tells me things. Keep doing that.'" }] },
            { if: "S.flags.c5_family==='pressure'", then: [{ n: "On the last night, the marriage question came back, gently, then not gently. You left with a suitcase full of snacks and a small, familiar ache." }] },
            { memory: { id: 'c6_home_december', t: "December at home", d: "Arrivals, tears, home food, and a suitcase full of snacks for the flight back." } }
          ] },
        { t: "Stayed in Singapore and picked up extra shifts over the holidays.", add: { money: 420, energy: -4 }, set: { c6_dec: 'work' },
          then: [
            { if: "S.flags.c5_gig==='tutor'", then: [{ n: "Ethan's mum booked you for holiday revision. Then Ethan's cousin. Then Ethan's cousin's friend. You are now a regional statistics franchise." }], else: [{ n: "Rosie's Kitchen did Christmas hampers and New Year orders. You bottled, labelled and delivered until your hands smelled permanently of garlic." }] },
            { n: "On Christmas night, you video-called home from the kitchen. Mum saw the chilli jars behind you and asked if you'd changed careers. 'Not yet,' said Noah, leaning into frame." }
          ] },
        { t: "Stayed, rested, and finally explored Singapore with Noah.", add: { energy: 10, 'noah.friendship': 2 }, set: { c6_dec: 'explore' },
          then: [
            { n: "Pulau Ubin by bumboat and rented bicycle. The Southern Ridges at sunrise. A hawker centre in Ang Mo Kio that Noah swears changed his life. A New Year's Eve countdown watched from a car-park rooftop with half of Bugis." },
            { memory: { id: 'c6_ubin', t: "Bicycles on Pulau Ubin", d: "December with Noah: bumboats, sunrise and a car-park countdown." } }
          ] }
      ], q: "How you spent December" },
      { n: "On the first Sunday of January, Noah pins a sheet of paper to the fridge: RESOLUTIONS. His says 'graduate, sell 10,000 jars, call Mum on Sundays, learn to swim (maybe)'. He hands you the pen." },
      { choice: [
        { t: "“Sleep seven hours a night. Minimum.”", add: { energy: 4 }, set: { c6_resolution: 'sleep' },
          then: [{ c: 'noah', e: 'smirk', t: "Ambitious. Unrealistic. I'll be checking." }] },
        { t: "“Save a little every month, even when it's tiny.”", add: { grades: 1 }, set: { c6_resolution: 'save' },
          then: [{ c: 'noah', e: 'smile', t: "A savings resolution from someone who lives with a man who spent forty dollars on a laminator. I respect it." }] },
        { t: "“Say yes to one thing that scares me every week.”", add: { confidence: 2 }, set: { c6_resolution: 'brave' },
          then: [{ c: 'noah', e: 'laugh', t: "Great. Week one: come to my swimming lesson. I'm terrified. We'll be terrified together." }] }
      ], q: "A resolution on the fridge" },
      { go: 'c6_term' }
    ],

    c6_term: [
      { fade: "Monday|SMU · Term two" },
      { place: 'campus' },
      { n: "Term two. Same campus, different energy. Everyone has slightly better shoes and slightly worse sleep. The second-years walk around like people who know a secret: in five months, they graduate." },
      { c: 'noah', e: 'smile', t: "My last term. I'm going to do everything I didn't do in four terms. Go to the gym. Speak in class. Finish a book. Okay, one of those." },
      { if: "S.flags.c5_rift==='noah' && !S.flags.c5_rift_fixed", then: [{ th: "We never really talked properly after the Rosie thing. We're fine. We're polite. Polite is not the same as fine." }] },
      { n: "Electives open at 9 a.m. By 9:03, half of them are full. You have one slot left." },
      { choice: [
        { t: "Negotiation Lab. Role-plays, real stakes, a professor who used to be a hostage negotiator.", add: { confidence: 2 }, set: { c6_elective: 'negotiation' },
          then: [{ n: "First class: you negotiate the sale of a used car with Kenji. He opens at a price so high that it loops back to being a strategy. You learn more in ninety minutes than in a year of reading about it." }] },
        { t: "Entrepreneurial Finance. Term sheets, cap tables, why founders cry.", add: { grades: 1, career: 1 }, set: { c6_elective: 'venture' },
          then: [{ n: "Alex is in the front row, taking notes as if Hawkr's life depends on it, because it might." }] },
        { t: "Forensic Analytics. Reading financial statements for what they don't say.", add: { grades: 2 }, set: { c6_elective: 'forensic' },
          then: [{ n: "The professor's first slide: 'Revenue is an opinion. Cash is a fact.' Somewhere in the room, Priya, auditing as a second-year, laughs out loud." }] }
      ], q: "Your term-two elective" },
      { place: 'lawn' },
      { n: "Lunch on the Green. The cohort has shifted in small ways since October. Kenji now sits with Lena and Omar instead of alone. Valentina has a planner. Jun Hao laughed twice last week, which people are still discussing." },
      { c: 'maya', e: 'smile', t: "New term, new me. Same snacks. Who's coming to the career-office briefing? Wendy has made a PowerPoint with forty slides and one joke. The joke is on slide thirty-nine. It's worth it." },
      { c: 'alex', e: 'smirk', t: "I'm skipping it to sit in a café and refresh Hawkr's bank balance. It's a mindfulness practice. You watch the number and accept it." },
      { if: "S.flags.c5_midterm==='top'", then: [{ c: 'sophia', e: 'neutral', t: "Term two. We start level. I've decided that our tie in midterms was a statistical anomaly, and I intend to correct it." }], else: [{ c: 'sophia', e: 'neutral', t: "Term two. I've made a plan. It has phases. Phase one is 'do not panic about recruiting in front of Kenji'." }] },
      { n: "Across the lawn, Priya walks past with a stack of printouts, nods once in your direction, and keeps going. Second-years walk faster in their last term, as if they can hear a clock the rest of you can't." },
      { if: "S.flags.c6_path==='acc'", go: 'c6_acc' },
      { go: 'c6_hunt' }
    ],

    c6_acc: [
      { fade: "January|Career office · 2:00 p.m." },
      { place: 'hall' },
      { c: 'wendy', t: "You've accepted an offer. Congratulations, again. So here's the rule: you do not re-apply anywhere 'just to see'. Firms talk. You prepare. And you read your contract. All of it." },
      { if: "S.flags.internship==='sp'", then: [{ th: "Strand & Pike. Daniel and his terrible coffee." }] },
      { if: "S.flags.internship==='ib'", then: [{ th: "Crane Whitfield. Victor and his second shirt." }] },
      { if: "S.flags.internship==='ai'", then: [{ th: "Lumen AI. Inès and the espresso machine I apparently have to rename." }] },
      { if: "S.flags.internship==='tech'", then: [{ th: "Tessera. Hana and the free lunch that's a dangerous lifestyle." }] },
      { if: "S.flags.internship==='pp'", then: [{ th: "Pinnacle Pay. The best pay in the city, from the man with the footnote." }] },
      { if: "S.flags.internship==='hawkr'", then: [{ th: "Hawkr. One percent of a company with S$31,000 in the bank and an honest uncle in Toa Payoh." }] },
      { choice: [
        { t: "Build a twelve-week prep plan with real hours in your calendar.", add: { energy: -3, career: 1 }, inc: ['c6p', 'c6p'], set: { c6_plan: 'plan' },
          then: [{ c: 'wendy', t: "A plan with hours. I may frame this. People usually bring me a vibe." }] },
        { t: "Find a second-year who interned there and buy them a kopi.", add: { career: 2 }, inc: 'c6p', set: { c6_plan: 'mentor' },
          then: [{ n: "Wendy finds you one in four minutes. Over kopi, they tell you the three things nobody writes down: who actually decides, what the first week is really like, and where the good toilets are." }] },
        { t: "Do the minimum. Term two deserves your attention too.", add: { energy: 4, grades: 1 }, set: { c6_plan: 'light' },
          then: [{ c: 'wendy', t: "Also valid. Just don't let 'the minimum' become 'nothing' by April." }] }
      ], q: "Preparing for the summer" },
      { if: "S.flags.internship==='sp'", then: [
        { sms: 'daniel', t: "Happy new year! Pre-start problem-solving day is 14 March. Not an assessment. Okay, slightly an assessment. Mostly a lunch." },
        { if: "S.flags.c4_followup==='sample'", then: [{ sms: 'daniel', t: "Also, your one-page hypothesis from October is still on my desk. Meera read it. She said 'good instinct, thin data'. From her that's a love letter." }, { inc: 'c6p' }] },
        { choice: [
          { t: "Join the casebook club: two practice cases a week with Sophia and Kenji.", add: { energy: -4, 'sophia.friendship': 2 }, inc: ['c6p', 'c6p'], set: { c6_sector_prep: 'cases' },
            then: [{ c: 'sophia', e: 'smirk', t: "I'll be interviewer. I'm told I'm 'intimidating'. I take it as a compliment. Structure your answer or perish." }] },
          { t: "Read Strand & Pike's public reports on Southeast Asian healthcare.", add: { grades: 1 }, inc: 'c6p', set: { c6_sector_prep: 'reading' },
            then: [{ n: "Three reports, two hundred pages, one insight that might actually be useful: clinics in the region make most of their money from a handful of procedures." }] },
          { t: "You passed the interview. Wing it.", add: { energy: 2 }, set: { c6_sector_prep: 'none' },
            then: [{ th: "Confidence is a strategy. A bad one, possibly. We'll see in March." }] }
        ], q: "Strand & Pike prep" }
      ] },
      { if: "S.flags.internship==='ib'", then: [
        { sms: 'victor', t: "Modelling test, 2 March. Three-statement model, three hours. Read an annual report a week until then. Yes, for fun." },
        { choice: [
          { t: "Pay for an online modelling course with practice files.", cost: { money: 180 }, inc: ['c6p', 'c6p'], set: { c6_sector_prep: 'course' },
            then: [{ n: "Twelve modules. A man with a soothing voice teaching you to link an income statement to a balance sheet. The keyboard shortcuts start to live in your fingers." }] },
          { t: "Free route: build models from public annual reports every Sunday with Kenji.", add: { energy: -5, grades: 1 }, inc: ['c6p', 'c6p'], set: { c6_sector_prep: 'kenji' },
            then: [{ c: 'kenji', t: "Every Sunday. 10 a.m. I'll bring the fanfare macro. Don't laugh. It's motivational." }] },
          { t: "Watch a free video playlist when you have time.", inc: 'c6p', set: { c6_sector_prep: 'videos' },
            then: [{ th: "Episode one: 'What is a balance sheet?' Episode forty: 'Why your balance sheet does not balance.' I have a feeling I'll need forty." }] }
        ], q: "Crane Whitfield prep" }
      ] },
      { if: "S.flags.internship==='ai'", then: [
        { sms: 'ines', t: "Bonne année! Product sprint in April, two days. Real problem: a hospital wants to use our model to sort referral letters. Prepare however you like. Surprise me." },
        { choice: [
          { t: "Ask Lena to introduce you to nurses who handle referrals every day.", add: { energy: -2 }, inc: ['c6p', 'c6p'], set: { c6_sector_prep: 'users' },
            then: [{ c: 'lena', t: "My friend Joy does referrals at a polyclinic. She has opinions. Bring snacks. Bring patience. Bring a notebook you don't mind her writing in." }] },
          { t: "Read up on healthcare data rules and how AI models are evaluated.", add: { grades: 1 }, inc: 'c6p', set: { c6_sector_prep: 'reading' },
            then: [{ n: "You learn the difference between accuracy and recall, and why a model that misses one urgent referral can be worse than a slow human." }] },
          { t: "Build a slick demo deck to impress Inès.", add: { confidence: 1 }, set: { c6_sector_prep: 'deck' },
            then: [{ th: "Twenty slides. Gradients. A very confident robot icon. Inès will either love this or set it on fire." }] }
        ], q: "Lumen AI prep" }
      ] },
      { if: "S.flags.internship==='tech'", then: [
        { sms: 'hana', t: "Welcome to the new year! Optional pre-work: a one-page PRD for 'split the bill at hawker centres', version one. Team matching in April." },
        { choice: [
          { t: "Spend two evenings interviewing groups at hawker centres about splitting bills.", add: { energy: -4, confidence: 1 }, inc: ['c6p', 'c6p'], set: { c6_sector_prep: 'users' },
            then: [{ n: "Eleven groups. One uncle who insists everyone pays for themselves 'like a gentleman'. One office team that settles everything with a spreadsheet and resentment. Gold." }] },
          { t: "Desk research: competitor apps, reviews, payment rules.", add: { grades: 1 }, inc: 'c6p', set: { c6_sector_prep: 'desk' },
            then: [{ n: "Four competing apps. Their one-star reviews are the best product research you've ever read." }] },
          { t: "Reuse your interview answer. It worked once.", set: { c6_sector_prep: 'reuse' },
            then: [{ th: "It worked in a twenty-minute interview. Hana has had three months to think of follow-up questions." }] }
        ], q: "Tessera prep" }
      ] },
      { if: "S.flags.internship==='pp'", then: [
        { sms: 'tasha', t: "Hi! Tasha from Pinnacle Pay People team. Your onboarding pack is attached: offer letter, policies, and a confidentiality agreement. Please sign and return by 15 March. Thank you!" },
        { if: "S.flags.c5_pp_warned", then: [{ th: "Priya said: read every page. Every page." }] },
        { th: "Forty-one pages. I'll read them properly in March. Probably." }
      ] },
      { if: "S.flags.internship==='hawkr'", then: [
        { sms: 'alex', t: "hawkr seed round kicks off feb. bee wants you on the investor deck. dev wants you on the 'please stop asking for features' committee. i want you at my side. emotionally. and also for the numbers" },
        { choice: [
          { t: "Own the financial model: unit economics and an honest runway.", add: { grades: 1, 'alex.trust': 2 }, inc: ['c6p', 'c6p'], set: { c6_sector_prep: 'model' },
            then: [{ c: 'bee', t: "An honest runway. Nobody has ever said those words to me in that order. I think I love you. Professionally." }] },
          { t: "Work your network: investor introductions.", add: { career: 2 }, inc: 'c6p', set: { c6_sector_prep: 'network' },
            then: [{ if: "S.flags.vc_contact", then: [{ n: "You email the venture capitalist from last term's pitch sprint. She replies in an hour: 'Remember you. Send the deck.'" }, { inc: 'c6p' }], else: [{ n: "You send twelve cold emails. Two replies. One says 'not our thesis', the other says 'maybe later'. Later is a word investors love." }] }] },
          { t: "Sign up fifty more stalls so the traction slide looks real.", add: { energy: -4, 'alex.friendship': 2 }, inc: 'c6p', set: { c6_sector_prep: 'stalls' },
            then: [{ n: "Thirty-eight stalls in four weekends. Uncle Lim personally recommends you to three neighbours. 'This one honest,' he tells them. 'Annoying, but honest.'" }] }
        ], q: "Hawkr prep" }
      ] },
      { go: 'c6_cny' }
    ],

    c6_cny: [
      { fade: "February|Chinese New Year" },
      { run: "var F=S.flags, r=S.rel; F.c6_cny_tans = F.date_with==='sophia' || ((r.sophia&&r.sophia.friendship)||0) >= 12 || !!F.sophia_hospital;" },
      { place: 'city' },
      { n: "For two weeks the whole city turns red and gold. Lanterns over Chinatown, pineapple tarts in every office, and the same three festive songs playing in every supermarket until even Noah, who loves everything, begins to hum them with quiet menace." },
      { n: "Rosie gives everyone on the fourteenth floor a pair of mandarin oranges and a lecture about not sweeping the floor on the first day, 'or you sweep away the luck'. Noah takes this as permission not to clean for a week." },
      { if: "S.flags.c6_cny_tans", then: [
        { place: 'flat' },
        { n: "Sophia invites you to her family's reunion dinner in Toa Payoh. 'My mother insisted. I said you were busy. She said nobody is busy at Chinese New Year.'" },
        { n: "The Tans' flat is small, bright and loud. Steamboat bubbling. Mr. Tan in a chair he isn't allowed to leave because of his back, directing everyone like a conductor." },
        { c: 'mrstan', t: "You eat. You're too thin. Sophia is also too thin. Everybody in this MBA is too thin. What do they feed you?" },
        { c: 'mrtan', t: "Sophia tells me you are very clever. She never says anybody is clever. She says I'm stubborn." },
        { choice: [
          { t: "Help Mrs. Tan in the kitchen without being asked.", add: { 'sophia.trust': 3 }, set: { c6_cny: 'kitchen' },
            then: [{ c: 'mrstan', t: "Hm. You hold the ladle correctly. Okay." }, { n: "From the doorway, Sophia watches with an expression you've never seen on her. It might be relief." }] },
          { t: "Sit with Mr. Tan and ask about the stall's early days.", add: { 'sophia.friendship': 2, confidence: 1 }, set: { c6_cny: 'mrtan' },
            then: [{ c: 'mrtan', t: "1993. One wok. One table. Sophia did her homework on the tray-return shelf. Now she wants to work at a fund. I don't understand what a fund does. I'm very proud." }, { th: "He doesn't want her to know how much his back hurts. She already knows. Neither of them says it." }] },
          { t: "Bring mandarin oranges and say the greetings properly, with practice.", cost: { money: 12 }, add: { 'sophia.friendship': 3 }, set: { c6_cny: 'oranges' },
            then: [{ n: "You've practised 'gong xi fa cai' and 'shen ti jian kang' all week. Mr. Tan laughs so hard at your tones that he has to hold his back. Mrs. Tan gives you a red packet anyway." }] }
        ], q: "Reunion dinner" }
      ], else: [
        { place: 'kitchen' },
        { n: "Chinese New Year at Rosie's Kitchen. Rosie has decided that everyone without family in Singapore is her family for the evening. 'No arguing. Lo hei at seven.'" },
        { n: "A giant plate of yu sheng: raw fish, shredded vegetables, crackers, plum sauce. Everyone stands around it with chopsticks raised." },
        { c: 'rosie', t: "When you toss, you shout your wish. Higher you toss, more luck. Don't toss on the floor. Floor doesn't need luck." },
        { choice: [
          { t: "Toss high and shout for career luck.", add: { career: 1, confidence: 1 }, set: { c6_cny: 'career' },
            then: [{ n: "You toss so high that a strand of radish lands on Noah's head. Rosie declares this extremely auspicious and refuses to let him remove it." }] },
          { t: "Shout for good health for everyone at the table.", add: { energy: 3, 'noah.friendship': 1 }, set: { c6_cny: 'health' },
            then: [{ c: 'rosie', t: "Good. Health first. Money can come later. Money always comes later. Health sometimes doesn't." }] },
          { t: "Shout for love, and turn bright red when everyone cheers.", add: { confidence: 2 }, set: { c6_cny: 'love' },
            then: [{ n: "The table erupts. Noah whistles. Rosie says 'about time' to nobody in particular." }] }
        ], q: "Lo hei" }
      ] },
      { if: "S.flags.alex_loan && !S.flags.c6_loan_back", then: [
        { n: "A red packet arrives from Alex by courier. Inside: a note and a bank transfer receipt. 'Loan repaid. Interest in satay, payable on demand. Thank you for believing me before I believed me.'" },
        { run: "S.stats.money += (S.flags.alex_loan||0); S.flags.c6_loan_back = true; if(S.rel.alex) S.rel.alex.trust = Math.min(100, S.rel.alex.trust + 3);" }
      ] },
      { go: 'c6_valentine' }
    ],

    c6_valentine: [
      { fade: "February 14|Valentine's Day" },
      { place: 'room' },
      { if: "S.flags.maya_wedding_help || S.flags.c5_promise==='maya'", then: [
        { sms: 'maya', t: "From DELHI. The sangeet!! I gave the speech. Four hundred relatives. My uncle LAUGHED. Riya cried. My mother hugged me and said 'so confident'. Thank you for reading the drafts. All of them. Even draft 9." },
        { add: { 'maya.trust': 2 } }
      ], else: [
        { sms: 'maya', t: "From Delhi! Riya's wedding is chaos and I love it. Saved you a sweet. It will not survive the flight. I will eat it in your honour." }
      ] },
      { if: "S.flags.relationship==='dating' && ['maya','alex','sophia'].includes(S.flags.date_with)", then: [
        { if: "S.flags.date_with==='maya'", then: [{ th: "My partner is in Delhi at her sister's wedding. On Valentine's Day. Which is either tragic or romantic, depending on the wifi." }] },
        { th: "Valentine's Day. Restaurants have doubled their prices and added a rose." },
        { choice: [
          { t: "Book a proper dinner somewhere lovely.", if: "S.flags.date_with!=='maya'", cost: { money: 110 }, run: "var k=S.flags.date_with; if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+3);", set: { c6_val: 'dinner' },
            then: [{ n: "Candles, a view, a menu with words neither of you can pronounce. Halfway through dessert, they say, 'This is lovely. Next year let's eat chicken rice and spend the difference on a holiday.' You agree completely." }] },
          { t: "Cook dinner at home and make a terrible handwritten card.", if: "S.flags.date_with!=='maya'", cost: { money: 20 }, run: "var k=S.flags.date_with; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+3); S.rel[k].trust=Math.min(100,S.rel[k].trust+1); }", set: { c6_val: 'home' },
            then: [{ n: "The pasta is slightly burnt. The card has a drawing of the two of you that looks like potatoes. They keep the card. They put it on their fridge. It's still there in June." }] },
          { t: "A night walk along the Singapore River, two bubble teas, no reservations.", run: "var k=S.flags.date_with; if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+2);", add: { energy: 2 }, set: { c6_val: 'walk' },
            then: [{ n: "Clarke Quay's lights on the water, a bench by Cavenagh Bridge, and conversation that doesn't need an occasion. If it's Maya, it's a two-hour video call while she walks you around a wedding venue in Delhi at midnight her time." }] }
        ], q: "Valentine's Day" }
      ] },
      { if: "!(S.flags.relationship==='dating' && ['maya','alex','sophia'].includes(S.flags.date_with))", then: [
        { n: "Valentina declares an Anti-Valentine's Hotpot for 'everyone who refuses to pay forty dollars for a rose'. Attendance is huge." },
        { choice: [
          { t: "Go to the hotpot and win the chilli challenge.", add: { confidence: 2, energy: -2 }, set: { c6_val: 'hotpot' },
            then: [{ n: "You beat Jun Hao at the mala challenge. He laughs, once, like a comet. Valentina films it for the vlog with your permission this time." }] },
          { t: "Treat yourself: a solo film and a good dinner. Self-love is a valid reservation.", cost: { money: 30 }, add: { energy: 4, confidence: 1 }, set: { c6_val: 'solo' },
            then: [{ n: "A film nobody else wanted to see, a laksa you didn't have to share, and the quiet pleasure of your own company. Not lonely. Alone. They're different." }] },
          { t: "Help Noah deliver forty 'Valentine's chilli' gift jars across Bugis.", add: { 'noah.friendship': 2, career: 1 }, set: { c6_val: 'noah' },
            then: [{ c: 'noah', e: 'laugh', t: "'Some like it hot.' On the label. I'm a marketing genius. Rosie says I'm a menace. Both can be true." }] }
        ], q: "February 14" }
      ] },
      { go: 'c6_spring' }
    ],

    c6_spring: [
      { fade: "Late February|Maya's flat · Welcome-back game night" },
      { place: 'gamenight' },
      { n: "Maya is back from Delhi with a suitcase that is forty percent sweets, a henna pattern fading on one hand, and the glow of someone who survived four hundred relatives and won." },
      { c: 'maya', e: 'laugh', t: "Kaju katli for everyone. Soan papdi for people I like. Ladoos for people I love. Choose your destiny." },
      { n: "Around the room, everyone's spring has arrived at once. Kenji has a bank offer and has not stopped vibrating. Lena has a healthcare consulting role and keeps saying 'I'm a consultant?' as a question. Valentina is organising Noah's graduation party without having been asked." },
      { if: "S.flags.c5_rift && !S.flags.c5_rift_fixed && !S.flags.c5_rift_fixed_late", then: [{ th: "And there's still a small chill in one corner of the room, left over from October. Nobody mentions it. Four months is a long time to leave something unsaid." }] },
      { c: 'valentina', t: "GAME. Two truths and a lie, MBA edition. If you lie badly, you do the dishes. If you lie well, you also do the dishes, because that's suspicious." },
      { choice: [
        { t: "Truths: you cried at a hawker centre, you once fixed Hawkr's checkout. Lie: you understand Menon.", add: { confidence: 1, 'alex.friendship': 1 }, set: { c6_game: 'funny' },
          then: [{ c: 'alex', e: 'laugh', t: "The lie is obviously that you cried at a hawker centre. Nobody cries at a hawker centre. ...Wait. Everyone's looking at me. Okay, I cried at a hawker centre. Once. The laksa was very good." }] },
        { t: "Truths: you're scared about the summer, and you're proud of this year. Lie: you have it all figured out.", add: { confidence: 2, 'maya.trust': 1, 'noah.trust': 1 }, set: { c6_game: 'honest' },
          then: [{ n: "The room goes quiet for a second. Then Lena raises her glass. 'To not having it figured out.' Everyone drinks. It's the best toast of the night." }] },
        { t: "Truths: you've read every footnote this term, and you can name every stall at Maxwell. Lie: you've never lost an argument to Sophia.", add: { 'sophia.friendship': 2 }, set: { c6_game: 'rival' },
          then: [{ c: 'sophia', e: 'smirk', t: "That's not a lie. That's slander. You've lost every argument to me. I keep a record. It's colour-coded." }] }
      ], q: "Two truths and a lie" },
      { n: "Later, when the sweets are gone and the dishes are being done by whoever lied worst, people drift into the small conversations that only happen after midnight." },
      { choice: [
        { t: "Sophia asks, quietly, if you'd mock-interview her for her spring superday.", add: { 'sophia.trust': 3, career: 1 }, set: { c6_spring_help: 'sophia' },
          then: [{ c: 'sophia', e: 'neutral', t: "Be hard on me. Harder than that. You're being nice. Stop being nice." }, { n: "You grill her for forty minutes in Maya's kitchen. She's brilliant. At the end she says, 'Thank you. I didn't think you'd help the competition.' You say you didn't think of her as the competition. She doesn't know what to do with that." }] },
        { t: "Maya asks if you'd look at her small-weddings business idea. Properly.", add: { 'maya.trust': 3 }, set: { c6_spring_help: 'maya' },
          then: [{ c: 'maya', e: 'shy', t: "Riya's wedding planner charged eighteen thousand for chaos. I could do a beautiful small wedding for six and still make money. I think. Will you check my maths?" }, { n: "Her maths is mostly right. Her pricing is too modest. You tell her both. She writes 'charge more' on her hand in eyeliner." }] },
        { t: "Kenji corners you in the corridor, terrified about his bank offer.", add: { confidence: 1, career: 1 }, set: { c6_spring_help: 'kenji' },
          then: [{ c: 'kenji', t: "What if I'm not good enough? What if they discover I just like spreadsheets and have no 'executive presence'? What is executive presence? Is it a smell?" }, { me: "It's mostly showing up and being kind when you're tired. You already do that.", e: 'smile' }, { c: 'kenji', t: "...That's the nicest thing anyone's said to me this year. I'm making a matrix of it." }] },
        { t: "Slip out early. You've loved this, and you're tired.", add: { energy: 4 }, set: { c6_spring_help: 'none' },
          then: [{ n: "You walk home through Bugis at 1 a.m., full of sweets, humming the song Valentina made everyone sing. The city is warm and the streets smell of rain and roasting peanuts." }] }
      ], q: "After midnight" },
      { go: 'c6_part2' }
    ],

    c6_part2: [
      { if: "S.flags.c6_path==='hunt'", go: 'c6_offers' },
      { if: "S.flags.internship==='sp'", go: 'c6_sp' },
      { if: "S.flags.internship==='ib'", go: 'c6_ib' },
      { if: "S.flags.internship==='ai'", go: 'c6_ai' },
      { if: "S.flags.internship==='tech'", go: 'c6_tech' },
      { if: "S.flags.internship==='pp'", go: 'c6_pp' },
      { if: "S.flags.internship==='hawkr'", go: 'c6_hawkr' },
      { go: 'c6_offers' }
    ]
  }
});
