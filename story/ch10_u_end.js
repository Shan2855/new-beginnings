/* Chapter 10 (stakes upgrade) — Part C: the ending is computed from the whole season, then one of six substantially distinct
   epilogues plays (career / startup / love / home / scholar / hopeful), then where everyone is now and the last line.
   Score = history (Chapter 9 decision, last chance, partner, family) + where you go + money + what matters most (+4).
   Only endings the history supports can win. No ending is "best". */
(function () {
  var bump = function (ax, n) { return "var k=S.flags.u10_partner; if(k && S.rel[k]) S.rel[k]." + ax + "=Math.min(100,S.rel[k]." + ax + "+" + n + ");"; };
  var EMP = function (k) { return "S.flags.c9_employer==='" + k + "'"; };

  STORY.scenes(10, {
    u10_calc: [
      { run: "var F=S.flags, s={career:0,startup:0,love:0,home:0,hopeful:0,scholar:0}; if(F.c10_has_job) s.career+=2; if(F.u10_relocated && !F.u10_founder) s.career+=2; if(F.u10_founder) s.startup+=2; if(F.u10_last_chance==='merger:declined') s.startup+=1; if(F.c10_offer==='study') s.scholar+=2; if(F.u10_abroad) s.scholar+=2; if(!F.c10_has_job && !F.u10_founder && F.c10_offer!=='study') s.hopeful+=2; if(F.u10_partner) s.love+=2; if(F.u10_us==='together') s.love+=1; if(F.u9_commitment==='partner_sg' && F.u10_partner && !F.u10_relocated) s.love+=1; if(F.c9_family==='home_pull') s.home+=2; if(F.u9_commitment==='home') s.home+=1; if(F.c10_where==='home') s.home+=3; if(F.c10_where==='partner') s.love+=2; if(F.c10_where==='open') s.hopeful+=2; if(F.c10_where==='sg'){ s.career+=1; s.startup+=1; s.scholar+=1; } if(F.c10_where==='abroad'){ s.career+=1; s.scholar+=1; } if(F.c10_money==='invest') s.startup+=1; if(F.c10_money==='home') s.home+=1; if(F.c10_money==='travel') s.hopeful+=1; if(F.c10_money==='cushion') s.career+=1; var focus=F.c10_focus||'hopeful'; s[focus]=(s[focus]||0)+4; var ok={career:!!F.c10_has_job, startup:!!F.u10_founder, love:!!F.u10_partner, home:true, hopeful:true, scholar:!!F.c10_can_scholar}; var best=focus, bv=ok[focus] ? s[focus] : -99; ['career','startup','love','home','scholar','hopeful'].forEach(function(k){ if(ok[k] && s[k]>bv){ best=k; bv=s[k]; } }); if(!ok[best]) best='hopeful'; F.c10_ending=best; F.u10_scores=s;" },
      { if: "S.flags.c10_ending==='career'", go: 'u10_epi_career' },
      { if: "S.flags.c10_ending==='startup'", go: 'u10_epi_startup' },
      { if: "S.flags.c10_ending==='love'", go: 'u10_epi_love' },
      { if: "S.flags.c10_ending==='home'", go: 'u10_epi_home' },
      { if: "S.flags.c10_ending==='scholar'", go: 'u10_epi_scholar' },
      { go: 'u10_epi_hopeful' }
    ],

    /* ---------- CAREER: the first time you're the one asking the hard question ---------- */
    u10_epi_career: [
      { fade: "Fourteen months later|The work" },
      { place: 'office' },
      { if: "S.flags.u10_relocated", then: [{ n: "Jakarta, or Hong Kong, or Bangkok: a city where you still get lost going to the dentist and never get lost going to work. Your Bahasa is terrible and enthusiastic. The security guard corrects your grammar every morning, kindly." }] },
      { if: EMP('sp'), then: [{ n: "Strand & Pike: a Monday at the airport, a Thursday at a client, a Friday wondering why you love it. Daniel still buys you a terrible coffee on the first day of every project. You've started buying the next one." }] },
      { if: EMP('ib'), then: [{ n: "Crane Whitfield, 1 a.m., your models famous on the floor for their footnotes. Victor once forwarded one to the whole team with a single word: 'This.'" }] },
      { if: EMP('ai'), then: [{ n: "Lumen AI, now forty people. The pricing you argued for is on the website. Footnote Eleven, the espresso machine, has been replaced by Footnote Twelve. You still haven't told Inès why." }] },
      { if: EMP('tech'), then: [{ n: "Tessera, payments products for Southeast Asia. Split launched in four countries, in stages, with a stop rule nobody has needed. Hana calls you 'the boring-weeks person'. It's a compliment." }] },
      { if: EMP('hl'), then: [{ n: "Harbourline Capital, the fortieth floor. You're the associate people bring the awkward questions to. Elaine from compliance nods at you in the lift like you're colleagues in a quiet conspiracy. You are." }] },
      { if: EMP('pp'), then: [{ if: "S.flags.c10_review", then: [{ n: "Pinnacle Pay, quieter than the office you interned in: new independent directors, new policies, fewer slogans on the walls. You keep your notes in a drawer and your eyes open. A strange place to build a career. You're building one anyway." }], else: [{ n: "Pinnacle Pay, louder than ever. You do good work, keep careful notes, and ask the questions nobody else asks in meetings. Some days that feels like enough. Some days you update your CV." }] }] },
      { if: EMP('northlight'), then: [{ n: "Northlight Advisory, where they pay well because they don't wait for people. Joanne was right about that. You've learned to run before you can walk, and then to walk on purpose, which nobody there expected." }] },
      { if: EMP('kampung') + " || (S.flags.u10_found && !S.flags.c9_employer)", then: [{ n: "Kampung Health, clinics across three countries. You fixed a queue in Johor that saved patients forty minutes each. You know because one of them, an uncle, told you so in great detail for forty minutes." }] },
      { if: "S.flags.u10_merged", then: [{ n: "Tapau, after the merger, where you run operations for a company that used to be your rival. Celeste is your boss's boss. She sends you a fencing emoji before every board meeting. It's either encouragement or a threat." }] },
      { n: "Then the moment, on an ordinary Tuesday: a junior analyst presents a beautiful deck, built on one assumption nobody has checked. The room goes quiet. Everyone looks at you." },
      { choice: [
        { t: "Ask, gently: \"What would change your mind?\"", add: { career: 2 }, set: { u10_epi_a: 'question' },
          then: [{ n: "The analyst freezes, thinks, and then, slowly, finds the assumption themselves. You watch it happen, and somewhere in your head Menon raises one eyebrow." }] },
        { t: "Take them aside afterwards, and show them where it breaks, privately.", add: { confidence: 1 }, set: { u10_epi_a: 'private' },
          then: [{ n: "Ten minutes in a small room. They thank you twice. A month later, they do the same for someone newer. That's how it spreads." }] },
        { t: "Let them present it, and fix it with them before it goes to the client.", add: { energy: -1, career: 1 }, set: { u10_epi_a: 'cover' },
          then: [{ n: "A long night, two coffees, one corrected slide. Your name isn't on it. It doesn't need to be." }] }
      ], q: "An ordinary Tuesday" },
      { if: "S.flags.c9_negotiated", then: [{ th: "I negotiated, politely, with a real reason. That one email still changes the number every month." }] },
      { if: "S.flags.u9_reneged", then: [{ n: "At an industry dinner you're seated next to Joanne from Northlight. A beat of silence. Then she says, \"You withdrew honestly. Most don't. I've told that story twice. Approvingly, mostly.\" You buy the next round." }] },
      { if: "S.flags.u9_kept_nl", then: [{ th: "I kept my word to Northlight and lost the slot I'd won. Some nights I wonder. Most mornings I'm proud of it." }] },
      { if: "S.flags.u10_partner", then: [{ n: "You leave work on time on Wednesdays. That was the deal you made with the person waiting at home, and it's the one deal you've never renegotiated." }] },
      { if: "!S.flags.u10_partner", then: [{ n: "Friday nights belong to Valentina's hawker crawls and Saturday mornings to nobody. You date when you feel like it, which is rarely, and you've never once felt like your life was waiting for something." }] },
      { if: "S.stats.money >= 20000", then: [{ th: "The first signing bonus arrived with the first salary, exactly when the letter said. I put it somewhere I can't touch on impulse. I've grown up. A bit." }] },
      { choice: [
        { t: "Mentor a first-year from the old school, the way nobody quite mentored you.", add: { career: 1 }, set: { c10_epi_choice: 'mentor' },
          then: [{ n: "Your mentee asks how you survived your first final round. You tell the truth: badly, then better, then with help." }] },
        { t: "Protect your weekends, fiercely.", add: { energy: 4 }, set: { c10_epi_choice: 'balance' },
          then: [{ n: "Saturday mornings are for hawker breakfasts and nothing else. Your career is fine. Your soul is better." }] },
        { t: "Start saving for something that isn't a thing: a sabbatical, a house, a dream.", add: { confidence: 2 }, set: { c10_epi_choice: 'dream' } }
      ], q: "One year in" },
      { n: "A message from a number you haven't seen in a year: Celeste, or Kenji, or Daniel. 'There's a role opening. It made me think of you. No pressure. Some pressure.'" },
      { choice: [
        { t: "Say thank you, and that you're exactly where you want to be.", add: { confidence: 2 },
          then: [{ th: "Saying no to a good thing because I already have the right thing. Two years ago that sentence would have been science fiction." }] },
        { t: "Take the coffee. Listening costs nothing.", add: { career: 1 },
          then: [{ n: "You take the coffee. You listen. You go back to your desk and realise you like your job more than you did this morning, which is the best possible result of a coffee." }] }
      ], q: "Someone calls" },
      { go: 'u10_after' }
    ],

    /* ---------- STARTUP: payroll week ---------- */
    u10_epi_startup: [
      { fade: "Fourteen months later|The company" },
      { place: 'cowork' },
      { if: "S.flags.c9_startup==='hawkr'", then: [{ n: "Hawkr. Six neighbourhoods, or four, depending on the month. The whiteboard still says NOT DEAD YET. Bee updates the date every Monday, and every Monday it's true. Across town, Tapau's billboard looms. Celeste sends you a photo of it every time it rains on it." }] },
      { if: "S.flags.c9_startup==='noah'", then: [{ n: "The chilli company has a real name now and a logo Rosie approved after nine drafts. Penang cafés, Singapore shops, a waiting list every December. Rosie's name on the label is big. She checks it with a ruler." }] },
      { if: "S.flags.c9_startup!=='hawkr' && S.flags.c9_startup!=='noah'", then: [
        { if: "S.flags.c9_venture==='screen'", then: [{ n: "Your company screens investment targets for revenue quality and related-party risk. Your first customer was an investor who'd heard, quietly, why you care so much about the gap between revenue and cash." }] },
        { if: "S.flags.c9_venture==='pricing'", then: [{ n: "Your company helps small food brands price for supermarket shelves without losing money on every jar. Rosie's chilli was your first case study, and your harshest critic." }] },
        { if: "S.flags.c9_venture!=='screen' && S.flags.c9_venture!=='pricing'", then: [{ n: "Your company shows hawker stalls what each delivery order really earns them. Mrs. Tan was your first customer and is now your loudest salesperson. You did not ask her to be." }] },
        { if: "S.flags.u10_relocated", then: [{ n: "From Jakarta, now, with Adaeze's partners. The traffic is a personal enemy. The market is enormous. You've learned to take calls on the back of an ojek." }] }
      ] },
      { n: "Then the week every founder knows is coming. Thursday. Payroll is Friday. A big customer's payment is late, and the account has eleven days of cash in it, not thirty." },
      { choice: [
        { t: "Skip your own salary this month. Pay everyone else first.", set: { u10_epi_a: 'skip' }, add: { confidence: 2 },
          then: [{ n: "You tell nobody. Bee finds out anyway, because Bee finds out everything, and leaves a packet of nasi lemak on your desk every day that month without a word." }] },
        { t: "Call the customer yourself and ask, kindly and directly, for the payment.", set: { u10_epi_a: 'call' }, add: { career: 2 },
          then: [{ n: "It's awkward for four minutes and then it's fine: their finance person was on leave. The money arrives Friday at 11:40 a.m. You and your co-founders do a dance in the corridor that you will deny forever." }] },
        { t: "Tell the whole team the truth, Thursday evening, and ask for ideas.", set: { u10_epi_a: 'truth' }, add: { 'alex.trust': 2, 'noah.trust': 2 },
          then: [{ n: "Silence, then an hour of the best ideas the company has ever had. Two of them work. One becomes your best product feature. Fear, it turns out, is a decent brainstorm." }] }
      ], q: "Payroll week" },
      { if: "S.flags.u10_last_chance==='merger:declined'", then: [{ th: "We could have said yes to the merger. Salaries, chairs, sleep. Every payroll week I think about it for exactly one minute. Then I look at the whiteboard." }] },
      { if: "S.flags.c10_money==='invest'", then: [{ th: "My own savings are in this. Some nights that scares me. Most mornings it feels like proof I meant it." }] },
      { if: "S.stats.money < 6000", then: [{ th: "My bank balance is a horror story with a hopeful ending. I have a spreadsheet for groceries. I don't regret a single dollar." }] },
      { if: "S.flags.u10_partner", then: [{ n: "Your partner has learned to recognise the face you make when a customer churns, and to hand you dinner without asking until you're ready to talk." }] },
      { c: 'adaeze', t: "Monday meeting. Your retention is real. Your burn is too high. I'm proud of you. Fix the burn." },
      { choice: [
        { t: "Hire your first employee, and promise yourself you'll be the boss you wanted.", add: { career: 2 }, set: { c10_epi_choice: 'hire' } },
        { t: "Take one full day off a month, no laptop, no matter what.", add: { energy: 4 }, set: { c10_epi_choice: 'rest' } },
        { t: "Write down what you'll do if it fails, so you stop being scared of it.", add: { confidence: 3 }, set: { c10_epi_choice: 'plan_b' },
          then: [{ th: "If it fails, I'll have learned more than in five years anywhere else. Bee was right about that." }] }
      ], q: "Founder life" },
      { n: "Then, out of nowhere, an email from a stranger: a hawker, a shop owner, a tiny brand. 'Your product saved our month. Thank you.' One paragraph. You read it eleven times." },
      { choice: [
        { t: "Print it and stick it on the NOT DEAD YET whiteboard.", add: { confidence: 2 },
          then: [{ n: "Bee adds a line underneath: 'AND THIS IS WHY.' Nobody erases it, ever." }] },
        { t: "Visit them, unannounced, to say thank you back.", cost: { money: 20 }, add: { career: 1 }, tag: "S$20",
          then: [{ n: "They feed you. Of course they feed you. You leave with three product ideas and a bag of kueh you did not ask for." }] }
      ], q: "A customer writes" },
      { go: 'u10_after' }
    ],

    /* ---------- LOVE: an ordinary Sunday ---------- */
    u10_epi_love: [
      { fade: "Fourteen months later|Us" },
      { if: "S.flags.c10_where==='partner' || S.flags.c10_where==='abroad'", then: [{ place: 'city' }, { n: "A new city, chosen together. You moved for them, or they moved for you; you've both stopped keeping track, which is how you know it's working." }],
        else: [{ place: 'room' }, { n: "A small flat, not in Bugis, with two keys and one argument about the air-conditioner that will apparently last forever." }] },
      { if: "S.flags.u10_partner==='maya'", then: [
        { n: "Maya's events company did thirty weddings this year. You worked four of them, unpaid, as tradition demands. At one, the couple met at a hawker centre, and the entire menu was satay." },
        { c: 'maya', e: 'laugh', t: "My mother wants to know when. I told her: when we feel like it. She fainted into a samosa. She's fine. She's planning anyway." }
      ] },
      { if: "S.flags.u10_partner==='alex'", then: [
        { n: "Alex still turns important moments into jokes. Then he taps the table twice, the signal you agreed on, and says the real thing." },
        { c: 'alex', e: 'smile', t: "I have a job, a chair and you. I've never had all three. I keep waiting for the catch. There isn't one. That's the catch." }
      ] },
      { if: "S.flags.u10_partner==='sophia'", then: [
        { n: "Sophia's notebook has a page for you. In pen. She showed you once and then pretended she hadn't." },
        { c: 'sophia', e: 'smirk', t: "Ma has started sending tiffin boxes to our flat twice a week. This is a takeover. I've told her we can cook. She laughed for a full minute." }
      ] },
      { if: "S.flags.u10_spark_yes || S.memories.some(function(m){return m.id==='u9_said_it';})", then: [{ th: "We started late. A walk, or a bumboat, and one sentence finally said out loud. Turns out late is just another word for 'ready'." }] },
      { if: "S.flags.c9_together==='distance'", then: [{ n: "Nine months of video calls taught you both to talk properly. You still have a weekly call, now from opposite ends of the same sofa, out of stubborn habit." }] },
      { n: "Sunday. No plans. Somebody burns the toast. A tradition you imported from Noah." },
      { choice: [
        { t: "Plan a trip back to where it started: a hawker crawl at Maxwell.", cost: { money: 40 }, set: { u10_epi_a: 'maxwell' }, tag: "S$40",
          then: [{ n: "Six stalls, one rule: share everything. Some traditions should never change." }] },
        { t: "Ask them what they want for themselves next year, and really listen.", set: { u10_epi_a: 'listen' }, run: bump('trust', 3),
          then: [{ n: "It takes an hour. Their answer surprises you. You make room for it, without being asked, the way they once did for you." }] },
        { t: "Have the stupidest argument of your relationship: whether a hot dog is a sandwich.", set: { u10_epi_a: 'argue' }, add: { energy: 2 },
          then: [{ n: "It lasts two hours. It involves a whiteboard. Nobody wins. You've never laughed harder." }] }
      ], q: "An ordinary Sunday" },
      { if: "S.flags.c10_has_job", then: [{ n: "You both work, and work well. But the job is one part of a life. You've agreed: your Wednesdays and their Sundays are not for sale." }] },
      { if: "S.flags.u10_founder", then: [{ n: "The company still eats your evenings. Your partner still saves you dinner. Some nights that's the whole love story, and it's enough." }] },
      { choice: [
        { t: "Promise each other one thing: you'll always say the true thing, even when it's inconvenient.", run: bump('romance', 2), set: { c10_epi_choice: 'true' } },
        { t: "Book a terrible, cheap holiday somewhere neither of you has been.", cost: { money: 300 }, set: { c10_epi_choice: 'trip' }, tag: "S$300",
          then: [{ n: "The ferry breaks down. The hotel is mostly a cat. It's the best holiday either of you has had." }] },
        { t: "Cook dinner together, badly, and don't check your phone once.", add: { energy: 3 }, set: { c10_epi_choice: 'dinner' } }
      ], q: "Next" },
      { n: "One evening, an old voice note plays by accident: Noah, two years ago, the first night, saying 'You'll be fine. Probably.' Your partner hears it from the kitchen." },
      { choice: [
        { t: "Tell them the whole story of the first night, start to finish.", run: "var k=S.flags.u10_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+2);",
          then: [{ n: "They've heard bits. They've never heard all of it. At the end they say, \"I'm glad you knocked on the wrong door.\" So are you." }] },
        { t: "Call Noah right now and put him on speaker.", add: { 'noah.friendship': 2 },
          then: [{ c: 'noah', t: "Is this a romantic moment? Am I in a romantic moment? Hi. Hello. You're both welcome. I'm hanging up. I'm not hanging up." }] }
      ], q: "An old voice note" },
      { go: 'u10_after' }
    ],

    /* ---------- HOME: the long walk on the new knee ---------- */
    u10_epi_home: [
      { fade: "Fourteen months later|Home" },
      { place: 'home_city' },
      { n: "Your parents' balcony at dusk. Two cups of tea, Papa's knee propped on a stool, and the neighbours' television arguing with the neighbours." },
      { c: 'mum', t: "You know what I like best about having you home? Not the cooking. You cook badly. I like that I can see your face without a screen." },
      { if: "S.flags.c10_has_job", then: [{ n: "You kept the job; it moved with you. Video calls at strange hours, a flight to Singapore every quarter, and a desk by the window where Mum brings snacks you didn't ask for." }] },
      { if: "S.flags.u10_founder", then: [{ n: "The company works from here half the time now. Your co-founders call you 'the regional office'. Mum calls it 'the bedroom'." }] },
      { if: "!S.flags.c10_has_job && !S.flags.u10_founder", then: [{ n: "You took the role at your cousin's company in Pune, for now. Good work, near the people you love, while you figure out the next thing. It isn't forever. It doesn't need to be." }] },
      { if: "S.flags.u9_commitment==='home'", then: [{ th: "Last August I promised Mum I'd seriously consider it. I considered it. Seriously. And then I came, because I wanted to." }] },
      { if: "S.flags.c9_sent_home || S.flags.c10_money==='home' || S.flags.u7_spend==='home'", then: [{ th: "The money I sent home paid for scans, and physio, and one very expensive knee brace. Papa never mentions it. He also never lets anyone else carry the shopping." }] },
      { n: "Sunday morning. Papa announces that today, against medical advice and Mum's, he will walk to the temple on the new knee. Two kilometres. He has been training in secret. You have been told because someone has to carry the water." },
      { choice: [
        { t: "Walk the whole way beside him, slowly, and let him set the pace.", add: { energy: -2, confidence: 2 }, set: { u10_epi_a: 'walk' },
          then: [{ n: "It takes fifty minutes. He tells you, without being asked, about the year he moved cities for a job and missed his own father terribly. At the temple steps he stops, catches his breath, and holds your hand on the way up. He doesn't let go at the top." }] },
        { t: "Race him to the corner, gently, so he can win.", add: { energy: -1 }, set: { u10_epi_a: 'race' },
          then: [{ c: 'mum', t: "(from the balcony) SLOWLY! BOTH OF YOU! YOU ARE BOTH TERRIBLE AT SLOWLY!" }, { n: "He wins. He knows you let him. He takes the win anyway and tells the whole temple." }] },
        { t: "Film it for the family group chat.", add: { confidence: 1 }, set: { u10_epi_a: 'film' },
          then: [{ n: "Forty-one aunties react within a minute. One cousin in Toronto cries. Papa watches it eleven times and pretends he's checking the angle." }] }
      ], q: "Two kilometres" },
      { if: "S.flags.u10_partner", then: [{ n: "Your partner visits every other month. Mum has prepared a 'guest drawer', which in this family is basically a marriage proposal." }] },
      { if: "!S.flags.u10_partner", then: [{ n: "Mum has stopped asking about anyone special. Mostly. She now asks about your friends instead, by name, and keeps a list of their birthdays on the fridge." }] },
      { n: "Some evenings you miss Singapore so much it aches: Rosie's corridor, a 1 a.m. prata, rain on hot concrete. Then Mum calls you in for dinner, and you go." },
      { choice: [
        { t: "Video-call Noah and Valentina every Sunday, without fail.", add: { 'noah.friendship': 2 }, set: { c10_epi_choice: 'sundays' } },
        { t: "Start a free weekend class at the local college on what you learned.", add: { career: 2, confidence: 1 }, set: { c10_epi_choice: 'teach' } },
        { t: "Teach Mum to make Rosie's sambal. Lose the argument about shallots.", add: { energy: 2 }, set: { c10_epi_choice: 'sambal' },
          then: [{ c: 'mum', t: "Too many shallots. ...Okay, it's good. Don't tell this Rosie I said so. I'll tell her myself. On video. With criticism." }] }
      ], q: "A year at home" },
      { n: "In December, Noah's jar arrives with a note. Not 'eat properly' this time. 'Visit. We miss you. Valentina says visit. Rosie says visit. The plant says visit.'" },
      { choice: [
        { t: "Book a weekend in Singapore for the reunion.", cost: { money: 350 }, add: { 'noah.friendship': 3 }, tag: "S$350",
          then: [{ n: "Changi Arrivals. Noah, Valentina and Rosie, holding a sign that says WELCOME HOME, which is complicated, and true." }] },
        { t: "Promise to visit in spring, and send a box of Mum's sweets instead.", add: { 'noah.friendship': 1 },
          then: [{ sms: 'noah', t: "Your mother's sweets have been confiscated by Rosie for 'quality control'. She has eaten eleven. The quality is controlled." }] }
      ], q: "The jar in December" },
      { go: 'u10_after' }
    ],

    /* ---------- SCHOLAR: the first paper ---------- */
    u10_epi_scholar: [
      { fade: "Fourteen months later|The questions" },
      { place: 'library' },
      { if: "S.flags.u10_abroad", then: [{ n: "London. A desk in a corridor, a radiator that clanks like it's trying to communicate, and a sky the colour of an old spoon. You've bought your first proper coat. You wear it indoors. Your flatmates have concerns." }] },
      { if: "!S.flags.u10_abroad && S.flags.c10_offer==='study'", then: [{ n: "First year of the PhD, in Singapore, two doors down from Menon. Your first paper is about why older hawker owners adopt, or refuse, digital payments. An uncle in Tiong Bahru is footnote three." }] },
      { if: "!S.flags.u10_abroad && S.flags.c10_offer!=='study'", then: [{ n: "You turned down the comfortable path to apply for research after all. Menon wrote your letter. You suspect it contains the word 'adequate', which from him is a love letter." }] },
      { c: 'menon', t: "(by email, 6:02 a.m.) Your methods section is acceptable. Your literature review is too long. Your third footnote is wrong. Come to my office anyway. Bring the good coffee." },
      { if: "S.flags.c10_review", then: [{ th: "My thesis proposal is about how related-party revenue hides in plain sight in public filings. I wonder where I got that idea." }] },
      { n: "Then the conference. Your first. A hall of two hundred strangers, a twelve-minute slot, and a famous professor in the second row who is visibly asleep." },
      { choice: [
        { t: "Open with the answer, name the assumption, and wake the professor with your second slide.", add: { grades: 2, confidence: 1 }, set: { u10_epi_a: 'answer' },
          then: [{ place: 'u10_conference' }, { n: "Slide two is a photo of Mrs. Tan's till, your one-page plan still taped beside it. The professor opens one eye. Then both. In the questions he asks something sharp and fair, and afterwards asks for your email." }] },
        { t: "Invite the hardest question yourself: \"Here's where I think I'm wrong.\"", add: { grades: 1, career: 1 }, set: { u10_epi_a: 'wrong' },
          then: [{ place: 'u10_conference' }, { n: "The room relaxes. Three people come up afterwards to tell you exactly where you're wrong. One of them becomes a co-author." }] },
        { t: "Make them laugh first. Menon would hate it. Do it anyway.", add: { confidence: 2 }, set: { u10_epi_a: 'laugh' },
          then: [{ place: 'u10_conference' }, { n: "Your first joke lands. Your second doesn't. Your data does. Menon, watching the livestream, emails: 'The first joke was acceptable.'" }] }
      ], q: "Twelve minutes" },
      { if: "S.flags.u10_partner", then: [{ n: "Your partner has learned to say 'how's the chapter?' instead of 'when will you be finished?' It's the most romantic thing anyone has ever done for an academic." }] },
      { if: "S.stats.money < 8000", then: [{ th: "The stipend is modest. My spreadsheet is ruthless. I've never been happier to be this careful." }] },
      { choice: [
        { t: "Teach your first class, and refuse to cold-call anyone in week one.", add: { career: 1 }, set: { c10_epi_choice: 'teach' },
          then: [{ n: "You cold-call someone in week two. It runs in the family now." }] },
        { t: "Spend Sunday doing fieldwork that is mostly eating.", add: { energy: 3 }, set: { c10_epi_choice: 'fieldwork' } },
        { t: "Write to Menon to say thank you, properly, with no footnotes.", add: { confidence: 1 }, set: { c10_epi_choice: 'thanks' },
          then: [{ n: "He replies within a day. One line: 'Received. Noted. Do not do this again or I will become sentimental.' He prints it. You know because Mei tells you." }] }
      ], q: "A scholar's year" },
      { n: "On a Tuesday, a first-year emails you out of nowhere. They read your teaching case, or your paper, or your footnote. They ask if research is worth it." },
      { choice: [
        { t: "Reply honestly: slow, lonely, occasionally glorious. Most people shouldn't. Some should.", add: { grades: 1 },
          then: [{ th: "Menon's words, almost exactly. I've become a person who quotes Menon. There's no going back." }] },
        { t: "Invite them for coffee and fieldwork at a hawker stall.", cost: { money: 15 }, add: { career: 1 }, tag: "S$15",
          then: [{ n: "They ask brilliant questions and eat all the chicken wings. You recognise yourself so precisely it's slightly uncomfortable." }] }
      ], q: "A first-year writes" },
      { go: 'u10_after' }
    ],

    /* ---------- HOPEFUL: still finding out ---------- */
    u10_epi_hopeful: [
      { fade: "Fourteen months later|Still finding out" },
      { place: 'city' },
      { if: "S.flags.c10_has_job", then: [{ n: "You have a job, and it's fine. Good, even. But you chose not to let it be the whole story, and that opened doors you didn't know were there: a weekend project, a language class, a friend's new thing that needed a pair of hands." }] },
      { if: "!S.flags.c10_has_job && S.flags.u10_last_chance==='final:lost'", then: [{ n: "The search took longer than you hoped. Contract work in the autumn, two final rounds in winter, and in March, a role that fits better than anything you'd have taken in a panic. 'Close. Keep going.' You kept going." }] },
      { if: "!S.flags.c10_has_job && S.flags.u10_last_chance==='final:declined'", then: [{ n: "You skipped a final round the day before graduation to take a month to breathe. Your mother is still recovering. The month turned into a plan, the plan into a small contract, the contract into a direction." }] },
      { if: "!S.flags.c10_has_job && S.flags.u10_last_chance!=='final:lost' && S.flags.u10_last_chance!=='final:declined'", then: [{ n: "You stepped off the path you'd planned and gave yourself a year to look around. It terrified your mother. It surprised you. It worked out better than either of you feared." }] },
      { if: "S.flags.c10_money==='travel'", then: [{ n: "The month of travel did what you hoped: Hanoi, Chiang Mai, a night train, and a notebook full of questions instead of answers." }] },
      { n: "One Thursday, Noah calls. Penang or Tiong Bahru, it doesn't matter: he needs someone to run a pop-up stall at a night market for one weekend while he and Valentina go to her cousin's wedding. Unpaid. Obviously." },
      { choice: [
        { t: "Say yes. Run the stall. Sell out by Saturday night.", add: { confidence: 2, 'noah.friendship': 2 }, set: { u10_epi_a: 'stall' },
          then: [{ n: "You sell two hundred jars. A woman asks if you're the owner. You say 'today I am'. A man asks for your number for a job at his logistics company. You give it to him. He calls on Monday." }] },
        { t: "Say yes, and bring a friend who also needs a reason to get out of the house.", add: { 'maya.friendship': 2, 'alex.friendship': 1 }, set: { u10_epi_a: 'friend' },
          then: [{ n: "Two of you at a folding table, arguing about price, laughing at customers' jokes, eating the stock. You both go home with sore feet and a slightly clearer sense of what you want." }] },
        { t: "Say no, kindly. You're learning to protect your weekends.", add: { energy: 4 }, set: { u10_epi_a: 'no' },
          then: [{ c: 'noah', t: "Look at you, with boundaries. I'm so proud I'm going to ask Kenji instead. He'll laminate the price tags. It'll be a disaster. I love it." }] }
      ], q: "One weekend" },
      { if: "S.flags.u10_partner", then: [{ n: "Through all of it, one person kept answering the phone, every time, without asking what the plan was." }] },
      { if: "!S.flags.u10_partner", then: [{ n: "You've been on four dates this year, three of them funny, one of them great. None of them were a rescue. You didn't need one. Your life is full and has room left in it, which turns out to be the best kind of full." }] },
      { n: "You don't know exactly what's next. You know what you're good at, who you can call, and what you won't do for money. That's most of what anyone knows." },
      { choice: [
        { t: "Say yes to the next interesting thing, even if it's small.", add: { confidence: 2 }, set: { c10_epi_choice: 'yes' } },
        { t: "Call Wendy, who still answers, and make a real plan for the spring.", add: { career: 2 }, set: { c10_epi_choice: 'plan' },
          then: [{ c: 'wendy', t: "Twenty targets, not two hundred. You remember. I'm so proud I could laminate something." }] },
        { t: "Take a long walk without your phone and decide nothing at all.", add: { energy: 4 }, set: { c10_epi_choice: 'walk' } }
      ], q: "An open year" },
      { n: "A year after graduation, an envelope arrives at your parents' address, forwarded twice. Inside: the index card Menon gave you, or a receipt from Rosie's, or a photo from the bumboat. Someone kept it for you." },
      { choice: [
        { t: "Pin it above your desk, wherever your desk is this month.", add: { confidence: 1 } },
        { t: "Post it to the group chat with no caption.", add: { 'noah.friendship': 1, 'maya.friendship': 1 },
          then: [{ sms: 'valentina', t: "I'M NOT CRYING YOU'RE CRYING. Reunion. Saturday. Non-negotiable." }] }
      ], q: "Something someone kept" },
      { go: 'u10_after' }
    ],

    /* ---------- Where everyone is now ---------- */
    u10_after: [
      { fade: "And everyone else|Where they are now" },
      { place: 'bay' },
      { if: "S.flags.c9_startup==='noah' && S.flags.c10_offer==='startup'", then: [{ n: "Noah: your co-founder, still burning toast, now with Valentina, who has opinions about the packaging. He calls Rosie 'the chairman'. She has accepted the title." }],
        else: [{ if: "S.flags.c10_noah==='go'", then: [{ n: "Noah: two shops in Penang, a flight to Singapore every month to see Valentina, and a jar of chilli mailed to you every month, wrapped in a T-shirt, with a note that just says 'eat properly'." }],
          else: [{ n: "Noah: Tiong Bahru, one plant he talks to, Valentina, and the chilli on weekends with Rosie. He still calls you first when something good happens." }] }] },
      { if: "S.flags.u10_partner!=='maya'", then: [{ if: "S.flags.u10_friend==='maya' || S.flags.maya_wedding_help || S.flags.c8_truth==='maya'", then: [{ n: "Maya: co-founder of a small events company in Joo Chiat. Weddings for people who don't want the big fat version. The office cat has its own business card." }], else: [{ n: "Maya: a senior planner in Mumbai, already plotting her own company. She sends voice notes at midnight that start with 'okay so, hear me out'." }] }] },
      { if: "S.flags.u10_partner!=='alex'", then: [{ if: "S.flags.c9_startup==='hawkr' || S.flags.hawkr_prize", then: [{ n: "Alex: still at Hawkr, or what Hawkr became. Still unbearable about knife skills. Saying what he actually wants about one sentence in three. Progress." }], else: [{ n: "Alex: head of product in Jakarta, saving like a squirrel, sketching the next start-up on napkins. He's coming back. Everyone knows it but him." }] }] },
      { if: "S.flags.u10_partner!=='sophia'", then: [{ if: "S.flags.u10_friend==='sophia' || S.flags.c8_truth==='sophia' || S.flags.sophia_hospital", then: [{ n: "Sophia: an associate in Singapore, and at her parents' stall every Sunday with a QR code and a tablet. Mr. Tan calls the tablet 'the boss'. Her notebook has a page titled 'Things I didn't plan'. It's the longest page." }], else: [{ n: "Sophia: twelve months in Hong Kong, home every month because Ma books the tickets. Still trying to beat you at everything. Long-distance." }] }] },
      { if: "S.flags.u10_us==='apart' || S.flags.c9_together==='apart'", then: [{ n: "The person you loved and chose to let go, kindly: still a friend. You were right that you could do kindly. You both could." }] },
      { if: "S.flags.u10_rival==='celeste'", then: [{ n: "Celeste: one year at the job she won, then the national youth fencing squad, half pay, whole heart. Lifetime series: still contested. She keeps the scoreboard on her fridge." }],
        else: [{ n: "Kenji runs a quarterly reunion with an agenda. Valentina refuses to follow it. It has become legend." }] },
      { if: "S.flags.c10_review", then: [{ n: "Pinnacle Pay: after the independent review, two new independent directors and tighter revenue policies. Marcus has stayed away from the alumni programme. No headlines. A company made to explain itself." }],
        else: [{ if: "S.flags.c9_mystery==='stepped_back'", then: [{ n: "Pinnacle Pay: still growing, still a question for someone. You stepped back, and you've made peace with it. Not every story is yours to finish." }],
          else: [{ n: "Pinnacle Pay: the question is on record, dated and careful. Questions like that don't expire. Priya says to be patient. She's very good at patient now." }] }] },
      { n: "Priya: in audit, terrible at pottery, happier than she's been in years. Menon: still cold-calling first-years, still pretending not to care which of you write to him. He replies within a day." },
      { n: "Aunty Rosie: still on the fourteenth floor, still knowing everything before it happens. Mr. and Mrs. Tan: still at the stall. Mrs. Tan tells every customer about the very big MBA she once fed." },
      { if: "S.flags.u9_clean==='ghost'", then: [{ th: "Two people I never properly said no to, last August. I sent them both a proper note this year. Late, but true. One replied. That was enough." }] },
      { sms: 'valentina', t: "ONE YEAR SINCE GRADUATION. Reunion at the hawker centre, the same corner. Everyone reply with one word for this year. ONE. Kenji, that includes you." },
      { choice: [
        { t: "Reply: \"Brave.\"", add: { confidence: 1 }, set: { c10_word: 'brave' } },
        { t: "Reply: \"Home.\"", add: { energy: 1 }, set: { c10_word: 'home' } },
        { t: "Reply: \"Growing.\"", add: { career: 1 }, set: { c10_word: 'growing' } },
        { t: "Reply with a photo of a plate of satay.", add: { 'alex.friendship': 1, 'noah.friendship': 1 }, set: { c10_word: 'satay' },
          then: [{ sms: 'alex', t: "The only correct answer." }] }
      ], q: "One word for the year" },
      { sms: 'kenji', t: "My word is 'synergy'. I am joking. My word is 'grateful'. I am not joking." },
      { go: 'u10_final' }
    ],

    u10_final: [
      { fade: "The last page|New Beginnings" },
      { place: 'city' },
      { n: "Two years ago you landed at Changi with one suitcase, one offer letter and no idea who you'd become. Now you know a little better. Not all of it. Enough." },
      { choice: [
        { t: "\"I came here to start over. I ended up starting something.\"", add: { confidence: 1 }, set: { c10_last_line: 'start' } },
        { t: "\"The city didn't change me. The people in it did.\"", add: { 'noah.friendship': 1 }, set: { c10_last_line: 'people' } },
        { t: "\"I didn't win everything. I chose everything. That's better.\"", add: { confidence: 1 }, set: { c10_last_line: 'chose' } },
        { t: "\"Whatever's next, I'll eat properly. I promised Mum.\"", add: { energy: 1 }, set: { c10_last_line: 'mum' } }
      ], q: "The last line in your diary" },
      { run: "var F=S.flags; if(['career','startup','love','home','hopeful','scholar'].indexOf(F.c10_ending)<0) F.c10_ending='hopeful'; if(!F.u10_last_chance) F.u10_last_chance='none';" },
      { if: "S.flags.c10_ending==='career'", then: [{ memory: { id: 'u10_end_career', t: "Your New Chapter: The Work", d: "A career you chose and earned, with a life around it." } }] },
      { if: "S.flags.c10_ending==='startup'", then: [{ memory: { id: 'u10_end_startup', t: "Your New Chapter: The Company", d: "Something of your own, with people you trust. Not dead yet." } }] },
      { if: "S.flags.c10_ending==='love'", then: [{ memory: { id: 'u10_end_love', t: "Your New Chapter: Us", d: "Two people with their own plans, building one life." } }] },
      { if: "S.flags.c10_ending==='home'", then: [{ memory: { id: 'u10_end_home', t: "Your New Chapter: Home", d: "Two kilometres on a new knee, and two cups of tea, by choice." } }] },
      { if: "S.flags.c10_ending==='scholar'", then: [{ memory: { id: 'u10_end_scholar', t: "Your New Chapter: The Questions", d: "Twelve minutes, one awake professor, and Menon's 'acceptable'." } }] },
      { if: "S.flags.c10_ending==='hopeful'", then: [{ memory: { id: 'u10_end_hopeful', t: "Your New Chapter: Still Finding Out", d: "No five-year plan. Good people, real skills, and an open door." } }] },
      { set: { c10_complete: true, u10_complete: true } },
      { n: "Somewhere in Bugis, a kopitiam uncle turns a page of the same newspaper he's been reading since 1994. The city keeps going, as it always does. So do you." },
      { n: "Season 1 · Singapore Diaries · The End." },
      { end: true }
    ]
  });
})();
