/* Chapter 7 (stakes upgrade) — The Almost-Date. June, internship weeks 1–3, rebuilt as an event spine.
   Parts: ch7_u.js (setup, the crisis hook, the ask, the Thursday collision, Friday verdict, the opportunity or the
          repair, week two, payday and the spending choice, the cliffhanger)
          ch7_u_work.js (ten sector crises by c6_job and their Thursday pressure beats)
          ch7_u_eve.js (the four Thursday-night promise events and the missed-promise morning)
          ch7_u_night.js (the karaoke tribunal, the duet, the almost-date walk home)
   Reads (all optional): c6_job, c6_pay, internship, intern_pay, relationship, date_with, c5_family, c5_collision→u5_collision,
          u5_misread, u5_cup_result, u6_twist, u6_deadline, u6_audition, u6_terms, u6_heart, c6_evidence, c6_marcus, c6_withdrew.
   Sets legacy: c7_paid, c7_project, c7_promise, c7_review, c7_spark, c7_complete (+ helpers c7_job, c7_pay, c7_partner,
          c7_promise_to, c7_net) and, only by deliberate mutual choice, relationship.
   Sets new: u7_crisis, u7_manager, u7_teammate, u7_evening, u7_spend, u7_spend_amt, u7_opp, u7_cliff, u7_who, u7_complete
          (+ helpers u7_job, u7_pts, u7_mgr, u7_move, u7_tm, u7_bound, u7_ktv, u7_partner_step, u7_invest_in). */
(function () {
  const P = window.PLACES, C = window.CAST;
  const place = (id, v) => { if (!P[id]) P[id] = v; };
  const cast = (id, v) => { if (!C[id]) C[id] = v; };
  place('u7_latenight', { label: 'The office after eleven · one row of lights', sheet: 'locations', cell: [1, 2], tint: 'night', blur: 2 });
  place('u7_stairwell', { label: 'Fire stairwell · level 31', sheet: 'locations', cell: [0, 1], tint: 'fluoro', blur: 3 });
  /* ids below are normally defined by the legacy story/ch7.js; guarded in case load order ever changes */
  place('c7_client', { label: 'Client site · Orchid Mart HQ, Tai Seng', sheet: 'locations', cell: [1, 2], tint: 'day', blur: 1 });
  place('c7_cc', { label: 'Little India · Community club hall', sheet: 'locations', cell: [1, 1], tint: 'party', blur: 3 });
  cast('arif', { name: 'Arif', color: '#4a6a7a', role: 'Fellow summer intern', bio: 'Engineering grad from Kuala Lumpur. Writes everything down. Shares his notes without being asked.' });
  window.NB.story.ch[7].start = 'u7_open';
})();

(function () {
  const MGR = { sp: 'daniel', ib: 'rachel', ai: 'ines', tech: 'weiling', pp: 'farah', hawkr: 'bee', hl: 'arjun', research: 'menon', noah: 'rosie', none: 'mdmkoh' };
  /* one manager line per sector: lines = { sp: '...', ... } */
  const mgr = lines => Object.keys(lines).map(k => ({ if: "S.flags.u7_job==='" + k + "'", then: [{ c: MGR[k], t: lines[k] }] }));
  const job = map => Object.keys(map).map(k => ({ if: "S.flags.u7_job==='" + k + "'", then: map[k] }));
  const workplace = () => job({ sp: [{ place: 'c7_client' }], ib: [{ place: 'office' }], ai: [{ place: 'c7_lumen' }], tech: [{ place: 'c7_tessera' }], pp: [{ place: 'c7_pinnacle' }], hawkr: [{ place: 'c7_hawkr' }], hl: [{ place: 'boardroom' }], research: [{ place: 'c7_lab' }], noah: [{ place: 'kitchen' }], none: [{ place: 'library' }] });

  STORY.scenes(7, {
    /* ================= the hook: a crisis on day three ================= */
    u7_open: [
      { fade: 'June|Week one · Wednesday · 4:52 p.m.' },
      { run: "var F=S.flags,T={sp:8500,ib:10500,ai:7000,tech:9000,pp:12000,hawkr:0,hl:10500,research:2200,noah:1800,none:0},j=F.c6_job;if(!T.hasOwnProperty(j)){j=['sp','ib','ai','tech','pp','hawkr'].indexOf(F.internship)>=0?F.internship:'none';}F.c7_job=j;F.u7_job=j;var p=F.c6_pay;if(typeof p!=='number'||isNaN(p)){p=(j===F.internship&&typeof F.intern_pay==='number')?F.intern_pay:T[j];}F.c7_pay=Math.max(0,Math.round(p||0));var d=F.date_with;F.c7_partner=(['dating','slow'].indexOf(F.relationship)>=0&&['maya','alex','sophia'].indexOf(d)>=0)?d:null;F.u7_pts=0;F.u7_mgr=(F.u6_deadline==='met'?1:(F.u6_deadline==='missed'?-1:0))+(F.u6_twist==='manager_left'?-1:0);F.u7_bound=(F.u6_terms==='renegotiated'?8:(F.u6_terms==='accepted'?-6:(F.u6_terms==='refused'?4:0)));var a=String(F.u6_audition||'');F.u7_aud=a.indexOf(':')>0?a.split(':')[1]:'none';F.u7_ktv=0;" },
      /* the released legacy graph stays addressable (and lint-reachable) through an explicit opt-in flag only */
      { if: "S.flags.u7_use_legacy===true", go: 'c7_open' },
      ...workplace(),
      { n: "Three days into the internship you have learned where the good toilets are, which lift skips floors, and that “quick question” is never, ever quick." },
      { n: "You have also, without meaning to, acquired a reputation. Everyone gets one by Wednesday. It's like a lanyard, but invisible and permanent." },
      { choice: [
        { t: "The one who asks questions. Good ones, mostly. Several per meeting.", add: { career: 1, confidence: 1 }, set: { u7_rep: 'questions' },
          then: [{ n: "On Tuesday a senior person said “good question” to you twice. On Wednesday a different senior person sighed when you raised your hand. Both are data." }] },
        { t: "The one who brought kueh for the whole floor on day one.", cost: { money: 15 }, add: { confidence: 1 }, set: { u7_rep: 'kueh' },
          then: [{ n: "Fifteen dollars of kueh lapis bought you something no MBA can: the goodwill of the people who actually know where things are." }] },
        { t: "The one nobody's quite noticed yet. You've been watching, learning, saving energy.", add: { energy: 4, grades: 1 }, set: { u7_rep: 'quiet' },
          then: [{ n: "You know who interrupts whom, who's actually in charge, and which printer jams. Nobody knows your name. That's about to change." }] }
      ], q: 'Day three' },
      { if: "S.flags.u7_rep==='questions'", then: [{ run: "S.flags.u7_bound=(S.flags.u7_bound||0)+4;" }] },
      { n: "4:52 p.m. A message, then a second one before you've read the first, then someone saying your name across the room in the tone people use for fire alarms." },
      { if: "S.flags.u6_twist==='manager_left'", then: [{ th: "And the person who hired me left on Friday. The person who inherited me has been polite in the way people are polite to furniture they didn't choose." }] },
      { if: "S.flags.u6_twist==='project_swap'", then: [{ th: "They swapped me onto this project on Monday. I'm three days behind people who are three weeks ahead." }] },
      { if: "S.flags.u6_twist==='pp_review'", then: [{ th: "And somewhere above us, an internal review is happening that nobody is allowed to mention. Everybody mentions it." }] },
      { if: "S.flags.u7_aud==='waitlist'", then: [{ th: "I came in off a waitlist. Nobody has said it out loud. I hear it anyway." }] },
      { if: "S.flags.u7_aud==='offer'", then: [{ th: "They picked me out of a live audition. Which means somebody upstairs has expectations with my name on them." }] },
      { if: "S.flags.u7_job==='sp'", go: 'u7_c_sp' },
      { if: "S.flags.u7_job==='ib'", go: 'u7_c_ib' },
      { if: "S.flags.u7_job==='ai'", go: 'u7_c_ai' },
      { if: "S.flags.u7_job==='tech'", go: 'u7_c_tech' },
      { if: "S.flags.u7_job==='pp'", go: 'u7_c_pp' },
      { if: "S.flags.u7_job==='hawkr'", go: 'u7_c_hawkr' },
      { if: "S.flags.u7_job==='hl'", go: 'u7_c_hl' },
      { if: "S.flags.u7_job==='research'", go: 'u7_c_research' },
      { if: "S.flags.u7_job==='noah'", go: 'u7_c_noah' },
      { go: 'u7_c_none' }
    ],

    /* ================= Wednesday evening: report and how late to stay ================= */
    u7_wednight: [
      { fade: 'Week one|Wednesday · 7:20 p.m.' },
      { n: "Seven-twenty. You know what's wrong, or most of it. Now someone senior needs to know that you know, in a form they can read on a phone in a lift." },
      { choice: [
        { t: "Two lines, answer first: what's wrong, what it changes, when the fix lands.", add: { career: 1 }, set: { u7_report: 'answer' }, inc: 'u7_mgr',
          then: [{ n: "The reply comes in ninety seconds: “Clear. Thanks.” Two words. In this building that's a hug." }] },
        { t: "Walk over and explain it in person, with the file open, so nothing is misread.", add: { confidence: 1, energy: -1 }, set: { u7_report: 'person' },
          then: [{ n: "Ten minutes, two questions, one nod. Slower than an email, but nobody will misremember what you said." }] },
        { t: "A careful, complete email: method, caveats, three attachments.", add: { grades: 1 }, set: { u7_report: 'essay' },
          then: [{ n: "It's thorough. It's also eleven paragraphs. The reply, at 10 p.m.: “What's the answer?” Ah." }] }
      ], q: 'Telling them' },
      { choice: [
        { t: "Stay until the fix is solid, however late that is.", add: { energy: -8, career: 1 }, set: { u7_wedlate: 'stay' }, inc: 'u7_pts',
          then: [{ n: "You leave at 11:40, the last light on the floor. The fix is solid. You are not. The security guard says “good night” like he means “go home”." }] },
        { t: "Get it to a safe stopping point by nine, then go home and sleep. Fresh eyes tomorrow.", add: { energy: 2 }, set: { u7_wedlate: 'nine' },
          then: [{ th: "Tired me makes mistakes. Tired me made this mistake, probably. Home." }] },
        { t: "Take it home and finish on the sofa with Noah's commentary.", add: { energy: -4, 'noah.friendship': 1 }, set: { u7_wedlate: 'sofa' },
          then: [{ n: "You work at the coffee table. Noah narrates your progress like a nature documentary. You get most of it done, and laugh more than you'd have laughed at the office." }] }
      ], q: '7:20 p.m.' },
      { go: 'u7_ask' }
    ],

    /* ================= Wednesday night: the ask ================= */
    u7_ask: [
      { fade: 'Week one|Wednesday · 9:46 p.m.' },
      { place: 'corridor' },
      { n: "You get home with the crisis still running in your head like a song you hate. Noah is on the corridor in his graduation gown, which he has worn at home every day since May “to get our money's worth”." },
      { c: 'noah', e: 'smile', t: "You have the face. The face of someone whose spreadsheet has betrayed them. Sit. I have kaya toast and no solutions." },
      { n: "His phone lights up on the step between you: a +60 number. He turns it face down without looking, which is how you know he's looked." },
      { choice: [
        { t: "Tell him about the crisis. All of it, including the part that might be your fault.", add: { 'noah.trust': 2, energy: 2 }, set: { u7_wed: 'told' },
          then: [{ c: 'noah', e: 'laugh', t: "So the problem is a number, the number is wrong, and you found it before anyone else did. In engineering we call that “doing your job”. In consulting I believe it's called “a learning”." }] },
        { t: "“Who keeps calling from Malaysia?”", add: { 'noah.trust': 3 }, set: { u7_wed: 'noah', c7_noah_hint: true },
          then: [{ c: 'noah', e: 'sad', t: "My dad. And a distributor in Penang who says the word “scale” like it's a prayer. I'm not ready. Ask me in a month. I'll have an answer or a better excuse." }] },
        { t: "Eat the toast in silence. Some nights company is the whole conversation.", add: { energy: 4, 'noah.friendship': 2 }, set: { u7_wed: 'quiet' },
          then: [{ n: "Two slices, one corridor, the hum of forty aircon units. It helps more than it should." }] }
      ], q: 'The corridor' },
      { if: "S.flags.c7_partner", go: 'u7_ask_partner' },
      { go: 'u7_ask_friends' }
    ],
    u7_ask_partner: [
      { n: "Then your phone, and the one name that makes your shoulders drop an inch." },
      { if: "S.flags.c7_partner==='maya'", then: [
        { set: { u7_who: 'maya' } },
        { sms: 'maya', t: "ok I can't wait till the weekend. NEWS. a real client. a sangeet. tomorrow. 200 guests at a community club in Little India and I am the person with the clipboard" },
        { sms: 'maya', t: "I'm not asking you to help. I'm asking you to be there at 7 so when I look up from the clipboard there's a face I know. that's it. that's the whole ask" }
      ] },
      { if: "S.flags.c7_partner==='alex'", then: [
        { set: { u7_who: 'alex' } },
        { sms: 'alex', t: "so. i signed up for an open mic. tomorrow 8:15. five minutes of stand-up about running a start-up that might die. it's called “Hawkr: A Tragedy In Three Acts”" },
        { sms: 'alex', t: "sit where i can see you? if nobody laughs i need one face that's laughing out of loyalty" }
      ] },
      { if: "S.flags.c7_partner==='sophia'", then: [
        { set: { u7_who: 'sophia' } },
        { sms: 'sophia', t: "My father cooks his last service at the old stall tomorrow. Seven o'clock. The lease is ending and his back has decided for him." },
        { sms: 'sophia', t: "I don't ask for things. I'm asking. Come. You don't have to say anything clever. Just stand next to me." }
      ] },
      { if: "S.flags.u5_collision==='exam' || S.flags.u5_collision==='dropped'", then: [{ th: "In October, when it was exams versus a promise, I didn't choose the promise. We both remember." }] },
      { if: "S.flags.u5_collision==='promise' || S.flags.u5_collision==='helped'", then: [{ th: "In October I found a way to show up. I can do it again. Probably. Hopefully." }] },
      { choice: [
        { t: "“I'll be there. Seven. Write it in pen.”", add: { confidence: 1 }, set: { c7_firm: true, u7_promise_type: 'firm' },
          run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+2);}",
          then: [{ n: "A heart comes back. Then a second one, smaller, like an afterthought that isn't." }] },
        { t: "“I'll be there. There's a fire at work, so if it goes wrong I'll tell you early, not late.”", add: { confidence: 1 }, set: { c7_firm: false, u7_promise_type: 'honest' },
          run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+3);}",
          then: [{ n: "“Early, not late. I can work with honest.” A pause, then: “Don't make me use it.”" }] },
        { t: "Call instead of texting. Hear what this actually means to them.", add: { energy: -1 }, set: { c7_firm: true, u7_promise_type: 'called' },
          run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+2);S.rel[k].romance=Math.min(100,S.rel[k].romance+1);}",
          then: [
            { if: "S.flags.u7_who==='maya'", then: [{ c: 'maya', e: 'shy', t: "It means if this goes well, I stop saying “I want to do events” and start saying “I do events”. It means a lot. Also I'm going to throw up." }] },
            { if: "S.flags.u7_who==='alex'", then: [{ c: 'alex', e: 'smile', t: "It means I've been funny for other people my whole life and I want to find out if I'm funny on purpose. Also there's a two-drink minimum, so it means debt." }] },
            { if: "S.flags.u7_who==='sophia'", then: [{ c: 'sophia', t: "It means thirty-one years of my father standing at that wok. I'd like someone there who'll remember it with me. That's all." }] }
          ] }
      ], q: 'The promise' },
      { choice: [
        { t: "Send something silly to make them laugh before bed.", add: { energy: 1 }, set: { u7_wed_flirt: 'silly' },
          run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2);}",
          then: [{ n: "A photo of Noah's graduation gown, captioned “my emotional support academic”. Three crying-laughing faces come back." }] },
        { t: "Send something honest: “I'm proud of you. That's not a small thing to me.”", set: { u7_wed_flirt: 'soft' },
          run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+2);}",
          then: [{ n: "The typing bubble appears, disappears, appears. Finally: “stop it. ok don't stop it.”" }] },
        { t: "Put the phone down. You need four hours of sleep more than a perfect reply.", add: { energy: 4 }, set: { u7_wed_flirt: 'sleep' } }
      ], q: 'Before bed' },
      { go: 'u7_thu' }
    ],
    u7_ask_friends: [
      { n: "Then your phone does the thing it does when everyone you know has the same idea at the same time." },
      { sms: 'maya', t: "help. I have a real client. a sangeet tomorrow, 7pm, Little India. 200 guests. come be a face I know?? no helping. just existing nearby" },
      { sms: 'alex', t: "doing an open mic tomorrow 8:15. five minutes about start-up failure. need one person to laugh out of loyalty. you're loyal right" },
      { sms: 'sophia', t: "My father's last service at the old stall is tomorrow at seven. I'm not sending this to many people." },
      { c: 'noah', e: 'surprised', t: "Oh, and my Thursday market launch is tomorrow. Seven. The banner says ROSIE & NOAH in letters you can see from space. I said you'd run the till. I said it before I asked. Sorry. Also: please." },
      { th: "Four Thursdays. One me. And a crisis that might eat the evening anyway." },
      { if: "S.flags.u6_heart==='solo'", then: [{ th: "Since February I've been saying no to things to protect my time. Maybe it's time to say yes to one person properly." }] },
      { if: "S.flags.u6_heart==='surprise'", then: [{ th: "After February's surprise I promised myself I'd turn up more for the people who turn up for me." }] },
      { choice: [
        { t: "Maya's sangeet. Her first paying client.", set: { u7_who: 'maya' }, add: { 'maya.friendship': 2 }, tag: 'Maya' },
        { t: "Alex's open mic. Five minutes he's terrified of.", set: { u7_who: 'alex' }, add: { 'alex.friendship': 2 }, tag: 'Alex' },
        { t: "Sophia's father's last service. She doesn't ask for things.", set: { u7_who: 'sophia' }, add: { 'sophia.trust': 2 }, tag: 'Sophia' },
        { t: "Noah's market launch. He's been building it for a year.", set: { u7_who: 'noah' }, add: { 'noah.friendship': 2 }, tag: 'Noah' }
      ], q: 'Whose Thursday?' },
      { if: "S.flags.u5_misread && S.flags.u5_misread===S.flags.u7_who && !S.flags.u5_misread_fixed", then: [{ th: "And it's the person I still haven't untangled things with since October. Maybe that's why I picked them. Maybe showing up says what I couldn't." }] },
      { choice: [
        { t: "Promise firmly: “I'll be there. Seven. Count on it.”", set: { c7_firm: true, u7_promise_type: 'firm' },
          run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2);}" },
        { t: "Promise honestly: “I'll be there unless work explodes, and if it does I'll tell you by five.”", set: { c7_firm: false, u7_promise_type: 'honest' },
          run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+3);}" }
      ], q: 'The promise' },
      { choice: [
        { t: "Reply to the other three with a real reason and a real alternative (“brunch Sunday, my treat”).", add: { confidence: 1 }, set: { u7_others: 'kind' },
          then: [{ n: "Three replies. Two hearts and a Noah voice note that is just him saying “betrayal” in six accents. He's fine." }] },
        { t: "Reply “sorry, can't, work!” to all three and go to sleep.", add: { energy: 3 }, set: { u7_others: 'brief' },
          then: [{ n: "Efficient. Slightly cold. You'll see it on their faces next week, a little." }] },
        { t: "Tell everyone you'll “try to swing by” all four. You absolutely cannot.", add: { confidence: -1 }, set: { u7_others: 'overpromise' },
          then: [{ th: "Four events, one evening, one crisis. I have just made four promises out of one. Brilliant." }] }
      ], q: 'Saying no kindly' },
      { go: 'u7_thu' }
    ],

    /* ================= Thursday: pressure, then the collision ================= */
    u7_thu: [
      { fade: 'Week one|Thursday · 10:05 a.m.' },
      ...workplace(),
      { if: "S.flags.u7_job==='sp'", go: 'u7_p_sp' },
      { if: "S.flags.u7_job==='ib'", go: 'u7_p_ib' },
      { if: "S.flags.u7_job==='ai'", go: 'u7_p_ai' },
      { if: "S.flags.u7_job==='tech'", go: 'u7_p_tech' },
      { if: "S.flags.u7_job==='pp'", go: 'u7_p_pp' },
      { if: "S.flags.u7_job==='hawkr'", go: 'u7_p_hawkr' },
      { if: "S.flags.u7_job==='hl'", go: 'u7_p_hl' },
      { if: "S.flags.u7_job==='research'", go: 'u7_p_research' },
      { if: "S.flags.u7_job==='noah'", go: 'u7_p_noah' },
      { go: 'u7_p_none' }
    ],
    u7_collide: [
      { fade: 'Week one|Thursday · 1:10 p.m.' },
      { n: "Lunch. In theory. In practice, a window of forty minutes in which you could eat, or work, or do the thing you've been not-doing all morning." },
      { choice: [
        { t: "Sandwich at the desk. Every minute now is a minute you won't need at 6 p.m.", add: { energy: -2 }, set: { u7_lunch: 'desk' }, inc: 'u7_pts',
          then: [{ n: "Egg mayo over a keyboard. Not your proudest meal. But the appendix is done by two." }] },
        { t: "Text the person you promised: “Still on for tonight. Tell me one thing you're nervous about.”", set: { u7_lunch: 'text' },
          run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+2);}",
          then: [{ n: "The reply is long, funny and slightly frightened. You read it twice. Whatever happens at 4:40, they know you were thinking about them at 1:10." }] },
        { t: "Proper lunch, outside, away from the screen. You'll think better.", add: { energy: 5 }, set: { u7_lunch: 'out' },
          then: [{ n: "Chicken rice in the open air. Halfway through, the answer to a problem you'd been staring at all morning just walks into your head, uninvited. Thinking is weird." }] }
      ], q: '1:10 p.m.' },
      { fade: 'Week one|Thursday · 4:40 p.m.' },
      { n: "Thursday afternoon has a particular light: golden, tired, full of people quietly checking whether it's acceptable to leave yet. You are not one of them." },
      { if: "S.flags.u7_pts>=4", then: [{ th: "The hard part is done. What's left is checking, formatting and one ugly appendix. Three hours, maybe." }] },
      { if: "S.flags.u7_pts>=2 && S.flags.u7_pts<4", then: [{ th: "Most of it is fixed. Most. There's a version of tonight where I finish at nine. There's another where I finish at two." }] },
      { if: "S.flags.u7_pts<2", then: [{ th: "I'm still not sure I've found the whole problem. That's the worst kind of deadline: the one where you don't know how big it is." }] },
      ...mgr({ sp: "Steering committee's still nine tomorrow. I need the corrected page four and a back-up slide tonight. How are we looking?",
        ib: "Victor wants the revised covenant table and the downside case before committee. Tonight. How long?",
        ai: "Siam's CFO wants a written explanation before the call. Something a procurement person can read. Tonight, if you can.",
        tech: "Hana wants the corrected test read-out by seven tomorrow morning. Not the pretty version. The true version.",
        pp: "The board pack locks at nine. I need your dashboard, properly labelled, by the time I leave. Which is never, apparently.",
        hawkr: "Refunds are going out. I need the incident note and the unit economics page for the investor update by nine. Honest numbers.",
        hl: "The founder lands at seven tonight. The partner wants the revised market sizing in the pre-read before dinner. Can you?",
        research: "Melbourne's morning is our seven a.m. I promised them a clean dataset. Please make me a truthful man.",
        noah: "Re-heat, re-fill, re-seal, re-label. A hundred and twenty jars by nine. Noah is crying into the shallots. Professionally.",
        none: "My sons meet nine o'clock tomorrow. I want the correct memo tonight. One page. Correct this time. I am old, not patient." }),
      { if: "S.flags.u7_who==='maya'", then: [{ sms: 'maya', t: "doors at 7!! the aunties have arrived EARLY. I have a clipboard and a headset. I look like air traffic control. see you soon??" }] },
      { if: "S.flags.u7_who==='alex'", then: [{ sms: 'alex', t: "i'm on 4th. 8:15. i have rewritten the opening nine times. it's now just the word “so”. see you there?" }] },
      { if: "S.flags.u7_who==='sophia'", then: [{ sms: 'sophia', t: "He's already at the stall. He's wiping the counter he's going to hand back on Monday. See you at seven." }] },
      { if: "S.flags.u7_who==='noah'", then: [{ sms: 'noah', t: "TILL TRAINING AT 6:45. The till is a biscuit tin. The training is me saying “don't lose the biscuit tin”." }] },
      { if: "S.flags.u7_promise_type==='honest'", then: [{ th: "I said I'd tell them early if it went wrong. Four-forty is early. Five is the line." }] },
      { choice: [
        { t: "Set a boundary: tell them exactly what they'll get and when, and that you're leaving at 6:30.", add: { energy: -2 }, tag: 'Boundary',
          then: [
            { check: { stat: ['confidence', 'career'], dc: 46, bonus: 0, label: 'Confidence + Career',
              pass: [
                { n: "You lay it out like a project plan: what's done, what's left, the core tonight by six, the final polish at seven tomorrow. A pause. Then: “That works. Thanks for telling me at four-forty instead of nine p.m.”" },
                { set: { u7_evening: 'kept', c7_promise: 'kept', u7_bound_ok: true, u7_nightshift: true } }, { inc: 'u7_mgr' }
              ],
              fail: [
                { n: "“I hear you. But the time isn't mine to move.” Then, more kindly: “Can you at least get the core done before you go?”" },
                { set: { u7_bound_fail: true } }
              ] } }
          ] },
        { t: "Negotiate with them instead: you'll miss the start, not the part that matters.", add: { energy: -2 }, set: { u7_evening: 'negotiated', c7_promise: 'renegotiated', u7_nightshift: true }, tag: 'Negotiate',
          then: [{ n: "The call is short and honest. “I'll miss the beginning. I won't miss the bit that matters.” A pause on the other end, then: “Which bit is that?” You'd better find out." }] },
        { t: "Ask the colleague you fixed the file with to take the appendix so you can both leave by seven.", req: { flag: 'u7_ally_ok', why: 'Needs: you fixed the problem together with your teammate' }, add: { energy: -3 }, set: { u7_evening: 'helped', c7_promise: 'kept', c7_project: 'shared' }, tag: 'Teamwork',
          then: [{ n: "“You put my name back on the file yesterday,” they say. “Give me the appendix.” Two people, one checklist, ninety minutes. At 6:35 the draft goes out with both names on it." }] },
        { t: "Text Sophia: “Twenty minutes of your brain for a month of chicken rice?”", if: "S.flags.u7_who!=='sophia' && S.flags.c7_partner!=='sophia'", req: { 'sophia.friendship': 22 }, add: { energy: -3 }, set: { u7_evening: 'helped', c7_promise: 'kept', u7_owe_sophia: true }, tag: 'Call in a favour',
          run: "if(S.rel.sophia){S.rel.sophia.trust=Math.min(100,S.rel.sophia.trust+2);}",
          then: [{ sms: 'sophia', t: "Send it. ...Your formula in row 40 references itself. Fixed. Your chart axis lies. Fixed. You owe me thirty chicken rice. I am keeping a ledger." }] },
        { t: "Stay until it's done. Send the apology now, while it's still early.", add: { career: 2, energy: -6 }, set: { u7_evening: 'missed', c7_promise: 'broken', c7_project: 'delivered' }, tag: 'Work first',
          then: [{ n: "You type the message three times. “I'm so sorry. Work crisis. I'll make it up to you.” It looks exactly like what it is." }] },
        { t: "You're running on fumes. Send what you have at six, clearly marked as a draft, and go.", if: "S.stats.energy < 35", add: { energy: 3, career: -1 }, set: { u7_evening: 'kept', c7_promise: 'kept', c7_project: 'late' }, tag: 'Exhausted',
          then: [{ n: "It's the honest call for the state you're in. The reply is “OK” with no punctuation, which is its own kind of review." }] }
      ], q: 'Thursday, 4:40 p.m.' },
      { if: "S.flags.u7_bound_fail", then: [
        { choice: [
          { t: "Agree: the core before you leave, the polish at 7 a.m. You'll be late, but you'll be there.", add: { energy: -4 }, set: { u7_evening: 'negotiated', c7_promise: 'renegotiated', u7_nightshift: true },
            then: [{ n: "You work like the building's on fire, which, professionally, it is." }] },
          { t: "Ask your teammate for an hour.", req: { flag: 'u7_ally_ok', why: 'Needs: you fixed the problem together with your teammate' }, add: { energy: -3 }, set: { u7_evening: 'helped', c7_promise: 'kept', c7_project: 'shared' },
            then: [{ n: "They say yes before you've finished asking. You owe them lunch. Possibly a lifetime of lunches." }] },
          { t: "Give in. Stay. Send the apology.", add: { career: 1, energy: -6 }, set: { u7_evening: 'missed', c7_promise: 'broken', c7_project: 'delivered' } }
        ], q: 'Plan B' }
      ] },
      { if: "S.flags.u7_nightshift && (S.flags.u7_pts||0) < 2", then: [
        { check: { stat: ['energy', 'grades'], dc: 52, label: 'Energy + Academics (late shift, problem still open)',
          pass: [{ set: { c7_project: 'delivered' } }],
          fail: [{ set: { c7_project: 'late' } }] } }
      ] },
      { if: "S.flags.u7_nightshift && (S.flags.u7_pts||0) >= 2", then: [
        { check: { stat: ['energy', 'grades'], dc: 40, label: 'Energy + Academics (late shift)',
          pass: [{ set: { c7_project: 'delivered' } }],
          fail: [{ set: { c7_project: 'late' } }] } }
      ] },
      { run: "var F=S.flags;F.c7_promise_to=F.u7_who;if(!F.c7_project)F.c7_project='delivered';" },
      { if: "S.flags.u7_evening!=='missed'", then: [
        { choice: [
          { t: "Grab a taxi. S$18 buys you twenty minutes.", cost: { money: 18 }, set: { u7_travel: 'taxi' },
            then: [{ n: "The uncle drives like he knows it matters. You arrive with your shirt untucked and your heart rate at “cardio”. Twenty minutes, bought and paid for." }],
            run: "var k=S.flags.u7_who;if(S.rel[k]){S.rel[k].friendship=Math.min(100,S.rel[k].friendship+1);}" },
          { t: "MRT and a fast walk. Free, and you can answer one more email on the train.", add: { career: 1, energy: -1 }, set: { u7_travel: 'mrt' },
            then: [{ n: "Two emails, three stations, one sprint up an escalator that isn't moving. You make it. Barely, beautifully." }] }
        ], q: 'Getting there' }
      ] },
      { if: "S.flags.u7_evening==='missed'", go: 'u7_missed' },
      { if: "S.flags.u7_who==='maya'", go: 'u7_ev_maya' },
      { if: "S.flags.u7_who==='alex'", go: 'u7_ev_alex' },
      { if: "S.flags.u7_who==='sophia'", go: 'u7_ev_sophia' },
      { go: 'u7_ev_noah' }
    ],

    /* ================= Friday: the verdict ================= */
    u7_fri: [
      { fade: 'Week one|Friday · 8:58 a.m.' },
      ...workplace(),
      { run: "var F=S.flags,p=F.u7_pts||0;if(F.c7_project==='late'){F.u7_crisis='missed';}else if(p>=3&&F.u7_move!=='patch'){F.u7_crisis='solved';}else if(p>=4){F.u7_crisis='solved';}else{F.u7_crisis='escalated';}" },
      { if: "S.flags.u7_nightshift && S.flags.c7_project!=='late'", then: [{ n: "You finished at 2:40 a.m. and re-read it at seven. It holds. Your eyes do not." }, { add: { energy: -4 } }] },
      { if: "S.flags.c7_project==='late'", then: [{ n: "At 1:30 a.m. you fell asleep on the keyboard and woke to a page of the letter j. The fix went out at 9:20. Twenty minutes after the meeting started." }] },
      { if: "S.flags.u7_crisis==='solved'", then: [{ n: "Nine o'clock. The corrected numbers are on the screen, and the room does that rare, wonderful thing: it stops arguing about whether they're right and starts arguing about what to do." }] },
      { if: "S.flags.u7_crisis==='escalated'", then: [{ n: "Nine o'clock. The numbers on the screen are right, mostly, because at some point last night your manager took the wheel. You helped. You did not drive." }] },
      { if: "S.flags.u7_crisis==='missed'", then: [{ n: "Nine o'clock. The old numbers are on the screen, because the new ones aren't in anyone's inbox yet. You watch someone senior say “we'll come back to you on that” with a face like a closing door." }] },
      { choice: [
        { t: "When they turn to you, lead with the answer: what changed, what it means, what to do.", if: "S.flags.u7_crisis!=='missed'", add: { confidence: 2, career: 1 }, set: { u7_meeting: 'answer' },
          then: [
            { check: { stat: ['confidence', 'grades'], dc: 48, bonus: 0, label: 'Confidence + Academics',
              pass: [{ n: "Thirty seconds, three sentences, no apologies. Someone writes down what you said. Someone else asks you a follow-up only the author could answer, and you answer it." }, { inc: 'u7_mgr' }],
              fail: [{ n: "You start with the answer and drift into the methodology. Halfway through the second caveat you see eyes glaze. Your manager rescues you with “the short version is”. Fine. Survivable." }] } }
          ] },
        { t: "Own the error plainly before anyone asks: what went wrong and what you've changed so it can't again.", add: { confidence: 1, career: 1 }, set: { u7_meeting: 'owned' },
          then: [{ n: "It costs you something to say it out loud in that room. It buys more. A senior person nods slowly, the nod of someone who has been on the other side of that sentence." }, { inc: 'u7_mgr' }] },
        { t: "Say your teammate's name when the fix comes up. They found half of it.", if: "S.flags.u7_tm==='together'", add: { career: 1 }, set: { u7_meeting: 'credit' },
          then: [{ n: "Your teammate goes pink. Your manager clocks it, the way managers clock who shares credit and who hoards it. It goes in a mental file. A good one." }, { inc: 'u7_mgr' }] },
        { t: "Let your manager present. Take notes. Speak only if asked.", add: { energy: 2 }, set: { u7_meeting: 'quiet' },
          then: [{ n: "Nobody asks. The meeting moves on. It's safe, and safe has never once been remembered." }] }
      ], q: 'The nine o’clock' },
      { run: "var F=S.flags,m=F.u7_mgr||0;m+=F.u7_crisis==='solved'?2:(F.u7_crisis==='escalated'?1:-2);if(F.u7_move==='escalate')m+=1;if(F.u7_move==='patch')m-=2;if(F.c7_project==='shared')m+=1;F.u7_manager=m>=4?'trust':(m>=1?'neutral':'doubt');F.c7_review=F.u7_manager==='trust'?'strong':(F.u7_manager==='neutral'?'solid':'mixed');F.u7_mscore=m;" },
      { if: "S.flags.u7_manager==='trust'", then: [
        ...mgr({ sp: "That was the save of the week. Don't let it go to your head. Let it go to your CV.",
          ib: "Victor read your covenant note and said one word. The word was “good”. I've worked here four years and he's said it to me twice.",
          ai: "Siam renewed. Two years. Their CFO said, and I quote, “the intern who understood our calendar”. You are now a feature.",
          tech: "Hana took the rocket emoji off the slide. She said that's the highest compliment she can give a dataset.",
          pp: "The appendix is in the board pack. Labelled. Somebody upstairs didn't like it. I did. That's two opinions and one of them pays you.",
          hawkr: "Refunds out by ten, apology posted by eleven, three uncles sent us kopi. I didn't know an incident could end in kopi.",
          hl: "The partner used your bottom-up number. The founder argued for twenty minutes and then agreed with you. Nobody agrees with the partner.",
          research: "Melbourne says it is the cleanest correction note they have received. I said naturally. Inside I said thank goodness.",
          noah: "Six hundred jars. Zero pop. You saved my business and my sleep. Noah also, but mostly me.",
          none: "My sons say the memo is correct. The engineer one says it is “annoyingly clear”. From him this is a medal." })
      ] },
      { if: "S.flags.u7_manager==='neutral'", then: [
        ...mgr({ sp: "We got there. Next time come to me at hour one, not hour six. Or come at hour six with the answer. Either.",
          ib: "It's right now. That's what matters. Victor won't remember how close it was. I will.",
          ai: "We're still talking to Siam. That's a win, in the sense that a near miss is a kind of hit.",
          tech: "The test read-out is honest now. Hana's annoyed but not at you. Mostly not at you.",
          pp: "The pack went in. Not everything I wanted, more than I feared. Thank you for not making it worse.",
          hawkr: "We survived. The investor update says “incident” instead of “disaster”. Progress.",
          hl: "The partner softened the number. Not as much as you did. We'll see who was right in five years.",
          research: "The correction is adequate. Adequate is my second-highest grade. Do not ask me the first.",
          noah: "Most jars good. Some jars late. Brew & Bao grumbled and paid. Rosie says “not bad”.",
          none: "Correct, finally. Next time correct first time. Then I tell my friends about you." })
      ] },
      { if: "S.flags.u7_manager==='doubt'", then: [
        ...mgr({ sp: "Let's talk properly on Monday. I need to know I can send you into a client room. Right now I don't.",
          ib: "Victor asked me who built the table. I told him. I'm not sure I did you a favour.",
          ai: "Siam is “reviewing their options”. I need you to understand what that sentence costs a company our size.",
          tech: "Hana presented a number we now have to walk back. In product, walking back is expensive. Monday, let's talk.",
          pp: "The clean version went in. I'm not angry with you. I'm angry. Those are different. Monday.",
          hawkr: "We're out of the woods. We're also out of some trust. Bee doesn't do HR, Bee does honesty. Monday.",
          hl: "The partner had to correct himself in front of the founder. He'll remember that longer than either of us would like.",
          research: "Melbourne found the error before you told them. That is the order I specifically wished to avoid.",
          noah: "Some jars missed the truck. Brew & Bao wants a discount. I am disappointed, which is worse than angry.",
          none: "My sons laughed at my memo. Nobody laughs at Koh Bakery. I pay half. We talk again when it is fixed." })
      ] },
      { if: "S.flags.u7_job==='none' && !S.flags.u7_fee_paid", then: [
        { if: "S.flags.u7_manager==='doubt'", then: [{ add: { money: 200 } }, { toast: 'Freelance fee paid · S$200 of S$400' }], else: [
          { if: "S.flags.u7_crisis==='solved'", then: [{ add: { money: 400 } }, { toast: 'Freelance fee paid · S$400' }], else: [{ add: { money: 320 } }, { toast: 'Freelance fee paid · S$320 (late-fix discount)' }] }
        ] },
        { set: { u7_fee_paid: true } }
      ] },
      { fade: 'Week one|Friday · 4:15 p.m.' },
      { n: "By four o'clock everything has the loose, end-of-week hum of people who have mentally left for the weekend. Somebody brings in a box of kueh for no reason. You take a pink one." },
      { choice: [
        { t: "While the dust is settling, ask what the next big piece of work could be.", add: { career: 2 }, set: { u7_friday: 'ask' },
          then: [
            { if: "S.flags.u7_manager==='doubt'", then: [{ n: "“Let's get through next week first.” Fair. Not a no. Not a yes." }], else: [{ n: "“Let me think about it over the weekend.” On Monday there's an email with your name next to something bigger. Asking works more often than people think." }] }
          ] },
        { t: "Thank the people who helped this week, by name, in person.", add: { career: 1, confidence: 1 }, set: { u7_friday: 'thanks' },
          then: [{ n: "It takes ten minutes. Three people look genuinely surprised. One says, “Nobody ever does that.” Now somebody does." }] },
        { t: "Log off at five sharp. You've earned a real Friday.", add: { energy: 6 }, set: { u7_friday: 'rest' },
          then: [{ n: "You walk out into the late-afternoon heat and the city feels, for the first time all week, like it belongs to you again." }] }
      ], q: 'Friday afternoon' },
      { if: "S.flags.u7_crisis==='missed' || S.flags.u7_manager==='doubt'", go: 'u7_repair' },
      { go: 'u7_opp' }
    ],

    /* ================= the win's price: a promising opportunity with a personal cost ================= */
    u7_opp: [
      { fade: 'Week two|Monday · 6:10 p.m.' },
      ...workplace(),
      ...mgr({ sp: "The client wants a working session this Saturday at noon. Just me, their COO, and whoever understands page four. That's you.",
        ib: "Victor wants you on a live deal. It kicks off Saturday at noon. Interns don't usually get live deals. Usually.",
        ai: "Siam wants a workshop with their finance team, Saturday noon, to show them the fix. They asked for you by name. By name!",
        tech: "The regional VP wants a walk-through of the test design on Saturday at noon, before her flight. Hana says you should run it.",
        pp: "Board Q&A prep, Saturday noon. Farah's request, not Marcus's. If someone asks about the appendix, I'd like you in the room.",
        hawkr: "Saturday at noon, the uncles' apology tour. Five hawker centres, one van, free kopi for everyone we double-charged. I need a face that can say sorry in numbers.",
        hl: "The founder wants a follow-up with the partner on Saturday at noon. Bottom-up model, live. The partner wants you to drive the spreadsheet.",
        research: "Melbourne proposes a video call Saturday at noon to discuss authorship. Yours. They are considering adding your name. Consider being there.",
        noah: "Brew & Bao's second outlet opens Saturday. Noon. They want the person who fixed the jars at the launch table.",
        none: "My friend runs laundry shops. He wants the same memo, for socks. He meets Saturday, noon only. He is a very busy man with very many socks." }),
      { n: "Saturday at noon. You check your calendar, though you already know what it says." },
      { if: "S.flags.c5_family==='pressure'", then: [{ sms: 'mum', t: "Reminder: Dad's 60th, Saturday 12 noon your time, the whole family on video. Your aunty will be there. Wear a shirt. She will ask about salary. Be strong." }] },
      { if: "S.flags.c5_family!=='pressure'", then: [{ sms: 'mum', t: "Reminder: Dad's 60th, Saturday 12 noon your time, the whole family on video. He pretends he doesn't care. He has asked me four times if you'll be on it." }] },
      { th: "Of course. Of course it's that Saturday. Of course it's noon." },
      { choice: [
        { t: "Take the opportunity. Call Dad on Friday night instead, and explain.", add: { career: 3, confidence: 1 }, set: { u7_opp: 'took', u7_opp_cost: 'family' }, tag: 'Career',
          then: [
            { c: 'mum', t: "(on Friday night) He says he understands. He says it twice, which means he's practising. Go and be brilliant. Send him a photo of you being brilliant." },
            { th: "He understands. That's almost worse." }
          ] },
        { t: "Take it, and ask for forty minutes out at noon for the family call.", add: { energy: -2 }, set: { u7_opp: 'both' }, tag: 'Negotiate',
          then: [
            { check: { stat: ['confidence', 'career'], dc: 50, bonus: 0, label: 'Confidence + Career',
              pass: [
                { n: "“Forty minutes at noon, then I'm all yours until six.” A pause. “Family's family. Go.” At noon you are on the fire stairs with your laptop, and your father is pretending not to cry at a cake shaped like a fish." },
                { place: 'u7_stairwell' },
                { c: 'mum', t: "He saw you on the screen and said “there's my boss”. He means you. He's been calling you that to the neighbours. Don't tell him I told you." },
                { add: { career: 2, confidence: 2 } }
              ],
              fail: [
                { n: "“It's a working session. People need you in the room.” So at noon you take the call from a toilet cubicle, whispering happy birthday over the hand dryer." },
                { c: 'mum', t: "Why are you in a wind tunnel? ...Never mind. He's smiling. He heard you. That's enough." },
                { add: { career: 1 } }, { set: { u7_opp_cost: 'awkward' } }
              ] } }
          ] },
        { t: "Decline, and ask for the next one: “I've got a family commitment I won't move. Put me on the follow-up.”", add: { confidence: 2, energy: 3 }, set: { u7_opp: 'declined' }, tag: 'Family',
          then: [
            { n: "There's a beat where you can't read the reply. Then: “Fair. I'll find someone. Next one's yours.” Someone else gets Saturday. You get your father's face when you appear on screen in a paper party hat." },
            { run: "var F=S.flags;if(F.u7_manager==='trust'&&(F.u7_mscore||0)<5){F.u7_manager='neutral';F.c7_review='solid';}" },
            { c: 'mum', t: "He saw you and put his reading glasses on so he could see you properly. Then he forgot what he was going to say. Sixty years old and you still do that to him." }
          ] }
      ], q: 'Saturday at noon' },
      { if: "S.flags.u7_opp==='took'", then: [
        { fade: 'Week two|Saturday · 12:00 p.m.' },
        { n: "At noon you're in the room, on, sharp, useful. At 12:04 your phone buzzes face-down with forty-one messages from the family group chat. You don't look until 6 p.m." },
        { n: "When you do: a video of your father blowing out candles while your aunty asks the camera, “Where is the one in Singapore?”" },
        { choice: [
          { t: "Record him a proper message tonight. Two minutes, no work talk.", add: { confidence: 1 }, set: { u7_dad: 'video' },
            then: [{ sms: 'mum', t: "He watched it six times. Then he made me watch it. Then he made the neighbour watch it." }] },
          { t: "Send flowers to the house with a card that says “from your boss”.", cost: { money: 45 }, set: { u7_dad: 'flowers' },
            then: [{ sms: 'mum', t: "Flowers?! He is pretending they are for me. He has moved them to his desk." }] },
          { t: "Send a thumbs up to the chat. You're too tired to be a good child tonight.", add: { energy: 3 }, set: { u7_dad: 'brief' } }
        ], q: 'Forty-one messages' }
      ] },
      { fade: 'Week two|Sunday · 10:30 a.m.' },
      { place: 'room' },
      { n: "Sunday morning. The first one in two weeks with nothing scheduled in it. It feels suspicious, like a room that's too quiet in a horror film." },
      { choice: [
        { t: "Sleep until your body files a formal thank-you note.", add: { energy: 8 }, set: { u7_sunday: 'sleep' } },
        { t: "Brunch with the cohort at the Tiong Bahru place everyone pretends not to queue for.", cost: { money: 25 }, add: { 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1, energy: -1 }, set: { u7_sunday: 'brunch' },
          then: [{ n: "Two hours, nine people, one shared opinion that the eggs are overpriced and worth it. You hear three internship horror stories worse than yours. It helps more than it should." }] },
        { t: "Read something that isn't about work. A whole chapter. On paper.", add: { energy: 5, grades: 1 }, set: { u7_sunday: 'read' },
          then: [{ th: "A novel. On paper. With no hyperlinks. I've forgotten how quiet my head can get." }] }
      ], q: 'A Sunday with nothing in it' },
      { go: 'u7_week2' }
    ],

    /* ================= the loss's road back: a repair sequence ================= */
    u7_repair: [
      { fade: 'Week two|Monday · 8:30 a.m.' },
      ...workplace(),
      { n: "The fifteen-minute conversation in the smallest room on the floor, the one everyone calls the confession booth. The whiteboard still has someone else's action items from 2023." },
      { th: "Listen first. Don't defend. Don't nod like a bobblehead. Breathe like a normal person." },
      ...mgr({ sp: "I'm not here to tell you off. I'm here to find out whether this was a bad week or a pattern.",
        ib: "In this building one wrong number becomes a story about you. I'd like to help you write a different story.",
        ai: "I like you. I liked you before Thursday. I need to like your process too.",
        tech: "Walk me through what happened, minute by minute. I care about the system, not the blame.",
        pp: "What happened with the board pack wasn't only your doing. But your part is the part you can fix.",
        hawkr: "Here's my list. It's short. One: tell me sooner. Two: tell me straight. There is no three.",
        hl: "Grace likes us to do this properly. So: properly. What went wrong, and what changes?",
        research: "I have given many students a second chance. I have given very few a third. This is your second.",
        noah: "Sit. Eat first. Then we talk about jars. I am not angry. I am Rosie. It is different.",
        none: "Wendy said you are good. My sons say you are careless. Tell me who is right." }),
      { choice: [
        { t: "Own it in writing: a one-page note with what broke, why, and the check you've built so it can't happen again.", add: { career: 2, grades: 2, energy: -4 }, set: { u7_fix: 'note' }, inc: 'u7_rep',
          then: [{ n: "You write it on Sunday night. It hurts to write. It reads, on Monday, like the work of somebody who learns. Your manager reads it twice." }] },
        { t: "Explain the context: the late handover, the bad data, the impossible timing.", add: { confidence: 1 }, set: { u7_fix: 'context' },
          then: [{ n: "They listen. Some of it lands. Some of it sounds like an excuse even to you, and you stop halfway, which is the right instinct a little late." }] },
        { t: "Ask one question: “What would rebuilding your trust look like, specifically?”", add: { confidence: 2, career: 1 }, set: { u7_fix: 'ask' }, inc: 'u7_rep',
          then: [{ n: "A long pause, the kind where someone is deciding whether you're worth a real answer. Then you get one: “Three weeks of you flagging problems before I find them. That's it. That's the bar.”" }] }
      ], q: 'The confession booth' },
      { fade: 'Week two|Monday · 10:40 p.m.' },
      { place: 'corridor' },
      { n: "That night the conversation follows you home and sits on the corridor with you like a stray cat that's decided you're its person." },
      { choice: [
        { t: "Tell Noah everything, including the part where you wanted to cry in the lift.", add: { 'noah.trust': 2, energy: 2 }, set: { u7_rep_told: 'noah' },
          then: [{ c: 'noah', t: "Everyone cries in a lift once. It's how you know you work somewhere. The trick is to cry between floors, not at them." }] },
        { t: "Call Mum. Don't tell her about work. Just hear her complain about the neighbour.", add: { energy: 3, confidence: 1 }, set: { u7_rep_told: 'mum' },
          then: [{ c: 'mum', t: "...and THEN she said our mangoes were small. Small! Anyway. You sound tired. Whatever it is, it's not the end. I can hear it's not the end." }] },
        { t: "Tell nobody. Write down what you'll do differently and go to bed.", add: { grades: 1, confidence: 1 }, set: { u7_rep_told: 'nobody' },
          then: [{ th: "Three lines in a notebook. Flag early. Answer first. Check the join. Lights off." }] }
      ], q: 'After the confession booth' },
      { fade: 'Week two|Wednesday · 3:15 p.m.' },
      ...workplace(),
      { n: "By Wednesday, there's a small chance to prove it: a second, smaller version of the same problem, sitting in a file nobody else has opened." },
      { choice: [
        { t: "Find it, fix it, and flag it before anyone asks. Even though nobody would ever have known.", add: { career: 2, energy: -3 }, set: { u7_fix2: 'flag' }, inc: 'u7_rep',
          then: [{ n: "“Found another one, fixed, here's what it was.” Four lines. The reply: “Thank you. That's exactly it.” Three words and you could frame them." }] },
        { t: "Ask your teammate to double-check your work before it goes anywhere.", if: "S.flags.u7_tm==='together' || S.flags.u7_teammate==='repaired'", add: { career: 1 }, set: { u7_fix2: 'buddy' }, inc: 'u7_rep',
          then: [{ n: "They catch one small thing. You catch one of theirs. Neither of you says the count out loud. The work gets better and so does the week." }] },
        { t: "Keep your head down and just do what you're assigned. Visibility is risk right now.", add: { energy: 2 }, set: { u7_fix2: 'quiet' },
          then: [{ th: "Safe. Invisible. It's a strategy. I'm not sure it's mine." }] }
      ], q: 'A second chance, smaller' },
      { if: "(S.flags.u7_rep||0)>=2", then: [
        { n: "On Friday your manager stops by your desk and says, apropos of nothing, “Good week.” Then walks away before you can be weird about it." },
        { run: "var F=S.flags;if(F.u7_crisis==='missed')F.u7_crisis='repaired';if(F.u7_manager==='doubt'){F.u7_manager='neutral';F.c7_review='solid';}" },
        { memory: { id: 'u7_repair_week', t: 'Good week', d: 'Two words from a manager who had stopped trusting you. You earned them back one flagged problem at a time.' } }
      ], else: [
        { n: "Friday comes and goes without a verdict. Not a disaster. Not a recovery. A warning light that stays on, quietly, in the corner of your summer." }
      ] },
      { go: 'u7_week2' }
    ],

    /* ================= week two: the teammate, the vault, the gossip ================= */
    u7_week2: [
      { fade: 'Week two|Thursday · 12:40 p.m.' },
      { place: 'kopitiam' },
      { run: "var F=S.flags;if(!F.u7_teammate)F.u7_teammate=F.u7_tm==='together'?'ally':'hurt';" },
      { if: "S.flags.u7_teammate==='ally'", then: [
        { n: "Your teammate turns up at your desk at lunch with two kopi and a look of conspiracy." },
        { if: "S.flags.u7_job==='sp' || S.flags.u7_job==='ib' || S.flags.u7_job==='tech' || S.flags.u7_job==='pp' || S.flags.u7_job==='hl'", then: [{ c: 'arif', t: "I owe you. So: intelligence. Our manager reads emails from the bottom up. Put the answer in the last line. You're welcome. I learned it by suffering." }] },
        { if: "S.flags.u7_job==='ai'", then: [{ c: 'tomas', t: "I wrote a test for calendars. All calendars. Buddhist, Islamic, Japanese imperial. I named it after you. It is now the most important test in the company." }] },
        { if: "S.flags.u7_job==='hawkr'", then: [{ c: 'dev', t: "I put your name in the commit message. “Idempotency, as explained to me, patiently, by an MBA.” It's the most humbling commit of my career." }] },
        { if: "S.flags.u7_job==='research'", then: [{ c: 'mei', t: "Menon called the correction “our” work. He never says “our”. I think he's ill. Or proud. Both are rare." }] },
        { if: "S.flags.u7_job==='noah'", then: [{ c: 'junhao', t: "I have rewritten your timing sheet. It now says “fill at 85 degrees” in red. Underlined. With a drawing of a thermometer. You may laminate it." }] },
        { if: "S.flags.u7_job==='none'", then: [{ c: 'omar', t: "From now on I check your numbers like a strict teacher. Red pen. No mercy. I've missed this." }] },
        { choice: [
          { t: "Pay it forward: offer to review their next piece before it goes out.", add: { career: 1, confidence: 1 }, set: { u7_tm_next: 'review' },
            then: [{ n: "You catch one of theirs on Friday. Neither of you mentions the count. A two-person safety net is a real thing, it turns out." }] },
          { t: "Ask them what they actually want out of this summer.", add: { confidence: 1, energy: 1 }, set: { u7_tm_next: 'ask' },
            then: [{ n: "It's a longer answer than you expected and a more interesting one. The most useful work relationships start with a question that isn't about work." }] }
        ], q: 'Two kopi' }
      ] },
      { if: "S.flags.u7_teammate==='hurt'", then: [
        { n: "Your teammate has been perfectly polite to you all week. Perfectly. Like a hotel receptionist. They eat lunch at their desk now." },
        { if: "S.flags.u7_tm==='reported'", then: [{ th: "I told the manager whose mistake it was. It was true. It was also the first thing I did, instead of the second." }] },
        { if: "S.flags.u7_tm==='solo'", then: [{ th: "I fixed their work without telling them. They found out from the file history. I'd be cold too." }] },
        { choice: [
          { t: "Apologise specifically, and offer to present the next piece together, their name first.", add: { confidence: 1, career: 1 }, set: { u7_teammate: 'repaired' },
            then: [{ n: "“I should have come to you first.” They look at you for a long second. “Yeah. You should have.” Then: “Their name first” makes them laugh despite themselves. “Fine. Deal.”" }] },
          { t: "Bring them a kopi and talk about anything except Thursday.", add: { energy: 1 }, set: { u7_tm_next: 'kopi' },
            then: [{ n: "They accept the kopi. They don't accept the subtext. It's a start, or it's a kopi. Hard to say which." }] },
          { t: "Leave it. You did what the job needed.", add: { career: 1 },
            then: [{ th: "Maybe. The job will need them again too, at some point. I'll find out then whether they remember." }] }
        ], q: 'Perfectly polite' }
      ] },
      { fade: 'Week two|Wednesday · 11:10 a.m.' },
      ...workplace(),
      { if: "['noah','none'].indexOf(S.flags.u7_job)<0", then: [
        { n: "In Wednesday's meeting, someone more senior shares a chart on the big screen. It's yours: the one you rebuilt at midnight last week, your colour scheme, your slightly-too-long axis label. Your name isn't on it." }
      ] },
      { if: "S.flags.u7_job==='noah'", then: [
        { n: "Brew & Bao's owner posts about “his new chilli supplier” on LinkedIn. The photo is of your corrected batch sheet. Rosie's name isn't on it. Neither is yours. His is." }
      ] },
      { if: "S.flags.u7_job==='none'", then: [
        { n: "Mdm Koh's son posts the new croissant pricing in the family WhatsApp as “my analysis”. Mdm Koh forwards it to you with a single emoji: the one with the raised eyebrow." }
      ] },
      { choice: [
        { t: "Add something only the author could know: “Happy to walk through how we built that, if useful.”", add: { career: 2, confidence: 1 }, set: { u7_credit: 'spoke' },
          then: [{ n: "Heads turn. Someone asks a question only the author could answer. You answer it. Nobody needed to say whose work it was." }] },
        { t: "Mention it privately afterwards, calmly, without accusation.", add: { career: 1, confidence: 2 }, set: { u7_credit: 'private' },
          then: [{ n: "“Oh. Of course. I should have said.” The next version has your name on it. It was carelessness, not theft. Most of it is." }] },
        { t: "Let it go. The work will speak for itself.", add: { energy: 1 }, set: { u7_credit: 'let' },
          then: [{ th: "Will it, though? Work doesn't speak. People speak about work. Note to self." }] }
      ], q: 'Whose work is it?' },
      { fade: 'Week two|Friday · 7:30 p.m.' },
      { place: 'c7_boatquay' },
      { n: "Valentina has booked a long table by the river. Half the cohort comes straight from work, still wearing lanyards like medals. Somebody has ordered three towers of beer and one plate of fries for twenty people, which is the MBA in a single image." },
      { c: 'valentina', t: "Rules. Tonight we do NOT talk about work. We talk ONLY about work, but in funny voices." },
      { c: 'kenji', t: "So. Your crisis. I heard there was a crisis. Which client? I won't tell anyone. I am a vault. A vault with a laser pointer." },
      { choice: [
        { t: "Keep it general: the sector and the shape of the problem. No names, no numbers.", add: { career: 1, confidence: 1 }, set: { u7_vault: 'discreet' },
          then: [{ c: 'kenji', t: "Hm. Professional. Annoying. I respect it. I will now guess wildly for the rest of the evening." }] },
        { t: "Turn it into a bit about the office coffee machine instead.", add: { confidence: 2, 'alex.friendship': 1 }, set: { u7_vault: 'joke' },
          then: [{ n: "The coffee-machine bit gets a bigger laugh than any confidential detail would have. You file this away. Comedy is a firewall." }] },
        { t: "Tell him. It's Kenji. Who's he going to tell?", add: { confidence: 1 }, set: { u7_vault: 'leak' },
          then: [{ c: 'kenji', t: "Oh! My cousin works there." }, { th: "Of course he does. Everyone's cousin works everywhere in Singapore." }] }
      ], q: 'Kenji the vault' },
      { if: "S.flags.c6_evidence>0 || S.flags.c4_evidence==='public' || S.flags.u7_job==='pp'", then: [
        { n: "Further down the table someone says Pinnacle Pay's name in the tone people use for celebrity divorces. “Apparently it's all fake. Like, all of it.”" },
        { choice: [
          { t: "Correct it calmly: there are public questions about related-party revenue. Questions aren't verdicts.", add: { career: 2, grades: 1 }, set: { u7_rumour: 'corrected' },
            then: [{ n: "The table goes quiet, then moves on. Someone says “fair”. It's the most useful thing you've said all night." }] },
          { t: "Say nothing. Change the subject to the fries.", add: { energy: 1 }, set: { u7_rumour: 'silent' } },
          { t: "Add what you know. Everyone's listening.", add: { confidence: 1, career: -2 }, set: { u7_rumour: 'joined' },
            then: [{ th: "Halfway through the sentence I can hear how it sounds. Like a verdict. I haven't earned a verdict." }] }
        ], q: 'Gossip by the river' }
      ] },
      { c: 'valentina', t: "And July. One weekend. Somewhere that is not an office. I already have a spreadsheet. Preferences, please, before I decide for you." },
      { choice: [
        { t: "“Cheap and cheerful. Put me down for whatever costs least and laughs most.”", add: { 'maya.friendship': 1 }, set: { u7_trip_keen: 'cheap' },
          then: [{ c: 'valentina', t: "A person of FINANCIAL CHARACTER. There's a free column. It's my favourite column." }] },
        { t: "“Somewhere with a beach and a door that locks.”", add: { energy: 1 }, set: { u7_trip_keen: 'beach' },
          then: [{ c: 'valentina', t: "Beach and locks. Noted. You have the soul of a hotel guest." }] },
        { t: "“Somewhere with a passport stamp. I've earned a passport stamp.”", add: { confidence: 1 }, set: { u7_trip_keen: 'abroad' },
          then: [{ c: 'noah', e: 'smile', t: "(from the far end of the table) Penang. Just saying. My mother would feed you until you exploded." }] }
      ], q: "Valentina's July plan" },
      { c: 'valentina', t: "Announcements! Next Friday, after payday: the Interns' Revenge Karaoke Tribunal. Two teams. Points. A wheel. Consequences. Losers buy supper. Attendance is mandatory and so is dignity, until about eleven." },
      { go: 'u7_payday' }
    ],

    /* ================= payday and the spending choice ================= */
    u7_payday: [
      { fade: 'Week three|Monday 15 June · 7:02 a.m.' },
      { place: 'bedroom' },
      { n: "Your phone buzzes before your alarm does. A banking notification. You read it lying down, then sitting up, then standing, as if altitude might change the number." },
      { if: "!S.flags.c7_paid", then: [
        { run: "var F=S.flags,d=Math.round((F.c7_pay||0)/2)-1150;F.c7_net=d;var g=(typeof window!=='undefined'&&window.NB)||null;if(g&&g.effects){g.effects({money:d});}else{S.stats.money=Math.max(0,S.stats.money+d);}F.c7_paid=true;" }
      ] },
      { if: "(S.flags.c7_pay||0) >= 2300", then: [
        { n: "First payslip: half of June, pro-rated, with a tax line you don't understand yet. An hour later, the standing instruction: rent, S$1,150, gone. What's left is yours. Actually yours." },
        { if: "(S.flags.c7_net||0) >= 3000", then: [{ th: "That's more money than I've seen land at once since I quit my old job. It feels like oxygen. It also feels like a test." }], else: [{ th: "After rent it's real, but not life-changing. Which is maybe the most honest number I've seen all year." }] }
      ] },
      { if: "(S.flags.c7_pay||0) > 0 && (S.flags.c7_pay||0) < 2300", then: [
        { n: "First payslip: half a month of a small stipend. Then rent, S$1,150, which is bigger than the payslip. The difference comes quietly out of your savings." },
        { th: "I knew the maths. Knowing the maths doesn't stop it stinging." }
      ] },
      { if: "!(S.flags.c7_pay>0)", then: [
        { n: "No payslip. Just the standing instruction: rent, S$1,150, out of savings, same as every month. The notification is so polite about it." },
        { th: "This is the bit nobody posts on LinkedIn." }
      ] },
      { if: "(S.flags.c7_pay||0) < 2300", then: [
        { choice: [
          { t: "Take Rosie's two Saturday lunch shifts. S$14 an hour, free lunch.", add: { money: 168, energy: -6, career: 1 }, set: { c7_fallback: 'rosie' },
            then: [{ c: 'rosie', t: "You cut onions like a banker. Never mind. I teach. Free lunch is free lunch, but onions are onions." }] },
          { t: "Tutor Ethan twice this week for his finance module.", req: { grades: 40 }, add: { money: 160, energy: -4 }, set: { c7_fallback: 'tutor' },
            then: [{ c: 'ethan', t: "Okay so WACC is the cost of... capital that's... weighted? See, I'm learning. Same time Thursday?" }] },
          { t: "Cancel two subscriptions, cook at home, walk instead of grabbing cabs.", add: { money: 60, energy: 1, confidence: 1 }, set: { c7_fallback: 'frugal' },
            then: [{ n: "Not glamorous. It works. Your spreadsheet looks calmer, which makes you calmer." }] }
        ], q: 'Making the month work' }
      ] },
      { n: "Three things land in your inbox before lunch, like the universe has read your bank balance." },
      { sms: 'valentina', t: "Friday karaoke tribunal: room for 10 is S$180 incl. one food tower. We split it. OR a hero emerges. No pressure. Some pressure." },
      { sms: 'noah', t: "Unrelated: the Penang distributor wants a 2,000-jar sample order before he'll sign. I need S$2,000 for ingredients and jars. I'm asking friends, not banks. Repay from first orders. Or never, if it flops. Say no. Saying no is fine. I'll only cry a little." },
      { sms: 'mum', t: "No need to send anything. Your father's knee is fine. The doctor says “wear and tear”. He says “I'm not torn”. Anyway. No need." },
      { th: "“No need” in Mum means “there's a need”. “Say no” in Noah means “please”. And “some pressure” in Valentina means “I'm already counting on you”." },
      { choice: [
        { t: "Be the hero: pay for Friday's karaoke room and the food tower.", cost: { money: 180 }, add: { confidence: 2, 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1 }, set: { u7_spend: 'treat', u7_spend_amt: 180 }, tag: 'Treat friends · S$180',
          then: [{ sms: 'valentina', t: "A HERO HAS EMERGED. I'm making you a plaque. It's a paper plate. You'll love it." }] },
        { t: "Host a potluck at the flat on Wednesday instead. You cook; everyone brings a drink.", cost: { money: 30 }, add: { energy: -2, 'noah.friendship': 1, 'maya.friendship': 1 }, set: { u7_spend: 'treat', u7_spend_amt: 30 }, tag: 'Treat friends · S$30',
          then: [{ n: "Wednesday: eleven people, one pot of curry, Noah's speaker and a smoke alarm that becomes a guest of honour. Best S$30 you've spent all year." }] },
        { t: "Send S$300 home for Dad's knee and whatever “no need” really means.", cost: { money: 300 }, add: { confidence: 1 }, set: { u7_spend: 'home', u7_spend_amt: 300 }, tag: 'Family · S$300',
          then: [{ sms: 'mum', t: "I said no need. ...He's booked the physio he was pretending not to need. Thank you. Don't tell him I told you." }] },
        { t: "Record a long voice note for Dad and promise a visit in December. Money's too tight to send.", if: "S.stats.money < 300", add: { confidence: 1 }, set: { u7_spend: 'home', u7_spend_amt: 0 }, tag: 'Family · free',
          then: [{ sms: 'mum', t: "He listened to it with the volume all the way up so the whole block could hear. December. In pen." }] },
        { t: "Put S$400 into Noah's Penang sample order. Friends, not banks.", cost: { money: 400 }, add: { 'noah.trust': 4, 'noah.friendship': 2 }, set: { u7_spend: 'invest', u7_spend_amt: 400, u7_invest_in: 'noah' }, tag: 'Invest · S$400',
          then: [{ c: 'noah', e: 'surprised', t: "You... okay. Okay. I'm writing it down. Not in my head, in a book. With a pen. You're officially the first shareholder in a company that is currently a cooler box." }] },
        { t: "Offer Noah your weekends and your spreadsheet instead: a costing model for the sample order, for free.", if: "S.stats.money < 400", add: { 'noah.trust': 3, energy: -3 }, set: { u7_spend: 'invest', u7_spend_amt: 0, u7_invest_in: 'noah_time' }, tag: 'Invest your time · free',
          then: [{ c: 'noah', e: 'smile', t: "Sweat equity. I'm writing that down too. You'll be in the book, under “people who believed in me before it was sensible”." }] },
        { t: "Keep it all. A buffer first, generosity second.", add: { confidence: 1 }, set: { u7_spend: 'buffer', u7_spend_amt: 0 }, tag: 'Buffer',
          then: [
            { th: "Three months of rent, untouchable. Future me can be brave because present me was boring." },
            { n: "You send Noah a hug emoji and a “not this time, but I'm in your corner”, and Mum a photo of your lunch so she can see you're eating." }
          ] }
      ], q: 'What the money is for' },
      { if: "S.flags.u7_spend==='invest' && S.flags.u7_invest_in==='noah'", then: [{ memory: { id: 'u7_invest_noah', t: 'Shareholder in a cooler box', d: "S$400 into Noah's Penang sample order. Repaid from first orders, or never." } }] },
      { if: "S.flags.u7_spend==='home' && S.flags.u7_spend_amt>0", then: [{ memory: { id: 'u7_send_home', t: '“No need”', d: 'You sent S$300 home anyway. Dad booked the physio he was pretending not to need.' } }] },
      { go: 'u7_ktv' }
    ],

    /* ================= Saturday: the cliffhanger ================= */
    u7_end: [
      { fade: 'Saturday|1:12 a.m.' },
      { place: 'bedroom' },
      { n: "You're brushing your teeth, still humming the closing song, when your phone lights up on the edge of the sink. A work message. At 1:12 a.m. On a Saturday." },
      { if: "S.flags.u7_job==='pp'", then: [
        { set: { u7_cliff: 'pp_access' } },
        { sms: 'farah', t: "Don't reply to this. Someone opened your dashboard file at 11:40 tonight from a login on Marcus's floor and downloaded the appendix. I'm only telling you so you're not surprised on Monday. Delete this message." }
      ] },
      { if: "S.flags.u7_job==='noah'", then: [
        { set: { u7_cliff: 'recipe_offer' } },
        { sms: 'noah', t: "Are you awake. Brew & Bao's owner just called. He doesn't want jars any more. He wants to BUY THE RECIPE. Rosie's recipe. A number with a lot of zeros. Rosie hasn't said anything. Rosie ALWAYS says something." }
      ] },
      { if: "S.flags.u7_job==='none'", then: [
        { set: { u7_cliff: 'koh_link' } },
        { sms: 'mdmkoh', t: "The logistics company that interviewed you. The CEO is my nephew. He read your memo. The second one. He wants to see you Monday. Wear a proper shirt. Do not mention socks." }
      ] },
      { if: "S.flags.u7_job==='hawkr'", then: [
        { set: { u7_cliff: 'investor_call' } },
        { sms: 'bee', t: "Two things. 1) Someone posted the double-charge story on Reddit with a photo of my face. 2) An investor saw it and wants to meet. Both true. Both Monday. I am going to sleep or scream. Possibly both." }
      ] },
      { if: "S.flags.u7_job==='research'", then: [
        { set: { u7_cliff: 'coauthor' } },
        { sms: 'menon', t: "Melbourne wish to add you as a co-author. There is a condition attached, which I do not like. My office, Monday, 8 a.m. Do not be late. Do not be early either. I need the time to compose my face." }
      ] },
      { if: "['sp','ib','ai','tech','hl'].indexOf(S.flags.u7_job)>=0", then: [
        { if: "S.flags.u7_manager==='trust'", then: [
          { set: { u7_cliff: 'shortlist' } },
          ...mgr({ sp: "Keep the last week of July free. Can't say why. Don't tell the other interns. Go to sleep.", ib: "Victor wants to see you Monday. Alone. He didn't say why. He never says why. It's usually good. Usually.", ai: "Investor meeting Monday. They want to hear the Siam story from the person who fixed it. I said you. Don't make me regret it. You won't.", tech: "Hana's putting your name forward for something. Monday. Can't say more. I'm not even supposed to know.", hl: "The founder asked the partner if he could poach you. The partner said no. Then the partner asked me what you're doing after graduation. Monday." })
        ] },
        { if: "S.flags.u7_manager==='neutral'", then: [
          { set: { u7_cliff: 'client_ask' } },
          ...mgr({ sp: "The client's COO asked who built page four. They want that person at Monday's meeting. That's you. Wear the good shirt.", ib: "The deal team is short a person from Monday. Victor asked who's “the intern with the covenant note”. Be ready.", ai: "Siam's CFO wants a call Monday. With you. She didn't say whether it's good. CFOs never do.", tech: "The VP left a comment on your read-out: “Who wrote section 3?” Just that. Monday.", hl: "The founder's sent a follow-up question. To you, not the partner. Cc'd the partner. Monday will be interesting." })
        ] },
        { if: "S.flags.u7_manager==='doubt'", then: [
          { set: { u7_cliff: 'talk' } },
          ...mgr({ sp: "Can we grab fifteen minutes Monday at 8:30? About the rest of your summer.", ib: "Monday, 8:30. Victor's office. Bring a notebook. Not your laptop.", ai: "Monday 8:30, before standup. About your project for July. Don't panic. Okay, panic a little.", tech: "Monday 8:30. There's been a reshuffle. I want you to hear it from me.", hl: "Grace has asked to see you Monday at 8:30. I don't know why. That's what worries me." })
        ] }
      ] },
      { th: "Nobody sends good news at 1:12 a.m. Nobody sends bad news at 1:12 a.m. either. People send this at 1:12 a.m.: the message that means nothing until Monday." },
      { choice: [
        { t: "Reply now: “Noted. I'll be there.” Then lie awake composing worst cases.", add: { energy: -4, career: 1 }, set: { u7_reply: 'now' },
          then: [{ n: "The reply is read instantly. No answer. Which is worse. You count ceiling cracks until three." }] },
        { t: "Screenshot it to Noah. He's awake; he's always awake.", add: { 'noah.friendship': 2 }, set: { u7_reply: 'noah' },
          then: [{ sms: 'noah', t: "Analysis: this is either very good or very bad. Recommendation: sleep, then find out which. Also I'm awake because Penang called. I'll tell you tomorrow. Big. Not bad. Big." }] },
        { t: "Phone face down. Whatever it is, it's Monday's problem.", add: { energy: 5 }, set: { u7_reply: 'later' },
          then: [{ th: "It's 1:14 a.m. and I've just made the most professional decision of my career: sleeping." }] }
      ], q: '1:12 a.m.' },
      { run: "var F=S.flags;if(!F.c7_project)F.c7_project='delivered';if(!F.c7_promise)F.c7_promise='kept';if(!F.c7_review)F.c7_review='solid';if(F.c7_spark===undefined)F.c7_spark=null;if(!F.u7_crisis)F.u7_crisis='escalated';if(!F.u7_manager)F.u7_manager='neutral';if(!F.u7_teammate)F.u7_teammate='hurt';if(!F.u7_evening)F.u7_evening='kept';if(!F.u7_spend){F.u7_spend='buffer';F.u7_spend_amt=0;}if(!F.u7_cliff)F.u7_cliff='none';" },
      { if: "S.flags.u7_crisis==='solved' && S.flags.u7_evening!=='missed'", then: [{ memory: { id: 'u7_end_both', t: 'Both, somehow', d: 'You found the error, fixed it, and still showed up on Thursday night. You asked, planned and delivered.' } }] },
      { if: "S.flags.u7_crisis==='solved' && S.flags.u7_evening==='missed'", then: [{ memory: { id: 'u7_end_desk', t: 'The light on the 30th floor', d: 'You saved the work and missed the night. You are still deciding what it cost.' } }] },
      { if: "S.flags.u7_crisis==='escalated'", then: [{ memory: { id: 'u7_end_wheel', t: 'Someone else drove', d: 'The crisis got solved, partly by you. Next time you want your hands on the wheel.' } }] },
      { if: "S.flags.u7_crisis==='missed'", then: [{ memory: { id: 'u7_end_missed', t: 'Twenty minutes late', d: 'The fix arrived after the meeting started. A warning light at the start of your summer.' } }] },
      { if: "S.flags.u7_crisis==='repaired'", then: [{ memory: { id: 'u7_end_repaired', t: 'The second chance', d: 'You missed the deadline, then earned the trust back one flagged problem at a time.' } }] },
      { set: { c7_complete: true, u7_complete: true } },
      { n: "Somewhere across the corridor, Noah is on the phone in a low voice, in Hokkien, to someone in Penang. You hear the word “Dad”. Then the word “weekend”. Then he laughs, the way people laugh when they're about to change their whole life." },
      { end: true }
    ]
  });
})();
