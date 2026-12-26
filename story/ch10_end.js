/* Chapter 10 — Part B: the final decisions, graduation, the ending computed from the whole season, epilogues and the season end.
   Ending score = history (Chapter 9 decision, partner, family) + where you go + what you do with money + what matters most.
   Only endings your history supports are offered as a focus. No ending is "best". */
STORY.scenes(10, {
  c10_decide: [
    { fade: "Saturday|Graduation day · 7:00 a.m." },
    { place: 'empty_flat' },
    { n: "Graduation day. The flat is down to one mattress, one kettle and the gown hanging on the back of the door like a very formal ghost." },
    { n: "Before the ceremony, before the photos and the speeches, there are three things you've been carrying around for weeks. Time to put them down." },
    { if: "S.stats.money >= 20000", then: [{ th: "My savings are a real cushion now. Two years ago I was checking prices on kopi. Now I can choose things without panicking." }] },
    { if: "S.stats.money >= 6000 && S.stats.money < 20000", then: [{ th: "My savings aren't huge, but they're mine and they're enough to make a decision without fear." }] },
    { if: "S.stats.money < 6000", then: [{ th: "Money is tight. It always has been. But I've never once gone under, and I know exactly where every dollar goes." }] },
    { choice: [
      { t: "Stay in Singapore. This city became home.", set: { c10_where: 'sg' } },
      { t: "Go home, and be near Mum and Papa for a while.", set: { c10_where: 'home' } },
      { t: "Move to where your partner is.", if: "S.flags.c10_partner && S.flags.c9_together==='distance'", set: { c10_where: 'partner' } },
      { t: "Somewhere new. Keep it open.", set: { c10_where: 'open' } }
    ], q: "Where next" },
    { choice: [
      { t: "Build a six-month emergency fund before anything else.", add: { confidence: 1 }, set: { c10_money: 'cushion' } },
      { t: "Send S$2,000 home for Papa and Mum.", cost: { money: 2000 }, set: { c10_money: 'home' }, tag: "S$2,000" },
      { t: "Put S$3,000 of savings into the company.", if: "S.flags.c10_offer==='startup'", cost: { money: 3000 }, set: { c10_money: 'invest' }, tag: "S$3,000" },
      { t: "Spend S$1,500 on a month of travel before the next thing starts.", cost: { money: 1500 }, add: { energy: 6 }, set: { c10_money: 'travel' }, tag: "S$1,500" },
      { t: "Keep it simple: pay what you owe and keep going.", set: { c10_money: 'simple' } }
    ], q: "Your savings" },
    { run: "var F=S.flags; F.c10_has_job = (F.c10_offer==='return' || F.c10_offer==='other' || (F.c10_found && F.c10_found_take!==false)); F.c10_can_scholar = (F.c10_offer==='study' || S.stats.grades>=70);" },
    { choice: [
      { t: "The work. Build a career you're proud of.", if: "S.flags.c10_has_job", set: { c10_focus: 'career' }, tag: "Career" },
      { t: "The company. Make it work, whatever it takes.", if: "S.flags.c10_offer==='startup'", set: { c10_focus: 'startup' }, tag: "Start-up" },
      { t: "Us. Build a life with the person you love.", if: "S.flags.c10_partner", set: { c10_focus: 'love' }, tag: "Love" },
      { t: "Family. Be there for the people who raised you.", set: { c10_focus: 'home' }, tag: "Home" },
      { t: "The questions. Research, and maybe a PhD.", if: "S.flags.c10_can_scholar", set: { c10_focus: 'scholar' }, tag: "Scholar" },
      { t: "Honestly? Finding out. Staying open to what comes.", set: { c10_focus: 'hopeful' }, tag: "Open" }
    ], q: "What matters most next" },
    { go: 'c10_grad' }
  ],

  c10_grad: [
    { fade: "Saturday|Graduation hall · 10:00 a.m." },
    { place: 'grad_hall' },
    { n: "Three weeks ago, Mum asked the question on video, too close to the camera: 'Should we come?'" },
    { choice: [
      { t: "Fly Mum and Papa in for the ceremony.", cost: { money: 1200 }, set: { c10_parents: 'here' }, add: { confidence: 2 }, tag: "S$1,200",
        then: [{ n: "And so they're here: Mum in her best sari, Papa with his new knee and a camera he doesn't know how to use, both of them sitting in row J like they've won a prize." }] },
      { t: "They watch the livestream from home, with half the family.", set: { c10_parents: 'stream' },
        then: [{ n: "Somewhere across the sea, a laptop is propped up on a dining table, surrounded by aunties. Your phone has already received forty-one heart emojis." }] },
      { t: "Ask Rosie to sit in for family, and video-call Mum afterwards.", set: { c10_parents: 'rosie' },
        then: [{ n: "Rosie is in row J in a dress nobody has ever seen before, holding a sign that says MY NEIGHBOUR. It's perfect." }] }
    ], q: "Family" },
    { if: "S.flags.c9_family==='tension' && !S.flags.c9_fam_repair", then: [
      { sms: 'mum', t: "Beta. I know last August I pushed too hard. I'm sorry. Whatever you decide today, I'm proud. That's all. That's the message." },
      { choice: [
        { t: "Reply: 'I'm sorry too. I love you. Thank you for everything.'", set: { c9_family: 'blessing', c10_fam_repair: true }, add: { confidence: 1 } },
        { t: "Reply with a photo of you in the gown.", set: { c10_fam_repair: true },
          then: [{ sms: 'mum', t: "OH. Okay. I'm crying in the vegetable shop. The vegetable man is also crying." }] }
      ], q: "Mum" }
    ] },
    { c: 'director', t: "Before we confer degrees, a few words from a member of the graduating class, chosen by their peers." },
    { if: "S.flags.c10_toast || S.flags.c10_distinction", then: [
      { n: "You. Your classmates voted for you, apparently after the toast on the rooftop. Or the distinction. Or, as Valentina claims, because she rigged it. You walk to the lectern with a folded page and a dry mouth." },
      { choice: [
        { t: "Talk about the first night: strangers in a queue who became family.", add: { confidence: 2, 'noah.friendship': 1 }, set: { c10_speech: 'family' },
          then: [{ me: "Two years ago, most of us didn't know a single person in this city. Look around. That's the degree that matters most.", e: 'smile' }] },
        { t: "Talk about evidence and courage: asking the uncomfortable question, carefully.", add: { grades: 1, confidence: 1 }, set: { c10_speech: 'courage' },
          then: [{ me: "Courage without accuracy is just noise. Accuracy without courage is just a footnote. Be both.", e: 'neutral' }, { n: "In the faculty row, Menon writes something down. Later, you learn it was your line." }] },
        { t: "Keep it short and make them laugh.", add: { confidence: 1, energy: 1 }, set: { c10_speech: 'funny' },
          then: [{ me: "I was told to keep this under three minutes. Kenji has prepared a slide deck on how I'm doing. I'm doing badly.", e: 'smirk' }, { n: "The hall laughs. Kenji, in row C, raises his laser pointer in salute." }] }
      ], q: "The class speech" }
    ], else: [
      { n: "Kenji gives the class speech. It has a structure, three key takeaways and a callback to orientation week. Halfway through, his voice breaks, and he stops, and the whole hall waits for him." },
      { choice: [
        { t: "Start the applause to give him a moment.", add: { confidence: 1 },
          then: [{ n: "One clap, then a hundred. Kenji laughs, wipes his eyes, and finishes the speech without notes. It's better than the one he wrote." }] },
        { t: "Catch his eye and give him a thumbs-up.", add: { energy: 1 },
          then: [{ n: "He sees it. He nods. He keeps going." }] }
      ], q: "Kenji's speech" }
    ] },
    { n: "Names, one after another. Rows of rented gowns standing and sitting like a slow wave. Then it's your row. Then it's you." },
    { n: "Your name echoes across the hall, pronounced correctly, which feels like a small miracle in itself." },
    { if: "S.flags.c10_partner", then: [{ n: "From a few rows away, in a matching rented gown, a very specific cheer you would know anywhere. They graduate twenty names later, and you return the favour, louder." }] },
    { n: "Somewhere in the hall, Noah shouts something that is definitely not appropriate for a graduation ceremony, and Valentina has brought a tambourine." },
    { choice: [
      { t: "Wave at your friends like an idiot. It's your day.", add: { confidence: 2 } },
      { t: "Find Menon in the faculty row and give him a small nod.", add: { grades: 1 },
        then: [{ n: "He nods back. Then, very slightly, he raises one eyebrow. From Menon, that's a standing ovation." }] },
      { t: "Walk slowly, and take a second to feel it.", add: { energy: 2 },
        then: [{ th: "Two years. One suitcase, a first night, a hundred hawker dinners. This." }] }
    ], q: "Across the stage" },
    { place: 'lawn' },
    { n: "Outside, the campus green is chaos: gowns, parents, flowers, selfie sticks, someone's grandmother directing photographs like a film director." },
    { choice: [
      { t: "A photo with the whole cohort, everyone squeezed into one frame.", add: { 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1 }, set: { c10_photo: 'cohort' } },
      { t: "A photo with Noah and Aunty Rosie, the people who were there from the first night.", add: { 'noah.friendship': 2 }, set: { c10_photo: 'home' } },
      { t: "A photo with your partner.", if: "S.flags.c10_partner", run: "var k=S.flags.c10_partner; if(k && S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+2);", set: { c10_photo: 'partner' } },
      { t: "A photo with your parents, if they're here, or with your phone held up so they're in it anyway.", set: { c10_photo: 'family' } }
    ], q: "The photo" },
    { memory: { id: 'c10_gown', t: "Your name, pronounced correctly", d: "Graduation day. Noah shouted something inappropriate. Valentina brought a tambourine." } },
    { go: 'c10_goodbye_city' }
  ],

  c10_calc: [
    { run: "var F=S.flags, s={career:0,startup:0,love:0,home:0,hopeful:0,scholar:0}; if(F.c10_has_job) s.career+=2; if(F.c10_offer==='startup') s.startup+=2; if(F.c10_offer==='study') s.scholar+=2; if(F.c10_offer==='search' && !F.c10_has_job) s.hopeful+=2; if(F.c10_partner) s.love+=2; if(F.c9_family==='home_pull') s.home+=2; if(F.c10_where==='home') s.home+=3; if(F.c10_where==='partner') s.love+=2; if(F.c10_where==='open') s.hopeful+=2; if(F.c10_where==='sg'){ s.career+=1; s.startup+=1; s.scholar+=1; } if(F.c10_money==='invest') s.startup+=1; if(F.c10_money==='home') s.home+=1; if(F.c10_money==='travel') s.hopeful+=1; if(F.c10_money==='cushion') s.career+=1; var focus=F.c10_focus||'hopeful'; s[focus]=(s[focus]||0)+4; var ok={career:!!F.c10_has_job, startup:F.c10_offer==='startup', love:!!F.c10_partner, home:true, hopeful:true, scholar:!!F.c10_can_scholar}; var best=focus, bv=ok[focus] ? s[focus] : -99; ['career','startup','love','home','scholar','hopeful'].forEach(function(k){ if(ok[k] && s[k]>bv){ best=k; bv=s[k]; } }); if(!ok[best]) best='hopeful'; F.c10_ending=best;" },
    { if: "S.flags.c10_ending==='career'", go: 'c10_epi_career' },
    { if: "S.flags.c10_ending==='startup'", go: 'c10_epi_startup' },
    { if: "S.flags.c10_ending==='love'", go: 'c10_epi_love' },
    { if: "S.flags.c10_ending==='home'", go: 'c10_epi_home' },
    { if: "S.flags.c10_ending==='scholar'", go: 'c10_epi_scholar' },
    { go: 'c10_epi_hopeful' }
  ],

  /* ---------- Epilogues ---------- */
  c10_epi_career: [
    { fade: "One year later|The work" },
    { place: 'office' },
    { if: "S.flags.c9_employer==='sp'", then: [{ n: "Strand & Pike, a Monday at Changi, a Thursday at a client in Kuala Lumpur. Daniel still buys you a terrible coffee on the first day of every project. You've started buying the next one." }] },
    { if: "S.flags.c9_employer==='ib'", then: [{ n: "Crane Whitfield, the 30th floor, 1 a.m. Your models are famous on the floor for their footnotes. Victor once forwarded one to the whole team with a single word: 'This.'" }] },
    { if: "S.flags.c9_employer==='ai'", then: [{ n: "Lumen AI, now forty people. The hybrid pricing you argued for is on the website. Footnote Eleven, the espresso machine, has been replaced by Footnote Twelve. You still haven't told Inès why." }] },
    { if: "S.flags.c9_employer==='tech'", then: [{ n: "Tessera, payments products for Southeast Asia. Split launched in four countries, in stages, with a stop rule nobody has needed. Hana calls you 'the boring-weeks person'. It's a compliment." }] },
    { if: "S.flags.c9_employer==='hl'", then: [{ n: "Harbourline Capital, the 40th floor. You're the associate people bring the awkward questions to. Grace stops by your desk sometimes, just to ask what you've learned that isn't on a slide." }] },
    { if: "S.flags.c9_employer==='pp' && S.flags.c10_review", then: [{ n: "Pinnacle Pay, a quieter office than the one you interned in. New independent directors, new policies, fewer slogans on the walls. You keep your notes in a drawer and your eyes open. It's a strange place to build a career. You're building one anyway." }] },
    { if: "S.flags.c9_employer==='pp' && !S.flags.c10_review", then: [{ n: "Pinnacle Pay, louder than ever: a Bangkok office, a new slogan on every wall. You do good work, keep careful notes, and ask the questions nobody else asks in meetings. Some days that feels like enough. Some days you update your CV." }] },
    { if: "!S.flags.c9_employer && S.flags.c10_found", then: [{ n: "Kampung Health, a regional health-tech company that found you after eight months of searching. Lena sends you bubble tea on your work anniversary. You've stopped telling the story as 'I didn't get an offer'. Now it's 'I found the right one'." }] },
    { if: "S.flags.c9_salary >= 140000", then: [{ th: "The salary still feels unreal some months. I send some home. I save more than I spend. I never stop checking what things cost; I don't think I ever will." }] },
    { if: "S.flags.c9_negotiated", then: [{ th: "I negotiated, politely, with a real reason. That one email still changes the number every month." }] },
    { if: "S.flags.c10_partner", then: [{ n: "You leave work on time on Wednesdays. That was the deal you made with the person waiting at home, and it's the one deal you've never renegotiated." }] },
    { if: "S.flags.c10_where==='home'", then: [{ n: "You asked to work from the regional office closer to home, and they said yes. Mum visits your desk once. She's still talking about it." }] },
    { choice: [
      { t: "Mentor a first-year from the old school, the way nobody quite mentored you.", add: { career: 2 }, set: { c10_epi_choice: 'mentor' },
        then: [{ n: "Your mentee asks how you survived your first cold call. You tell the truth: badly, and then better." }] },
      { t: "Protect your weekends, fiercely.", add: { energy: 4 }, set: { c10_epi_choice: 'balance' },
        then: [{ n: "Saturday mornings are for hawker breakfasts and nothing else. Your career is fine. Your soul is better." }] },
      { t: "Start saving for something that isn't a thing: a sabbatical, a house, a dream.", add: { confidence: 2 }, set: { c10_epi_choice: 'dream' } }
    ], q: "One year in" },
    { go: 'c10_after' }
  ],

  c10_epi_startup: [
    { fade: "One year later|The company" },
    { place: 'cowork' },
    { if: "S.flags.c9_startup==='hawkr'", then: [
      { n: "Hawkr. Six neighbourhoods now, or two, depending on the month you ask. The whiteboard still says NOT DEAD YET. Bee updates the date every Monday, and every Monday it's true." },
      { c: 'alex', e: 'laugh', t: "We made payroll! Again! I'm going to frame the bank statement next to Adaeze's email." }
    ] },
    { if: "S.flags.c9_startup==='noah'", then: [
      { n: "The chilli company has a name now, a real one, and a logo that Rosie approved after nine drafts. Penang cafés, Singapore supermarkets, and a waiting list every December." },
      { c: 'noah', e: 'smile', t: "We paid ourselves for the first time this month. It was very small. I took a photo of it." },
      { c: 'rosie', t: "Good. Now the recipe will live longer than me. That was the whole point." }
    ] },
    { if: "S.flags.c9_startup==='own'", then: [
      { if: "S.flags.c9_venture==='screen'", then: [{ n: "Your company screens investment targets for revenue quality and related-party risk. Your first customer was an investor who'd heard, quietly, why you care so much about the gap between revenue and cash." }] },
      { if: "S.flags.c9_venture==='hawker'", then: [{ n: "Your company helps hawker stalls see what each delivery order really earns them. Mrs. Tan was your first customer, and is now your loudest salesperson. You did not ask her to be." }] },
      { if: "S.flags.c9_venture!=='screen' && S.flags.c9_venture!=='hawker'", then: [{ n: "Your company helps small food brands price for supermarket shelves without losing money on every jar. Rosie's chilli was your first case study." }] },
      { c: 'adaeze', t: "Monday meeting. Your retention is real. Your burn is too high. I'm proud of you. Fix the burn." }
    ] },
    { if: "S.flags.c10_money==='invest'", then: [{ th: "I put my own savings in. Some nights that scares me. Most mornings it feels like proof I meant it." }] },
    { if: "S.stats.money < 6000", then: [{ th: "My bank balance is a horror story with a hopeful ending. I've got a spreadsheet for groceries. I don't regret a single dollar." }] },
    { if: "S.flags.c10_partner", then: [{ n: "Your partner has learned to recognise the face you make when a customer churns, and to hand you dinner without asking about it until you're ready." }] },
    { choice: [
      { t: "Hire your first employee, and promise yourself you'll be the boss you wanted.", add: { career: 2 }, set: { c10_epi_choice: 'hire' } },
      { t: "Take one full day off a month, no laptop, no matter what.", add: { energy: 4 }, set: { c10_epi_choice: 'rest' } },
      { t: "Write down what you'll do if it fails, so you stop being scared of it.", add: { confidence: 3 }, set: { c10_epi_choice: 'plan_b' },
        then: [{ th: "If it fails, I'll have learned more than in five years anywhere else. Bee was right about that." }] }
    ], q: "Founder life" },
    { go: 'c10_after' }
  ],

  c10_epi_love: [
    { fade: "One year later|Us" },
    { if: "S.flags.c10_where==='partner'", then: [{ place: 'city' }, { n: "A new city, chosen together. You moved for them, and they rearranged half their life to make room for you. Neither of you keeps score. Well. Sophia would. Alex would make it a joke. Maya would make it a party." }],
      else: [{ place: 'room' }, { n: "A small flat, not in Bugis, with two keys and one argument about the air-conditioner that will apparently last forever." }] },
    { if: "S.flags.c10_partner==='maya'", then: [
      { n: "Maya's events company did thirty weddings this year. You worked four of them, unpaid, as tradition demands. At one, the couple met at a hawker centre, and the whole menu was satay." },
      { if: "S.memories.some(function(m){return m.id==='properly';})", then: [{ c: 'maya', e: 'shy', t: "Remember outside your block, after the first date? 'Yes. Properly.' I still mean it. Properly." }] },
      { c: 'maya', e: 'laugh', t: "My mother wants to know when. I told her: when we feel like it. She fainted into a samosa. She's fine." }
    ] },
    { if: "S.flags.c10_partner==='alex'", then: [
      { n: "Alex still turns important moments into jokes. Then he taps the table, the way you agreed on your first date, and says the real thing." },
      { if: "S.flags.c10_alex_hawkr", then: [{ c: 'alex', e: 'smile', t: "Hawkr, you and a flat with real chairs. I've never had all three. I keep waiting for the catch. There isn't one. That's the catch." }],
        else: [{ c: 'alex', e: 'smile', t: "The Jakarta year was hard. The visits were the best part of it. I'm home now. Here. With you. That's the sentence." }] }
    ] },
    { if: "S.flags.c10_partner==='sophia'", then: [
      { n: "Sophia's notebook has a page for you. In pen. She showed you once and then pretended she hadn't." },
      { if: "S.memories.some(function(m){return m.id==='dive';})", then: [{ c: 'sophia', e: 'shy', t: "We should dive again. Properly, in the sea this time. Three metres down, no plans. You and me." }] },
      { c: 'sophia', e: 'smirk', t: "Ma still thinks you're too thin. She's started sending tiffin boxes to our flat. Twice a week. This is a takeover." }
    ] },
    { if: "S.flags.c10_has_job", then: [{ n: "You work, and you work well. But the job is one part of a life, not the whole of it. You've both agreed: your Wednesdays and their Sundays are not for sale." }] },
    { if: "S.flags.c10_offer==='startup'", then: [{ n: "The company still eats your evenings. Your partner still saves you dinner. Some nights that's the whole love story, and it's enough." }] },
    { choice: [
      { t: "Plan a trip back to where it started: a hawker crawl at Maxwell.", cost: { money: 40 }, set: { c10_epi_choice: 'maxwell' }, tag: "S$40",
        then: [{ n: "Six stalls, one rule: share everything. Some traditions should never change." }] },
      { t: "Ask them what they want for themselves next year, and really listen.", set: { c10_epi_choice: 'listen' },
        run: "var k=S.flags.c10_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+3);" },
      { t: "Cook dinner together, badly, and don't check your phone once.", add: { energy: 3 }, set: { c10_epi_choice: 'dinner' } }
    ], q: "An ordinary evening" },
    { go: 'c10_after' }
  ],

  c10_epi_home: [
    { fade: "One year later|Home" },
    { place: 'home_city' },
    { n: "Your parents' balcony at dusk. Two cups of tea, Papa's new knee propped on a stool, and the sound of the neighbours' television arguing with the neighbours." },
    { c: 'mum', t: "You know what I like best about having you home? Not the cooking. You cook badly. I like that I can see your face without a screen." },
    { if: "S.flags.c10_has_job", then: [{ n: "You kept the job; it just moved with you. Video calls at strange hours, a flight to Singapore every quarter, and a desk by the window where Mum brings you snacks you didn't ask for." }] },
    { if: "S.flags.c10_offer==='startup'", then: [{ n: "The company works from here now, at least half the time. Your co-founders call you 'the regional office'. Mum calls it 'the bedroom'." }] },
    { if: "!S.flags.c10_has_job && S.flags.c10_offer!=='startup'", then: [{ n: "You took the job at your cousin's company in Pune for now. It isn't forever. It's good work, near the people you love, while you figure out the next thing." }] },
    { if: "S.flags.c9_sent_home || S.flags.c10_money==='home'", then: [{ th: "The money I sent home paid for part of Papa's surgery. He's never mentioned it. He also never lets anyone else carry the shopping now." }] },
    { if: "S.flags.c10_partner", then: [{ n: "Your partner visits every other month. Mum has prepared a 'guest drawer', which in this family is basically a marriage proposal." }] },
    { if: "S.flags.c9_family==='blessing'", then: [{ n: "Your parents gave you their blessing to stay in Singapore. You came home anyway, because you wanted to, not because you had to. That difference is everything." }] },
    { n: "Some evenings you miss Singapore so much it aches: Rosie's corridor, a 1 a.m. prata, the smell of rain on hot concrete. Then Mum calls you in for dinner." },
    { choice: [
      { t: "Video-call Noah and Rosie every Sunday, without fail.", add: { 'noah.friendship': 2 }, set: { c10_epi_choice: 'sundays' } },
      { t: "Start teaching a free weekend class at the local college on what you learned.", add: { career: 2, confidence: 1 }, set: { c10_epi_choice: 'teach' } },
      { t: "Take Papa for his first long walk on the new knee.", add: { energy: 2 }, set: { c10_epi_choice: 'walk' },
        then: [{ c: 'mum', t: "Slowly! Both of you! You're both terrible at slowly!" }] }
    ], q: "A year at home" },
    { go: 'c10_after' }
  ],

  c10_epi_scholar: [
    { fade: "One year later|The questions" },
    { place: 'library' },
    { if: "S.flags.c10_offer==='study'", then: [{ n: "First year of a PhD. Your office is a desk in a corridor. Your first paper is about why older hawker owners adopt, or refuse, digital payments. An uncle in Tiong Bahru is footnote three." }],
      else: [{ n: "You turned down a comfortable path to apply for research after all. Menon wrote your recommendation letter. You'll never see it. You suspect it contains the word 'adequate', which from him is a love letter." }] },
    { c: 'menon', t: "(by email) Your methods section is acceptable. Your literature review is too long. Come to my office anyway. Bring the good coffee." },
    { if: "S.flags.c10_review", then: [{ th: "My thesis proposal is about how related-party revenue hides in plain sight in public filings. I wonder where I got that idea." }] },
    { if: "S.flags.c10_partner", then: [{ n: "Your partner has learned to say 'how's the chapter?' instead of 'when will you be finished?' It's the most romantic thing anyone has ever done for an academic." }] },
    { if: "S.stats.money < 8000", then: [{ th: "The stipend is modest. My spreadsheet is ruthless. I've never been happier to be this careful." }] },
    { choice: [
      { t: "Present your first paper at a conference, nervous and prepared.", add: { confidence: 2, grades: 2 }, set: { c10_epi_choice: 'conference' } },
      { t: "Teach your first class, and refuse to cold-call anyone in week one.", add: { career: 1 }, set: { c10_epi_choice: 'teach' },
        then: [{ n: "You cold-call someone in week two. It runs in the family now." }] },
      { t: "Spend Sunday at a hawker stall doing fieldwork that is mostly eating.", add: { energy: 3 }, set: { c10_epi_choice: 'fieldwork' } }
    ], q: "A scholar's year" },
    { go: 'c10_after' }
  ],

  c10_epi_hopeful: [
    { fade: "One year later|Still finding out" },
    { place: 'city' },
    { if: "S.flags.c10_has_job", then: [{ n: "You have a job, and it's fine. Good, even. But you chose not to let it be the whole story, and that choice opened doors you didn't know existed: a weekend project, a language class, an offer from a friend to help on something new." }] },
    { if: "!S.flags.c10_has_job && S.flags.c10_offer==='search'", then: [{ n: "The search took longer than you hoped. Contract work in the autumn, two final rounds in winter, and in March, a role that fits better than anything you'd have taken in a panic." }] },
    { if: "!S.flags.c10_has_job && S.flags.c10_offer!=='search'", then: [{ n: "You stepped off the path you'd planned and gave yourself a year to look around. It terrified your mother. It surprised you. It worked out better than either of you feared." }] },
    { if: "S.flags.c10_where==='open'", then: [{ n: "You've lived in two cities this year, packed and unpacked the same single suitcase, and stopped apologising for not having a five-year plan." }] },
    { if: "S.flags.c10_money==='travel'", then: [{ n: "The month of travel did what you hoped: Hanoi, Chiang Mai, a night train, and a notebook full of questions instead of answers." }] },
    { if: "S.flags.c10_partner", then: [{ n: "Through all of it, one person kept answering the phone, every time, without asking what the plan was." }] },
    { n: "You don't know exactly what's next. You know what you're good at, who you can call, and what you won't do for money. It turns out that's most of what anyone knows." },
    { choice: [
      { t: "Say yes to the next interesting thing, even if it's small.", add: { confidence: 2 }, set: { c10_epi_choice: 'yes' } },
      { t: "Call Wendy, who still answers, and make a real plan for the spring.", add: { career: 2 }, set: { c10_epi_choice: 'plan' },
        then: [{ c: 'wendy', t: "Twenty targets, not two hundred. You remember. I'm so proud I could laminate something." }] },
      { t: "Take a long walk without your phone and decide nothing at all.", add: { energy: 4 }, set: { c10_epi_choice: 'walk' } }
    ], q: "An open year" },
    { go: 'c10_after' }
  ],

  /* ---------- Where everyone is now ---------- */
  c10_after: [
    { fade: "And everyone else|Where they are now" },
    { n: "Some evenings you add it up, the way Menon taught you to: not the headline, the bridge between the numbers." },
    { if: "S.flags.c9_job && S.flags.c9_job!=='none'", then: [{ n: "One summer of real work. The final presentation where you held your ground, or learned to. The feedback on a sticky note that you still keep in your wallet." }],
      else: [{ n: "One summer with no internship, a hawker stall in Toa Payoh for a client, and a one-page plan taped by a till. You tell that story in interviews now. It always lands." }] },
    { if: "S.stats.money >= 20000", then: [{ n: "A bank balance that would have made first-year you faint. You still buy the cheapest kopi on principle." }] },
    { if: "S.stats.money >= 6000 && S.stats.money < 20000", then: [{ n: "Savings that aren't dramatic, but are enough to choose things without fear. That turned out to be the whole point of money." }] },
    { if: "S.stats.money < 6000", then: [{ n: "Not much money, never once below zero, and every dollar accounted for. You've never been prouder of a spreadsheet." }] },
    { place: 'bay' },
    { if: "S.flags.c9_startup==='noah'", then: [{ n: "Noah: your co-founder, still burning toast in two countries. He calls Rosie 'the chairman'. She has accepted the title." }],
      else: [
        { if: "S.flags.c10_noah==='go'", then: [{ n: "Noah: running the chilli business from a family kitchen in Penang. He mails you a jar every month, wrapped in a T-shirt, with a note that just says 'eat properly'." }],
          else: [{ n: "Noah: still in Singapore, in a flat in Tiong Bahru with one plant he talks to. The chilli business runs on weekends with Rosie. He still calls you first when something good happens." }] }
      ] },
    { if: "S.flags.c10_partner!=='maya'", then: [
      { if: "S.flags.c10_maya_sg", then: [{ n: "Maya: co-founder of a small events company with Valentina. Weddings for people who don't want the big fat version. Her mother has finally stopped asking. Mostly." }],
        else: [{ n: "Maya: a senior planner in Mumbai, already plotting her own company. She sends voice notes at midnight that start with 'okay so, hear me out'." }] }
    ] },
    { if: "S.flags.c10_partner!=='alex'", then: [
      { if: "S.flags.c10_alex_hawkr", then: [{ n: "Alex: still at Hawkr, still alive, still unbearable about knife skills. He has started saying what he actually wants, about one sentence in three. Progress." }],
        else: [{ n: "Alex: head of product in Jakarta, saving like a squirrel, already sketching the next start-up on napkins. He's coming back. Everyone knows it but him." }] }
    ] },
    { if: "S.flags.c10_partner!=='sophia'", then: [
      { if: "S.flags.c10_sophia_sg", then: [{ n: "Sophia: an associate in Singapore, and at her parents' stall every Sunday. Her notebook now has a page titled 'Things I didn't plan', and it's the longest page in the book." }],
        else: [{ n: "Sophia: twelve months in Hong Kong, coming home every month because Ma books the tickets. She's still trying to beat you at everything. Long-distance." }] }
    ] },
    { if: "S.flags.c9_together==='apart' || S.flags.c10_us==='apart'", then: [{ n: "The person you once loved and chose to let go, kindly: still a friend. You were right that you could do kindly. You both could." }] },
    { if: "S.flags.c10_review", then: [{ n: "Pinnacle Pay: after the independent review, two new independent directors and tighter revenue policies. Marcus has stayed away from the alumni programme. No headlines. A company made to explain itself." }],
      else: [
        { if: "S.flags.c9_mystery==='stepped_back'", then: [{ n: "Pinnacle Pay: still growing, still a question for someone. You stepped back, and you've made peace with that. Not every story is yours to finish." }],
          else: [{ n: "Pinnacle Pay: the question is still on record, dated and careful. Questions like that don't expire. Priya says to be patient. She's very good at patient." }] }
      ] },
    { n: "Priya: in audit, terrible at pottery, and happier than she's been in years. Menon: still cold-calling first-years, still pretending not to care which of you write to him. He replies to every email within a day." },
    { n: "Aunty Rosie: still on the fourteenth floor, still knowing everything before it happens. Mr. and Mrs. Tan: still at the stall in Toa Payoh. Mr. Tan uses the trolley. Mrs. Tan tells every customer about the very big MBA she once fed." },
    { n: "Kenji runs a quarterly reunion with an agenda. Valentina refuses to follow it. Jun Hao laughs three times at the last one. It becomes legend." },
    { if: "S.memories.some(function(m){return m.id==='c4_roof_photo' || m.id==='c9_team_photo' || m.id==='c10_gown';})", then: [{ th: "There's a photo on my wall: everyone in one frame. Even Sophia's smiling. Eventually." }] },
    { if: "S.memories.some(function(m){return m.id==='c9_sambal';})", then: [{ th: "And I still make Rosie's sambal, start to finish. I've never told anyone the recipe. I'm terrified of being disowned." }] },
    { sms: 'valentina', t: "ONE YEAR SINCE GRADUATION. Reunion at the hawker centre, the same corner. Everyone reply with one word for this year. ONE. Kenji, that includes you." },
    { choice: [
      { t: "Reply: \"Brave.\"", add: { confidence: 1 }, set: { c10_word: 'brave' } },
      { t: "Reply: \"Home.\"", add: { energy: 1 }, set: { c10_word: 'home' } },
      { t: "Reply: \"Growing.\"", add: { career: 1 }, set: { c10_word: 'growing' } },
      { t: "Reply with a photo of a plate of satay.", add: { 'alex.friendship': 1, 'noah.friendship': 1 }, set: { c10_word: 'satay' },
        then: [{ sms: 'alex', t: "The only correct answer." }] }
    ], q: "One word for the year" },
    { sms: 'kenji', t: "My word is 'synergy'. I am joking. My word is 'grateful'. I am not joking." },
    { go: 'c10_final' }
  ],

  c10_final: [
    { fade: "The last page|New Beginnings" },
    { place: 'city' },
    { n: "Two years ago, you landed at Changi with one suitcase, one offer letter and absolutely no idea who you'd become. Now you know a little better. Not all of it. Enough." },
    { choice: [
      { t: "\"I came here to start over. I ended up starting something.\"", add: { confidence: 1 }, set: { c10_last_line: 'start' } },
      { t: "\"The city didn't change me. The people in it did.\"", add: { 'noah.friendship': 1 }, set: { c10_last_line: 'people' } },
      { t: "\"Whatever's next, I'll eat properly. I promised Mum.\"", add: { energy: 1 }, set: { c10_last_line: 'mum' } }
    ], q: "The last line in your diary" },
    { run: "var F=S.flags; if(['career','startup','love','home','hopeful','scholar'].indexOf(F.c10_ending)<0) F.c10_ending='hopeful';" },
    { if: "S.flags.c10_ending==='career'", then: [{ memory: { id: 'c10_end_career', t: "Your New Chapter: The Work", d: "A career you chose, built honestly, with a life around it." } }] },
    { if: "S.flags.c10_ending==='startup'", then: [{ memory: { id: 'c10_end_startup', t: "Your New Chapter: The Company", d: "Something of your own, with people you trust. Not dead yet." } }] },
    { if: "S.flags.c10_ending==='love'", then: [{ memory: { id: 'c10_end_love', t: "Your New Chapter: Us", d: "Two people with their own plans, building one life." } }] },
    { if: "S.flags.c10_ending==='home'", then: [{ memory: { id: 'c10_end_home', t: "Your New Chapter: Home", d: "Two cups of tea on your parents' balcony, by choice." } }] },
    { if: "S.flags.c10_ending==='scholar'", then: [{ memory: { id: 'c10_end_scholar', t: "Your New Chapter: The Questions", d: "Research, footnotes, and Menon's 'acceptable'." } }] },
    { if: "S.flags.c10_ending==='hopeful'", then: [{ memory: { id: 'c10_end_hopeful', t: "Your New Chapter: Still Finding Out", d: "No five-year plan. Good people, real skills, and an open door." } }] },
    { set: { c10_complete: true } },
    { n: "Somewhere in Bugis, a kopitiam uncle turns a page of the same newspaper he's been reading since 1994. The city keeps going, as it always does. So do you." },
    { n: "Season 1 · Singapore Diaries · The End." },
    { end: true }
  ]
});
