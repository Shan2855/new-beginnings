/* Chapter 9 — The Offer. August: the last weeks of the internship (or the summer practicum).
   Parts: ch9.js (setup, opening, presentation, feedback, lunch) · ch9_cases.js (sector-specific final cases)
   · ch9_truth.js (Pinnacle Pay resolution) · ch9_life.js (weekend, family call, relationship plans)
   · ch9_offer.js (offers, negotiation, decision, last day, payslip, chapter end).
   Reads Chapter 1–8 flags with defaults; sets the Chapter 9 contract flags listed in docs/story/SEASON_CH5_10.md. */
(function () {
  var P = window.PLACES || {}, C = window.CAST || {};
  if (!P.ethics_office) P.ethics_office = { label: "SMU · Ethics & Integrity Office", sheet: 'locations', cell: [1, 2], tint: 'indoor', blur: 3 };
  if (!P.cowork) P.cowork = { label: "Tanjong Pagar · Shophouse co-working space", sheet: 'locations', cell: [1, 1], tint: 'warm', blur: 2 };
  if (!P.gardens) P.gardens = { label: "Gardens by the Bay · Supertree Grove", sheet: 'locations', cell: [1, 0], tint: 'moon', blur: 1 };
  if (!P.grad_hall) P.grad_hall = { label: "SMU · Graduation hall", sheet: 'locations', cell: [0, 2], tint: 'indoor', blur: 2 };
  if (!P.empty_flat) P.empty_flat = { label: "Your apartment · Bugis (half-packed)", sheet: 'locations', cell: [0, 1], tint: 'day', blur: 2 };
  if (!P.home_city) P.home_city = { label: "Home · Your parents' balcony", sheet: 'locations', cell: [1, 0], tint: 'warm', blur: 3 };
  if (!C.adaeze) C.adaeze = { name: 'Adaeze Okafor', color: '#8a4a2a', role: 'Partner, Tidewater Ventures (seed fund)',
    bio: 'Backs founders who ask how the party makes money. Funny, ferocious, allergic to vanity metrics.' };
  if (!C.drfarah) C.drfarah = { name: 'Dr. Farah Aziz', color: '#3a5a4a', role: 'Director, Ethics & Integrity Office',
    bio: 'Former auditor. Speaks slowly, writes everything down, and never promises an outcome she cannot deliver.' };
  if (!C.elaine) C.elaine = { name: 'Elaine Chua', color: '#2a4a6a', role: 'Head of Compliance, Harbourline Capital',
    bio: 'Runs the whistleblowing channel. Precise, unhurried, protective of the people who use it.' };
  if (!C.bee) C.bee = { name: 'Bee', color: '#7a6a2a', role: 'Hawkr co-founder (operations)',
    bio: 'Ex-logistics. Stronger than she looks. Counts every dollar twice.' };
})();

STORY.add(9, {
  start: 'c9_open',
  scenes: {
    c9_open: [
      { fade: "August|The last weeks of summer" },
      { place: 'room' },
      { run: "var F=S.flags, emp=['sp','ib','ai','tech','pp','hawkr']; var job=F.c6_job || ((F.internship && emp.indexOf(F.internship)>=0) ? F.internship : 'none'); F.c9_job=job; var pay=(typeof F.c6_pay==='number') ? F.c6_pay : (['sp','ib','ai','tech','pp'].indexOf(job)>=0 ? (F.intern_pay||0) : 0); F.c9_pay=Math.max(0,pay||0); F.c9_partner=(['dating','slow'].indexOf(F.relationship)>=0 && ['maya','alex','sophia'].indexOf(F.date_with)>=0) ? F.date_with : null; F.c9_noah = F.c8_noah==='go' ? 'go' : 'stay'; F.c9_case=0;" },
      { n: "August in Singapore looks exactly like every other month. Same heat, same afternoon thunderstorm, same uncle at the kopitiam who has been reading the same newspaper since 1994. But the calendar on your phone says something new: four weeks left." },
      { n: "Four weeks until the summer ends. Four weeks until someone decides whether you're worth hiring again, and you decide whether you even want to be hired." },
      { c: 'noah', e: 'smile', t: "Good morning. I've made kaya toast, and I've made a decision about my life. Only one of them is burnt." },
      { if: "S.flags.c9_noah==='go'", then: [
        { c: 'noah', t: "I fly to Penang on the thirtieth. The chilli business, the family kitchen, my mother's opinions. All of it. I booked the ticket last night before I could talk myself out of it." },
        { th: "He said it like a joke. His hands aren't joking." }
      ], else: [
        { c: 'noah', t: "I'm staying. I signed with the Singapore job yesterday, and Rosie and I are keeping the chilli going on weekends. You're stuck with me for one more year. Congratulations, or my condolences." }
      ] },
      { if: "S.flags.c8_truth==='noah'", then: [
        { c: 'noah', e: 'shy', t: "Thank you for that night on the trip, by the way. When I finally said the scary thing out loud. It made this easier." }
      ] },
      { choice: [
        { t: "Toast him with kaya toast. Ask what scares him about it.", add: { 'noah.trust': 3, 'noah.friendship': 2 },
          then: [{ c: 'noah', e: 'neutral', t: "That I'll be fine. That I'll be fine and it won't feel like this flat. Okay, that's enough feelings before eight a.m." }] },
        { t: "Eat fast and run through your final deck one more time.", add: { grades: 1, career: 1, energy: -2 }, set: { c9_early_prep: true },
          then: [{ c: 'noah', t: "Go. Be brilliant. I'll save the burnt one for you as a trophy." }] },
        { t: "Make him promise to take one day off before he goes anywhere.", add: { 'noah.friendship': 3, energy: 2 },
          then: [{ c: 'noah', e: 'laugh', t: "One day off. You're a terrible influence. I accept." }] }
      ], q: "Monday morning" },
      { place: 'mrt' },
      { n: "The Downtown Line at 8:20 a.m. is a sardine tin with air-conditioning. You're wedged between a man watching a K-drama at full volume and a schoolgirl doing calculus faster than you ever could." },
      { if: "S.flags.c9_pay > 0", then: [{ th: "Two payslips in, one to go. For the first time since I landed, my bank balance goes up instead of down. It feels illegal." }],
        else: [{ th: "No salary this summer. My spreadsheet and I have become very close. We don't talk about the laksa line item." }] },
      { sms: 'valentina', t: "CLASS ANNOUNCEMENT. End-of-summer dinner, Friday the 29th, the last day of summer. Before everyone scatters to their offers and their mothers. Venue: TBD. Budget: humble. Attendance: mandatory." },
      { if: "S.flags.c9_partner==='maya'", then: [{ sms: 'maya', t: "Valentina's dinner = our first official outing as a couple in front of the whole class. I'm choosing to be calm about it. I am not calm about it." }] },
      { if: "S.flags.c9_partner==='alex'", then: [{ sms: 'alex', t: "Dinner with the whole class. Do we arrive together? Separately? In disguise? I have a moustache. I'm not joking about the moustache." }] },
      { if: "S.flags.c9_partner==='sophia'", then: [{ sms: 'sophia', t: "I've put the dinner in both our calendars. Shared calendar. That's allowed now, right? Tell me if it's too much." }] },
      { choice: [
        { t: "Reply: \"In. I'll bring Noah and an appetite.\"", add: { 'noah.friendship': 1, confidence: 1 }, set: { c9_dinner: 'yes' } },
        { t: "Offer to help Valentina find a cheap venue that fits everyone's budget.", add: { career: 1, energy: -1 }, set: { c9_dinner: 'help' },
          then: [{ sms: 'valentina', t: "A hawker centre with a private corner?? Genius. You are now Deputy Minister of Dinner." }] },
        { t: "Mute the chat. It's 8:20 a.m. and you have a final project.", add: { energy: 2 }, set: { c9_dinner: 'later' } }
      ], q: "The group chat" },
      { go: 'c9_work' }
    ],

    /* ---------- Week nine: the final brief ---------- */
    c9_work: [
      { fade: "Monday|Week nine" },
      { if: "S.flags.c9_job==='sp'", then: [
        { place: 'office' },
        { c: 'daniel', t: "Morning. Coffee's terrible, as promised. Your final piece: the Lotus Health growth question. Their CEO wants a yes on Vietnam. Our job is to tell him whether he's right." },
        { c: 'daniel', t: "You present to Meera and the client team on Friday of week ten. Nobody's grading your slides. They're grading your thinking." }
      ] },
      { if: "S.flags.c9_job==='ib'", then: [
        { place: 'office' },
        { c: 'victor', t: "Meridian Logistics wants to buy PortLink. You own the synergy case. If the number is wrong, the whole deal is wrong. No pressure." },
        { th: "Victor saying 'no pressure' is like a durian saying 'no smell'." }
      ] },
      { if: "S.flags.c9_job==='ai'", then: [
        { place: 'office' },
        { c: 'ines', e: 'smile', t: "Final project. We have no idea how to price Lumen Assist for big companies. Everybody guesses. You will not guess. Then Footnote Eleven and I will judge you." }
      ] },
      { if: "S.flags.c9_job==='tech'", then: [
        { place: 'office' },
        { c: 'hana', e: 'smile', t: "Remember your hawker-receipt idea? We built a version. It's called Split. It's been in an experiment in Jakarta for four weeks. You decide what we tell leadership: launch, wait or kill." }
      ] },
      { if: "S.flags.c9_job==='hl'", then: [
        { place: 'boardroom' },
        { c: 'arjun', t: "Final assignment. An investment memo on Sunda Learning, an education company in Indonesia. The investment committee meets in two weeks. They like the deal. That is not the same as the deal being good." }
      ] },
      { if: "S.flags.c9_job==='pp'", then: [
        { place: 'office' },
        { c: 'marcus', t: "Thailand. I want a market-entry deck that makes the board hungry. You've seen how we grow. Show them." },
        { th: "Every word he says sounds like a pitch. Even 'good morning'." }
      ] },
      { if: "S.flags.c9_job==='research'", then: [
        { place: 'menon_office' },
        { c: 'menon', t: "Your summer ends with a teaching case: digital payments at hawker stalls. Sixty stalls surveyed. I want a case my students will argue about, not a brochure." }
      ] },
      { if: "S.flags.c9_job==='noah'", then: [
        { place: 'kitchen' },
        { c: 'rosie', t: "Supermarket people call. They want my chilli in forty shops! Forty! Noah is dancing. I am suspicious. You tell me if this is good or a trap." }
      ] },
      { if: "S.flags.c9_job==='hawkr'", then: [
        { place: 'cowork' },
        { c: 'bee', t: "Adaeze's partners meet in two weeks. If they back us, Hawkr lives. If they don't, I go back to logistics and Dev goes back to arguing with printers. You own the unit economics." },
        { c: 'alex', e: 'smirk', t: "No pressure. Except all of it." }
      ] },
      { if: "S.flags.c9_job==='none'", then: [
        { place: 'hall' },
        { c: 'wendy', t: "The summer practicum! A real client, a real problem, no salary, and a reference letter from me that people actually read. Your client is a hawker stall in Toa Payoh." },
        { th: "No internship this summer. Some days that stung. This, at least, is real work for real people." }
      ] },
      { n: "Two weeks. One problem. A calendar that already looks like a game of Tetris played by someone losing." },
      { choice: [
        { t: "Block out deep-work mornings, protect your sleep and stick to it.", add: { energy: 4, grades: 1 }, set: { c9_pace: 'steady' },
          then: [{ n: "It feels slow on day one. By day six, you're the only person on the floor who isn't running on fumes." }] },
        { t: "Go all in: late nights until it's done.", add: { career: 2, energy: -8 }, set: { c9_pace: 'sprint' },
          then: [{ n: "You learn every security guard's name. One of them starts saving you a curry puff." }] },
        { t: "Ask a colleague who did this last year for a thirty-minute walkthrough.", add: { career: 2, confidence: 1 }, set: { c9_pace: 'help' },
          then: [{ n: "Thirty minutes saves you three days. Asking for help, it turns out, is a skill, not a weakness." }] }
      ], q: "How you'll work" },
      { if: "S.flags.c7_promise==='broken'", then: [{ th: "And this time I'm not breaking a promise to anyone to get it done. June taught me that much." }] },
      { go: 'c9_case_route' }
    ],

    c9_case_route: [
      { if: "S.flags.c9_job==='sp'", go: 'c9_case_sp' },
      { if: "S.flags.c9_job==='ib'", go: 'c9_case_ib' },
      { if: "S.flags.c9_job==='ai'", go: 'c9_case_ai' },
      { if: "S.flags.c9_job==='tech'", go: 'c9_case_tech' },
      { if: "S.flags.c9_job==='hl'", go: 'c9_case_hl' },
      { if: "S.flags.c9_job==='pp'", go: 'c9_case_pp' },
      { if: "S.flags.c9_job==='research'", go: 'c9_case_research' },
      { if: "S.flags.c9_job==='noah'", go: 'c9_case_noah' },
      { if: "S.flags.c9_job==='hawkr'", go: 'c9_case_hawkr' },
      { go: 'c9_case_none' }
    ],

    /* ---------- The presentation (shared) ---------- */
    c9_present: [
      { fade: "Friday, week ten|The final presentation" },
      { if: "['sp','ib','ai','tech','pp'].indexOf(S.flags.c9_job)>=0", then: [{ place: 'office' }] },
      { if: "S.flags.c9_job==='hl'", then: [{ place: 'boardroom' }] },
      { if: "S.flags.c9_job==='research'", then: [{ place: 'menon_office' }] },
      { if: "S.flags.c9_job==='noah'", then: [{ place: 'kitchen' }] },
      { if: "S.flags.c9_job==='hawkr'", then: [{ place: 'cowork' }] },
      { if: "S.flags.c9_job==='none'", then: [{ place: 'stall' }] },
      { n: "Five minutes before you start, your mouth is dry, your clicker works, and your brain has helpfully deleted the first sentence you rehearsed forty times." },
      { if: "S.flags.c9_partner", then: [{ n: "One message on your lock screen: 'You know this better than anyone in that room. Breathe.' You breathe." }],
        else: [{ sms: 'noah', t: "remember: they want you to do well. also you have spinach in your teeth. kidding. go." }] },
      { choice: [
        { t: "Open with the answer, then the three reasons behind it.", inc: 'c9_case', add: { career: 1 },
          then: [{ n: "Heads come up from laptops. People like knowing where a story is going." }] },
        { t: "Open with a short story from the field: one customer, one moment.", add: { confidence: 1 },
          then: [{ n: "It's vivid, and people smile. Somebody also checks the time. You get to the answer a slide later than you should." }] },
        { t: "Open by stating the question nobody wants to ask out loud.", req: { confidence: 45 }, inc: 'c9_case', add: { confidence: 2 },
          then: [{ n: "The room goes quiet in the good way. Now they're listening for your answer." }] }
      ], q: "Your first thirty seconds" },
      { check: { stat: ['confidence', 'energy'], dc: 50, label: 'Composure',
        pass: [{ n: "Your voice settles. The slides become what they're supposed to be: a map, not a script." }, { inc: 'c9_case' }],
        fail: [{ n: "Your clicker skips two slides. You lose your place, laugh at yourself, go back, and keep going. Nobody remembers the stumble. They remember that you recovered." }, { add: { confidence: 1 } }] } },
      { if: "S.flags.c9_job==='sp'", then: [{ n: "Meera, the partner, leans back. \"Strong case. What would change your mind?\"" }] },
      { if: "S.flags.c9_job==='ib'", then: [{ c: 'victor', t: "If I'm the buyer's CFO, what number in here should keep me up at night?" }] },
      { if: "S.flags.c9_job==='ai'", then: [{ c: 'ines', t: "What would have to be true for this pricing to fail?" }] },
      { if: "S.flags.c9_job==='tech'", then: [{ c: 'hana', t: "Which result would make you reverse the recommendation?" }] },
      { if: "S.flags.c9_job==='hl'", then: [{ c: 'arjun', t: "The committee will ask one question first. What would make this a no?" }] },
      { if: "S.flags.c9_job==='pp'", then: [{ c: 'marcus', t: "Great. Now what could stop us?" }] },
      { if: "S.flags.c9_job==='research'", then: [{ c: 'menon', t: "What would a sceptical student say is wrong with your evidence?" }] },
      { if: "S.flags.c9_job==='noah'", then: [{ c: 'rosie', t: "Okay. So when do we lose money? Tell me straight." }] },
      { if: "S.flags.c9_job==='hawkr'", then: [{ c: 'adaeze', t: "(on the video call) What number would make me say no to you?" }] },
      { if: "S.flags.c9_job==='none'", then: [{ c: 'mrstan', t: "If we do this and it doesn't work, how will we know quickly?" }] },
      { choice: [
        { t: "Name the single assumption the answer rests on, and how to test it in a month.", inc: 'c9_case', add: { grades: 1 },
          then: [{ n: "You watch the question turn into a nod. Knowing where you could be wrong is the part that earns trust." }] },
        { t: "Defend the recommendation. You did the work; stand behind it.", add: { confidence: 2 },
          then: [{ n: "You sound certain. Someone writes 'certain' in their notebook with a small question mark next to it." }] },
        { t: "\"I don't know yet. Here's exactly how I'd find out.\"", inc: 'c9_case',
          then: [{ n: "It costs you a little pride and buys you a lot of credibility." }] }
      ], q: "The hard question" },
      { n: "Then the pushback. A senior voice in the room would quite like your answer to be different." },
      { if: "S.flags.c9_job==='pp'", then: [{ c: 'marcus', t: "Drop the customer-concentration line. It's noise. The board doesn't need noise." }] },
      { if: "S.flags.c9_job==='hl'", then: [{ c: 'arjun', t: "Honestly? Partners like this company. Can you land the memo on a yes?" }] },
      { if: "S.flags.c9_job!=='pp' && S.flags.c9_job!=='hl'", then: [{ n: "\"The client was hoping for something a bit more optimistic,\" someone says. \"Can we get there?\"" }] },
      { choice: [
        { t: "Hold the conclusion, respectfully, and point to the evidence slide.", inc: 'c9_case', add: { confidence: 2 }, set: { c9_held: true },
          then: [{ n: "Nobody claps. Somebody senior writes something down and underlines it. Later you learn it said 'spine'." }] },
        { t: "Offer to rerun the numbers with their assumption, side by side, so everyone sees the difference.", inc: 'c9_case', add: { career: 2 }, set: { c9_held: true },
          then: [{ n: "It turns a standoff into a table. Tables are much harder to argue with than people." }] },
        { t: "Agree to soften it. It's their call, really.", add: { career: 1, confidence: -2 }, set: { c9_held: false },
          then: [{ th: "It is their call. It's also my name on the slide." }] }
      ], q: "Under pressure" },
      { n: "And then it's over. Twenty-two minutes that felt like four and also like a week." },
      { n: "Afterwards, in the corridor, your hands start shaking, which they politely waited to do until now. Someone hands you a bottle of water. Someone else says 'nice job' in the tone people use when they mean it, which is different from the tone people use when they don't." },
      { if: "S.flags.c9_rehearsed==='kenji'", then: [{ sms: 'kenji', t: "Did they ask the question I asked? They asked the question I asked. I can feel it. You are welcome. I accept payment in curry puffs." }] },
      { if: "S.flags.c9_helped", then: [{ n: "The colleague you helped on Thursday catches your eye across the room and mouths 'thank you'. Their section went well too. It's a small thing. It doesn't feel small." }] },
      { go: 'c9_feedback' }
    ],

    c9_feedback: [
      { run: "var F=S.flags; var r={strong:3,solid:2,mixed:1}[F.c7_review]; if(r==null) r = S.stats.career>=45 ? 2 : 1; var p=(F.c7_project==='delivered'||F.c7_project==='shared') ? 1 : 0; var prep=F.c6_prep==='strong' ? 1 : (F.c6_prep==='thin' ? -1 : 0); F.c9_perf = r + p + prep + (F.c9_case||0) + (S.stats.career>=55 ? 1 : 0); F.c9_good = F.c9_perf >= 6;" },
      { n: "Afterwards, the feedback conversation. Ten minutes in a small room. The kind of ten minutes you will replay in the shower for a year." },
      { if: "S.flags.c9_job==='sp'", then: [
        { if: "S.flags.c9_good", then: [{ c: 'daniel', t: "Meera said you structure problems like a third-year associate. Your Vietnam pilot logic was the best thing in the deck. Development point: talk to the client more and the spreadsheet less." }],
          else: [{ c: 'daniel', t: "Honest version: the analysis was uneven. You found the right question late. The good news is that this is the most coachable gap in consulting. Get to the answer sooner." }] }
      ] },
      { if: "S.flags.c9_job==='ib'", then: [
        { if: "S.flags.c9_good", then: [{ c: 'victor', t: "You caught the double-counted synergies. Two VPs missed that. Your model is clean and your footnotes are honest. Learn to sleep standing up and you'll be dangerous." }],
          else: [{ c: 'victor', t: "Your model has errors a client would find. In this business that's not a style point. You work hard. That's not the same as being accurate. Be accurate." }] }
      ] },
      { if: "S.flags.c9_job==='ai'", then: [
        { if: "S.flags.c9_good", then: [{ c: 'ines', e: 'laugh', t: "You stopped me announcing a pricing plan that would have bankrupted us with our favourite customers. I hate it. I love it. You think like an owner." }],
          else: [{ c: 'ines', t: "Your energy is great. Your pricing still loses money on heavy users. At a start-up, a wrong answer delivered confidently is the expensive kind." }] }
      ] },
      { if: "S.flags.c9_job==='tech'", then: [
        { if: "S.flags.c9_good", then: [{ c: 'hana', e: 'smile', t: "You didn't fall for the week-one spike, and you caught the older-phone gap in the sample. That's product judgement, and you can't teach it in a bootcamp." }],
          else: [{ c: 'hana', t: "You told a good story with the headline number. Leadership will ask about weeks three and four. Product people live in the boring weeks." }] }
      ] },
      { if: "S.flags.c9_job==='hl'", then: [
        { if: "S.flags.c9_good", then: [{ c: 'arjun', t: "The related-party flag was exactly right. The committee changed its conditions because of your memo. That's what this job is." }],
          else: [{ c: 'arjun', t: "You wrote a memo the committee wanted to read. Our job is to write the memo they need to read. Those are different." }] }
      ] },
      { if: "S.flags.c9_job==='pp'", then: [
        { if: "S.flags.c9_good", then: [{ c: 'marcus', t: "Smart work. A little too cautious for my taste, but the board liked the market sizing. You'd do well here, if you can learn to dream bigger." }],
          else: [{ c: 'marcus', t: "Solid effort. Needs more ambition. Growth companies don't hire people who hedge." }] },
        { th: "Too cautious. From the man whose customers might be his friends." }
      ] },
      { if: "S.flags.c9_job==='research'", then: [
        { if: "S.flags.c9_good", then: [{ c: 'menon', t: "You named your own selection bias before I could. I will use this case next term. That is the highest compliment I give." }],
          else: [{ c: 'menon', t: "The writing is good. The causal claims are not earned. A case that misleads students is worse than no case at all. Revise it." }] }
      ] },
      { if: "S.flags.c9_job==='noah'", then: [
        { if: "S.flags.c9_good", then: [{ c: 'rosie', t: "You stopped Noah signing for forty shops we cannot cook for. Good. You use your brain AND you ask me. Very rare. Very rare." }],
          else: [{ c: 'noah', t: "The numbers are close, but we still don't know where the cash gap gets scary. Let's sit with Rosie and fix it properly." }] }
      ] },
      { if: "S.flags.c9_job==='hawkr'", then: [
        { if: "S.flags.c9_good", then: [{ c: 'bee', t: "Adaeze emailed: 'Finally, a deck that knows the difference between GMV and revenue.' I printed it. I'm framing it." }],
          else: [{ c: 'bee', t: "Adaeze says the retention story isn't there yet. She's not wrong. It hurts, but she's not wrong." }] }
      ] },
      { if: "S.flags.c9_job==='none'", then: [
        { if: "S.flags.c9_good", then: [{ c: 'wendy', t: "Mrs. Tan called me. She never calls anyone. She said, and I quote, 'This one can come back.' That's going straight into your reference letter." }],
          else: [{ c: 'wendy', t: "Good effort. The plan is a bit general for a stall this small. Next time: fewer ideas, more detail on the one that matters." }] }
      ] },
      { choice: [
        { t: "Ask for the one thing you should work on first, and write it down.", add: { grades: 1, career: 2 }, set: { c9_feedback: 'growth' },
          then: [{ n: "You leave with one sentence on a sticky note. It's more useful than most of the books you own." }] },
        { t: "Ask plainly whether there's a path to a full-time role.", req: { confidence: 40 }, add: { career: 2, confidence: 1 }, set: { c9_feedback: 'asked' },
          then: [{ n: "They don't answer yet. But they notice that you asked, and they tell you when decisions will be made. That's worth knowing." }] },
        { t: "Say thank you and ask them to put the feedback in writing.", add: { energy: 2 }, set: { c9_feedback: 'written' },
          then: [{ n: "The email arrives that evening. You read it twice: once with your stomach, once with your head." }] }
      ], q: "After the feedback" },
      { memory: { id: 'c9_final_deck', t: "Twenty-two minutes", d: "The final presentation of the summer. Your thinking, not your slides." } },
      { go: 'c9_lunch' }
    ],

    /* ---------- Friends and the rival ---------- */
    c9_lunch: [
      { fade: "Saturday|Lau Pa Sat · 1:15 p.m." },
      { place: 'maxwell' },
      { n: "The cohort reunites over satay and an argument about whose summer was worse. Maya has a tan. Alex has a theory. Kenji has a laminated summary of his own internship." },
      { c: 'maya', e: 'laugh', t: "I've decided summer is a lie told by people who don't work in August." },
      { if: "S.flags.c8_truth==='maya'", then: [
        { c: 'maya', e: 'shy', t: "And thank you, again, for the weekend. Saying the wedding stuff out loud helped. My parents still think I'm getting married by thirty. I think I'm starting a company by thirty. We are negotiating." }
      ] },
      { if: "S.flags.c8_truth==='alex'", then: [
        { c: 'alex', e: 'neutral', t: "Runway update, since you're the only one who knows: Hawkr has eleven weeks of cash. Eleven. I've started counting in weeks, like a pregnancy." }
      ] },
      { if: "S.flags.c8_truth==='sophia'", then: [
        { c: 'sophia', e: 'neutral', t: "Ba is back at the stall. Against medical advice and against me. I'm thinking about the stall a lot more than I'm admitting." }
      ] },
      { if: "S.flags.c8_rival==='cooperate'", then: [
        { if: "S.flags.date_with==='sophia' && S.flags.c9_partner", then: [
          { c: 'kenji', t: "I have compiled the salary data our class has shared. Anonymised. Fully. I promised you after the trip that I would share. I keep my promises." }
        ], else: [
          { c: 'sophia', e: 'smirk', t: "Since we're apparently cooperating now: I put together real salary benchmarks from last year's class. Anonymous. Don't make me regret being nice." }
        ] },
        { choice: [
          { t: "Accept, and offer your own numbers to make the data better for everyone.", add: { career: 2, 'sophia.trust': 2 }, set: { c9_bench: true },
            then: [{ n: "A shared spreadsheet beats twenty private anxieties. By evening, fourteen classmates have added their numbers." }] },
          { t: "Accept with thanks.", add: { career: 1 }, set: { c9_bench: true } },
          { t: "Decline. You'd rather not compare.", add: { energy: 2 } }
        ], q: "The benchmark" }
      ], else: [
        { if: "S.flags.c8_rival==='compete'", then: [
          { if: "S.flags.date_with==='sophia' && S.flags.c9_partner", then: [
            { c: 'kenji', t: "I received my return offer yesterday. Signing bonus included. I mention it only because you asked. You did not ask. I mention it anyway." }
          ], else: [
            { c: 'sophia', e: 'neutral', t: "Harbourline told me informally I'll get a return offer. I'm saying it now so nobody can say I was hiding it." }
          ] },
          { choice: [
            { t: "Congratulate them properly. It's a real achievement.", add: { 'sophia.friendship': 2, confidence: 1 }, set: { c9_bench: false },
              then: [{ n: "The tension goes out of the table. You were never really competing for the same life." }] },
            { t: "\"Great. Mine should land next week too.\"", add: { confidence: 2 },
              then: [{ n: "Two people sit up a little straighter. Maya rolls her eyes so hard she nearly sees August." }] },
            { t: "Change the subject to Alex's theory about satay.", add: { 'alex.friendship': 2 },
              then: [{ c: 'alex', e: 'laugh', t: "The theory is simple. Peanut sauce is a beverage. I'll take questions." }] }
          ], q: "The rival" }
        ], else: [
          { c: 'sophia', t: "I hear offers come out the last week of August. I'm not nervous. I've re-alphabetised my bookshelf twice. That's normal." },
          { choice: [
            { t: "Admit you're nervous too.", add: { 'sophia.trust': 2, 'maya.friendship': 1 } },
            { t: "Steal the last satay stick and change the subject.", add: { 'alex.friendship': 1, energy: 1 } }
          ], q: "Nerves" }
        ] }
      ] },
      { n: "Your phone buzzes against the table. Priya. You haven't heard from her in weeks." },
      { go: 'c9_friend' }
    ]
  }
});
