/* Chapter 5 — Midterms & Mixed Signals. Weeks 5–6, October.
   Part A (this file): new places/cast, Sunday, the favours, the side gig, the midterm-week schedule, Monday.
   Other parts: ch5_exam.js (Priya, Marcus, study group, the exam), ch5_after.js (rift, signals, Mum, results, Deepavali, end).
   Contract outputs: c5_week, c5_focus, c5_gig, c5_gig_income, c5_midterm, c5_recovery, c5_health, c5_family,
   c5_rift, c5_rift_fixed, c5_priya, c5_complete. */
(function () {
  const P = window.PLACES, C = window.CAST;
  if (!P.exam_hall) P.exam_hall = { label: 'SMU · Examination hall', sheet: 'locations', cell: [1, 2], tint: 'indoor', blur: 2 };
  if (!P.little_india) P.little_india = { label: 'Little India · Deepavali lights', sheet: 'locations', cell: [1, 0], tint: 'neon', blur: 3 };
  if (!P.clinic) P.clinic = { label: 'SMU · Student health clinic', sheet: 'locations', cell: [0, 1], tint: 'indoor', blur: 3 };
  if (!C.bee) C.bee = { name: 'Bee', color: '#7a4a2a', role: 'Co-founder, Hawkr', bio: 'Ex-logistics manager. Runs Hawkr on spreadsheets, kopi and refusal to quit. Has stage fright and hides it well.' };
  if (!C.dev) C.dev = { name: 'Dev', color: '#3a5a4a', role: 'Co-founder and engineer, Hawkr', bio: 'Ex-engineer. Speaks in “engineer voice”. Apologises to his code when it breaks.' };
})();

STORY.add(5, {
  start: 'c5_open',
  scenes: {
    c5_open: [
      { fade: "Week 5 · Sunday|Bugis · 8:40 a.m. · Rain" },
      { place: 'room' },
      { n: "Rain hammers the window like it has a deadline too. October in Singapore: thirty-one degrees, a thunderstorm every afternoon, and a midterm packet that landed in your inbox at 12:01 a.m." },
      { n: "Noah is at the kitchen table in a towel turban, eating kaya toast over a printed copy of your packet. You did not give him your packet." },
      { c: 'noah', e: 'smirk', t: "I'm a second-year. I'm legally required to frighten first-years before midterms. Four questions, three hours, Wednesday. Menon wrote 'reasoning over answers' in bold. He has never used bold in his life." },
      { if: "S.flags.c4_midterm_plan==='study'", then: [{ th: "I spent the weekend revising, which means I now know exactly how much I don't know. That's progress. Apparently." }] },
      { if: "S.flags.c4_midterm_plan==='rest'", then: [{ th: "I rested last weekend. My body is grateful. My notes are not speaking to me." }] },
      { if: "S.flags.c4_midterm_plan==='balanced'", then: [{ th: "On Friday I made a budget and a schedule. Today I find out whether Friday-me was a genius or a liar." }] },
      { if: "S.flags.c4_project_result==='revise'", then: [
        { c: 'noah', t: "Also, didn't Menon send your group project back for revision? That's due Friday of next week. Just saying. Please don't throw the toast." },
        { set: { c5_revision_due: true } }
      ] },
      { if: "S.flags.c4_project_result==='excellent'", then: [
        { c: 'noah', t: "Also, the second-year chat heard Menon praised your 'why we might be wrong' slide. Do you know how rare that is? Kenji is telling people he 'contributed to the culture'." }
      ] },
      { choice: [
        { t: "Open the packet now and skim all four questions before breakfast.", add: { grades: 2, energy: -3 }, set: { c5_sunday: 'packet' },
          then: [{ n: "The packet is a teaser: four topics, no actual questions. Unit economics. Market sizing. Something about causation. Something about cohorts. Footnotes on every page. Of course." }, { th: "At least now I know what I'm afraid of." }] },
        { t: "Kaya toast first. Steal one of Noah's.", add: { energy: 4, 'noah.friendship': 2 }, set: { c5_sunday: 'toast' },
          then: [{ c: 'noah', e: 'laugh', t: "That's theft. It's also a valid stress response. Take the one with more butter. I'm generous in a crisis." }] },
        { t: "Run along the canal in the rain before the day starts.", add: { energy: 2, confidence: 2 }, set: { c5_sunday: 'run' },
          then: [{ n: "You run the Rochor canal in a downpour. An uncle sheltering under a void deck applauds you sarcastically. You choose to take it as genuine." }] }
      ], q: "Sunday morning, midterm week" },
      { go: 'c5_asks' }
    ],

    c5_asks: [
      { place: 'bedroom' },
      { n: "By ten, your phone has turned into a request queue." },
      { sms: 'maya', t: "Favour!! Riya wants me to give a speech at her sangeet. In February. In front of four hundred relatives. Will you read my draft this week? It has three jokes and one of them is about my uncle's hair." },
      { sms: 'alex', t: "thursday 7pm, hawkr demo for an angel investor. i need one human who isn't bee or dev to test the checkout first. preferably someone who breaks things. that's you. it's a compliment." },
      { sms: 'sophia', t: "Proposal: a shared formula sheet for Wednesday. I do finance, you do statistics. Ruthlessly efficient. Reply by noon or I'll assume no and be mildly disappointed." },
      { c: 'noah', t: "(from the kitchen) And Saturday! Rosie and I have the big pre-Deepavali market at the community centre. Eight hours. I need hands. Paid in chilli and gratitude." },
      { if: "S.flags.relationship==='dating' && ['maya','alex','sophia'].includes(S.flags.date_with)", then: [{ th: "And I promised one evening a week to someone. Midterms don't cancel promises. They just test them." }] },
      { th: "Four people. One week. One exam. I can't say yes to everyone and actually mean it." },
      { choice: [
        { t: "Say yes to Maya: you'll read the speech properly.", set: { c5_promise: 'maya' }, add: { 'maya.trust': 2 },
          then: [{ sms: 'maya', t: "YOU ANGEL. Sending it tonight. Please be honest. Not too honest. Medium honest." }] },
        { t: "Say yes to Alex: you'll break his checkout before an investor does.", set: { c5_promise: 'alex' }, add: { 'alex.trust': 2 },
          then: [{ sms: 'alex', t: "legend. bring snacks. dev is surviving on energy drinks and spite." }] },
        { t: "Say yes to Sophia: you'll write the statistics half.", set: { c5_promise: 'sophia' }, add: { 'sophia.trust': 2, grades: 1 },
          then: [{ sms: 'sophia', t: "Excellent. Your half by Tuesday, 9 p.m. I'll colour-code it. Don't argue with the colours." }] },
        { t: "Say yes to Noah: Saturday's market, all eight hours.", set: { c5_promise: 'noah' }, add: { 'noah.trust': 2 },
          then: [{ c: 'noah', e: 'smile', t: "YES. I'm making you a name badge. It says 'Chief Margin Officer'. It's laminated. I own a laminator now." }] },
        { t: "Say no to everyone, kindly. This week is for the exam.", set: { c5_promise: 'none' }, add: { grades: 1, confidence: 1 },
          then: [{ n: "You send four careful messages. Four thumbs-up come back. One of them, you suspect, is a slightly sad thumbs-up." }] }
      ], q: "Who gets your time this week?" },
      { go: 'c5_gig' }
    ],

    c5_gig: [
      { place: 'room' },
      { n: "Then there's the other inbox: your bank app. Tuition is paid, rent is paid, and your savings are doing the slow, polite slide that savings do in Singapore." },
      { if: "S.stats.money < 1500", then: [{ th: "Under fifteen hundred dollars. I need something coming in, even in exam week." }], else: [{ th: "I'm not broke. But 'not broke' and 'fine' are different words." }] },
      { if: "S.flags.internship && !['none','hold','hawkr'].includes(S.flags.internship)", then: [{ th: "The internship pays in June. It is October. June is not a budget." }] },
      { choice: [
        { t: "Shifts at Noah and Rosie's chilli stall: S$60 a shift.", set: { c5_gig: 'noah' }, add: { 'noah.friendship': 2 }, tag: "S$60 a shift",
          then: [{ c: 'rosie', t: "(on speaker) Sixty dollars, plus lunch, plus I teach you to smile at customers. Now your smile is like a bank teller." }] },
        { t: "Tutor Ethan, the undergrad, in statistics: S$80 a session.", set: { c5_gig: 'tutor' }, tag: "S$80 a session",
          then: [{ sms: 'ethan', t: "hi!! midterms for me too. can we do regression? i understand it emotionally but not mathematically" }] },
        { t: "Ops shifts for Hawkr, signing up hawker stalls: S$50 a shift.", if: "S.flags.internship==='hawkr' || (S.rel.alex && S.rel.alex.friendship>=10)", set: { c5_gig: 'hawkr' }, add: { 'alex.friendship': 1 }, tag: "S$50 a shift",
          then: [{ sms: 'alex', t: "you'd be signing up uncles who think apps are a government plot. bee says S$50 a shift. dev says 'sorry it's not more'. i say welcome to start-up life." }] },
        { t: "No gig this fortnight. Protect the time.", set: { c5_gig: 'none' }, add: { energy: 2 },
          then: [{ th: "Money can be earned later. Sleep can't be bought back. Mostly." }] }
      ], q: "A side gig for the fortnight?" },
      { go: 'c5_plan' }
    ],

    c5_plan: [
      { c: 'noah', t: "Plan the week. Then plan the plan. Then ignore the plan for exactly one afternoon. That's the second-year method." },
      { week: { q: "Plan midterm week", sub: "Monday to Saturday: ten free blocks around classes. The exam is Wednesday. Every block you spend is a block you don't spend somewhere else.", slots: 10, options: [
        { id: 'rev_fin', t: "Revise: finance and unit economics", desc: "Margins, payback, lifetime value. The maths that pays the rent.", add: { grades: 2 }, cost: { energy: 3 }, max: 3,
          then: [
            { place: 'library' },
            { n: "Finance revision, library level 4. Sophia is two desks away, highlighting in four colours. You pretend not to notice. She pretends not to notice you noticing." },
            { th: "Practice question: a gym membership is S$50 a month at a 60% margin. Signing up a member costs S$120. How long until that member pays back?" },
            { choice: [
              { t: "Four months: S$30 of margin a month against S$120.", add: { grades: 1 }, set: { c5_drill_fin: true },
                then: [{ th: "Margin, not revenue. Payback is measured on what the business keeps. If I remember one thing on Wednesday, let it be that." }] },
              { t: "About two and a half months: S$120 divided by S$50.",
                then: [{ th: "...No. The gym doesn't keep the whole fifty dollars. Margin first: thirty a month, so four months. Good thing this was practice." }] }
            ], q: "Practice: payback period" }
          ] },
        { id: 'rev_strat', t: "Revise: Menon's strategy cases", desc: "Market sizing, structure, and reading every single footnote.", add: { grades: 2 }, cost: { energy: 3 }, max: 3,
          then: [
            { place: 'library' },
            { n: "Strategy revision. You find Menon's old practice question taped inside a library carrel by some heroic previous generation: 'How many durians are sold in Singapore each year?'" },
            { choice: [
              { t: "Start from households, how many buy durian in season, how often, then cross-check with stall counts.", add: { grades: 1 }, set: { c5_drill_size: true },
                then: [{ th: "Segment, frequency, price. Then check it a second way. Two rough estimates that agree are worth more than one precise guess." }] },
              { t: "Look it up on your phone.",
                then: [{ th: "The internet says many things, all confidently. Also, the exam hall has no Wi-Fi. Back to first principles." }] }
            ], q: "Practice: the durian question" }
          ] },
        { id: 'rev_stats', t: "Revise: analytics and statistics", desc: "Regression, cohorts, and why correlation keeps lying to you.", add: { grades: 2 }, cost: { energy: 3 }, max: 3,
          then: [
            { place: 'library' },
            { n: "Statistics revision. The textbook's favourite example: ice-cream sales and drowning deaths both rise in June." },
            { choice: [
              { t: "Something else drives both: hot weather. Look for the third factor.", add: { grades: 1 }, set: { c5_drill_stats: true },
                then: [{ th: "Confounders. Selection. Timing. Before I believe A causes B, I ask what else changed at the same time." }] },
              { t: "Ice cream causes cramps, cramps cause drowning.",
                then: [{ th: "...That's a theory my grandmother would love. It's also wrong. Heat drives both. Note to self: look for the third factor." }] }
            ], q: "Practice: correlation" }
          ] },
        { id: 'gig', t: "Shift at the chilli stall", desc: "Bottling at Rosie's Kitchen, then selling at the Bugis pop-up. S$60 a shift.", if: "S.flags.c5_gig==='noah'", add: { money: 60, 'noah.friendship': 1 }, cost: { energy: 5 }, max: 3,
          then: [
            { place: 'kitchen' },
            { n: "Rosie's Kitchen at 4 p.m.: garlic, shallots, and Rosie supervising from a plastic stool with the authority of a general." },
            { n: "At the pop-up, an uncle in a golf shirt wants twenty jars for his company's Deepavali hampers. At half price. Each jar costs four dollars to make and sells for eight." },
            { choice: [
              { t: "Offer ten percent off for the bulk order, delivered free.", add: { career: 1, 'noah.trust': 2, money: 20 }, run: "S.flags.c5_tips=(S.flags.c5_tips||0)+20;",
                then: [{ n: "He haggles for show, agrees, and tips you twenty dollars 'for the good manners'. Rosie nods once. From her, that is a standing ovation." }] },
              { t: "Accept half price. A big order is a big order.",
                then: [{ c: 'rosie', t: "Half price? Four dollars? Then we cook for free! You want to be famous or you want to eat?" }, { th: "Zero contribution margin. Twenty jars of work for exactly nothing. Menon would be thrilled with me." }] },
              { t: "Politely hold the price and offer a free tasting jar instead.", add: { confidence: 1, 'noah.friendship': 1 },
                then: [{ n: "He tastes it, goes quiet, and buys twelve at full price. 'Don't tell my wife how much,' he says, which means he'll be back." }] }
            ], q: "The hamper uncle" }
          ] },
        { id: 'gig', t: "Tutoring session with Ethan", desc: "Undergrad statistics at the library. S$80 a session.", if: "S.flags.c5_gig==='tutor'", add: { money: 80 }, cost: { energy: 4 }, max: 3,
          then: [
            { place: 'library' },
            { c: 'ethan', t: "Okay so. My take-home assignment is due tomorrow. Could you maybe just... do question three? I'll pay extra. My mum pays, technically." },
            { choice: [
              { t: "Refuse kindly, then walk him through the method until he can do it himself.", add: { grades: 1, confidence: 1 }, set: { c5_drill_stats: true },
                then: [{ n: "It takes forty minutes and two diagrams of a scatter plot drawn on a napkin. Then his face changes. 'Oh. Oh. It's just the line that's least wrong.'" }, { th: "Explaining regression to Ethan just made me understand it better than any lecture did." }] },
              { t: "Do it for him. Just this once.", add: { money: 40, confidence: -2 }, run: "S.flags.c5_tips=(S.flags.c5_tips||0)+40; S.flags.c5_ethan_cheat=true;",
                then: [{ n: "He transfers forty dollars before you've finished. You feel it in your stomach all evening. It was his assignment, not yours. That's what academic integrity forms are for." }] },
              { t: "End the session early: you both need sleep more than regression.", add: { energy: 2 },
                then: [{ c: 'ethan', t: "Honestly? Relief. My brain is a browser with forty tabs open." }] }
            ], q: "Ethan's request" }
          ] },
        { id: 'gig', t: "Hawkr ops shift", desc: "Signing up hawker stalls in Toa Payoh and Bedok. S$50 a shift.", if: "S.flags.c5_gig==='hawkr'", add: { money: 50, career: 1 }, cost: { energy: 4 }, max: 3,
          then: [
            { place: 'stall' },
            { n: "Toa Payoh hawker centre, 3 p.m. Uncle Lim of stall #01-27 (char kway teow, forty-one years) looks at your Hawkr tablet the way you'd look at a snake in your kitchen." },
            { n: "'Your app takes how much?' he asks. The honest answer is fifteen percent of each order." },
            { choice: [
              { t: "Tell him straight: fifteen percent, and exactly what he gets for it.", add: { career: 1, 'alex.trust': 2 }, set: { c5_hawkr_honest: true },
                then: [{ n: "He grunts. Asks four sharp questions about payment timing. Signs up for a one-month trial. 'You don't talk like salesman. Okay.'" }, { sms: 'alex', t: "UNCLE LIM SIGNED?? dev has been trying for three weeks. what did you DO" }] },
              { t: "Lead with the upside: more customers, late-night orders, no risk.", add: { career: 1 },
                then: [{ n: "He signs. Two days later he calls Bee, furious about the commission nobody mentioned. Bee smooths it over. She doesn't mention it to you, which is somehow worse." }] },
              { t: "Offer a free first week, then ask Bee if you're allowed to.", add: { 'alex.friendship': 1 },
                then: [{ sms: 'bee', t: "Free week is fine. Next time, ask first please. We have S$31,000 in the bank and every dollar has a name." }] }
            ], q: "Uncle Lim's question" }
          ] },
        { id: 'friends', t: "Keep your promises: time for friends", desc: "Whatever you said yes to on Sunday, this is when it happens.", add: { confidence: 1 }, max: 2,
          then: [
            { if: "S.flags.c5_promise==='maya'", then: [
              { place: 'gamenight' },
              { n: "Maya reads her speech aloud in her living room, pacing, holding a ladle as a microphone. It's warm and funny and, in the middle, there's the joke about her uncle's hair." },
              { choice: [
                { t: "Be honest: the uncle joke will hurt him. Keep the rest exactly as it is.", add: { 'maya.trust': 3 },
                  then: [{ c: 'maya', e: 'sad', t: "Ugh. You're right. He combs it so carefully." }, { c: 'maya', e: 'smile', t: "Okay. Cut. Thank you for telling me now, not after four hundred relatives." }] },
                { t: "Tell her it's perfect. She's stressed enough.", add: { 'maya.friendship': 2 },
                  then: [{ c: 'maya', e: 'laugh', t: "Really? Even the hair joke? ...You're sweet. Possibly too sweet." }] },
                { t: "Offer to write a new joke together, about Riya's first cooking disaster.", add: { 'maya.friendship': 2, 'maya.trust': 1, energy: -2 },
                  then: [{ c: 'maya', e: 'laugh', t: "The smoke alarm incident! She'll kill me. She'll love it. She'll kill me lovingly." }] }
              ], q: "Maya's speech" }
            ] },
            { if: "S.flags.c5_promise==='alex'", then: [
              { place: 'cafe' },
              { n: "Alex, Bee and Dev, a café table, three laptops and a checkout flow held together with hope. You tap 'Pay', lose signal on purpose, then tap 'Pay' again." },
              { choice: [
                { t: "Keep trying ugly edge cases until something breaks.", add: { 'alex.trust': 3, career: 1 }, set: { c5_found_bug: true },
                  then: [{ n: "It charges you twice. Dev goes pale, apologises to his laptop, and fixes it by midnight." }, { c: 'alex', e: 'surprised', t: "You just saved us from double-charging an investor. On a demo. In front of his wife. I'm naming a variable after you." }] },
                { t: "Test the normal path carefully and write up clear notes.", add: { 'alex.friendship': 2 },
                  then: [{ c: 'alex', e: 'smile', t: "Notes! With numbers! Bee is weeping. Dev wants to frame it." }] }
              ], q: "Breaking Hawkr" }
            ] },
            { if: "S.flags.c5_promise==='sophia'", then: [
              { place: 'library' },
              { n: "Your half of the formula sheet: regression, confidence intervals, cohort tables. Sophia's half arrived at 6:02 a.m., already laminated in spirit." },
              { choice: [
                { t: "Write it thoroughly, with a worked example for each formula.", add: { grades: 2, 'sophia.trust': 3, energy: -2 }, set: { c5_drill_stats: true },
                  then: [{ sms: 'sophia', t: "This is good. Annoyingly good. The cohort example is better than mine. Don't tell anyone I said that." }] },
                { t: "Do it quickly. Done is better than perfect.", add: { 'sophia.trust': 1 },
                  then: [{ sms: 'sophia', t: "Received. Section four has a typo in the standard error. Fixed it. You're welcome." }] },
                { t: "Add a box of 'common mistakes', like confusing correlation with causation.", add: { grades: 1, 'sophia.friendship': 2 }, set: { c5_drill_stats: true },
                  then: [{ sms: 'sophia', t: "A mistakes box. That's... thoughtful. Kenji would have added a matrix. Thank you." }] }
              ], q: "The formula sheet" }
            ] },
            { if: "S.flags.c5_promise==='noah'", then: [
              { place: 'hawker' },
              { n: "Saturday's market. Eight hours, one gazebo, Rosie's chilli, and a queue that appears from nowhere after a food blogger posts a video." },
              { choice: [
                { t: "Run the till and keep count of every jar so you know what sold.", add: { career: 1, 'noah.trust': 3 },
                  then: [{ c: 'noah', e: 'smile', t: "Two hundred and twelve jars. You tracked flavours by hour. I could kiss you. I won't. Rosie is watching." }] },
                { t: "Work the queue: tastings, jokes, small talk in four languages badly.", add: { confidence: 2, 'noah.friendship': 3 },
                  then: [{ c: 'rosie', t: "Your Malay is terrible. Your Hokkien is worse. Customers love. Come again." }] }
              ], q: "Market day" }
            ] },
            { if: "S.flags.c5_promise==='none' || !S.flags.c5_promise", then: [
              { place: 'room' },
              { n: "You promised no one, so the time goes where it's needed: an evening with Noah and a Korean drama so bad that it loops back round to brilliant." },
              { choice: [
                { t: "Ask Noah how he's really doing with job hunting.", add: { 'noah.trust': 3 },
                  then: [{ c: 'noah', e: 'sad', t: "Two final rounds, two 'not this time'. I graduate in May. The chilli is going better than I am. Thanks for asking. Nobody asks." }] },
                { t: "Just watch the drama and laugh at the slap scene.", add: { energy: 3, 'noah.friendship': 2 },
                  then: [{ c: 'noah', e: 'laugh', t: "SHE SLAPPED HIM WITH A FISH. This is cinema." }] }
              ], q: "A free evening" }
            ] }
          ] },
        { id: 'move', t: "Swim, run, or walk the Rail Corridor", desc: "Clears the head. Bodies are not optional equipment.", add: { energy: 3, confidence: 1 }, max: 2,
          then: [{ n: "A long walk along the old railway line, green on both sides, monkeys with opinions. For forty minutes, nothing is due." }] },
        { id: 'rest', t: "Rest properly", desc: "Sleep, aircon, a terrible TV show. Recharge.", add: { energy: 7 }, max: 6,
          then: [{ n: "You sleep nine hours one night. You'd forgotten that was possible. Your brain feels like a phone that finally got charged." }] },
        { id: 'home', t: "Cook a real meal and do laundry", desc: "Adulting. Vegetables. Socks that match.", add: { energy: 4 }, max: 1,
          then: [{ n: "Dal, rice, something green. A drying rack full of clean shirts. You feel like a person who has their life together, which is almost the same as having your life together." }] }
      ] } },
      { run: "var F=S.flags; var st=(F.wk_rev_fin||0)+(F.wk_rev_strat||0)+(F.wk_rev_stats||0); var g=F.wk_gig||0; var rate={noah:60,tutor:80,hawkr:50}[F.c5_gig]||0; if(!g) F.c5_gig='none'; F.c5_week=st; F.c5_gig_income=g*rate+(F.c5_tips||0); var re=(F.wk_rest||0)+(F.wk_move||0)+(F.wk_home||0), fr=F.wk_friends||0; var m=Math.max(st,g,re,fr); F.c5_focus = st===m?'study':(g===m?'gig':(re===m?'rest':'friends'));" },
      { run: "var F=S.flags, r=S.rel, p=F.c5_promise, kept=false; if(p==='noah') kept=(F.wk_friends||0)>=1; else if(p && p!=='none') kept=(F.wk_friends||0)>=1; F.c5_kept=kept; if(p && p!=='none' && !kept){ F.c5_rift=p; F.c5_lapse=true; } else { var best=null, v=-1; ['maya','alex','sophia','noah'].forEach(function(k){ if(k===p) return; var x=(r[k]&&r[k].friendship)||0; if(x>v){ v=x; best=k; } }); F.c5_rift=best||'noah'; F.c5_lapse=false; } F.c5_rift_fixed=false;" },
      { if: "S.flags.c5_week >= 6", then: [{ th: "Six blocks or more of revision. I am a creature of the library now. I have a favourite carrel. I have a favourite plug socket." }] },
      { if: "S.flags.c5_week === 0", then: [{ th: "No revision blocks at all. Bold. Possibly too bold. I'll have to rely on reasoning and whatever survived from class." }] },
      { if: "S.flags.c5_promise && S.flags.c5_promise!=='none' && !S.flags.c5_kept", then: [{ th: "And I didn't block any time for the thing I promised on Sunday. I'll find time. Probably. Somewhere." }] },
      { if: "S.flags.c5_gig_income >= 150", then: [{ th: "Gig money this fortnight: more than a hundred and fifty dollars. Not life-changing. But it's mine, and it's groceries until November." }] },
      { if: "S.flags.c5_gig_income > 0 && S.flags.c5_gig_income < 150", then: [{ th: "A little gig money this fortnight. Enough for kopi and a sense of dignity." }] },
      { go: 'c5_monday' }
    ],

    c5_monday: [
      { fade: "Monday|SMU Library · 8:15 a.m." },
      { place: 'library' },
      { n: "You open your laptop. It makes a noise like a kettle giving up on life. The screen flickers, shows you one line of your notes, and goes black." },
      { th: "Not now. Not two days before the exam. Please." },
      { n: "The repair shop at Funan quotes S$140 for a new battery, same day. The library lends laptops, if you don't mind a machine that last updated under a previous government." },
      { choice: [
        { t: "Pay for the same-day repair.", cost: { money: 140 }, add: { energy: 2 }, set: { c5_laptop: 'repair' },
          then: [{ n: "By 5 p.m. it's back, purring, with a sticker that says 'battery replaced, be gentle'. You are gentle. You are so gentle." }] },
        { t: "Borrow a library loaner and move everything to the cloud.", add: { energy: -4, grades: 1 }, set: { c5_laptop: 'loaner' },
          then: [{ n: "The loaner takes four minutes to boot and smells faintly of instant noodles. But by lunchtime every note you own is backed up in two places. Future-you sends a thank-you card." }] },
        { t: "Ask Noah to lend you his old engineering laptop.", add: { 'noah.trust': 2, 'noah.friendship': 1 }, set: { c5_laptop: 'noah' },
          then: [{ c: 'noah', e: 'smile', t: "Take it. It has CAD software, a sticker of a crying cat and the weight of a durian. Don't open the folder called 'Clara'. It's just photos of toast. It's complicated." }] }
      ], q: "A dead laptop, two days out" },
      { place: 'classroom' },
      { n: "Before class, Kenji slides into the seat next to you, eyes wide, phone face down like it's radioactive." },
      { c: 'kenji', t: "(whispering) Someone in the other section says they have 'the actual questions'. It's in a Telegram group. I have not joined. I have looked at the join button for eleven minutes." },
      { choice: [
        { t: "“Don't. If it's real, it's cheating. If it's fake, it's a waste of time.”", add: { confidence: 1, grades: 1 }, set: { c5_leak: 'refuse' },
          then: [{ c: 'kenji', t: "Yes. Correct. Thank you. I needed someone to say it in a firm voice. I've deleted Telegram. I may reinstall it for my grandmother." }] },
        { t: "Quietly tell the programme office there may be a leak.", add: { career: 1 }, set: { c5_leak: 'report' },
          then: [{ n: "The programme office thanks you, takes a screenshot, and says they'll look into it. No names, no drama. It takes four minutes." }] },
        { t: "Have a quick look. Just to see.", add: { confidence: -1, energy: -2 }, set: { c5_leak: 'looked' },
          then: [{ n: "It's last year's paper with the dates changed, plus an advert for a crypto course. You wasted twenty minutes and feel slightly grubby. Kenji looks at you with enormous disappointment." }] }
      ], q: "The 'leaked' paper" },
      { c: 'menon', t: "A rumour says the midterm has leaked. It has not. I wrote it on Saturday night. My cat hasn't seen it, and she sees everything." },
      { if: "S.flags.c5_leak==='report'", then: [{ c: 'menon', t: "Thank you to whoever told the programme office instead of the group chat. That is what a proper channel looks like. Remember it." }, { add: { career: 1 } }] },
      { c: 'menon', t: "Wednesday. Four questions. I mark reasoning, not arithmetic. A correct number with no logic gets half. A wrong number with excellent logic gets most. Show me how you think." },
      { c: 'menon', t: "And read the footnotes. I will keep saying it until one of you has it tattooed." },
      { n: "After class, the corridor fills with the low hum of ninety people pretending not to panic." },
      { c: 'sophia', e: 'smirk', t: "'A wrong number with excellent logic gets most.' That's the most generous thing he's ever said. I'm suspicious. It's a trap. Everything he says is a trap." },
      { c: 'alex', e: 'smile', t: "Or he's a softie who likes cats. 'My cat sees everything.' That's a man with a cat calendar. I'd bet my Hawkr shares on it." },
      { c: 'maya', e: 'laugh', t: "Your Hawkr shares are worth about one cat calendar, Alex. Roughly." },
      { go: 'c5_priya' }
    ]
  }
});
