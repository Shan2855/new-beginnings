/* Chapter 10 (stakes upgrade) — Your New Chapter. The following May: graduation week, one last chance, and the season finale.
   Parts: ch10_u.js (setup, the Monday hook, the last class duel, Wednesday's friends and farewells)
          · ch10_u_party.js (Valentina's riverboat party, the last-chance decision, packing the flat, graduation day)
          · ch10_u_end.js (ending computation, six distinct epilogues, where everyone is now, the last line).
   Legacy c10_* scenes stay addressable and untouched.
   Reads (all optional, with defaults): c9_offer, c9_employer, c9_salary, c9_startup, c9_venture, c9_review, c9_mystery,
   c9_family, c9_together, c9_negotiated, c9_sent_home, c9_flight_home, c9_penang_promise, c9_search_plan, c8_noah,
   c8_truth, u5_cup_result, u8_support, u8_question, relationship, date_with, u9_case, u9_overcommit, u9_commitment,
   u9_celeste, u9_celeste_friend, u9_win, u9_reneged, u9_nl, u9_clean, u9_ally_exposed, u9_backed, u9_flirt.
   Sets c10_ending ('career'/'startup'/'love'/'home'/'scholar'/'hopeful'), c10_complete, u10_last_chance, u10_complete. */
(function () {
  var P = window.PLACES || {}, C = window.CAST || {};
  if (!C.celeste) C.celeste = { name: 'Celeste Wong', color: '#4a3a6a', role: 'The other finalist',
    bio: 'Twenty-seven, ex-national-team fencer, immaculate blazer. Competes like breathing and laughs at herself for it.' };
  if (!P.u10_riverboat) P.u10_riverboat = { label: 'Singapore River · The graduation bumboat', sheet: 'locations', cell: [1, 0], tint: 'neon', blur: 2 };
  if (!P.u10_conference) P.u10_conference = { label: 'A conference hall · One year later', sheet: 'locations', cell: [1, 2], tint: 'indoor', blur: 2 };
  window.NB.story.ch[10].start = 'u10_open';
})();

(function () {
  var E = function (map) { return Object.keys(map).map(function (k) { return { if: "S.flags.u10_emp==='" + k + "'", then: map[k] }; }); };

  STORY.scenes(10, {
    u10_open: [
      { if: "S.flags.u10_legacy_route===true", go: 'c10_open' }, /* compatibility: keeps the legacy graph addressable */
      { fade: "The following May|Graduation week" },
      { place: 'campus' },
      { run: "var F=S.flags, L=['maya','alex','sophia']; F.u10_partner=(['dating','slow'].indexOf(F.relationship)>=0 && L.indexOf(F.date_with)>=0) ? F.date_with : null; F.c10_partner=F.u10_partner; F.c10_offer=F.c9_offer||'search'; F.u10_emp=F.c9_employer||null; F.c10_noah=(F.c8_noah==='go') ? 'go' : 'stay'; F.c10_review=!!F.c9_review; F.u10_has_job=(F.c10_offer==='return' || F.c10_offer==='other'); F.u10_kind = F.u10_has_job ? 'relocate' : (F.c10_offer==='startup' ? 'merger' : (F.c10_offer==='study' ? 'abroad' : 'final')); F.u10_final_who=(F.u9_nl==='declined' || F.u9_clean==='call') ? 'northlight' : 'kampung'; var fr=(['maya','alex','sophia','noah'].indexOf(F.c8_truth)>=0) ? F.c8_truth : 'maya'; if(fr===F.u10_partner || fr==='noah'){ fr=L.filter(function(k){ return k!==F.u10_partner; })[0]; } F.u10_friend=fr; F.u10_backed=(F.u8_support==='friend'); F.u10_rival=(F.u9_celeste ? 'celeste' : 'kenji'); F.u10_found=false; F.c10_found=false; F.u10_merged=false; F.u10_abroad=false; F.u10_relocated=false;" },
      { n: "Monday, 8:02 a.m. You collect your gown from a harassed volunteer. It's black, slightly too long, and smells faintly of the last four hundred people who rented it." },
      { c: 'valentina', t: "Put it on! Turn around. Okay, you look like a very serious bat. A distinguished bat. Graduation bat." },
      { n: "Then your phone buzzes, and the week stops being about gowns." },
      { if: "S.flags.u10_kind==='relocate'", then: [
        ...E({
          sp: [{ sms: 'daniel', t: "Daniel Ho: Unusual one. Meera wants you on the new Jakarta office launch. Start 1 July, two years, plus S$18,000 and housing. It's a big vote of confidence. She needs an answer by Saturday, 6 p.m." }],
          ib: [{ sms: 'victor', t: "Victor Lim: Our Hong Kong desk wants you instead of Singapore. Plus S$18,000. Harder, faster, better. Saturday 6 p.m. for an answer." }],
          ai: [{ sms: 'ines', t: "Inès: Okay DON'T PANIC. We're opening Jakarta and I want YOU running pricing there. Plus S$18k, a flat, and a dog (the dog is not guaranteed). Saturday 6pm??" }],
          tech: [{ sms: 'hana', t: "Hana Park: Leadership wants you on the Split launch team in Jakarta instead of Singapore. Plus S$18,000. Decide by Saturday, 6 p.m. No pressure from me. Some from them." }],
          hl: [{ sms: 'arjun', t: "Arjun Rao: The Hong Kong team has asked for you for their first year. Plus S$18,000. Saturday, 6 p.m." }],
          pp: [{ sms: 'recruiter', t: "Pinnacle Pay: Following organisational changes, we'd like you to start in our Bangkok office. Plus S$18,000 relocation. Please confirm by Saturday, 6 p.m." }],
          northlight: [{ sms: 'recruiter', t: "Northlight Advisory: Joanne here. We're opening Jakarta and want you on the founding team. Plus S$18,000 and housing. Answer by Saturday, 6 p.m. We don't wait, remember." }],
          kampung: [{ sms: 'recruiter', t: "Kampung Health: Our Jakarta clinics expansion needs a strategy lead on the ground. Plus S$18,000 if you'll relocate. Saturday, 6 p.m., please." }]
        }),
        { if: "['sp','ib','ai','tech','hl','pp','northlight','kampung'].indexOf(S.flags.u10_emp)<0", then: [{ sms: 'recruiter', t: "Your future employer: We'd like you to start in our Jakarta office instead of Singapore. Plus S$18,000 and housing. Saturday, 6 p.m., please." }] },
        { th: "A bigger job, in another country, in five weeks. And a promise I made last August about where I'd be." }
      ] },
      { if: "S.flags.u10_kind==='merger'", then: [
        { if: "S.flags.c9_startup==='hawkr'", then: [{ sms: 'celeste', t: "Celeste: Business, not personal. Tapau just closed its Series A. We want to merge with Hawkr. Jobs for all four of you, real salaries, Alex as head of product, you running operations, a small share payout. Answer by Saturday 6pm. Rematch, but make it corporate." }] },
        { if: "S.flags.c9_startup==='noah'", then: [{ sms: 'recruiter', t: "GreenLeaf: We'd like to license Rosie's recipe nationally under the GreenLeaf label. S$60,000 upfront plus royalties. Your company would become a supplier, not a brand. Saturday, 6 p.m." }] },
        { if: "S.flags.c9_startup!=='hawkr' && S.flags.c9_startup!=='noah'", then: [{ sms: 'adaeze', t: "Adaeze: Our Jakarta partners will lead your seed round. S$600,000. The condition is simple and enormous: you move to Jakarta in June. Saturday, 6pm. I'm not allowed to tell you what to do. Mostly I won't." }] },
        { th: "Security, or the thing we built. Saturday at six." }
      ] },
      { if: "S.flags.u10_kind==='abroad'", then: [
        { sms: 'recruiter', t: "Admissions, a university in London: We are delighted to offer you a fully funded PhD place, starting September. Please confirm by Saturday, 6 p.m. (UK time)." },
        { th: "London. Fully funded. And Menon's lab in Singapore is still there, still mine if I want it." }
      ] },
      { if: "S.flags.u10_kind==='final'", then: [
        { if: "S.flags.u10_final_who==='northlight'", then: [{ sms: 'recruiter', t: "Northlight Advisory: You told us no last year, clearly and kindly. We remembered. We have a Growth Associate opening. Final round this Friday, 10 a.m. The day before your graduation, we know. Sorry. We don't wait." }] },
        { if: "S.flags.u10_final_who==='kampung'", then: [{ sms: 'recruiter', t: "Kampung Health: Following your coffee chat with our team, we'd like to invite you to a final round this Friday, 10 a.m. Strategy Manager role." }] },
        { th: "Nine months of searching. One final round. The day before I graduate." }
      ] },
      { choice: [
        { t: "Reply that you'll answer by the deadline, and send your questions in writing today.", set: { u10_lc_first: 'questions' }, add: { career: 1 },
          then: [{ n: "Five questions, carefully worded. The answers arrive by evening. Two of them are more honest than you expected, which is its own kind of answer." }] },
        { t: "Call the person it affects most, before you let yourself want it.", set: { u10_lc_first: 'told' }, add: { confidence: 1 },
          run: "var k=S.flags.u10_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+2);",
          then: [
            { if: "S.flags.u10_partner", then: [{ n: "They pick up on the first ring. You tell them. A pause, then: \"Thank you for calling before deciding. Whatever it is, we decide it like adults. Probably in a hawker centre.\"" }],
              else: [{ c: 'mum', t: "Beta! ...Oh. Oh. Okay. That's big. Your father is pretending not to listen. Your father, say something. ...He says 'congratulations, but eat first'." }] }
          ] },
        { t: "Feel the rush. Draft a 'yes'. Don't send it. Yet.", set: { u10_lc_first: 'lean' }, add: { energy: 2 },
          then: [{ th: "It's sitting in my drafts like a lit match. I'll decide on Friday. Probably. Definitely. Probably." }] }
      ], q: "Monday, 8:06 a.m." },
      { n: "Year two happened the way years do here: slowly, then all at once. A monsoon, a Chinese New Year, three exam seasons, and a group chat that never once went quiet." },
      { if: "S.flags.c10_offer==='return' || S.flags.c10_offer==='other'", then: [{ th: "A signed offer in my drawer since August. Year two felt lighter with it, and somehow more serious." }] },
      { if: "S.flags.c10_offer==='startup'", then: [{ th: "Year two was classes by day and the company by night. I learned more from customers saying no than from any lecture. Sorry, Menon." }] },
      { if: "S.flags.c10_offer==='study'", then: [{ th: "Classes, research and applications. I've never read so many footnotes. Menon would be proud. Menon would never say so." }] },
      { if: "S.flags.c10_offer==='search'", then: [{ th: "No signed offer in August. A plan instead. Year two was the year of forty coffees." }] },
      { choice: [
        { t: "Year two was about the work: classes, a TA job for Menon, doing things properly.", add: { grades: 3, money: 2400, energy: -4 }, set: { c10_year: 'work' }, tag: "+S$2,400",
          then: [{ n: "Marking forty first-year case papers taught you something: how it feels to be on the other side of a cold call. You were kinder than Menon. Slightly." }] },
        { t: "Year two was about people: dinners, weekend trips, saying yes.", cost: { money: 600 }, add: { energy: 4, confidence: 2, 'maya.friendship': 3, 'alex.friendship': 3, 'sophia.friendship': 3 }, set: { c10_year: 'people' }, tag: "S$600",
          then: [{ n: "A Malacca weekend, a Batam ferry that broke down, a karaoke rematch Valentina refuses to discuss. Your camera roll is blurry and entirely happy." }] },
        { t: "Year two was about what comes next: building, searching or researching, every spare hour.", add: { career: 4, energy: -5 }, set: { c10_year: 'next' },
          then: [{ n: "Your calendar became a weapon. Friends started booking you through it, as a joke. Mostly as a joke." }] },
        { t: "Year two was about getting by: cheap rice, a part-time tutoring gig, no drama.", add: { money: 900, energy: -2 }, set: { c10_year: 'tight' }, tag: "+S$900",
          then: [{ n: "Two evenings a week teaching Secondary Three maths to a boy who called you 'Coach'. You'll miss him more than you'd admit." }] }
      ], q: "Year two, looking back" },
      { sms: 'valentina', t: "BOAT PARTY THURSDAY. Plus-ones allowed. Choose wisely. The plus-one will be judged. By me. Publicly." },
      { choice: [
        { t: "Bring your partner, obviously.", if: "S.flags.u10_partner", set: { u10_plus: 'partner' },
          run: "var k=S.flags.u10_partner; if(k && S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+1);",
          then: [{ sms: 'valentina', t: "Approved. Obviously. You two make the rest of us look like we're not trying." }] },
        { t: "Bring Celeste. She's never been to a party without a scoring system.", if: "S.flags.u10_rival==='celeste'", set: { u10_plus: 'celeste' },
          then: [{ sms: 'celeste', t: "A boat? With no scoring system? I'm going to create one. Thank you for inviting me. Genuinely. Don't make it weird." }] },
        { t: "Bring Priya. She's earned a party.", set: { u10_plus: 'priya' },
          then: [{ sms: 'priya', t: "A party. On a boat. I'll come. I'll leave at ten. (I won't leave at ten.)" }] },
        { t: "Go solo. You're the plus-one to everyone.", set: { u10_plus: 'solo' }, add: { confidence: 1 },
          then: [{ sms: 'valentina', t: "Solo. Iconic. I'm putting you on the dance-floor safety committee." }] }
      ], q: "Plus-one" },
      { if: "S.flags.c10_offer==='startup'", then: [
        { run: "var F=S.flags; F.c10_venture_ok = !!(F.c9_good || F.c10_year==='next' || S.stats.career>=55);" },
        { if: "S.flags.c10_venture_ok", then: [{ n: "The company has paying customers, a whiteboard that says NOT DEAD YET, and a Monday meeting you now look forward to. Mostly." }],
          else: [{ n: "The company is alive, barely: fewer customers than planned, a second round of investor meetings in June, and a whiteboard that says NOT DEAD YET. Some Mondays that's a brave sentence." }] }
      ] },
      { go: 'u10_lastclass' }
    ],

    /* ---------- Tuesday: the last cold call ---------- */
    u10_lastclass: [
      { fade: "Tuesday|The last class" },
      { place: 'classroom' },
      { n: "Seminar room 3-1. The same room where Menon cold-called you in week one of first year. Everyone is here, which has never happened on a Tuesday. Alex has brought pastries 'for morale'." },
      { c: 'menon', t: "A tradition I have just invented. One last case. Two volunteers, chosen by me. Fifteen minutes. The winner receives one hundred and fifty dollars from the faculty fund, which I am told is legal." },
      { if: "S.flags.u10_rival==='celeste'", then: [{ c: 'menon', t: "{name}. And Ms. Wong. I hear you two have a lifetime series. Let us add to it." }, { c: 'celeste', e: 'smile', t: "Finally. I've been training. I made flashcards. I'm not proud of the flashcards." }],
        else: [{ c: 'menon', t: "{name}. And Mr. Kenji Watanabe, who has been raising his hand since I walked in." }, { c: 'kenji', t: "I have prepared. This is not a surprise to anyone." }] },
      { if: "S.flags.u5_cup_result==='winner'", then: [{ c: 'menon', t: "The Case Cup champion of first year. Defend your title. Or do not. Both are educational." }] },
      { if: "S.flags.u5_cup_result==='lost' || S.flags.u5_cup_result==='runner'", then: [{ th: "I lost the Case Cup in first year. Revenge is a strong word. I'm going to use it anyway." }] },
      { c: 'menon', t: "You have sixty seconds to prepare. Use them however you like. Mr. Kenji Watanabe is using them to stretch." },
      { choice: [
        { t: "Write the formula on your hand: price minus variable costs, times volume.", inc: 'u10_cup',
          then: [{ th: "Second time in my life I've written on my hand before an exam. First time it's been this specific." }] },
        { t: "Watch your rival. Learn their tells.", add: { confidence: 1 },
          then: [{ n: "Your rival taps their pen when they're thinking. Taps faster when they're stuck. You notice they're tapping fast. Then you notice you're tapping too." }] },
        { t: "Breathe. Slowly. The way you didn't, two years ago.", add: { energy: 2 },
          then: [{ n: "In for four, out for six. The room goes quiet in your head. Menon nods, as if he can see it." }] }
      ], q: "Sixty seconds" },
      { c: 'menon', t: "A Toa Payoh stall sells three hundred plates a day at five dollars. Food costs two dollars a plate. A hundred of those plates go through a delivery app that takes thirty per cent. What does the stall earn per day, after food and the app?" },
      { choice: [
        { t: "S$900.", set: { u10_q1: false },
          then: [{ c: 'menon', t: "You forgot the app. Everyone forgets the app. That is why it is rich." }] },
        { t: "S$750.", inc: 'u10_cup', set: { u10_q1: true },
          then: [{ c: 'menon', t: "Two hundred plates at three dollars, six hundred. A hundred plates at one-fifty after the app, a hundred and fifty. Seven-fifty. Correct." }] },
        { t: "S$600.", set: { u10_q1: false },
          then: [{ c: 'menon', t: "You deleted the delivery plates entirely. They exist. They are just poor." }] }
      ], q: "The number" },
      { c: 'menon', t: "So. What should the stall do?" },
      { choice: [
        { t: "Price delivery separately: a dollar more on the app menu, test it for two weeks, watch order volume.", inc: 'u10_cup',
          then: [{ c: 'menon', t: "A test, a metric and a time limit. I have nothing to add, which annoys me." }] },
        { t: "Leave the app entirely. Thirty per cent is robbery.",
          then: [{ c: 'menon', t: "And lose a third of your customers to the stall next door, which stays on the app. Robbery is sometimes the rent." }] },
        { t: "Cut food cost: smaller portions.",
          then: [{ c: 'menon', t: "Mrs. Tan would have you arrested. Correctly." }] }
      ], q: "The answer" },
      { c: 'menon', t: "Last. The stall owner gives you one sentence of attention between lunch orders. Say it." },
      { choice: [
        { t: "\"Raise the app price by a dollar for two weeks; if orders drop less than a fifth, keep it.\"", inc: 'u10_cup',
          then: [{ c: 'menon', t: "A number she can check without you. That is the entire job." }] },
        { t: "\"Your delivery orders are losing you money and it's not your fault.\"",
          then: [{ c: 'menon', t: "True, kind, and useless at 12:15 p.m. She needs a what, not a feeling." }] },
        { t: "\"Let's set up a meeting to discuss your channel strategy.\"",
          then: [{ c: 'menon', t: "She has already served three customers while you said 'channel strategy'. You have been ignored by a professional." }] }
      ], q: "One sentence" },
      { if: "S.flags.u9_case==='strong'", then: [{ inc: 'u10_cup' }, { th: "August's final round taught me something: say the assumption out loud. I say it out loud." }] },
      { run: "var F=S.flags; F.u10_cup_win=(F.u10_cup||0)>=3;" },
      { if: "S.flags.u10_cup_win", then: [
        { c: 'menon', t: "The winner. Do not let it change you. Let it change you slightly." },
        { run: "var F=S.flags; if(!F.u10_cup_paid){ F.u10_cup_paid=true; if(window.NB && window.NB.effects) window.NB.effects({money:150}); else S.stats.money+=150; }" },
        { if: "S.flags.u10_rival==='celeste'", then: [{ c: 'celeste', e: 'laugh', t: "Lifetime series: tied. I'm writing it on my wall. In marker. Permanent marker." }],
          else: [{ c: 'kenji', t: "I concede. Graciously. I will be crying graciously in the bathroom for about five minutes." }] },
        { memory: { id: 'u10_last_cold_call', t: "The last cold call", d: "Seven-fifty, a two-week test, and Menon with nothing to add." } }
      ], else: [
        { if: "S.flags.u10_rival==='celeste'", then: [{ c: 'menon', t: "Ms. Wong. Precise and quick. The hundred and fifty dollars is hers." }, { c: 'celeste', e: 'smile', t: "I'm spending it on the first round at Thursday's party. Your drink is literally paid for by your defeat. Enjoy it." }],
          else: [{ c: 'menon', t: "Mr. Watanabe. Correct, and insufferable about it. The prize is his." }, { c: 'kenji', t: "I will use the prize for the first round on Thursday. It is the only correct use. I did the analysis." }] },
        { th: "Lost. In front of everyone. And I'm laughing. Two years ago this would have ruined my week." }
      ] },
      { choice: [
        { t: "Shake your rival's hand and ask what they're actually doing next.", set: { u10_rival_talk: true }, add: { confidence: 1 },
          then: [
            { if: "S.flags.u10_rival==='celeste'", then: [{ c: 'celeste', t: "Honestly? I'm taking the job I won, for a year. Then I'm coaching the national youth fencing squad. Half pay. Whole heart. Don't tell anyone; it ruins my image." }],
              else: [{ c: 'kenji', t: "I am joining a bank. I will hate it for eighteen months and then start a company that makes spreadsheets less lonely. I have a slide on it." }] }
          ] },
        { t: "Thank Menon properly, out loud, in front of everyone.", add: { grades: 1 }, set: { u10_thanked_menon: true },
          then: [{ n: "Menon looks at the ceiling for a long moment. \"Class dismissed,\" he says. He does not leave. Nobody leaves. Eventually somebody starts clapping and he walks out, fast, mid-applause." }] },
        { t: "Steal the last pastry and run.", add: { energy: 2, 'alex.friendship': 1 },
          then: [{ c: 'alex', e: 'laugh', t: "MORALE THIEF. I brought those for morale. Mine was the morale." }] }
      ], q: "After the bell" },
      { go: 'u10_wed' }
    ],

    /* ---------- Wednesday: who leaves, who comes back, who has their own dream ---------- */
    u10_wed: [
      { fade: "Wednesday|People" },
      { if: "S.flags.c10_noah==='go'", then: [
        { place: 'airport' },
        { n: "Arrivals, Changi. Noah walks out with one suitcase, three boxes of chilli and the haircut of a man who now has a shop." },
        { c: 'noah', e: 'laugh', t: "Penang store number two opens next month. My mother runs the till like a border checkpoint. And I'm here for your graduation, which is the only reason I'd ever wear a suit." },
        { if: "S.flags.c9_penang_promise", then: [{ c: 'noah', t: "You came in December, like you promised. You worked the stall. Unpaid. A woman asked if you were my brother and you said yes. I think about it a lot." }] }
      ], else: [
        { place: 'room' },
        { n: "Your flat, Wednesday afternoon. Noah's half is already in boxes, each labelled in Rosie's handwriting, because she didn't trust his." },
        { c: 'noah', e: 'sad', t: "Tiong Bahru on Friday. Fifteen minutes away. I know. I'm still going to cry. I cried packing a spatula." }
      ] },
      { c: 'noah', e: 'shy', t: "Also. Before the party. I need to tell you something before Valentina tells everyone with a microphone. Valentina and I. Since February." },
      { if: "S.flags.u9_flirt==='noah_val'", then: [{ th: "I asked him on the rooftop last August. He said 'friends who share a lot of'. A lot of what, Noah. A LOT OF WHAT." }] },
      { choice: [
        { t: "\"I KNEW IT.\" Do a lap of the flat.", add: { 'noah.friendship': 2, energy: 1 }, set: { u10_noah_val: 'knew' },
          then: [{ c: 'noah', e: 'laugh', t: "You did not know! Nobody knew! ...Rosie knew. Rosie knows everything. Rosie knew before we did." }] },
        { t: "Hug him and tell him you're genuinely happy for him.", add: { 'noah.trust': 3 }, set: { u10_noah_val: 'happy' },
          then: [{ c: 'noah', e: 'shy', t: "She makes me laugh at things that aren't funny. That's the whole explanation. That's love, apparently. Gross." }] },
        { t: "\"Since FEBRUARY? I've been your roommate for two YEARS.\"", add: { 'noah.friendship': 1, confidence: 1 }, set: { u10_noah_val: 'outraged' },
          then: [{ c: 'noah', t: "And you never noticed! Which says more about you than me! You were very busy being a protagonist!" }] }
      ], q: "Noah's news" },
      { n: "Later, taping up the last of his boxes, you realise you should give him something. Two years of living together deserves more than a hug at a door." },
      { choice: [
        { t: "A proper chef's knife, engraved. He's been using a blunt one since first year.", cost: { money: 45 }, set: { u10_noah_gift: 'knife' }, add: { 'noah.friendship': 3 }, tag: "S$45",
          then: [{ c: 'noah', e: 'surprised', t: "It says 'EAT PROPERLY' on the blade. You absolute... I'm going to cry on a knife. That's dangerous. Hold me back." }] },
        { t: "The spare key to the flat, which you'll never need again, on a keyring shaped like a chilli.", set: { u10_noah_gift: 'key' }, add: { 'noah.trust': 2 },
          then: [{ c: 'noah', t: "A key to a flat neither of us will live in. It's the most useless, perfect gift. It's going on my real keyring. Forever." }] },
        { t: "A list, handwritten: every time he saved your life in two years, small and large.", set: { u10_noah_gift: 'list' }, add: { 'noah.friendship': 2, 'noah.trust': 2 },
          then: [{ n: "Item one: 'Answered the door on the first night.' Item forty-two: 'Burnt the toast so I'd laugh before the final round.' He reads it twice and has to go outside for a while." }] }
      ], q: "A parting gift" },
      { go: 'u10_friend' }
    ],

    u10_friend: [
      { place: 'maxwell' },
      { fade: "Wednesday|Maxwell · 7:30 p.m." },
      { if: "S.flags.u10_friend==='maya'", then: [
        { c: 'maya', e: 'smile', t: "Okay. Satay first, then my news. My news is: Valentina and I signed a lease. Shophouse unit, Joo Chiat. Our events company has an office, and the office has a cat. The cat came with the lease." }
      ] },
      { if: "S.flags.u10_friend==='alex'", then: [
        { c: 'alex', e: 'neutral', t: "Satay first. Then: I'm going to Jakarta. Head of product. Real salary. I'm scared of how much I want it, which apparently means I should go." }
      ] },
      { if: "S.flags.u10_friend==='sophia'", then: [
        { c: 'sophia', e: 'neutral', t: "I've decided something. I'm taking over the stall's books, on weekends, and modernising it whether Ba likes it or not. QR codes. Ba called it 'betrayal by spreadsheet'. He's using them." }
      ] },
      { if: "S.flags.u10_backed", then: [
        { th: "Last July, I backed this dream when it was just a worried sentence over a cheap dinner. They remember." },
        { if: "S.flags.u10_friend==='maya'", then: [{ c: 'maya', e: 'shy', t: "You told me in July to stop asking permission. So I stopped. Now, your Saturday decision. Let me help. I've planned weddings with worse deadlines. I'll make you a pros-and-cons board. Laminated." }] },
        { if: "S.flags.u10_friend==='alex'", then: [{ c: 'alex', e: 'smile', t: "You backed me in July when I was out of runway and pride. So: your Saturday thing. Send me the terms. I've read nine term sheets this year. I'll find the clause they're hoping you skip." }] },
        { if: "S.flags.u10_friend==='sophia'", then: [{ c: 'sophia', e: 'smile', t: "In July you told me the stall wasn't a weakness. I put that sentence in my notebook. So. Your decision on Saturday. I've built you a model. Don't argue. It has scenarios." }] },
        { set: { u10_friend_help: true } },
        { choice: [
          { t: "Accept the help, gratefully, and actually use it.", set: { u10_help_used: true }, add: { confidence: 1 },
            run: "var k=S.flags.u10_friend; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+2);",
            then: [{ n: "You send everything over that night. By Thursday there's a document on your table with three questions you hadn't thought to ask. One of them changes how you see the whole decision." }] },
          { t: "Thank them, and ask them to tell you about their own plans instead. It's their week too.", add: { 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1 },
            run: "var k=S.flags.u10_friend; if(k && S.rel[k]) S.rel[k].friendship=Math.min(100,S.rel[k].friendship+3);",
            then: [{ n: "They talk for an hour about the lease, or the job, or the stall. You realise you've never heard them this excited. You'd have missed it if you'd only talked about yourself." }] }
        ], q: "Their help" },
        { add: { confidence: 2 } }
      ], else: [
        { if: "S.flags.u8_support==='self'", then: [
          { th: "In July I chose my own future over helping with theirs. Fair, at the time. But they made this decision without me, and I'm hearing it with everyone else." },
          { choice: [
            { t: "Tell them honestly: you missed being someone they'd call first, and that's on you.", add: { confidence: 1 }, set: { u10_friend_repair: true },
              run: "var k=S.flags.u10_friend; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+4);",
              then: [{ n: "They look at you for a long second. \"I didn't stop calling because I was angry. I stopped because you were busy. I'll call. You answer.\" Deal." }] },
            { t: "Congratulate them warmly and let it be what it is now.", add: { energy: 1 },
              then: [{ th: "Some friendships go from daily to monthly. That's not a loss. It's just a different size." }] }
          ], q: "The distance" }
        ] }
      ] },
      { if: "S.flags.u8_question", then: [{ th: "Last July, someone finally asked the question we'd all been avoiding. Tonight, between satay sticks, somebody asks how the answer turned out. I tell the truth. It's easier now." }] },
      { n: "Later, walking back, there is time for three more people before the week runs out." },
      { run: "S.flags.u10_hub=0;" },
      { go: 'u10_hub' }
    ],

    u10_hub: [
      { if: "(S.flags.u10_hub||0) >= 3", go: 'u10_party' },
      { choice: [
        { t: "One last dinner at Rosie's Kitchen.", if: "!S.flags.u10_h_rosie", set: { u10_h_rosie: true }, inc: 'u10_hub', go: 'u10_h_rosie' },
        { t: "Breakfast at the Tans' stall in Toa Payoh.", if: "!S.flags.u10_h_tans", set: { u10_h_tans: true }, inc: 'u10_hub', go: 'u10_h_tans' },
        { t: "Coffee with Priya.", if: "!S.flags.u10_h_priya", set: { u10_h_priya: true }, inc: 'u10_hub', go: 'u10_h_priya' },
        { t: "Office hours with Menon, about the Saturday decision.", if: "!S.flags.u10_h_menon", set: { u10_h_menon: true }, inc: 'u10_hub', go: 'u10_h_menon' },
        { t: "Settle the lunch bet with Celeste, once and for all.", if: "S.flags.u10_rival==='celeste' && !S.flags.u10_h_celeste", set: { u10_h_celeste: true }, inc: 'u10_hub', go: 'u10_h_celeste' }
      ], q: "Three more people (choose three)" }
    ],

    u10_h_rosie: [
      { place: 'kitchen' },
      { n: "Rosie's Kitchen at six. Rosie has made enough food for eleven people. There are three of you." },
      { c: 'rosie', t: "Two years ago you knock on wrong door. Now look. Graduation. I am taking credit. Twenty per cent credit. Same as Noah's equity." },
      { choice: [
        { t: "Ask her for the sambal recipe, properly, written down.", add: { 'noah.friendship': 1 },
          then: [{ c: 'rosie', t: "Written? Never. You watch. You remember. Recipe is not paper. Recipe is memory. ...Okay, I write one step. Step one: more shallots than you think." }] },
        { t: "Give her the framed photo from the rooftop party.", if: "S.memories.some(function(m){return m.id==='u9_rooftop_party';})", add: { confidence: 1 },
          then: [{ n: "She holds it at arm's length, then very close, then announces that she looks old, then hangs it above the stove immediately, next to her late husband's photo. You don't say anything. You can't." }] },
        { t: "Just eat. Everything. Slowly.", add: { energy: 4 },
          then: [{ c: 'rosie', t: "Good. Finally you eat like you mean it. Two years it took." }] }
      ], q: "Rosie" },
      { go: 'u10_hub' }
    ],

    u10_h_tans: [
      { place: 'stall' },
      { n: "Toa Payoh, 7 a.m. Mr. Tan is moving slowly behind the counter, with the trolley you once argued for. Mrs. Tan sees you and waves a ladle like a flag." },
      { c: 'mrstan', t: "The very big MBA! Sit, sit. Curry chicken. No, you don't pay. You paid two years ago with that plan. Still taped by the till. Still working." },
      { choice: [
        { t: "Ask Mr. Tan how the back is.", add: { 'sophia.friendship': 1 },
          then: [{ c: 'mrtan', t: "Old. Like me. The trolley helps. My daughter helps more. Don't tell her I said that." }] },
        { t: "Leave a S$50 tip in the tips jar when she isn't looking.", cost: { money: 50 }, tag: "S$50",
          then: [{ n: "She finds it before you reach the MRT and texts you a single angry emoji, then a heart, then a photo of the S$50 taped next to your plan." }] }
      ], q: "The Tans" },
      { go: 'u10_hub' }
    ],

    u10_h_priya: [
      { place: 'cafe' },
      { n: "Priya chooses a café with plants instead of a kopitiam with folders. She looks like someone who sleeps now." },
      { if: "S.flags.c10_review", then: [{ c: 'priya', t: "The review finished in March. Two new independent directors, a restatement of one year's revenue, new disclosure policies. No villains. No headlines. A company made to explain itself. That's what we wanted." }],
        else: [{ c: 'priya', t: "Nothing's changed at Pinnacle Pay. Not yet. The concern is on record, dated and careful. Records don't expire. I've learned to be patient. I'm terrible at pottery, though, so patience has limits." }] },
      { if: "S.flags.u9_ally_exposed", then: [
        { c: 'priya', t: "And about the names. I was angry for about a month. Then my audit partner said my name on that memo was the reason she hired me for her team. So. Still annoyed. Less annoyed." },
        { choice: [
          { t: "Apologise properly. You should have asked.", add: { confidence: 1 }, set: { u10_priya_repair: true },
            then: [{ c: 'priya', t: "Accepted. Fully. No 'but'. I learned that from you, actually, the year before." }] },
          { t: "Admit you'd probably do the same again, and explain why.", add: { grades: 1 },
            then: [{ c: 'priya', t: "That's honest. I don't agree. I respect it. That's allowed too." }] }
        ], q: "Priya" }
      ], else: [
        { choice: [
          { t: "Ask what she'd tell first-years about raising a concern.", add: { grades: 1 },
            then: [{ c: 'priya', t: "Page numbers before feelings. Channels before group chats. And find one person who won't call you difficult." }] },
          { t: "Ask about the pottery.", add: { energy: 2 },
            then: [{ c: 'priya', t: "I made a bowl. It's technically a plate. Emotionally it's a bowl." }] }
        ], q: "Priya" }
      ] },
      { go: 'u10_hub' }
    ],

    u10_h_menon: [
      { place: 'menon_office' },
      { c: 'menon', t: "You have a decision due on Saturday. Everyone in this building has a decision due on Saturday. Which is yours?" },
      { n: "You tell him. He listens with his eyes closed, which used to scare you and now just means he's listening." },
      { c: 'menon', t: "Write down what you would regret more in five years: having said yes, or having said no. Then ignore the list and notice which answer you hoped to see." },
      { choice: [
        { t: "Do it, there, on one of his index cards.", set: { u10_menon_card: true }, add: { confidence: 2 },
          then: [{ n: "You write both. You look at them. Menon doesn't ask which one you hoped for. He can tell from your face." }] },
        { t: "Ask what he'd have done at your age.", add: { grades: 1 },
          then: [{ c: 'menon', t: "At your age I turned down a bank in London to study hawker centres. My mother did not speak to me for a month. I have never regretted it, and she now tells everyone I am famous. I am not." }] }
      ], q: "Menon" },
      { go: 'u10_hub' }
    ],

    u10_h_celeste: [
      { place: 'cafe' },
      { c: 'celeste', e: 'smile', t: "The restaurant with a water sommelier. As promised in August. Loser pays. We're going to argue about who's the loser for twenty minutes, and then split it." },
      { if: "S.flags.u9_twist==='shared'", then: [{ c: 'celeste', t: "I never told you. The client in August asked who found the assumption. I said your name. They wrote it down. That's why your name keeps coming up in rooms you're not in." }] },
      { choice: [
        { t: "Pay the whole bill. It's S$80 and worth every cent.", cost: { money: 80 }, set: { u10_celeste_bill: 'paid' }, tag: "S$80",
          then: [{ c: 'celeste', e: 'surprised', t: "You can't just... that's a power move. I hate it. Thank you. Lifetime series: you're ahead on dignity." }] },
        { t: "Argue for twenty minutes, then split it.", set: { u10_celeste_bill: 'split' }, add: { confidence: 1 },
          then: [{ n: "You argue for twenty-two minutes. The water sommelier takes a side. It's yours." }] }
      ], q: "The bill" },
      { go: 'u10_hub' }
    ]
  });
})();
