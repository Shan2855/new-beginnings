/* Chapter 9 (stakes upgrade) — The Offer: career at risk. August, the last four weeks of the internship.
   Parts: ch9_u.js (setup, the hook, the Final Round case, the Wednesday collision, the presentation, Friday's exploding offer)
          · ch9_u_truth.js (the Pinnacle Pay folder, resolved through verifiable evidence and proper channels)
          · ch9_u_party.js (the farewell / end-of-summer party: games, flirting, a new opportunity)
          · ch9_u_offer.js (results, rejection and recovery, renege dilemma, family, relationship plans, negotiation,
            the package, leaving cleanly, the last payslip, Noah, the commitment carried into graduation).
   Legacy c9_* scenes stay addressable and untouched; saves already inside them continue there.
   Reads (all optional, with defaults): c6_job, c6_pay, internship, intern_pay, c6_prep, c6_evidence, c6_marcus, c7_review,
   c7_project, c7_promise, c7_spark, c8_noah, c8_truth, c8_rival, c5_family, c5_priya, c4_evidence, c4_menon, priya_burned,
   marcus_recording, hawkr_prize, chilli_prize, vc_contact, sprint_win, alex_team, relationship, date_with,
   u5_cup_result, u5_cup_reputation, u5_founder_intro, u5_rival_offer, u5_duet, u6_cup_referral, u6_audition, u6_terms,
   u7_crisis, u7_manager, u7_teammate, u7_spend, u7_spend_amt, u7_evening, u8_surprise, u8_support, u8_repair, u8_question.
   Sets the legacy outputs c9_offer, c9_salary, c9_negotiated, c9_mystery, c9_family, c9_together, c9_paid, c9_complete
   (+ legacy helpers c9_job, c9_pay, c9_partner, c9_noah, c9_good, c9_employer, c9_startup, c9_review, c9_venture,
   c9_sent_home, c9_flight_home, c9_search_plan, c9_thanks) and u9_case, u9_overcommit, u9_commitment, u9_complete. */
(function () {
  var P = window.PLACES || {}, C = window.CAST || {};
  if (!C.celeste) C.celeste = { name: 'Celeste Wong', color: '#4a3a6a', role: 'The other finalist',
    bio: 'Twenty-seven, ex-national-team fencer, immaculate blazer. Competes like breathing and laughs at herself for it.' };
  if (!P.u9_northlight) P.u9_northlight = { label: 'Northlight Advisory · Marina One, 27th floor', sheet: 'locations', cell: [1, 2], tint: 'day', blur: 1 };
  if (!P.u9_rooftop) P.u9_rooftop = { label: 'Block 14 · Rooftop garden, party night', sheet: 'locations', cell: [1, 0], tint: 'party', blur: 2 };
  window.NB.story.ch[9].start = 'u9_open';
})();

(function () {
  var J = function (map) { return Object.keys(map).map(function (k) { return { if: "S.flags.u9_job==='" + k + "'", then: map[k] }; }); };
  var WORK = function () { return J({ sp: [{ place: 'office' }], ib: [{ place: 'office' }], ai: [{ place: 'c7_lumen' }], tech: [{ place: 'c7_tessera' }],
    hl: [{ place: 'boardroom' }], pp: [{ place: 'c7_pinnacle' }], research: [{ place: 'c7_lab' }], noah: [{ place: 'kitchen' }],
    hawkr: [{ place: 'c7_hawkr' }], none: [{ place: 'stall' }] }); };

  STORY.scenes(9, {
    /* ---------- The hook: one slot, two finalists, a stranger's deadline ---------- */
    u9_open: [
      { if: "S.flags.u9_legacy_route===true", go: 'c9_open' }, /* compatibility: keeps the legacy graph addressable */
      { fade: "August|Four weeks left" },
      { place: 'room' },
      { run: "var F=S.flags, emp=['sp','ib','ai','tech','pp','hawkr'], all=['sp','ib','ai','tech','hl','pp','research','noah','hawkr','none']; var job=F.c6_job || ((F.internship && emp.indexOf(F.internship)>=0) ? F.internship : 'none'); if(all.indexOf(job)<0) job='none'; F.u9_job=job; F.c9_job=job; var pay=(typeof F.c6_pay==='number') ? F.c6_pay : (['sp','ib','ai','tech','pp'].indexOf(job)>=0 ? (F.intern_pay||0) : 0); F.c9_pay=Math.max(0,pay||0); F.u9_corp=['sp','ib','ai','tech','hl','pp'].indexOf(job)>=0; F.u9_partner=(['dating','slow'].indexOf(F.relationship)>=0 && ['maya','alex','sophia'].indexOf(F.date_with)>=0) ? F.date_with : null; F.c9_partner=F.u9_partner; F.c9_noah=(F.c8_noah==='go') ? 'go' : 'stay'; var st=0, rv={strong:2,solid:1,mixed:-1}[F.c7_review]; st += (rv==null) ? (S.stats.career>=45 ? 1 : 0) : rv; st += ({trust:2,neutral:0,doubt:-2})[F.u7_manager]||0; st += ({solved:1,repaired:1,escalated:0,missed:-1})[F.u7_crisis]||0; if(typeof F.u6_audition==='string' && /:offer$/.test(F.u6_audition)) st+=1; if(F.u6_terms==='renegotiated') st+=1; if(F.c6_prep==='strong') st+=1; if(F.c6_prep==='thin') st-=1; if(F.c7_project==='delivered'||F.c7_project==='shared') st+=1; if(F.c7_project==='late') st-=1; F.u9_stand=st; F.u9_rep=!!(F.u5_founder_intro || F.u6_cup_referral || F.u5_cup_reputation==='gracious' || F.u5_rival_offer==='joined' || F.u5_rival_offer==='countered' || F.u5_cup_result==='winner' || F.c7_review==='strong' || S.stats.career>=55); F.u9_cs=0; F.u9_overcommit=false; F.u9_nl='invited'; F.u9_dry=false; F.u9_split=false; F.u9_doubt=(F.u7_manager==='doubt'); F.u9_helper_ok=(F.u7_teammate==='ally' || F.u7_teammate==='repaired'); F.u9_helper_hurt=(F.u7_teammate==='hurt');" },
      { n: "Monday, 7:41 a.m. Noah is burning kaya toast with the concentration of a man defusing a bomb." },
      { c: 'noah', e: 'smile', t: "Morning. I've made breakfast and a decision about my life. Only one of them is burnt." },
      { if: "S.flags.c9_noah==='go'", then: [
        { c: 'noah', t: "Penang. Thirtieth of August. I booked it last night before my courage sobered up. You're invited to the farewell. Attendance is emotionally mandatory." }
      ], else: [
        { c: 'noah', t: "I'm staying. Signed the Singapore job, kept the chilli on weekends. You're stuck with me for one more year. My condolences." }
      ] },
      { n: "Your phone buzzes twice against the table. The first message changes the shape of your month." },
      ...J({
        sp: [{ sms: 'daniel', t: "Daniel Ho: Heads-up before the email. One full-time associate slot this year for the summer class. Two finalists: you and Celeste Wong. Live client case, 72 hours, present to Meera on Thursday at 4. Sorry. Also good luck. Mostly good luck." }],
        ib: [{ sms: 'victor', t: "Victor Lim: One associate seat for the summer class. Two finalists. You and Celeste Wong. Live deal problem, Thursday 4 p.m., my office. Be accurate." }],
        ai: [{ sms: 'ines', t: "Inès: Okay so. Board says ONE full-time hire from the interns, not two. You and Celeste are the final two. Thursday 4pm, a real customer problem, I judge, Footnote Eleven judges. I hate this. Win it." }],
        tech: [{ sms: 'hana', t: "Hana Park: Headcount came back smaller than promised. One APM return slot. Finalists: you and Celeste Wong. Thursday 4 p.m., leadership review of the Split decision. I'm rooting for good thinking, whoever brings it." }],
        hl: [{ sms: 'arjun', t: "Arjun Rao: One associate role for the intern class this year. You and Celeste Wong are the finalists. Your Sunda Learning memo goes to the investment committee on Thursday at 4. That is the interview." }],
        pp: [{ sms: 'recruiter', t: "Pinnacle Pay Talent: Congratulations! You are one of two finalists for our single Graduate Associate role. Final presentation: Thailand market entry, Thursday 4 p.m., to Marcus Wee and the board. Other finalist: Celeste Wong." }],
        research: [{ sms: 'menon', t: "Menon: The department has funding for one research associate next year, not two. You and Ms. Celeste Wong. Bring me your teaching case on Thursday at 4. I will be unfair to both of you equally." }],
        noah: [{ sms: 'rosie', t: "Rosie: GreenLeaf buyer coming Thursday 4pm!! She choose between us and Lim Brothers Sambal for the shelf. Their person is some Celeste. Very smart they say. I say: their sambal no soul." }],
        hawkr: [{ sms: 'bee', t: "Bee: Tidewater has room for ONE more company in the pre-seed cohort. Final two: us and Tapau. Tapau's founder is Celeste Wong. Pitch Thursday 4pm. You own the numbers. Breathe into a bag if needed." }],
        none: [{ sms: 'wendy', t: "Wendy: BIG NEWS. Kampung Health will hire ONE graduate from this summer's practicum teams. Shortlist: you and Celeste Wong. Thursday 4pm, present your stall plan to their strategy head. I'm so excited I laminated nothing yet." }]
      }),
      { if: "S.flags.u9_rep", then: [
        { sms: 'recruiter', t: "Northlight Advisory: We've heard good things. Your name came up from more than one person this summer. Final-round conversation this Wednesday, 3:00 p.m., Marina One? We move quickly. Offers within 48 hours." },
        { if: "S.flags.u5_rival_offer==='joined' || S.flags.u5_rival_offer==='countered'", then: [{ th: "Northlight. The judge who tried to poach me in October works there now. People in this city remember everything." }] },
        { if: "S.flags.u5_founder_intro && S.flags.u5_rival_offer!=='joined' && S.flags.u5_rival_offer!=='countered'", then: [{ th: "The founder I met after the Cup must have said something. A warm introduction, nine months later, still warm." }] },
        { if: "S.flags.u6_cup_referral && !S.flags.u5_founder_intro && S.flags.u5_rival_offer!=='joined' && S.flags.u5_rival_offer!=='countered'", then: [{ th: "Grace said she'd mention me when it was suitable. Apparently this is suitable." }] }
      ], else: [
        { sms: 'recruiter', t: "Northlight Advisory: Saw your summer project on the school site. We have one Growth Associate opening. Thirty-minute first conversation this Wednesday, 3:00 p.m.? We hire fast." }
      ] },
      { th: "One slot. Two finalists. Seventy-two hours. And a company I've never heard of wants me on Wednesday at three, which is exactly when everything else will happen. Of course it is." },
      { choice: [
        { t: "Call your manager right now: exactly how will the slot be decided?", set: { u9_rules: true }, add: { career: 1 },
          then: [{ n: "Three things, apparently: the thinking, how you handle the room, and, word for word, 'whether we'd want you next to us on a bad Tuesday'. You write all three on the back of your hand like a teenager before an exam." }] },
        { t: "Message Celeste first: \"May the best finalist win. Loser buys lunch.\"", set: { u9_celeste_tone: 'warm' }, add: { confidence: 1 },
          then: [{ sms: 'celeste', t: "Deal. I hope you like expensive lunch, because I'm going to win. (Kidding. Mostly. Hi! Excited to finally meet properly!!)" }] },
        { t: "Reply to Northlight before anything else. Options are oxygen.", set: { u9_nl_early: true }, add: { career: 1 },
          then: [{ sms: 'recruiter', t: "Northlight Advisory: Wonderful. Wednesday 3 p.m. it is. Please bring nothing but yourself and your thinking. (And ID for the lobby. The lobby is very serious.)" }] },
        { t: "Eat the burnt toast in silence and open a blank spreadsheet.", inc: 'u9_cs', add: { grades: 1 },
          then: [{ c: 'noah', e: 'laugh', t: "You've gone into the zone. I've seen this before. I'll leave food at the door of the zone." }] }
      ], q: "Monday, 7:46 a.m." },
      { go: 'u9_rival' }
    ],

    /* ---------- Meet Celeste ---------- */
    u9_rival: [
      ...WORK(),
      { fade: "Monday|9:30 a.m." },
      { n: "The brief lands at 9:30 sharp. Two copies: one with your name, one with hers." },
      ...J({
        sp: [{ c: 'daniel', t: "Lotus Health. A hundred and forty pharmacies, flat revenue for three years. The CEO has promised his board Vietnam. Forty million dollars. Our job is to tell him if he's right." }],
        ib: [{ c: 'victor', t: "Meridian Logistics wants to buy PortLink. The synergy number is sixty million. If that number is wrong, the price is wrong. Find out which." }],
        ai: [{ c: 'ines', t: "Enterprise pricing for Lumen Assist. Our biggest customers want a flat fee. Everybody is guessing. Do not guess. Footnote Eleven is watching." }],
        tech: [{ c: 'hana', t: "Split, the receipt-splitting feature from your hawker idea, has run four weeks in Jakarta. Leadership wants a recommendation: launch, wait or kill. They love the dashboard. Dashboards lie by omission." }],
        hl: [{ c: 'arjun', t: "Sunda Learning, an education company in Indonesia. The partners like the deal. That is not the same thing as the deal being good. Your memo decides how the committee meets it." }],
        pp: [{ c: 'marcus', t: "Thailand. I want a market-entry story that makes the board hungry. Big pipeline, big vision. You've seen how we grow. Show them that." }, { th: "Every sentence he says sounds like the last line of a pitch. Even 'the toilets are on the left'." }],
        research: [{ c: 'menon', t: "Digital payments at hawker stalls. Sixty stalls surveyed. A teaching case students will argue about, not a brochure. Ms. Wong has the same data. Surprise me." }],
        noah: [{ c: 'rosie', t: "GreenLeaf want forty shops! Forty! Noah is dancing. I am suspicious. You find out if this is good or a trap. Before Thursday." }, { c: 'noah', e: 'laugh', t: "I'm not dancing. I'm stretching. Enthusiastically." }],
        hawkr: [{ c: 'bee', t: "Adaeze's partners want unit economics they can believe. Tapau has prettier slides. We have Dev's spreadsheet and your brain. Seventy-two hours." }, { c: 'alex', e: 'smirk', t: "No pressure. Except all of it. Again." }],
        none: [{ c: 'mrstan', t: "Kampung Health people want to see if your plan really works for small stalls like ours. So. Make it work. Also eat first, you look thin." }]
      }),
      { n: "Then she arrives: Celeste Wong. Blazer like a blade, sneakers like a truce, a tote bag that says I RUN ON SPREADSHEETS AND SPITE. She shakes your hand like a fencer saluting before a bout." },
      { c: 'celeste', e: 'smile', t: "Finally. I've been hearing your name all summer and I'd like it to stop. Respectfully." },
      { if: "S.flags.u9_celeste_tone==='warm'", then: [{ c: 'celeste', e: 'laugh', t: "Also, loser buys lunch. I've already chosen the restaurant. It has a sommelier for water." }] },
      { if: "S.flags.u5_cup_result==='winner'", then: [{ c: 'celeste', t: "You won the Case Cup last October. I watched from the back row and took notes. Three pages. One was just the word 'annoying'." }] },
      { c: 'celeste', t: "Proposal. The public data is a swamp: filings, market sizes, three years of reports. Nobody wins by cleaning it twice. We split the cleaning, share the clean set, and compete on the thinking. Fair?" },
      { choice: [
        { t: "Shake on it, and write the ground rules down: shared data only, thinking stays separate.", set: { u9_celeste: 'ally' }, add: { energy: 3, confidence: 1 },
          then: [{ c: 'celeste', e: 'smile', t: "A written agreement. Oh, I like you. I'm going to enjoy beating you so much more now." }] },
        { t: "Decline politely. You'd rather own every number yourself.", set: { u9_celeste: 'solo' }, inc: 'u9_cs', add: { energy: -5 },
          then: [{ c: 'celeste', t: "Respect. Double the work, zero trust issues. That's very fencing of you." }] },
        { t: "Agree, but keep your best source to yourself. It's a competition.", set: { u9_celeste: 'rival' }, inc: 'u9_cs', add: { energy: 2 },
          then: [{ th: "Technically within the rules. Technically. My mother would have a word for this, and it wouldn't be 'technically'." }] }
      ], q: "Celeste's offer" },
      { go: 'u9_grind' }
    ],

    /* ---------- Monday into Tuesday: the grind, and who helps ---------- */
    u9_grind: [
      { n: "By lunch you have a question tree, three tabs of data and the specific headache that comes from reading a PDF that was clearly scanned upside down and then rotated by someone who hated you." },
      ...J({
        sp: [{ n: "Thirty of Lotus Health's stores are in malls that customers quietly stopped visiting. The data room doesn't say so. A pharmacist in Johor does, in twenty minutes, on the phone." }],
        ib: [{ n: "PortLink's own five-year plan already assumes the warehouse savings. Meridian's synergy model assumes them again. Somewhere, a number is being counted twice and enjoying it." }],
        ai: [{ n: "Usage is wildly uneven. Ninety customers barely touch Lumen Assist. Three use it like oxygen. A flat fee would make the three very, very happy." }],
        tech: [{ n: "Week one: a glorious spike. Week two: down. Weeks three and four: flat. The dashboard's headline averages all four and calls it a trend." }],
        hl: [{ n: "Sunda Learning's growth is real in two cities and imaginary in five. The imaginary ones have the prettiest charts." }],
        pp: [{ n: "The Thai pipeline is huge. Suspiciously huge. Eleven 'committed merchants', and the biggest is named something very like Orchid Merchant Services." }],
        research: [{ n: "Sixty stalls, sixty surveys, and a pattern too neat to trust: every stall that refused digital payments was run by someone over sixty-five." }],
        noah: [{ n: "GreenLeaf's contract is thirty-one pages. Page twenty-two says GreenLeaf pays in ninety days. Page twenty-six says unsold jars come back at your cost." }],
        hawkr: [{ n: "Hawkr's retention chart looks like a rocket. You squint at it. Rockets go up because something is pushing them." }],
        none: [{ n: "The Tans' best-selling dish is curry chicken. Delivery orders of curry chicken have doubled. Profit hasn't moved. Mrs. Tan says this is 'just how it is'. It shouldn't be." }]
      }),
      { if: "S.flags.u9_helper_ok", then: [
        { n: "At six, someone pulls up a chair without asking. The teammate you stood beside in June, when the crisis hit." },
        ...J({ sp: [{ c: 'arif', t: "You covered for me in June. I remember. I've got two free evenings and an unhealthy love of pivot tables." }],
          ib: [{ c: 'arif', t: "You covered for me in June. I remember. Two free evenings, one functioning brain, zero social life. Use me." }],
          ai: [{ c: 'arif', t: "June, the outage. You had my back. My back would now like to have yours. I can pull the usage logs." }],
          tech: [{ c: 'arif', t: "You stood up for me in June. I've got the Jakarta event logs and two free evenings." }],
          hl: [{ c: 'arif', t: "June. You didn't let me take the fall. I can check the related-party notes. I like footnotes. Don't tell anyone." }],
          pp: [{ c: 'arif', t: "June. You didn't let me take the fall. I can pull public filings for every Thai 'merchant'. Quietly." }],
          research: [{ c: 'mei', t: "June. You helped me with the coding mess. I've read four thousand annual reports. I can read sixty surveys in my sleep. I often do." }],
          noah: [{ c: 'rosie', t: "June you help me when the stove explode. Now I help you. I read contract. I read everything. I read my electricity bill for fun." }],
          hawkr: [{ c: 'dev', t: "June. The 2 a.m. outage. You stayed. I can rebuild the cohort data properly. Engineer voice: this will take four hours. Real voice: eleven." }],
          none: [{ c: 'thao', t: "You helped me in June. I was an auditor for six years. Give me the receipts. All of them. I enjoy this. Please don't tell anyone that I enjoy this." }] })
      ] },
      { if: "S.flags.u9_helper_hurt", then: [
        { n: "At six, you notice the teammate from June, the one who took the hit when the crisis landed, sitting with Celeste. Laughing at something. Helping." },
        { th: "In June I let them carry it. I told myself it was the job. They clearly remember it as something else." }
      ] },
      { choice: [
        { t: "Accept the help, and split the work properly so they get credit.", if: "S.flags.u9_helper_ok", inc: 'u9_cs', set: { u9_helped: 'ally' }, add: { energy: 3 },
          then: [{ n: "Two minds, one table, a box of curry puffs from the guard who still saves you one. The analysis gets faster and, more importantly, less wrong." }] },
        { t: "Walk over and apologise for June. Properly, no 'but'.", if: "S.flags.u9_helper_hurt", set: { u9_helped: 'repair', u9_team_repair: true }, add: { confidence: 1, energy: -2 },
          then: [{ n: "They listen without interrupting. \"Thanks. I'm still helping her this week; I promised. But thanks.\" It doesn't win you anything on Thursday. It feels like it wins something else." }] },
        { t: "Ask Noah to be your test audience tonight instead.", set: { u9_helped: 'noah' }, add: { 'noah.friendship': 2, energy: -2 },
          then: [{ c: 'noah', e: 'smirk', t: "I will be the most difficult audience you've ever had. I'll ask what EBITDA is. Repeatedly. With feeling." }, { inc: 'u9_cs' }] },
        { t: "Work alone until midnight. Your problem, your hours.", set: { u9_helped: 'solo' }, add: { energy: -6, grades: 1 },
          then: [{ n: "The office empties around you. The cleaner turns the lights off twice, mistaking you for furniture. You get a lot done, and some of it is right." }] }
      ], q: "Monday night" },
      { go: 'u9_stake' }
    ],

    /* ---------- Tuesday morning: fifteen minutes with the person who matters ---------- */
    u9_stake: [
      { fade: "Tuesday|10:00 a.m." },
      { n: "Tuesday morning you get fifteen minutes with the person whose problem this actually is: a client, a founder, a buyer, a stall owner. Celeste had her fifteen minutes at nine. She came out smiling, which tells you nothing." },
      { if: "S.flags.u9_corp", then: [{ n: "The client's head of strategy has a pen she clicks when she's bored. She starts clicking at minute two." }] },
      { if: "!S.flags.u9_corp", then: [{ n: "They give you a chair, a cup of something too sweet and a look that says 'impress me quickly, I have a lunch rush'." }] },
      { choice: [
        { t: "Ask what would make them say no, even if the numbers were perfect.", inc: 'u9_cs', add: { career: 1 },
          then: [{ n: "The pen stops clicking. They tell you about a board member, a bad memory, an old failure nobody puts in data rooms. It explains half of what you've been confused about." }] },
        { t: "Walk them through your early answer and watch their face.", add: { confidence: 1 },
          then: [{ n: "Their face does a lot. Most of it is polite. One flicker, at the cash slide, is not. You make a note: something there scares them." }] },
        { t: "Ask what they've already tried that didn't work.", inc: 'u9_cs', add: { grades: 1 },
          then: [{ n: "Three things, it turns out, including one that is exactly your current recommendation. You're very glad you asked before Thursday rather than during." }] },
        { t: "Ask about them: how long they've been in the job, what keeps them up at night.", add: { career: 1, energy: 1 },
          then: [{ n: "They talk for nine of the fifteen minutes. You learn very little about the case and a lot about the person who will decide what happens to it. Unclear which matters more." }] }
      ], q: "Fifteen minutes" },
      { go: 'u9_twist' }
    ],

    /* ---------- Tuesday night: the discovery ---------- */
    u9_twist: [
      { fade: "Tuesday|11:52 p.m." },
      { n: "Tuesday, nearly midnight. You find it the way you always find the important things: by checking something boring one last time." },
      ...J({
        sp: [{ n: "The Vietnam forecast assumes every new store hits year-three sales in month one. Remove that, and the forty-million plan breaks even in year nine, not year four. The CEO's favourite slide is built on a fairy tale." }],
        ib: [{ n: "Strip out the double-counted warehouse savings and the synergy number falls from sixty million to thirty-eight. At the current price, Meridian overpays by more than your whole floor earns in a decade." }],
        ai: [{ n: "Under the flat fee, the three heaviest customers would cost Lumen more in computing than they pay. The pricing the board loves loses money on exactly the customers it's designed to keep." }],
        tech: [{ n: "The week-one spike came from a promo code. And the test excluded phones older than four years, which is a third of Jakarta. The headline is a promo wearing a lab coat." }],
        hl: [{ n: "Thirty-eight per cent of Sunda Learning's revenue comes from one distributor. The distributor's director is the CEO's brother-in-law. Legal, maybe. Disclosed, barely. Important, definitely." }],
        pp: [{ n: "Five of the eleven Thai 'committed merchants' share a registered address with Orchid Merchant Services. Your deck could make the board hungry. It could also feed them something nobody has checked." }],
        research: [{ n: "The survey was only offered in English. Every older owner who 'refused digital payments' may simply have refused the survey. Your neatest finding might be your sample talking." }],
        noah: [{ n: "Model it month by month: ninety-day payment terms plus returns at your cost means that in month three, Rosie's Kitchen runs out of cash while selling more chilli than ever. Success could bankrupt them." }],
        hawkr: [{ n: "The rocket-shaped retention is a free-delivery promo. Remove the promo weeks and retention is decent, honest and much less exciting. Tapau's slides will say 'rocket'. Yours could say 'decent'." }],
        none: [{ n: "After the delivery app's commission and packaging, every delivery order of curry chicken loses forty cents. The Tans' best seller is quietly eating their profit." }]
      }),
      { th: "This changes the answer. It also changes how much anyone will like the answer, two days before the only presentation that matters." },
      { choice: [
        { t: "Write a one-page note tonight and send it to your manager before they hear it anywhere else.", inc: ['u9_cs', 'u9_cs'], set: { u9_twist: 'flagged' }, add: { energy: -3, confidence: 1 },
          then: [{ n: "12:40 a.m. Sent. 12:52 a.m., a reply: 'Thank you. Come in early.' You stare at the ceiling until two, trying to decode the full stop." }] },
        { t: "Build both versions, with and without the assumption, and let the room see the gap on Thursday.", inc: 'u9_cs', set: { u9_twist: 'both' }, add: { energy: -4, grades: 1 },
          then: [{ n: "Two columns, side by side. One says what they want. One says what's true. You colour the second one slightly bolder, which is the most passive-aggressive thing you've done all year." }] },
        { t: "Put it in the appendix. The main deck is cleaner without it.", set: { u9_twist: 'buried' }, add: { energy: 3 },
          then: [{ th: "It's there. Technically. On slide forty-one, in nine-point font. If anyone asks, I mentioned it." }] },
        { t: "Call Celeste. The client deserves to hear this from both finalists.", if: "S.flags.u9_celeste==='ally'", inc: 'u9_cs', set: { u9_twist: 'shared', u9_celeste_friend: true }, add: { confidence: 2 },
          then: [
            { n: "She picks up on the first ring. Of course she's awake. You explain. Silence. Then:" },
            { c: 'celeste', e: 'surprised', t: "You could have kept that. It would've won you the slot. ...Why didn't you?" },
            { me: "Because if I'm right, it matters more than the slot. And if I'm wrong, I'd rather two of us checked.", e: 'neutral' },
            { c: 'celeste', t: "Okay. I'm checking it now. And for the record, that was either very noble or very stupid, and I'm going to spend all night deciding which." }
          ] }
      ], q: "What do you do with it?" },
      { go: 'u9_wed' }
    ],

    /* ---------- Wednesday 3 p.m.: the collision ---------- */
    u9_wed: [
      { fade: "Wednesday|The collision" },
      ...WORK(),
      { n: "Wednesday morning, a calendar invitation arrives: DRY RUN, 3:00 p.m., with your manager and two senior people. It's where they'll tell you what's wrong before Thursday tells everyone." },
      { th: "Three o'clock. The same three o'clock as Northlight." },
      { if: "S.flags.u9_twist==='flagged'", then: [{ n: "Your manager stops by your desk at 8:15. \"Your note. I didn't enjoy reading it. I'm glad I read it now and not Thursday.\" That full stop, decoded: relief." }] },
      { if: "S.flags.u9_doubt", then: [{ th: "And after June, my manager's not sure about me. Skipping their dry run would confirm every doubt in one move." }] },
      { choice: [
        { t: "Go to Northlight. Send your deck to the dry run with an apology.", set: { u9_nl: 'interviewed', u9_dry: false }, add: { career: 1 }, go: 'u9_nl_interview' },
        { t: "Ask Northlight to move the interview to Friday morning.", go: 'u9_nl_move' },
        { t: "Do both: take Northlight on your phone from a meeting room, then sprint to the dry run.", set: { u9_split: true }, add: { energy: -8 }, go: 'u9_nl_both' },
        { t: "Decline Northlight politely. One slot, full focus.", set: { u9_nl: 'declined', u9_dry: true }, inc: 'u9_cs', add: { energy: 2 },
          then: [{ me: "(email) Thank you so much for thinking of me. I'm committed to a final round this week and can't give your process the attention it deserves. I hope our paths cross again.", e: 'neutral' },
            { sms: 'recruiter', t: "Northlight Advisory: Appreciated. Clear answers are rare. We'll remember it." }, { go: 'u9_dryrun' }] }
      ], q: "Wednesday, 3:00 p.m." }
    ],

    u9_nl_move: [
      { check: { stat: ['confidence', 'career'], dc: 44, bonus: 0, label: 'Persuasion',
        pass: [
          { sms: 'recruiter', t: "Northlight Advisory: Friday 9 a.m. works. We appreciate candidates who tell us what they need." },
          { set: { u9_nl: 'interviewed', u9_dry: true, u9_nl_friday: true } },
          { th: "Both. Somehow. Asking was the whole trick." }
        ],
        fail: [
          { sms: 'recruiter', t: "Northlight Advisory: Unfortunately we're closing this round on Wednesday. We'll keep your details on file." },
          { set: { u9_nl: 'lost', u9_dry: true } },
          { th: "Gone, just like that. Asking cost me the option. Not asking might have cost me the slot. There was no free answer here." }
        ] } },
      { go: 'u9_dryrun' }
    ],

    u9_nl_both: [
      { place: 'u9_northlight' },
      { n: "2:58 p.m. A borrowed meeting room, a phone propped against a water jug, your deck open on the other screen 'just in case'. On the call, a Northlight partner with very good lighting asks about your biggest professional failure." },
      { check: { stat: ['energy', 'confidence'], dc: 66, label: 'Juggling',
        pass: [
          { n: "You answer well, hang up at 3:24, run down a corridor, and walk into the dry run only six minutes late, damp and luminous with adrenaline. You pull it off. Barely. Everyone notices the 'barely'." },
          { set: { u9_nl: 'interviewed', u9_dry: true } }, { add: { energy: -4 } }
        ],
        fail: [
          { n: "The Northlight call runs over. You glance at the clock mid-answer; the partner sees you glance. By the time you reach the dry run, it's 3:31 and they've already gone through your deck without you." },
          { n: "That evening: 'Thank you for your time, we've decided to move forward with other candidates.' And from your manager, one line: 'We missed you at three.'" },
          { set: { u9_nl: 'lost', u9_dry: false, u9_overcommit: true } },
          { th: "I tried to hold two things and dropped both. That's on me." }
        ] } },
      { go: 'u9_dryrun' }
    ],

    u9_nl_interview: [
      { place: 'u9_northlight' },
      { n: "Marina One. A lobby with an indoor forest and a security guard who scans your ID as if it personally offended him. The twenty-seventh floor smells of new carpet and ambition." },
      { n: "The partner is named Joanne, speaks very fast and asks a market-sizing question about bubble tea in Manila that you would have panicked at a year ago. Today, you ask about delivery radius first." },
      { choice: [
        { t: "Answer the case cleanly: structure, assumptions, a number, and what would change it.", add: { career: 1 }, set: { u9_nl_good: true } },
        { t: "Ask Joanne what Northlight's graduates actually do in year one.", add: { confidence: 1 }, set: { u9_nl_good: true, u9_nl_asked: true },
          then: [{ n: "\"Honestly? Long hours, real clients, and nobody holding your hand. We pay well because we don't wait for people.\" You file that sentence away carefully." }] },
        { t: "Tell her about the final round you're missing for this. Be honest.", add: { confidence: 1 }, set: { u9_nl_honest: true },
          then: [{ n: "She raises an eyebrow. \"You skipped a dry run for us. Bold. Possibly unwise. We'll see which.\"" }] }
      ], q: "Northlight" },
      { n: "Back at your desk at 4:15, an email from your manager: 'We went through your deck without you. Notes attached. Some of them would have been easier to hear in person.'" },
      { if: "S.flags.u9_doubt", then: [{ th: "Easier to hear in person. Translation: I just confirmed exactly what they were worried about." }, { add: { career: -1 } }] },
      { go: 'u9_dryrun' }
    ],

    u9_dryrun: [
      { if: "S.flags.u9_dry", then: [
        { n: "The dry run is brutal in the useful way. Someone senior flips to slide nine, points, and says: \"I don't believe this.\" Then they explain why, and they're right, and you fix it at your desk with forty minutes of quiet swearing." },
        { inc: 'u9_cs' }
      ] },
      { n: "Wednesday night. Your phone lights up with something that isn't work." },
      { if: "S.flags.u9_partner==='maya'", then: [{ sms: 'maya', t: "Twenty minutes. Rooftop of your block. I've brought prata and a pep talk. Both are hot. One is me." }] },
      { if: "S.flags.u9_partner==='alex'", then: [{ sms: 'alex', t: "I'm outside with teh tarik and a motivational speech I wrote on a napkin. Twenty minutes, then I leave you to your genius. Napkin has diagrams." }] },
      { if: "S.flags.u9_partner==='sophia'", then: [{ sms: 'sophia', t: "I've scheduled twenty minutes for you tonight. Downstairs. I'll quiz you on your weakest slide. That's how I say I care. You know this." }] },
      { if: "!S.flags.u9_partner", then: [{ sms: 'valentina', t: "SATURDAY. ROOFTOP. PARTY. Dress code: 'unemployed chic' or 'just got an offer', depending. Also are you alive? Send proof of life (a selfie with a hawker meal)." }] },
      { choice: [
        { t: "Go down for the twenty minutes. Exactly twenty.", if: "S.flags.u9_partner", set: { u9_wed_night: 'met' }, add: { energy: 4 },
          run: "var k=S.flags.u9_partner; if(k && S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+2); S.rel[k].trust=Math.min(100,S.rel[k].trust+1); }",
          then: [
            { if: "S.flags.u9_partner==='maya'", then: [{ c: 'maya', e: 'laugh', t: "Okay. Pep talk. You're brilliant, you're tired, and you have curry on your sleeve. Two out of three are permanent." }] },
            { if: "S.flags.u9_partner==='alex'", then: [{ c: 'alex', e: 'smile', t: "Napkin point one: you're the smartest person in that building. Napkin point two is a drawing of a cat. I panicked." }] },
            { if: "S.flags.u9_partner==='sophia'", then: [{ c: 'sophia', e: 'smirk', t: "Slide nine. What would change your mind? ...Good answer. Annoyingly good. Kiss for luck, and then go away and sleep." }] },
            { n: "Exactly twenty minutes. They time it on their phone and leave at minute twenty with a kiss and a wave. It turns out boundaries can be romantic." }
          ] },
        { t: "Send a voice note instead: you're drowning, but you'll make it up on Saturday.", if: "S.flags.u9_partner", set: { u9_wed_night: 'note' }, add: { energy: 1 },
          then: [{ n: "The reply is a voice note of their own: a long, theatrical sigh, then, \"Fine. Saturday. You owe me a dance.\"" }] },
        { t: "Reply to Valentina with a selfie: you, the laptop, a cold plate of chicken rice.", if: "!S.flags.u9_partner", set: { u9_wed_night: 'val' }, add: { confidence: 1 },
          then: [{ sms: 'valentina', t: "PROOF OF LIFE ACCEPTED. That chicken rice is giving 'final round'. I'm putting you down for the karaoke bracket." }] },
        { t: "Phone on silent. Sleep at a sensible hour for once.", set: { u9_wed_night: 'sleep' }, add: { energy: 8 },
          then: [{ n: "Seven hours of sleep. On a Wednesday. In a final-round week. You wake up feeling like a different, better-hydrated person." }] }
      ], q: "Wednesday night" },
      { go: 'u9_present' }
    ],

    /* ---------- Thursday 4 p.m.: the Final Round ---------- */
    u9_present: [
      { fade: "Thursday|4:00 p.m. · The Final Round" },
      ...WORK(),
      { n: "Celeste goes first. You wait outside on a chair designed by someone who hates spines. Through the glass you see her click, gesture, make someone laugh. She is very, very good." },
      { if: "S.flags.u9_twist==='shared'", then: [{ n: "When she walks out, she pauses beside you. \"I used your finding. I credited you by name, on the slide. Go get them.\" She means it. That's somehow the most unsettling thing about her." }] },
      { if: "S.flags.u9_celeste==='rival'", then: [{ n: "When she walks out, she smiles a fraction too brightly. \"Good luck. I found an extra source on Tuesday. Funny how sources turn up.\" So she knew. Of course she knew." }] },
      { n: "Your turn. Your mouth is dry, the clicker works, and your brain has helpfully deleted the first sentence you rehearsed forty times." },
      { choice: [
        { t: "Open with the answer, then the three reasons behind it.", inc: 'u9_cs', add: { career: 1 },
          then: [{ n: "Heads come up from laptops. People like knowing where a story is going." }] },
        { t: "Open with one person from the field: one pharmacist, one stall owner, one user.", add: { confidence: 1 },
          then: [{ n: "It's vivid and people smile. Somebody also checks the time. You reach the answer a slide later than you should." }] },
        { t: "Open with the question nobody in the room wants to ask out loud.", req: { confidence: 45 }, inc: 'u9_cs', add: { confidence: 2 },
          then: [{ n: "The room goes quiet in the good way. Now they're listening for your answer." }] }
      ], q: "Your first thirty seconds" },
      { check: { stat: ['confidence', 'energy'], dc: 48, label: 'Composure',
        pass: [{ n: "Your voice settles. The slides become what they're supposed to be: a map, not a script." }, { inc: 'u9_cs' }],
        fail: [{ n: "Your clicker skips two slides. You lose your place, laugh at yourself, go back and keep going. Nobody remembers the stumble. They remember the recovery." }, { add: { confidence: 1 } }] } },
      { if: "S.flags.u9_twist==='buried'", then: [
        { n: "Then the most senior person in the room flips straight to the back of your printed deck. Slide forty-one. Nine-point font." },
        { n: "\"This,\" they say, tapping it. \"Why is the most important thing you found in the appendix?\"" },
        { choice: [
          { t: "Own it: \"Because I flinched. It belongs at the front. Here's what it does to the answer.\"", inc: 'u9_cs', add: { confidence: 1 },
            then: [{ n: "A long pause. Then a small nod. \"Better late than slide forty-one.\" You've lost a point and kept your spine." }] },
          { t: "\"It's a sensitivity. The base case still holds.\"", add: { confidence: -2 },
            then: [{ n: "They write something down. It is short. You can't read it upside down, but you know what shape it is." }] }
        ], q: "Slide forty-one" }
      ], else: [
        { n: "Then the hard question, aimed at you like a dart: \"What would change your mind?\"" },
        { choice: [
          { t: "Name the single assumption the answer rests on, and how to test it within a month.", inc: 'u9_cs', add: { grades: 1 },
            then: [{ n: "You watch the question turn into a nod. Knowing where you could be wrong is the part that earns trust." }] },
          { t: "Defend the recommendation. You did the work; stand behind it.", add: { confidence: 2 },
            then: [{ n: "You sound certain. Someone writes 'certain' in their notebook, with a small question mark beside it." }] },
          { t: "\"I don't know yet. Here's exactly how I'd find out.\"", inc: 'u9_cs',
            then: [{ n: "It costs you a little pride and buys you a lot of credibility." }] }
        ], q: "The hard question" },
        { if: "S.flags.u9_rules", then: [{ th: "Bad Tuesday. That's what they meant. They're asking whether I panic." }, { inc: 'u9_cs' }] }
      ] },
      { n: "And then the pushback. A senior voice would quite like your answer to be different." },
      { if: "S.flags.u9_job==='pp'", then: [{ c: 'marcus', t: "Lose the merchant-address slide. It's noise. The board doesn't need noise, it needs conviction." }] },
      { if: "S.flags.u9_job==='hl'", then: [{ c: 'arjun', t: "The partners like this company. Honestly? Can the memo land on a yes?" }] },
      { if: "S.flags.u9_job==='noah'", then: [{ n: "The GreenLeaf buyer smiles. \"Lim Brothers didn't ask for different payment terms. Are you sure you want to?\"" }] },
      { if: "S.flags.u9_job==='hawkr'", then: [{ c: 'adaeze', t: "(on the screen) Tapau showed me a rocket. You're showing me 'decent'. Why should I fund decent?" }] },
      { if: "['pp','hl','noah','hawkr'].indexOf(S.flags.u9_job)<0", then: [{ n: "\"The client was hoping for something a bit more optimistic,\" someone says. \"Can we get there?\"" }] },
      { choice: [
        { t: "Hold the conclusion, respectfully, and point to the evidence slide.", inc: 'u9_cs', add: { confidence: 2 }, set: { u9_held: true },
          then: [{ n: "Nobody claps. Somebody senior underlines something. Later you learn the word was 'spine'." }] },
        { t: "Offer to rerun the numbers with their assumption, side by side, so everyone sees the difference.", inc: 'u9_cs', add: { career: 1 }, set: { u9_held: true },
          then: [{ n: "It turns a standoff into a table. Tables are much harder to argue with than people." }] },
        { t: "Agree to soften it. It's their call, really.", add: { career: 1, confidence: -2 }, set: { u9_held: false },
          then: [{ th: "It is their call. It's also my name on the slide." }] }
      ], q: "Under pressure" },
      { n: "Last slide. The ask. What do you actually want them to do on Monday morning?" },
      { choice: [
        { t: "One decision, one owner, one date, and the metric that tells everyone if it's working.", inc: 'u9_cs', add: { career: 1 },
          then: [{ n: "Someone at the end of the table copies the slide into their own notebook. Word for word. That's the best review a slide can get." }] },
        { t: "Three options, with your recommendation clearly marked.", add: { grades: 1 },
          then: [{ n: "Sensible. Safe. They nod. Someone asks which option you'd choose if it were your money, and you realise you've already said." }] },
        { t: "A big, inspiring vision to end on a high.", add: { confidence: 2 },
          then: [{ n: "The room smiles. Then someone asks, \"So what do we do on Monday?\" and the smile becomes a pause." }] }
      ], q: "The ask" },
      { n: "Twenty-two minutes that felt like four and also like a week. In the corridor your hands start shaking, having politely waited until now." },
      { if: "S.flags.u9_helped==='ally'", then: [{ n: "Your teammate from June is waiting by the lift with a bottle of water and a thumbs-up so enthusiastic it's nearly a salute." }] },
      { go: 'u9_thursday' }
    ],

    /* ---------- Thursday night and Friday's exploding offer ---------- */
    u9_thursday: [
      { run: "var F=S.flags; var cs=F.u9_cs||0; F.u9_case = cs>=11 ? 'strong' : (cs>=6 ? 'ok' : 'weak');" },
      { place: 'hawker' },
      { n: "Thursday night. Results on Monday. Four days of not knowing, which is its own special sport." },
      { choice: [
        { t: "Supper with friends at the hawker centre. Your shout: S$25.", cost: { money: 25 }, set: { u9_thu: 'supper' }, add: { energy: 3, 'maya.friendship': 1, 'alex.friendship': 1, 'noah.friendship': 1 }, tag: "S$25",
          then: [{ n: "Maya does an impression of you presenting. Alex does an impression of Maya doing an impression of you. By the third plate of satay nobody remembers what a slot is." }] },
        { t: "Go home and rerun the deck in your head until 2 a.m.", set: { u9_thu: 'spiral' }, add: { energy: -4 },
          then: [{ th: "Slide nine. Should've said 'nine months', not 'about a year'. They definitely noticed. They definitely didn't. Go to sleep." }] },
        { t: "Find Celeste and settle the lunch bet early, whoever you think won.", set: { u9_thu: 'celeste' }, add: { confidence: 1 },
          then: [
            { c: 'celeste', e: 'laugh', t: "You think I won? I think YOU won. This is the most passive-aggressive lunch negotiation in history. Fine. We split it. Kopi only." },
            { n: "Over kopi she admits that she's been fencing competitively since she was nine and has never once enjoyed losing, and also has never once enjoyed winning as much as she expected. \"It's a sickness. Do you want a curry puff?\"" }
          ] }
      ], q: "Thursday night" },
      { if: "S.flags.u9_nl==='interviewed'", then: [
        { if: "S.flags.u9_nl_friday", then: [{ fade: "Friday|9:00 a.m. · Marina One" }, { place: 'u9_northlight' }, { n: "Friday at nine, the rescheduled Northlight interview. You've slept, you've presented, and the market-sizing question about bubble tea in Manila feels almost relaxing after Thursday. You ask about delivery radius first. The partner, Joanne, smiles for the first time." }, { set: { u9_nl_good: true } }] },
        { run: "var F=S.flags; F.u9_nl_offer = !!(F.u9_rep || S.stats.career>=40 || (F.u9_cs||0)>=6 || F.u9_nl_good);" },
        { fade: "Friday|11:06 a.m." },
        { place: 'room' },
        { if: "S.flags.u9_nl_offer", then: [
          { sms: 'recruiter', t: "Northlight Advisory: We'd like to offer you a Growth Associate role after graduation. S$126,000 base plus a S$12,000 signing bonus. We do need an answer by Saturday, 6 p.m." },
          { th: "Saturday at six. The slot result comes on Monday. They know exactly what they're doing." },
          { if: "S.flags.u7_spend==='buffer'", then: [{ th: "The buffer I kept in June means I can actually afford to say no to this. Funny how a boring savings account turns into courage." }] },
          { choice: [
            { t: "Sign it. A real offer now beats a maybe on Monday.", set: { u9_nl: 'signed' }, add: { confidence: 1 },
              then: [{ n: "You sign with your thumb on a phone screen, which feels too small for something this big. Security, finally. And a strange tightness in your chest you decide not to examine." }] },
            { t: "Ask for the deadline to move to Tuesday, honestly: you have a final-round result on Monday.", go: 'u9_nl_extend' },
            { t: "Let it expire. Bet on the slot.", set: { u9_nl: 'expired' }, add: { confidence: 2 },
              then: [{ th: "Saturday at 6:01 p.m., the offer will quietly die. I'm choosing that. My mother cannot ever know about this decision." }] }
          ], q: "Northlight's deadline" }
        ], else: [
          { sms: 'recruiter', t: "Northlight Advisory: Thank you for your time on Wednesday. We've decided to move forward with other candidates for this role." },
          { set: { u9_nl: 'lost' } },
          { th: "So that was the price of Wednesday. Okay. One door left. Monday." }
        ] }
      ] },
      { go: 'u9_priya' }
    ],

    u9_nl_extend: [
      { check: { stat: ['confidence', 'career'], dc: 46, bonus: 0, label: 'Negotiation',
        pass: [
          { sms: 'recruiter', t: "Northlight Advisory: Thank you for being straight with us. Tuesday, 12 p.m. We'd rather you choose us properly than sign us nervously." },
          { set: { u9_nl: 'extended' } },
          { th: "They said yes. I could have just asked a year ago, about everything." },
          { if: "S.flags.u6_terms==='renegotiated'", then: [{ th: "In January I renegotiated terms nobody thought were negotiable. It's a muscle, apparently. I used it again." }] }
        ],
        fail: [
          { sms: 'recruiter', t: "Northlight Advisory: We understand, but our deadline is firm. Saturday, 6 p.m." },
          { choice: [
            { t: "Sign it now, then.", set: { u9_nl: 'signed' },
              then: [{ n: "Signed. The safe thing, done with slightly shaking thumbs." }] },
            { t: "Let it go, then.", set: { u9_nl: 'expired' }, add: { confidence: 1 },
              then: [{ th: "Firm deadline, firm answer. Monday decides everything now." }] }
          ], q: "Firm deadline" }
        ] } },
      { go: 'u9_priya' }
    ]
  });
})();
