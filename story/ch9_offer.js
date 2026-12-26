/* Chapter 9 — Part E: offers, conversations, negotiation, the decision, the last day (final payslip) and the chapter end.
   Sets c9_offer, c9_salary (annual base, 0 for startup/study/search), c9_negotiated, c9_paid, c9_complete. */
STORY.scenes(9, {
  c9_offers: [
    { fade: "The last week of August|Offer week" },
    { place: 'room' },
    { run: "var F=S.flags, j=F.c9_job, R=S.rel; var paused=(j==='pp' && F.c9_review); F.c9_o_ret=(['sp','ib','ai','tech','hl','pp'].indexOf(j)>=0 && F.c9_good && !paused); F.c9_pp_paused=(j==='pp' && F.c9_good && paused); F.c9_ret_sal=({sp:120000,ib:150000,ai:96000,tech:132000,hl:144000,pp:168000})[j]||0; F.c9_alt=(j==='sp'||j==='ai'||j==='hawkr'||j==='noah') ? 'tech' : 'sp'; F.c9_alt_sal=(F.c9_alt==='tech') ? 132000 : 120000; var contact=!!(F.founder_contacts || F.c4_followup==='sample' || F.dragon_boat || F.c5_priya==='ally' || F.c9_feedback==='asked'); F.c9_o_alt=(S.stats.career>=45 || F.c7_review==='strong' || (F.c9_perf||0)>=8 || (contact && S.stats.career>=35)); var alive=!!(F.hawkr_prize || (j==='hawkr' && F.c9_good) || (F.c8_truth==='alex' && !!F.c9_alex_help)); F.c9_o_hawkr=alive && (j==='hawkr' || F.alex_team==='you' || ((R.alex&&R.alex.trust)||0)>=35); F.c9_o_noah=(j==='noah' || !!F.chilli_prize || ((R.noah&&R.noah.trust)||0)>=35); F.c9_o_own=!!(F.vc_contact || F.sprint_win); F.c9_o_study=(j==='research' || S.stats.grades>=60 || F.c4_project_result==='excellent' || F.c5_midterm==='top'); F.c9_n_offers=(F.c9_o_ret?1:0)+(F.c9_o_alt?1:0)+((F.c9_o_hawkr||F.c9_o_noah||F.c9_o_own)?1:0)+(F.c9_o_study?1:0); F.c9_lev=F.c9_n_offers>=2; F.c9_talks=0;" },
    { n: "Monday, 9:02 a.m. Exactly like last year, the phone starts buzzing. Except this time, every message is about the rest of your life." },
    { n: "You sit on the edge of the bed in your pyjamas, reading each message twice: once fast, with your heart, and once slowly, with the part of your brain Menon trained." },
    { if: "S.flags.c9_o_ret && S.flags.c9_job==='sp'", then: [{ sms: 'daniel', t: "Daniel Ho: It's official. Strand & Pike would like you back full-time after graduation. Associate, S$120,000 base. Meera said 'obviously' again. Call me?" }] },
    { if: "S.flags.c9_o_ret && S.flags.c9_job==='ib'", then: [{ sms: 'victor', t: "Victor Lim: Full-time associate offer, S$150,000 base plus bonus. You were accurate. I told you that matters. Decision in two weeks." }] },
    { if: "S.flags.c9_o_ret && S.flags.c9_job==='ai'", then: [{ sms: 'ines', t: "Inès: Come back full-time!! Head of Strategy & Pricing (title negotiable, coffee is not). S$96,000 plus 0.2% in options. Footnote Eleven misses you already." }] },
    { if: "S.flags.c9_o_ret && S.flags.c9_job==='tech'", then: [{ sms: 'hana', t: "Hana Park: Return offer! Associate Product Manager, S$132,000 base, start after graduation. Split is rolling out in stages, by the way. Your stop rule is in the launch doc." }] },
    { if: "S.flags.c9_o_ret && S.flags.c9_job==='hl'", then: [{ sms: 'arjun', t: "Arjun Rao: Harbourline would like to offer you a full-time associate role after graduation. S$144,000 base. The committee asked for 'the one who wrote the conditions'." }] },
    { if: "S.flags.c9_o_ret && S.flags.c9_job==='pp'", then: [{ sms: 'recruiter', t: "Pinnacle Pay HR: Marcus would like you to join full-time. S$168,000 base. Please confirm within 72 hours." }, { th: "The biggest number on my phone. From the company with the question mark over it." }] },
    { if: "S.flags.c9_pp_paused", then: [{ sms: 'recruiter', t: "Pinnacle Pay HR: Due to an ongoing independent review, all full-time hiring decisions are paused. We will be in touch. Thank you for your contribution this summer." }, { th: "Paused. Not because of anything I did wrong. Because people are finally looking properly." }] },
    { if: "!S.flags.c9_o_ret && ['sp','ib','ai','tech','hl','pp'].indexOf(S.flags.c9_job)>=0 && !S.flags.c9_pp_paused", then: [
      { n: "A careful email from your summer employer: 'We were glad to have you. We are not able to extend a full-time offer at this time.' Then two warm sentences about your strengths, which somehow make it worse and better at once." },
      { th: "No return offer. Okay. Breathe. A no from one place is information, not a verdict." }
    ] },
    { if: "S.flags.c9_o_alt && S.flags.c9_alt==='sp'", then: [{ sms: 'daniel', t: "Daniel Ho: Unusual message. Meera wants to make you a full-time offer, Associate, S$120,000, based on what people say about your summer. If you're open to it, call me." }] },
    { if: "S.flags.c9_o_alt && S.flags.c9_alt==='tech'", then: [{ sms: 'hana', t: "Hana Park: Still thinking about that hawker-receipt answer from your interview last year. We have an Associate Product Manager opening after graduation, S$132,000. Interested?" }] },
    { if: "S.flags.c9_o_hawkr", then: [{ sms: 'alex', t: "Bee, Dev and I want you as a co-founder. Real title. 8% of Hawkr. Salary: lol. But Adaeze's fund might back us if you're in. Think about it?" }] },
    { if: "S.flags.c9_o_noah && S.flags.c9_noah==='go'", then: [{ sms: 'noah', t: "Serious question, not a joke: come build the chilli business with me. Penang and Singapore. 20% equity. Rosie says she'll 'supervise' you. Terrifying, but think about it." }] },
    { if: "S.flags.c9_o_noah && S.flags.c9_noah!=='go'", then: [{ sms: 'noah', t: "Serious question, not a joke: Rosie wants to make the chilli company official after you graduate. You, me, her. 20% for you. I'll keep my day job until we can pay ourselves. Think about it?" }] },
    { if: "S.flags.c9_o_own", then: [{ sms: 'adaeze', t: "Adaeze, Tidewater Ventures. You asked how the party made money, a year ago. Tidewater's pre-seed programme takes founders after graduation. If you have an idea, I'll listen." }] },
    { if: "S.flags.c9_o_study", then: [{ sms: 'menon', t: "My office, Thursday. I have a research associate position after graduation, and I'd support a PhD application. Do not answer quickly. Think." }] },
    { if: "S.flags.c9_n_offers===0", then: [
      { th: "Nothing. Everyone's phones are going off and mine is showing me a weather alert." },
      { c: 'noah', e: 'smile', t: "Hey. Listen. I graduated with no offer. Seven months later I had two. The ones who search properly, with their heads up, land. You will." },
      { add: { 'noah.trust': 2 } }
    ] },
    { go: 'c9_talks' }
  ],

  c9_talks: [
    { if: "(S.flags.c9_talks||0) >= 2", go: 'c9_eve' },
    { choice: [
      { t: "Coffee with Wendy at the career office: what does a good decision look like?", if: "!S.flags.c9_t_wendy", set: { c9_t_wendy: true }, inc: 'c9_talks', add: { career: 1 },
        then: [
          { place: 'hall' },
          { c: 'wendy', t: "Three questions. What will you learn in the first two years? Who will you learn it from? Can you afford it, in money and in sleep? Salary is the fourth question, not the first." },
          { if: "S.flags.c9_n_offers===0", then: [{ c: 'wendy', t: "And if the answer right now is 'nothing yet', we build a plan. A real one. Most of your class will still be searching in January. You're not behind. You're on a different timetable." }] }
        ] },
      { t: "Call your summer manager and ask what the first year would really be like.", if: "S.flags.c9_o_ret && !S.flags.c9_t_ret", set: { c9_t_ret: true }, inc: 'c9_talks', add: { career: 1 },
        then: [
          { if: "S.flags.c9_job==='ib'", then: [{ c: 'victor', t: "Long hours. Real responsibility. You'll be tired and you'll be good. Both. Ask anyone who says otherwise what their weekends look like." }] },
          { if: "S.flags.c9_job==='sp'", then: [{ c: 'daniel', t: "Mondays at airports, Thursdays at clients, Fridays wondering why you love it. You'd be good, and I'd make sure you got sleep. Mostly." }] },
          { if: "S.flags.c9_job==='ai'", then: [{ c: 'ines', t: "Chaos, honestly. Also real ownership. The options could be worth a flat or a coffee. I'll never lie to you about which." }] },
          { if: "S.flags.c9_job==='tech'", then: [{ c: 'hana', t: "Sane hours, slow decisions, big scale. You'll ship one thing a year that millions of people touch. Some people find that thrilling. Some find it slow." }] },
          { if: "S.flags.c9_job==='hl'", then: [{ c: 'arjun', t: "Deal work, diligence, committee memos. And after this summer, you'd be the person people bring the awkward questions to. That's a compliment." }] },
          { if: "S.flags.c9_job==='pp'", then: [{ c: 'marcus', t: "Move fast, grow fast. Don't get distracted by noise." }, { th: "He means the review. He calls it noise." }] }
        ] },
      { t: "Call Daniel or Hana about their offer.", if: "S.flags.c9_o_alt && !S.flags.c9_t_alt", set: { c9_t_alt: true }, inc: 'c9_talks', add: { career: 1 },
        then: [
          { if: "S.flags.c9_alt==='sp'", then: [{ c: 'daniel', t: "You'd start fresh, no summer history with us. That's harder and also freeing. Meera doesn't make offers like this often. That's not pressure. It's information." }],
            else: [{ c: 'hana', t: "We'd want you on payments products in Southeast Asia. You'd be learning a new company and a new craft at once. I think you'd like it." }] }
        ] },
      { t: "Visit the co-working space and talk to Bee and Alex.", if: "S.flags.c9_o_hawkr && !S.flags.c9_t_hawkr", set: { c9_t_hawkr: true }, inc: 'c9_talks', add: { 'alex.trust': 2 },
        then: [
          { place: 'cowork' },
          { c: 'bee', t: "Here's the honest version. We might fail in a year. If we do, you'll have learned more than in five years anywhere else, and you'll be broke." },
          { c: 'alex', e: 'smile', t: "Also, the beanbags are excellent. That's not a selling point. It's a lifestyle." }
        ] },
      { t: "Talk to Noah and Rosie at the kitchen.", if: "S.flags.c9_o_noah && !S.flags.c9_t_noah", set: { c9_t_noah: true }, inc: 'c9_talks', add: { 'noah.trust': 2 },
        then: [
          { place: 'kitchen' },
          { c: 'rosie', t: "I am sixty-nine. I want my chilli to live longer than me. You two make it live. I just shout." },
          { c: 'noah', t: "We'd pay ourselves nothing for a year. Then not much. Then, if it works, something. It's a slow business. It's also ours." }
        ] },
      { t: "Meet Adaeze and talk through a venture idea.", if: "S.flags.c9_o_own && !S.flags.c9_t_own", set: { c9_t_own: true }, inc: 'c9_talks', add: { career: 1 },
        then: [
          { place: 'cowork' },
          { c: 'adaeze', t: "Tell me the problem, not the product. Who has it, how often, and what do they do today instead?" },
          { choice: [
            { t: "Hawker stalls losing money on delivery commissions they can't see.", set: { c9_venture: 'hawker' },
              then: [{ c: 'adaeze', t: "Small customers, real pain, low budgets. Hard. Interesting. You've clearly sat at a stall." }] },
            { t: "A tool that screens companies for revenue quality and related-party risk.", set: { c9_venture: 'screen' },
              then: [{ c: 'adaeze', t: "I would have paid for that last year. Several investors would. Hm." }] },
            { t: "Pricing analytics for small food brands selling into supermarkets.", set: { c9_venture: 'pricing' },
              then: [{ c: 'adaeze', t: "Specific. Testable. Not glamorous. I like not glamorous." }] }
          ], q: "The problem" }
        ] },
      { t: "Go to Menon's office on Thursday.", if: "S.flags.c9_o_study && !S.flags.c9_t_study", set: { c9_t_study: true }, inc: 'c9_talks', add: { grades: 1 },
        then: [
          { place: 'menon_office' },
          { c: 'menon', t: "Research is slow, lonely and occasionally glorious. The pay is modest. The questions are your own. Most people should not do it. Some people should. You might be one of them." }
        ] },
      { t: "Ask your partner what they honestly think.", if: "S.flags.c9_partner && S.flags.c9_together!=='apart' && !S.flags.c9_t_partner", set: { c9_t_partner: true }, inc: 'c9_talks',
        run: "var k=S.flags.c9_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+2);",
        then: [{ n: "They think for a long time before answering. \"Pick the one you'd still be glad about if nothing else worked out. Don't pick it for me. I'll figure out my part.\"" }] },
      { t: "Ask Noah what he'd do in your place.", if: "!S.flags.c9_t_noahadvice", set: { c9_t_noahadvice: true }, inc: 'c9_talks', add: { 'noah.friendship': 1 },
        then: [{ c: 'noah', t: "I'd pick the one where I like the people. Every job is mostly the people. Also, I picked chilli oil, so maybe don't take career advice from me." }] },
      { t: "Enough talking. Decide.", if: "(S.flags.c9_talks||0) >= 1", go: 'c9_eve' }
    ], q: "Who do you talk to? (up to two)" },
    { place: 'room' },
    { go: 'c9_talks' }
  ],

  c9_lean: [
    { place: 'room' },
    { n: "Friday night. Every option is written on a single page on your desk. Some have numbers next to them. Some have names. One has a doodle of a chilli." },
    { if: "S.flags.c9_wishlist", then: [{ th: "And next to it, the list I wrote on that lazy Saturday. Shorter than I expected. More people than job titles." }] },
    { choice: [
      { t: "Accept the return offer.", if: "S.flags.c9_o_ret", set: { c9_pick: 'return' }, tag: "Return offer", go: 'c9_neg' },
      { t: "Accept the new offer from Daniel or Hana.", if: "S.flags.c9_o_alt", set: { c9_pick: 'other' }, tag: "Competing offer", go: 'c9_neg' },
      { t: "Co-found Hawkr with Alex, Bee and Dev.", if: "S.flags.c9_o_hawkr", set: { c9_pick: 'startup', c9_startup: 'hawkr' }, tag: "Start-up", go: 'c9_sign' },
      { t: "Build the chilli company with Noah and Rosie.", if: "S.flags.c9_o_noah", set: { c9_pick: 'startup', c9_startup: 'noah' }, tag: "Start-up", go: 'c9_sign' },
      { t: "Start your own venture through Tidewater's pre-seed programme.", if: "S.flags.c9_o_own", set: { c9_pick: 'startup', c9_startup: 'own' }, tag: "Your venture", go: 'c9_sign' },
      { t: "Stay on with Menon: research associate, and a PhD application.", if: "S.flags.c9_o_study", set: { c9_pick: 'study' }, tag: "Research", go: 'c9_sign' },
      { t: "Say no to everything for now and search properly for the right role.", set: { c9_pick: 'search' }, tag: "Keep searching", go: 'c9_sign' }
    ], q: "Your decision" }
  ],

  c9_neg: [
    { place: 'cafe' },
    { run: "var F=S.flags; F.c9_base = F.c9_pick==='return' ? F.c9_ret_sal : F.c9_alt_sal; F.c9_raise=0; F.c9_negotiated=false;" },
    { n: "The café downstairs. A flat white, the offer letter, and a blank email. A year ago you did this for a summer. Now it's for a career." },
    { c: 'noah', e: 'smirk', t: "(on the phone) Same rules as last year. They expect it. Be kind. Never lie about another offer. This city is still a village with a skyline." },
    { choice: [
      { t: "Mention your real second offer, politely, and ask if there's flexibility.", req: { flag: 'c9_lev', why: 'Needs: a second real offer' }, tag: "Leverage",
        then: [{ check: { stat: 'career', dc: 45, label: 'Career',
          pass: [{ n: "A reply within the hour: 'We'd very much like you to join. We can increase the base by S$8,000.'" }, { run: "S.flags.c9_raise=8000; S.flags.c9_negotiated=true;" }, { add: { confidence: 3 } }],
          fail: [{ n: "'Thank you for letting us know. Our graduate packages are standardised, but we hope you'll join us.' Polite, firm, no harm done." }] } }] },
      { t: "Use the class salary benchmark to ask for the market rate.", if: "S.flags.c9_bench", tag: "Data",
        then: [{ check: { stat: ['career', 'grades'], dc: 42, label: 'Career + Academics',
          pass: [{ n: "You attach nothing confidential, just the range. 'Fair point. We can move the base up by S$5,000.' Data beats drama." }, { run: "S.flags.c9_raise=5000; S.flags.c9_negotiated=true;" }, { add: { confidence: 2 } }],
          fail: [{ n: "'We benchmark carefully and believe our offer is competitive.' Fair enough. You asked well." }] } }] },
      { t: "Ask for a signing bonus and a later start date instead of more base.",
        then: [{ check: { stat: 'confidence', dc: 52, label: 'Confidence',
          pass: [{ n: "'We can offer a S$5,000 signing bonus, paid with your first salary, and a September start.' Two months to breathe after graduation." }, { set: { c9_bonus: 5000, c9_late_start: true, c9_negotiated: true } }, { add: { confidence: 2 } }],
          fail: [{ n: "'The start date is fixed for the graduate class. We appreciate you asking.' Asking cost you nothing." }] } }] },
      { t: "Hint at an offer you don't really have.", tag: "Risky",
        then: [{ check: { stat: 'confidence', dc: 66, label: 'Confidence',
          pass: [{ n: "It works. 'We can add S$5,000.' You feel clever for a day, and then you remember who recruiters have lunch with." }, { run: "S.flags.c9_raise=5000; S.flags.c9_negotiated=true; S.flags.c9_bluff=true;" }],
          fail: [{ n: "'Which firm? Happy to compare notes; we know most of the recruiters in town.' Your stomach drops. The offer stays, but every email after that is a degree cooler." }, { set: { c9_bluff_caught: true } }, { add: { confidence: -3, career: -2 } }] } }] },
      { t: "Accept the package as offered. It's fair, and you're grateful.", add: { energy: 2 },
        then: [{ n: "You sign. Sometimes the right number is the one already on the page." }] }
    ], q: "Negotiate?" },
    { go: 'c9_sign' }
  ],

  c9_sign: [
    { run: "var F=S.flags; F.c9_offer=F.c9_pick||'search'; F.c9_salary = (F.c9_offer==='return' || F.c9_offer==='other') ? ((F.c9_base||0) + (F.c9_raise||0)) : 0; if(F.c9_negotiated!==true) F.c9_negotiated=false; F.c9_employer = F.c9_offer==='return' ? F.c9_job : (F.c9_offer==='other' ? F.c9_alt : null);" },
    { if: "S.flags.c9_offer==='return' || S.flags.c9_offer==='other'", then: [
      { n: "You sign with a pen you borrowed from the café and forget to give back. It's the most expensive pen you'll ever steal, in a sense." },
      { if: "S.flags.c9_employer==='pp'", then: [
        { th: "I've signed with Pinnacle Pay. The review hasn't been commissioned, not yet anyway. I'll keep my eyes open, and keep my notes." }
      ] },
      { if: "S.flags.c9_employer==='hl' && (S.flags.c9_mystery==='reported' || S.flags.c9_mystery==='handed_over')", then: [
        { th: "Harbourline offered me a job after I used its whistleblowing channel. That's how it's supposed to work. It's good to see it actually working." }
      ] },
      { memory: { id: 'c9_signed', t: "A borrowed pen", d: "You signed a full-time offer, for the career you chose." } }
    ] },
    { if: "S.flags.c9_offer==='startup'", then: [
      { if: "S.flags.c9_startup==='hawkr'", then: [
        { place: 'cowork' },
        { c: 'alex', e: 'laugh', t: "You absolute lunatic. Again. Welcome to being broke together. Again." },
        { if: "S.flags.c9_good", then: [{ c: 'bee', t: "Adaeze says Tidewater will lead our pre-seed round if you're full-time from graduation. S$400,000. Not a fortune. A chance." }],
          else: [{ c: 'bee', t: "No investor yet. We've got the prize money, our savings and Dev's terrible optimism. We'll try again in January with better numbers." }] }
      ] },
      { if: "S.flags.c9_startup==='noah'", then: [
        { place: 'kitchen' },
        { c: 'rosie', t: "Okay! Three partners. One recipe. Zero fighting. ...Okay, a little fighting. Healthy fighting." },
        { c: 'noah', e: 'surprised', t: "You said yes. You actually said yes. I need to sit on a sack of chillies for a moment." }
      ] },
      { if: "S.flags.c9_startup==='own'", then: [
        { place: 'cowork' },
        { if: "!S.flags.c9_venture", then: [
          { c: 'adaeze', t: "Before I take you seriously: what problem are you solving?" },
          { choice: [
            { t: "Hawker stalls losing money on delivery commissions they can't see.", set: { c9_venture: 'hawker' } },
            { t: "Screening companies for revenue quality and related-party risk.", set: { c9_venture: 'screen' } },
            { t: "Pricing analytics for small food brands selling into supermarkets.", set: { c9_venture: 'pricing' } }
          ], q: "The problem" }
        ] },
        { c: 'adaeze', t: "Tidewater's programme: S$50,000 for 7%, a desk, and me being rude about your metrics every Monday. Starts after graduation. Year two of your MBA is for talking to a hundred customers." },
        { set: { c9_tidewater: true } }
      ] },
      { memory: { id: 'c9_founder', t: "Salary: lol", d: "You chose to build something of your own, with people you trust." } }
    ] },
    { if: "S.flags.c9_offer==='study'", then: [
      { place: 'menon_office' },
      { c: 'menon', t: "Good. Your second year will be harder now: classes, research and applications. I will be unreasonable about your methods. You will thank me in about six years." },
      { memory: { id: 'c9_research', t: "The questions are your own", d: "You chose research with Menon, and a PhD application." } }
    ] },
    { if: "S.flags.c9_offer==='search'", then: [
      { place: 'hall' },
      { c: 'wendy', t: "Right. A real plan. Twenty target organisations, not two hundred. Three coffee chats a week. One skill to strengthen this term. And a deadline to review it all in January." },
      { choice: [
        { t: "Build the target list around what you loved this summer.", add: { career: 2 }, set: { c9_search_plan: 'focused' } },
        { t: "Cast a wider net: different sectors and different countries.", add: { career: 1, confidence: 1 }, set: { c9_search_plan: 'wide' } },
        { t: "Ask Wendy to connect you with alumni who started late and did well.", add: { confidence: 2 }, set: { c9_search_plan: 'alumni' } }
      ], q: "Your search" },
      { if: "S.flags.c9_n_offers>0", then: [{ th: "I said no to real things. That's terrifying. It's also mine." }] },
      { memory: { id: 'c9_search', t: "Twenty, not two hundred", d: "No offer signed yet, and a plan you actually believe in." } }
    ] },
    { if: "S.flags.c9_partner && S.flags.c9_together!=='apart'", then: [
      { sms: 'me', t: "Decided. Tell you everything tonight." },
      { if: "S.flags.c9_partner==='maya'", then: [{ sms: 'maya', t: "PROUD OF YOU. Dinner. I'm buying. Wear something that says 'adult with a plan'." }] },
      { if: "S.flags.c9_partner==='alex'", then: [{ sms: 'alex', t: "Proud of you. Genuinely. No bit. Okay, small bit: I'm bringing a cake shaped like a contract." }] },
      { if: "S.flags.c9_partner==='sophia'", then: [{ sms: 'sophia', t: "Proud of you. I've added it to my notebook. That's a compliment. That's the highest compliment." }] }
    ] },
    { if: "S.flags.c9_family==='blessing'", then: [{ sms: 'mum', t: "Papa read your message out loud. Again. Not at the temple this time. At the vegetable shop. The vegetable man says congratulations." }] },
    { if: "S.flags.c9_family==='home_pull'", then: [{ sms: 'mum', t: "Very proud. And the room is still clean. Just saying." }] },
    { if: "S.flags.c9_family==='tension'", then: [{ sms: 'mum', t: "Your father says to say congratulations. Also from me. We can talk properly later." }] },
    { go: 'c9_lastday' }
  ],

  c9_lastday: [
    { fade: "Friday, 29 August|The last day of summer" },
    { if: "['sp','ib','ai','tech','pp'].indexOf(S.flags.c9_job)>=0", then: [{ place: 'office' }, { n: "Your desk is empty except for a visitor badge and a mug someone has written your name on in marker. People drift by to say goodbye. A few mean it extra." }] },
    { if: "S.flags.c9_job==='hl'", then: [{ place: 'boardroom' }, { n: "The fortieth floor is quieter on a Friday. Arjun shakes your hand and tells you the committee kept your conditions word for word." }, { if: "S.flags.c9_channel==='harbourline' || S.flags.c9_channel==='both'", then: [{ n: "Elaine from compliance nods at you in the lift. It feels like a medal." }] }] },
    { if: "S.flags.c9_job==='research'", then: [{ place: 'menon_office' }, { n: "Menon hands you a box of index cards. 'For your next question.' Then he goes back to marking, which is how he says goodbye." }] },
    { if: "S.flags.c9_job==='noah'", then: [{ place: 'kitchen' }, { n: "Rosie's Kitchen smells of shallots and victory. Rosie has written 'Thank you, partner' on a jar label. In marker. Slightly misspelled." }] },
    { if: "S.flags.c9_job==='hawkr'", then: [{ place: 'cowork' }, { n: "Bee has made a cake. Dev has made a speech. It's mostly about printers. Alex cries a little and blames the air-conditioning." }] },
    { if: "S.flags.c9_job==='none'", then: [{ place: 'stall' }, { n: "Your one-page plan is still taped beside the till, a little greasy now. Mrs. Tan gives you a tiffin carrier of curry chicken and refuses to discuss it." }] },
    { if: "S.flags.c9_job==='ib'", then: [{ c: 'victor', t: "Whatever you chose, be accurate. People forgive a lot. They don't forgive wrong numbers." }] },
    { if: "S.flags.c9_job==='sp'", then: [{ c: 'daniel', t: "Here. Your last terrible coffee. Tradition. Whatever you decided, you'd be good at it." }] },
    { if: "S.flags.c9_job==='ai'", then: [{ c: 'ines', e: 'laugh', t: "You never told me why Footnote Eleven. I'll ask again in ten years when we're both famous or both broke." }] },
    { if: "S.flags.c9_job==='tech'", then: [{ c: 'hana', e: 'smile', t: "Your stop rule is still in the launch doc. Somebody will thank you for it in a meeting you'll never attend." }] },
    { if: "S.flags.c9_job==='pp' && S.flags.c9_review", then: [{ n: "Marcus is in board meetings all week. The office is quieter than usual, and the MOVE FAST wall has a new, smaller sign beside it about the independent review." }] },
    { if: "S.flags.c9_job==='pp' && !S.flags.c9_review", then: [{ n: "Marcus waves from his glass office without looking up from his phone. The cold-brew tap is still running. The MOVE FAST wall is still shouting." }] },
    { run: "var F=S.flags; if(!F.c9_paid){ var net=Math.max(0,(F.c9_pay||0)-1150); F.c9_paid=true; F.c9_net=net; if(net>0){ if(window.NB && window.NB.effects) window.NB.effects({money: net}); else S.stats.money += net; } }" },
    { if: "S.flags.c9_net>0", then: [
      { n: "At 4:12 p.m. your banking app pings. The final August payslip, minus this month's S$1,150 rent. The last paycheque of the summer." },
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
      { t: "Take a photo with everyone before they leave.", add: { confidence: 1 }, memory: { id: 'c9_team_photo', t: "The summer team", d: "Everyone in one frame, slightly sweaty, genuinely happy." } },
      { t: "Slip out quietly. You've said what mattered.", add: { energy: 3 } }
    ], q: "Goodbyes" },
    { go: 'c9_dinner' }
  ],

  c9_end: [
    { if: "S.flags.c9_noah==='go'", then: [
      { fade: "Saturday, 30 August|Changi Airport · 6:20 a.m." },
      { place: 'airport' },
      { n: "Departures. Noah has two suitcases, a box of chilli jars wrapped in T-shirts and the face of someone trying very hard to be casual." },
      { c: 'noah', e: 'sad', t: "Okay. This is me being normal about it. I'm being so normal. Look how normal." },
      { choice: [
        { t: "Hug him for a long time. Say nothing clever.", add: { 'noah.friendship': 4, 'noah.trust': 2 } },
        { t: "Give him the burnt toast from Monday, wrapped in foil, as a trophy.", add: { 'noah.friendship': 3, confidence: 1 },
          then: [{ c: 'noah', e: 'laugh', t: "You KEPT it? You absolute psychopath. I love it. It's going on my wall in Penang." }] },
        { t: "Promise to visit Penang before Christmas.", add: { 'noah.trust': 4 }, set: { c9_penang_promise: true },
          then: [{ c: 'noah', e: 'smile', t: "I'm holding you to it. I'll make you work the stall. Unpaid." }] }
      ], q: "Departures" },
      { n: "He walks through the gate, turns around twice, and on the third time just raises a jar of chilli oil above his head like a trophy. Then he's gone." }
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
    { n: "Later, alone, you open your notes app and write one line about the summer. You delete it. You write it again. It's true both times." },
    { if: "S.flags.c9_offer==='return' || S.flags.c9_offer==='other'", then: [{ th: "A job waiting at the end of next year. I chose it. Not because it was expected. Because I wanted it." }] },
    { if: "S.flags.c9_offer==='startup'", then: [{ th: "No salary, real partners and a very real chance of failing. My mother will need to sit down. So will I." }] },
    { if: "S.flags.c9_offer==='study'", then: [{ th: "More questions instead of answers. Somehow that feels like the bravest option of all." }] },
    { if: "S.flags.c9_offer==='search'", then: [{ th: "No offer signed. A plan, though. And for the first time, the waiting doesn't feel like failing." }] },
    { memory: { id: 'c9_end_offer', t: "The Offer", d: "A summer ends. You chose what came next, and how to live with it." } },
    { set: { c9_complete: true } },
    { n: "Outside, the city hums, as it always does. Next year is already on its way: one more year of classes, and then a graduation gown you haven't ordered yet." },
    { end: true }
  ]
});
