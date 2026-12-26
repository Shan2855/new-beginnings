/* Chapter 7 — The Almost-Date. June: internship weeks 1–3.
   Parts: ch7.js (setup, Sunday night, week-one hub, payslip, review, crunch, ending)
          ch7_work.js (ten workplace routes, each with a sector-specific business problem)
          ch7_eve.js (partner / friends scenes, the promise events, aftermath, optional spark)
   Reads (all optional, with defaults): c6_job, c6_pay, c6_prep, c6_evidence, c6_marcus, internship, intern_pay,
   c5_rift, c5_rift_fixed, c5_midterm, c5_family, c5_priya, relationship, date_with, c4_team, c4_romance, intimate.
   Sets: c7_paid, c7_project, c7_promise, c7_review, c7_spark, (relationship only by deliberate mutual choice), c7_complete.
   Helper flags (c7_ prefix): c7_job, c7_pay, c7_partner, c7_score, c7_ally, c7_prepped, c7_leak, c7_promise_to, c7_firm, c7_net. */
(function () {
  const P = window.PLACES, C = window.CAST;
  const place = (id, v) => { if (!P[id]) P[id] = v; };
  const cast = (id, v) => { if (!C[id]) C[id] = v; };
  place('c7_client', { label: 'Client site · Orchid Mart HQ, Tai Seng', sheet: 'locations', cell: [1, 2], tint: 'day', blur: 1 });
  place('c7_lumen', { label: 'Lumen AI · Robinson Road loft', sheet: 'locations', cell: [1, 2], tint: 'warm', blur: 2 });
  place('c7_tessera', { label: 'Tessera · one-north campus', sheet: 'locations', cell: [0, 2], tint: 'day', blur: 1 });
  place('c7_pinnacle', { label: 'Pinnacle Pay · Tanjong Pagar office', sheet: 'locations', cell: [1, 2], tint: 'indoor', blur: 1 });
  place('c7_hawkr', { label: 'Hawkr · Shared office, Lavender', sheet: 'locations', cell: [1, 1], tint: 'fluoro', blur: 2 });
  place('c7_lab', { label: 'SMU · Research office, level 5', sheet: 'locations', cell: [0, 2], tint: 'indoor', blur: 2 });
  place('c7_cc', { label: 'Little India · Community club hall', sheet: 'locations', cell: [1, 1], tint: 'party', blur: 3 });
  place('c7_openmic', { label: 'Bugis · Comedy open mic', sheet: 'locations', cell: [1, 1], tint: 'neon', blur: 3 });
  place('c7_market', { label: 'Bugis · Thursday night market', sheet: 'locations', cell: [1, 1], tint: 'night', blur: 3 });
  place('c7_boatquay', { label: 'Boat Quay · Riverside bars', sheet: 'locations', cell: [1, 0], tint: 'neon', blur: 2 });
  cast('rachel', { name: 'Rachel Koh', color: '#3a4a6a', role: 'Associate, Crane Whitfield', bio: 'Four years in banking, two phones, one rule: the numbers go in before the adjectives.' });
  cast('arif', { name: 'Arif', color: '#4a6a7a', role: 'Fellow summer intern', bio: 'Engineering grad from Kuala Lumpur. Writes everything down. Shares his notes without being asked.' });
  cast('weiling', { name: 'Wei Ling Teo', color: '#2a5a5a', role: 'Product manager, Tessera', bio: 'Ran experiments at three companies. Hates a dashboard without a confidence interval.' });
  cast('farah', { name: 'Farah', color: '#6a4a3a', role: 'Finance manager, Pinnacle Pay', bio: 'Careful, tired, polite to everyone. Keeps her own spreadsheet that nobody asked for.' });
  cast('bee', { name: 'Bee', color: '#8a6a2a', role: 'Co-founder, Hawkr', bio: 'Ex-logistics. Knows every hawker centre by its lunch peak. Stronger than she looks.' });
  cast('dev', { name: 'Dev', color: '#4a5a3a', role: 'Co-founder and CTO, Hawkr', bio: 'Ex-engineer. Speaks in "engineer voice". Fixes production bugs at 2 a.m. and apologises to the server.' });
  cast('tomas', { name: 'Tomás', color: '#5a3a5a', role: 'Machine-learning lead, Lumen AI', bio: 'From Valparaíso. Built the model. Takes every churn number personally.' });
  cast('mei', { name: 'Mei', color: '#5a5a7a', role: 'PhD candidate, accounting', bio: "Menon's other research assistant. Has coded four thousand annual reports and remembers the strange ones." });
  cast('interviewer', { name: 'Interviewer', color: '#4a5a5a', role: 'Hiring manager, logistics company (video call)' });
  cast('mdmkoh', { name: 'Mdm Koh', color: '#8a5a4a', role: 'Owner, Koh Family Bakery (three outlets)', bio: 'Forty years of kaya croissants. Wants a yes or a no, not a matrix.' });
})();

STORY.add(7, {
  start: 'c7_open',
  scenes: {
    c7_open: [
      { fade: 'June|Sunday night · Bugis · 10:40 p.m.' },
      { place: 'room' },
      { run: "var F=S.flags,T={sp:8500,ib:10500,ai:7000,tech:9000,pp:12000,hawkr:0,hl:10500,research:2200,noah:1800,none:0},j=F.c6_job;if(!T.hasOwnProperty(j)){j=['sp','ib','ai','tech','pp','hawkr'].indexOf(F.internship)>=0?F.internship:'none';}F.c7_job=j;var p=F.c6_pay;if(typeof p!=='number'||isNaN(p)){p=(j===F.internship&&typeof F.intern_pay==='number')?F.intern_pay:T[j];}F.c7_pay=Math.max(0,Math.round(p||0));var d=F.date_with;F.c7_partner=(['dating','slow'].indexOf(F.relationship)>=0&&['maya','alex','sophia'].indexOf(d)>=0)?d:null;F.c7_score=0;" },
      { n: "Exams are over. The cohort chat has gone from 'has anyone done question four' to photos of new lanyards. Somewhere in the flat a washing machine is spinning your only two work shirts." },
      { c: 'noah', e: 'smile', t: "Tomorrow, you become a productive member of the economy. I have made you a lunch. It is rice. It is mostly rice." },
      { n: "He is wearing a graduation gown over his pyjamas. He graduated three weeks ago and has worn the gown, at home, every day since, 'to get our money's worth'." },
      { c: 'noah', e: 'laugh', t: "Don't look at me like that. I paid for a whole MBA. I'm wearing it until it falls apart or someone hires me. Whichever comes first." },
      { n: "On the sofa, your laptop shows three open tabs: the company website, a map of how to get there, and an article called 'What Not To Say In Your First Week' that you've read four times without retaining a word." },
      { if: "S.flags.c5_midterm==='struggle' && S.flags.c5_recovery", then: [{ th: "In October I nearly sank. I didn't. Whatever tomorrow is, I've already done harder things this year." }] },
      { if: "S.flags.c5_midterm==='top'", then: [{ th: "Top marks in October. Which means absolutely nothing to the people I'll meet tomorrow. Good. A clean slate." }] },
      { if: "S.flags.c7_job==='none'", then: [
        { c: 'noah', t: "And before you say it: a summer without an internship is still a summer. You've got Wendy, Rosie's shifts, and a person who believes in you. The person is me." },
        { th: "Everyone else has a lanyard. I have a list, a library card and a rent bill. Fine. Lists are where things start." }
      ] },
      { if: "S.flags.c7_job==='noah'", then: [
        { c: 'noah', e: 'laugh', t: "Correction. Tomorrow, you become a productive member of MY economy. Rosie starts at six. She means six." }
      ] },
      { if: "S.flags.c6_prep==='strong'", then: [{ th: "I did the reading. I set up the laptop. I even practised saying my name like I belong there." }] },
      { if: "S.flags.c6_prep==='thin'", then: [{ th: "I meant to prepare more. May got away from me. Tomorrow I learn fast or I learn loudly." }] },
      { choice: [
        { t: "Lay out clothes, pack the bag, set two alarms and sleep by eleven.", add: { energy: 8, confidence: 1 }, set: { c7_sunday: 'sleep' },
          then: [{ n: "You are asleep before the washing machine finishes. It is the most adult thing you have done all year." }] },
        { t: "One more hour of reading about the company and the sector.", add: { grades: 1, career: 2, energy: -4 }, set: { c7_sunday: 'read' }, inc: 'c7_score',
          then: [{ n: "You learn three acronyms and one useful fact. The useful fact will matter on Wednesday." }] },
        { t: "Sit on the corridor with Noah and talk about anything except work.", add: { energy: 3, 'noah.friendship': 3 }, set: { c7_sunday: 'noah' },
          then: [{ c: 'noah', t: "My prediction: by Friday you'll have one work friend, one enemy, and an opinion about the office coffee. All three will be correct." }] }
      ], q: 'The night before' },
      { if: "S.flags.c5_family==='pressure'", then: [
        { sms: 'mum', t: "Your aunty asked what your salary is. I told her I don't know. Do I know? Also, iron your shirt." }
      ] },
      { if: "S.flags.c5_family==='honest'", then: [
        { sms: 'mum', t: "First day tomorrow. Whatever it is, do it properly and come home to yourself at night. We talked about that. I meant it." }
      ] },
      { if: "S.flags.c5_family!=='pressure' && S.flags.c5_family!=='honest'", then: [
        { sms: 'mum', t: "Good luck tomorrow. Eat breakfast. Send a photo of the building so I can show everyone." }
      ] },
      { choice: [
        { t: "Reply with a photo of Noah's rice lunch. “Fully supported.”", add: { energy: 1 }, set: { c7_mum: 'warm' },
          then: [{ sms: 'mum', t: "That is a lot of rice. Tell Noah thank you. Tell him also vegetables exist." }] },
        { t: "Call her for five minutes, even though it's late.", add: { confidence: 2, energy: -1 }, set: { c7_mum: 'call' },
          then: [{ c: 'mum', t: "You sound nervous. Good. Nervous means you care. Now sleep. I am hanging up first because you never do." }] },
        { t: "Send a thumbs up and put the phone face down.", add: { energy: 2 }, set: { c7_mum: 'brief' } }
      ], q: 'Mum' },
      { if: "S.flags.c7_partner==='maya'", then: [{ sms: 'maya', t: "Go be brilliant. Also I have NEWS but it can wait until you've survived day one. (It's good news. Mostly. I'm nervous.)" }] },
      { if: "S.flags.c7_partner==='alex'", then: [{ sms: 'alex', t: "first day energy: tuck in the shirt, don't fight the printer, never reply-all. text me if a VP says 'circle back'." }] },
      { if: "S.flags.c7_partner==='sophia'", then: [{ sms: 'sophia', t: "Arrive twelve minutes early. Not fifteen, that's needy. Not ten, that's late. Good luck. I mean it." }] },
      { if: "!S.flags.c7_partner && S.flags.c5_rift && !S.flags.c5_rift_fixed", then: [
        { th: "There's still a conversation I haven't finished from the midterm mess. It's been months. It keeps sitting in the corner of my phone like a stone." }
      ] },
      { go: 'c7_monday' }
    ],

    c7_monday: [
      { fade: 'Week one|Monday · 7:52 a.m.' },
      { place: 'mrt' },
      { n: "The Downtown Line at rush hour: a carriage of strangers holding the same rail, everyone in the uniform of their tribe. Bankers in navy. Tech in sneakers. Civil servants with lanyards tucked into shirt pockets like secrets." },
      { n: "Somebody's umbrella drips on your shoe. A secondary-school boy is asleep standing up. An auntie is watching a Korean drama at full volume, and nobody minds, because the drama is genuinely gripping." },
      { if: "S.flags.c7_job==='noah'", then: [{ n: "You're going against the flow: everyone else heads to the CBD; you head to a shared kitchen in an industrial estate that smells, from three streets away, of shallots." }] },
      { if: "S.flags.c7_job==='none'", then: [{ n: "You're not going to an office. You're going to the career office at nine, then Rosie's at noon. But you're on the train with everyone else, and that feels important." }] },
      { choice: [
        { t: "Run through your thirty-second introduction one more time in your head.", add: { confidence: 2 }, set: { c7_commute: 'intro' },
          then: [{ th: "'Hi, I'm {name}. Before the MBA I worked in... and I'm here because...' Okay. Don't say 'synergy'. Never say 'synergy'." }] },
        { t: "Put the phone away and just watch the city go past.", add: { energy: 3 }, set: { c7_commute: 'watch' },
          then: [{ n: "The train surfaces for a few seconds and the morning light hits the carriage, and every tired face looks briefly golden." }] },
        { t: "Text the group chat a photo of your outfit for a final verdict.", add: { 'maya.friendship': 1, 'alex.friendship': 1 }, set: { c7_commute: 'chat' },
          then: [{ sms: 'valentina', t: "10/10. Professional but not tragic. Go conquer." }, { sms: 'alex', t: "the shoes are a bold choice. respect" }] }
      ], q: 'The commute' },
      { fade: 'Week one|Monday · 8:41 a.m.' },
      { if: "S.flags.c7_job==='sp'", go: 'c7_w_sp' },
      { if: "S.flags.c7_job==='ib'", go: 'c7_w_ib' },
      { if: "S.flags.c7_job==='ai'", go: 'c7_w_ai' },
      { if: "S.flags.c7_job==='tech'", go: 'c7_w_tech' },
      { if: "S.flags.c7_job==='pp'", go: 'c7_w_pp' },
      { if: "S.flags.c7_job==='hawkr'", go: 'c7_w_hawkr' },
      { if: "S.flags.c7_job==='hl'", go: 'c7_w_hl' },
      { if: "S.flags.c7_job==='research'", go: 'c7_w_research' },
      { if: "S.flags.c7_job==='noah'", go: 'c7_w_noah' },
      { go: 'c7_w_none' }
    ],

    /* ---------- week one evenings: pick three ---------- */
    c7_week1: [
      { fade: 'Week one|The evenings' },
      { place: 'room' },
      { n: "The first week is a blur of logins, acronyms and the specific exhaustion of being new: every small thing takes concentration, from finding the toilets to knowing when it's acceptable to eat lunch." },
      { n: "Work ends at a different time every day, and every evening you have just enough left in you for one real thing. Noah, who has opinions, says that 'one real thing a night' is the secret of a good life. He read it on a tea bag." },
      { if: "S.stats.energy < 35", then: [{ th: "I'm running low already. Whatever I choose this week, at least one evening should be for rest." }] },
      { go: 'c7_hub' }
    ],
    c7_hub: [
      { if: "(S.flags.c7_hub_n||0) >= 3", go: 'c7_confide' },
      { choice: [
        { t: "Lunch-and-evening with the colleague who keeps helping you.", if: "!S.flags.c7_h_ally", set: { c7_h_ally: true }, inc: 'c7_hub_n', go: 'c7_h_ally', tag: 'Work friend' },
        { t: "Get ahead on next week's deliverable while it's quiet.", if: "!S.flags.c7_h_ahead", set: { c7_h_ahead: true }, inc: 'c7_hub_n', go: 'c7_h_ahead', tag: 'Plan ahead' },
        { t: "Supper with Noah at the prata place.", if: "!S.flags.c7_h_noah", set: { c7_h_noah: true }, inc: 'c7_hub_n', go: 'c7_h_noah', tag: 'Noah' },
        { t: "Satay with the cohort. Everyone's comparing first weeks.", if: "!S.flags.c7_h_cohort", cost: { money: 12 }, set: { c7_h_cohort: true }, inc: 'c7_hub_n', go: 'c7_h_cohort', tag: 'Friends' },
        { t: "Kopi with Priya. She asked how the summer is going.", if: "!S.flags.c7_h_priya && (S.flags.c6_evidence>0 || S.flags.c5_priya==='ally' || S.flags.c7_job==='pp' || S.flags.c7_job==='hl')", set: { c7_h_priya: true }, inc: 'c7_hub_n', go: 'c7_h_priya', tag: 'Priya' },
        { t: "Swim, cook, sleep. Protect the battery.", if: "!S.flags.c7_h_rest", set: { c7_h_rest: true }, inc: 'c7_hub_n', go: 'c7_h_rest', tag: 'Rest' }
      ], q: 'This week you have time for three evenings' }
    ],
    c7_h_ally: [
      { if: "S.flags.c7_job==='hawkr'", then: [
        { place: 'c7_hawkr' },
        { c: 'dev', t: "I have written you a guide to our codebase. It is called 'Do Not Touch The Payments Folder'. It is four pages long because I am thorough and afraid." }
      ] },
      { if: "S.flags.c7_job==='research'", then: [
        { place: 'c7_lab' },
        { c: 'mei', t: "Menon's coding rules have a version 7. Nobody told you about version 7. I am telling you about version 7. You're welcome." }
      ] },
      { if: "S.flags.c7_job==='noah'", then: [
        { place: 'kitchen' },
        { c: 'junhao', t: "I am here because Noah said the logistics were 'vibes-based'. I cannot live in a world where logistics are vibes-based." }
      ] },
      { if: "S.flags.c7_job==='none'", then: [
        { place: 'library' },
        { c: 'omar', t: "Applications are lonelier than teaching was. Shall we be lonely at the same table? We can mark each other's cover letters. I'm strict but fair." }
      ] },
      { if: "['sp','ib','ai','tech','pp','hl'].indexOf(S.flags.c7_job)>=0", then: [
        { place: 'kopitiam' },
        { c: 'arif', t: "My manager said 'take the intern to lunch'. You're the intern. I'm also the intern. So technically I am taking myself to lunch, but with company." }
      ] },
      { choice: [
        { t: "Offer to trade: you check their numbers, they check your slides.", add: { career: 2, grades: 1 }, set: { c7_ally: true },
          then: [{ n: "By Thursday you've caught one of their formula errors and they've caught three of your typos. Neither of you mentions the count." }] },
        { t: "Ask about them: where they came from, what they actually want.", add: { confidence: 1, energy: 1 }, set: { c7_ally: true },
          then: [{ n: "It turns out the most useful work relationship starts with a question that isn't about work." }] },
        { t: "Keep it friendly but light. You want to be judged on your own output.", add: { career: 1 },
          then: [{ n: "Polite, pleasant, separate. It's a defensible choice. It's also a little lonely." }] }
      ], q: 'A work friend' },
      { go: 'c7_hub' }
    ],
    c7_h_ahead: [
      { place: 'library' },
      { n: "The library is half-empty in summer. You draft the skeleton of next week's deliverable: headings, the three numbers that matter, the questions you still can't answer." },
      { choice: [
        { t: "Build the structure and stop. Future you will fill it in.", add: { career: 2, energy: -3 }, set: { c7_prepped: true },
          then: [{ th: "A skeleton is not a deck. But a skeleton at 9 p.m. on a Tuesday is worth a lot at 6 p.m. on a Thursday." }] },
        { t: "Keep going until it's nearly done.", add: { career: 3, grades: 1, energy: -8 }, set: { c7_prepped: true },
          then: [{ n: "You leave at closing time with a draft and the particular headache that comes from being responsible." }] },
        { t: "Get halfway, realise you're exhausted, and go home.", add: { energy: -1 },
          then: [{ n: "You saved a file called 'draft_v0_real'. It contains a title and an apology to yourself." }] }
      ], q: 'Working ahead' },
      { go: 'c7_hub' }
    ],
    c7_h_noah: [
      { place: 'prata' },
      { c: 'noah', e: 'smile', t: "Two kosong, one egg, teh tarik. The usual. The usual is the foundation of civilisation." },
      { n: "He is quieter than usual. He keeps turning his phone face down when it lights up with a +60 number." },
      { if: "S.flags.c7_job==='noah'", then: [{ c: 'noah', t: "You're doing great in the kitchen, by the way. Rosie said 'not bad'. From Rosie, that's a parade." }] },
      { choice: [
        { t: "“Who keeps calling from Malaysia?”", add: { 'noah.trust': 3 }, set: { c7_noah_hint: true },
          then: [
            { c: 'noah', e: 'sad', t: "My dad. And a distributor in Penang who wants to talk about 'scale'. I'm not ready to have the conversation, so I'm having a prata instead." },
            { c: 'noah', t: "Ask me again in a month. I'll have an answer, or a better excuse." }
          ] },
        { t: "Tell him about your week, every ridiculous detail.", add: { 'noah.friendship': 3, energy: 2 },
          then: [{ c: 'noah', e: 'laugh', t: "You emailed the whole floor by accident? Legendary. Everyone does it once. Usually it's about lunch." }] },
        { t: "Just eat. Sometimes company is the whole point.", add: { energy: 4, 'noah.friendship': 2 },
          then: [{ n: "Twenty minutes of comfortable silence and two very good pratas. He pays. He insists. You let him." }] }
      ], q: 'Supper with Noah' },
      { go: 'c7_hub' }
    ],
    c7_h_cohort: [
      { place: 'satay' },
      { n: "Eleven people, two tables pushed together, satay sticks in a pile like evidence. Everyone is a slightly different person after one week of work." },
      { c: 'valentina', t: "Rules: everyone says one good thing and one terrible thing about their first week. No names. No companies. We are discreet. We are professionals." },
      { c: 'kenji', t: "Good: there is a whiteboard. Terrible: I am not allowed to use the whiteboard." },
      { if: "S.flags.c5_rift && !S.flags.c5_rift_fixed && S.flags.c5_rift!=='noah'", then: [
        { n: "Across the table, the friend you never quite made up with after midterms is laughing at something. They catch your eye. They don't look away. That's new." },
        { choice: [
          { t: "Walk over afterwards and say the thing you should have said in October.", add: { confidence: 2 }, set: { c7_rift_mend: true },
            run: "var k=S.flags.c5_rift; if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+5);S.rel[k].friendship=Math.min(100,S.rel[k].friendship+3);}",
            then: [{ n: "It takes four minutes. It should have taken four minutes in October. You both laugh at how small it was and how big it got." }] },
          { t: "Smile back. Leave the big conversation for another day.", add: { energy: 1 },
            then: [{ n: "A smile isn't an apology. But it's a door left open." }] }
        ], q: 'Unfinished business' }
      ] },
      { choice: [
        { t: "Good: “I solved a real problem.” Terrible: “I printed forty pages by accident.”", add: { 'maya.friendship': 1, 'alex.friendship': 1, confidence: 1 },
          then: [{ c: 'maya', e: 'laugh', t: "Forty pages! I printed one page forty times. We should form a support group." }] },
        { t: "Ask the quiet ones how they're really doing.", add: { 'sophia.trust': 2, 'maya.trust': 1 },
          then: [{ c: 'lena', t: "Honestly? I miss being useful in an obvious way. In a hospital, you know when you helped." }, { n: "Three people nod. The table gets more honest for the next half hour." }] },
        { t: "Tell a story about your manager that's funny but not identifying.", add: { 'alex.friendship': 2, confidence: 1 },
          then: [{ c: 'alex', e: 'laugh', t: "'He calls the printer Gerald.' I need to meet this man. I won't. But I need to." }] }
      ], q: 'Satay and first weeks' },
      { go: 'c7_hub' }
    ],
    c7_h_priya: [
      { place: 'kopitiam' },
      { c: 'priya', t: "I'm not here to recruit you into anything. I wanted to see how you're doing. That's allowed." },
      { if: "S.flags.c6_evidence>=2", then: [{ c: 'priya', t: "And I wanted to say: what you found in the filings was careful work. Careful is rarer than brave." }] },
      { if: "S.flags.c7_job==='pp'", then: [{ c: 'priya', t: "You're inside Pinnacle now. Please don't take documents home. Don't forward anything. If you see something, write down what you saw and when, in your own words, on your own time. That's all." }] },
      { if: "S.flags.c7_job==='hl'", then: [{ c: 'priya', t: "Harbourline has a compliance team and a whistleblowing line. Most interns never look at the intranet page. You should know where it is, even if you never need it." }] },
      { choice: [
        { t: "Ask how she's doing, and actually wait for the answer.", add: { confidence: 1 }, set: { c7_priya: 'friend' },
          then: [{ c: 'priya', e: 'smile', t: "Better. I got a job. A small fund. Nobody there thinks I'm difficult yet. Give it a month." }] },
        { t: "Ask what a responsible next step looks like if the concern is real.", add: { career: 2, grades: 1 }, set: { c7_priya: 'process' },
          then: [{ c: 'priya', t: "Facts, dates, sources. Then a proper channel: the school's ethics office, or Harbourline's compliance team. Not a group chat. Never a group chat." }] },
        { t: "Say gently that you need to focus on the internship for now.", add: { energy: 2 }, set: { c7_priya: 'space' },
          then: [{ c: 'priya', t: "That's fair. Genuinely. Focus is a kind of integrity too." }] }
      ], q: 'Kopi with Priya' },
      { go: 'c7_hub' }
    ],
    c7_h_rest: [
      { place: 'pool' },
      { n: "Forty lengths in the condo pool next door (Noah knows the guard). Instant noodles with an egg. Bed at ten. Your body files a formal thank-you note." },
      { choice: [
        { t: "Phone off until morning.", add: { energy: 10 } },
        { t: "Call home while the noodles cook.", add: { energy: 6, confidence: 1 },
          then: [{ c: 'mum', t: "You look tired. You look happy. Both can be true. Eat the egg." }] },
        { t: "Read a novel. A whole chapter, not about business.", add: { energy: 7, grades: 1 } }
      ], q: 'A quiet evening' },
      { go: 'c7_hub' }
    ],

    /* ---------- Friday drinks: discretion ---------- */
    c7_confide: [
      { fade: 'Friday|Boat Quay · 7:30 p.m.' },
      { place: 'c7_boatquay' },
      { n: "Valentina has booked a long table by the river. Half the cohort comes straight from work, still wearing lanyards like medals." },
      { n: "The river is copper in the last of the light. Bumboats full of tourists slide past. Somebody has ordered three towers of beer and one plate of fries for twenty people, which is the MBA in a single image." },
      { c: 'valentina', t: "Welcome, workers! Tonight we celebrate surviving week one. We do NOT talk about work. We talk ONLY about work, but in a funny voice." },
      { c: 'maya', e: 'laugh', t: "My manager calls everyone 'champ'. Everyone. Even the CEO. I've been champ forty times this week." },
      { c: 'alex', e: 'smirk', t: "Mine said 'let's take this offline' about a conversation that was already offline. We were in a lift." },
      { c: 'kenji', t: "So. Your project. Which company is it? I won't tell anyone. I am a vault. I am a vault with a laser pointer." },
      { if: "S.flags.c7_job==='none' || S.flags.c7_job==='noah'", then: [
        { c: 'kenji', t: "Wait. You work with Rosie and a bakery. Is there a confidential croissant?" }
      ] },
      { choice: [
        { t: "Keep it general: the sector and the kind of problem, no names, no numbers.", add: { career: 2, confidence: 1 }, inc: 'c7_score', set: { c7_discreet: true },
          then: [{ c: 'kenji', t: "Hm. Professional. Annoying. I respect it." }] },
        { t: "Turn it into a joke about the office coffee machine instead.", add: { confidence: 2, 'alex.friendship': 1 },
          then: [{ n: "The coffee-machine bit gets a bigger laugh than any confidential detail would have. You file this away for later." }] },
        { t: "Tell him the client name. It's Kenji. Who's he going to tell?", add: { confidence: 1 }, set: { c7_leak: true },
          then: [
            { c: 'kenji', t: "Oh! My cousin works there." },
            { th: "Of course he does. Everyone's cousin works everywhere in Singapore." }
          ] }
      ], q: 'Kenji the vault' },
      { if: "S.flags.c6_evidence>0 || S.flags.c4_evidence==='public'", then: [
        { n: "Further down the table, someone says Pinnacle Pay's name in the tone people use for celebrity gossip. 'Apparently it's all fake. Like, all of it.'" },
        { choice: [
          { t: "Correct it calmly: there are public questions about related-party revenue. Questions aren't verdicts.", add: { career: 2, grades: 1 }, set: { c7_rumour: 'corrected' },
            then: [{ n: "The table goes quiet, then moves on. Someone says 'fair'. It's the most useful thing you've said all night." }] },
          { t: "Say nothing and change the subject.", add: { energy: 1 }, set: { c7_rumour: 'silent' } },
          { t: "Add what you know. Everyone's listening.", add: { confidence: 1, career: -2 }, set: { c7_rumour: 'joined' },
            then: [{ th: "Halfway through the sentence I can hear how it sounds. Like a verdict. I haven't earned a verdict." }] }
        ], q: 'Gossip by the river' }
      ] },
      { c: 'valentina', t: "And before anyone leaves: July. One weekend. Somewhere that is not an office. I already have a spreadsheet. Do not tell Sophia." },
      { choice: [
        { t: "“I'm in. Put me down for cheap and cheerful.”", add: { 'maya.friendship': 1 }, set: { c7_trip_keen: 'cheap' } },
        { t: "“I'm in if it involves a beach.”", add: { energy: 1 }, set: { c7_trip_keen: 'beach' } },
        { t: "“Ask me after payday.”", set: { c7_trip_keen: 'later' } }
      ], q: "Valentina's July plan" },
      { if: "S.flags.c7_partner", go: 'c7_partner' },
      { go: 'c7_friends' }
    ],

    /* ---------- week two: credit, family, Friday ---------- */
    c7_week2: [
      { fade: 'Week two|Wednesday · 11:10 a.m.' },
      { if: "S.flags.c7_job==='sp'", then: [{ place: 'c7_client' }] },
      { if: "S.flags.c7_job==='ib'", then: [{ place: 'office' }] },
      { if: "S.flags.c7_job==='ai'", then: [{ place: 'c7_lumen' }] },
      { if: "S.flags.c7_job==='tech'", then: [{ place: 'c7_tessera' }] },
      { if: "S.flags.c7_job==='pp'", then: [{ place: 'c7_pinnacle' }] },
      { if: "S.flags.c7_job==='hl'", then: [{ place: 'boardroom' }] },
      { if: "S.flags.c7_job==='hawkr'", then: [{ place: 'c7_hawkr' }] },
      { if: "S.flags.c7_job==='research'", then: [{ place: 'c7_lab' }] },
      { if: "['sp','ib','ai','tech','pp','hl','hawkr','research'].indexOf(S.flags.c7_job)>=0", then: [
        { n: "In Wednesday's meeting, someone more senior shares a chart on the big screen. It's yours: the one you rebuilt at midnight, with your colour scheme and your slightly-too-long axis label. Your name isn't mentioned." },
        { choice: [
          { t: "Add a useful detail in the meeting: “Happy to walk through how we built that, if helpful.”", add: { career: 2, confidence: 1 }, set: { c7_credit: 'spoke' },
            then: [{ n: "Three people turn to look at you. One asks a question only the author could answer. You answer it. Nobody needed to say whose chart it was." }] },
          { t: "Mention it privately afterwards, calmly and without accusation.", add: { career: 1, confidence: 2 }, set: { c7_credit: 'private' },
            then: [{ n: "'Oh. Oh, of course, I should have said. Sorry.' The next email has your name in it. It was carelessness, not theft. Most of it is." }] },
          { t: "Let it go. The work will speak for itself.", add: { energy: 1 }, set: { c7_credit: 'let' },
            then: [{ th: "Will it? Work doesn't speak. People speak about work. Note to self." }] }
        ], q: 'Whose chart is it?' }
      ] },
      { if: "S.flags.c7_job==='noah'", then: [
        { place: 'kitchen' },
        { n: "The chilli supplier in Pasir Panjang sends a new invoice: 18% higher, 'due to market conditions', effective immediately. Rosie reads it, says a word you didn't know she knew, and hands it to you." },
        { choice: [
          { t: "Call two other suppliers for quotes, then call him back with the numbers.", add: { career: 2, grades: 1 }, set: { c7_credit: 'quotes' },
            then: [{ n: "With two quotes in hand, 'market conditions' improve dramatically. He settles at 6%. Rosie looks at you like you've performed a minor miracle." }] },
          { t: "Accept it. He's been reliable for years.", add: { 'noah.trust': 1 }, set: { c7_credit: 'accept' },
            then: [{ c: 'noah', t: "Loyalty matters. So does margin. We'll talk about the price of a jar next month." }] },
          { t: "Let Rosie handle it. It's her relationship.", add: { energy: 1 }, set: { c7_credit: 'rosie' },
            then: [{ c: 'rosie', t: "(on the phone, in Hokkien, for four minutes) ...Okay. Ten percent. I know his mother." }] }
        ], q: 'Market conditions' }
      ] },
      { if: "S.flags.c7_job==='none'", then: [
        { place: 'cafe' },
        { n: "One of Wendy's off-cycle leads turns into a video interview: a logistics company hiring an operations analyst for September. Twenty minutes in, the interviewer asks a case question." },
        { c: 'interviewer', t: "Our delivery costs went up 12% this year, but volume only rose 4%. Where would you look first?" },
        { choice: [
          { t: "“Cost per delivery: route density, failed first attempts, and fuel. Then which customers drive the cost.”", add: { career: 3, grades: 1 }, inc: 'c7_score', set: { c7_credit: 'interview_good' },
            then: [{ c: 'interviewer', t: "Failed first attempts. Nobody says that. We'd like you back for a second round in July." }] },
          { t: "“I'd look at whether prices could rise to cover it.”", add: { career: 1 }, set: { c7_credit: 'interview_ok' },
            then: [{ c: 'interviewer', t: "That's one lever. Where do the costs come from, though?" }] },
          { t: "Ask clarifying questions about the business first.", add: { career: 2 }, set: { c7_credit: 'interview_good' },
            then: [{ c: 'interviewer', t: "Good instinct. We serve e-commerce, mostly residential. ...Yes, failed deliveries are a nightmare. Second round in July?" }] }
        ], q: 'A case question' }
      ] },
      { fade: 'Week two|Thursday · 9:40 p.m.' },
      { place: 'bedroom' },
      { if: "S.flags.c5_family==='pressure'", then: [
        { c: 'mum', t: "Your aunty's son got promoted. She asks: is your job permanent? When are you getting married? I said, I'll ask. So I'm asking. Don't be angry. I'm only the messenger." }
      ] },
      { if: "S.flags.c5_family==='honest'", then: [
        { c: 'mum', t: "Since our talk in October I promised myself I'd ask a different question. So: are you happy there? Not successful. Happy." }
      ] },
      { if: "S.flags.c5_family!=='pressure' && S.flags.c5_family!=='honest'", then: [
        { c: 'mum', t: "Your father wants to know if they feed you at work. I told him you're an adult. He said, adults also need lunch. So. Do they feed you?" }
      ] },
      { choice: [
        { t: "Tell her the hard parts too: the long days, the mistakes, the bits you love anyway.", add: { confidence: 2, energy: -1 }, set: { c7_family: 'honest' },
          then: [{ c: 'mum', t: "Thank you for not giving me the brochure version. I can worry properly now. That's a gift." }] },
        { t: "Tell her the best things, so she sleeps well tonight.", add: { energy: 2 }, set: { c7_family: 'reassure' },
          then: [{ c: 'mum', t: "Good. Good. I'm telling everyone. Your aunty will be quiet for one whole week." }] },
        { t: "Gently set a boundary: salary and marriage aren't group-chat topics.", if: "S.flags.c5_family==='pressure'", add: { confidence: 3 }, set: { c7_family: 'boundary' },
          then: [{ c: 'mum', t: "(a long pause) ...Okay. You're right. I'll tell her it's private. She'll survive. She survived the 1980s." }] },
        { t: "Promise to visit at the end of the year, and mean it.", add: { energy: 1, confidence: 1 }, set: { c7_family: 'visit' },
          then: [{ c: 'mum', t: "I'm writing it on the calendar. In pen. You know what pen means in this house." }] }
      ], q: 'Mum, on a Thursday' },
      { fade: 'Week two|Friday night' },
      { place: 'room' },
      { n: "The second week ends. Your feet hurt in a specific, workplace way. The cohort chat suggests a rooftop. Noah suggests a film. Your bed suggests nothing, silently, persuasively." },
      { n: "Two weeks in, the job has stopped being a costume and started being a place. You know which lift is fastest. You know who takes the last coffee pod without replacing it. You have, terrifyingly, started saying 'per my last email'." },
      { choice: [
        { t: "Rooftop with the cohort. You've earned one expensive drink.", cost: { money: 30 }, add: { energy: -4, confidence: 2, 'maya.friendship': 1, 'alex.friendship': 1 }, set: { c7_fri2: 'roof' },
          then: [{ c: 'valentina', t: "Look at us. Employed, semi-employed and spiritually employed. A toast to all three." }] },
        { t: "Film night with Noah. He's picked something with a submarine.", add: { energy: 4, 'noah.friendship': 2 }, set: { c7_fri2: 'film' },
          then: [{ c: 'noah', t: "The submarine is a metaphor. For what, I don't know. That's the fun." }] },
        { t: "Eleven hours of sleep. No apologies.", add: { energy: 9 }, set: { c7_fri2: 'sleep' } }
      ], q: 'Friday, week two' },
      { go: 'c7_payday' }
    ],

    /* ---------- payday ---------- */
    c7_payday: [
      { fade: 'Week three|Monday 15 June · 7:02 a.m.' },
      { place: 'bedroom' },
      { n: "Your phone buzzes before your alarm does. A banking notification. You read it lying down, then sitting up, then standing." },
      { n: "Outside, the city is already hot. The aircon unit next door drips steadily onto the corridor. Noah is singing in the shower: something from a musical, with the wrong words, at full commitment." },
      { if: "!S.flags.c7_paid", then: [
        { run: "var F=S.flags,d=Math.round((F.c7_pay||0)/2)-1150;F.c7_net=d;var g=(typeof window!=='undefined'&&window.NB)||null;if(g&&g.effects){g.effects({money:d});}else{S.stats.money=Math.max(0,S.stats.money+d);}F.c7_paid=true;" }
      ] },
      { if: "(S.flags.c7_pay||0) >= 2300", then: [
        { n: "First payslip. Two weeks of June, pro-rated, with a tax line you don't understand yet. Then, an hour later, the standing instruction: rent, S$1,150, gone." },
        { if: "(S.flags.c7_net||0) >= 3000", then: [{ th: "That's more money than I've seen land at once since I quit my old job. It feels like oxygen. It also feels like a test." }] },
        { if: "(S.flags.c7_net||0) < 3000", then: [{ th: "After rent, it's real but not life-changing. Which is maybe the most honest number I've seen all year." }] }
      ] },
      { if: "(S.flags.c7_pay||0) > 0 && (S.flags.c7_pay||0) < 2300", then: [
        { n: "First payslip: half a month of a small stipend. Then rent, S$1,150, which is bigger than the payslip. The difference comes out of your savings." },
        { th: "I knew the maths. Knowing the maths doesn't stop it stinging." }
      ] },
      { if: "!(S.flags.c7_pay>0)", then: [
        { n: "No payslip. Just the standing instruction: rent, S$1,150, out of savings, same as every month. The notification is so polite about it." },
        { th: "This is the bit nobody posts on LinkedIn. Fine. I can do something about the next month." },
        { choice: [
          { t: "Take Rosie's two Saturday lunch shifts. S$14 an hour, free lunch.", add: { money: 168, energy: -8, career: 1 }, set: { c7_fallback: 'rosie' },
            then: [{ c: 'rosie', t: "You cut onions like a banker. Never mind. I will teach. Free lunch is free lunch, but onions are onions." }] },
          { t: "Tutor Ethan twice this week for his finance module.", req: { grades: 40 }, add: { money: 160, energy: -5 }, set: { c7_fallback: 'tutor' },
            then: [{ c: 'ethan', t: "Okay, so WACC is... the cost of... capital that's... weighted? See, I'm learning." }] },
          { t: "Cancel two subscriptions, cook at home, and walk instead of grabbing cabs.", add: { money: 60, energy: 2, confidence: 1 }, set: { c7_fallback: 'frugal' },
            then: [{ n: "It's not glamorous. It works. Your spreadsheet looks calmer, which makes you calmer." }] }
        ], q: 'Making the month work' }
      ] },
      { choice: [
        { t: "Send S$300 home. Tell Mum it's for something she'd never buy herself.", cost: { money: 300 }, add: { confidence: 2 }, set: { c7_send_home: true },
          then: [
            { if: "S.flags.c5_family==='pressure'", then: [{ sms: 'mum', t: "You didn't have to. ...I bought the good rice cooker. Your aunty is very jealous. Thank you." }] },
            { if: "S.flags.c5_family!=='pressure'", then: [{ sms: 'mum', t: "I'm going to frame the transfer receipt. Your father says don't be silly. He's taking a photo of it right now." }] }
          ] },
        { t: "Move a fixed amount into an emergency fund before you can spend it.", add: { confidence: 2 }, set: { c7_buffer: true },
          then: [{ th: "Three months of rent, untouchable. Future me can be brave because present me was boring." }] },
        { t: "Buy one good thing: new work shoes that don't hurt.", cost: { money: 90 }, add: { energy: 4, confidence: 2 }, set: { c7_treat: 'shoes' },
          then: [{ n: "Your feet stop filing complaints by Wednesday." }] },
        { t: "Change nothing. Spreadsheet first, decisions later.", add: { grades: 1 }, set: { c7_buffer: 'later' } }
      ], q: 'What the money is for' },
      { go: 'c7_review' }
    ],

    /* ---------- the mid-point review ---------- */
    c7_review: [
      { fade: 'Week three|Wednesday · 4:30 p.m.' },
      { n: "Mid-point reviews happen in the smallest meeting room on the floor, the one with no window and a whiteboard that still says someone else's action items from 2023. Everyone calls it 'the confession booth'." },
      { th: "Okay. Whatever they say, listen first. Don't defend. Don't nod too much. Breathe like a normal person." },
      { run: "var F=S.flags,s=(F.c7_score||0)+(F.c6_prep==='strong'?1:(F.c6_prep==='thin'?-1:0))+(F.c7_ally?1:0)-(F.c7_leak?1:0);F.c7_review=s>=5?'strong':(s>=3?'solid':'mixed');" },
      { if: "S.flags.c7_job==='sp'", then: [{ place: 'c7_client' }, { c: 'daniel', t: "Mid-point check-in. Twenty minutes. I'll be honest, because nobody was honest with me in my first summer and it cost me a year." }] },
      { if: "S.flags.c7_job==='ib'", then: [{ place: 'office' }, { c: 'rachel', t: "Victor asked me to do your mid-point. He'll read what I write, so I'm going to write the truth. Sit." }] },
      { if: "S.flags.c7_job==='ai'", then: [{ place: 'c7_lumen' }, { c: 'ines', t: "We don't do 'reviews' here, we do 'conversations'. It's the same thing with worse furniture. Sit on the beanbag." }] },
      { if: "S.flags.c7_job==='tech'", then: [{ place: 'c7_tessera' }, { c: 'weiling', t: "Mid-point. Hana will join for the last five minutes. I'll give you the data first, then the opinion." }] },
      { if: "S.flags.c7_job==='pp'", then: [{ place: 'c7_pinnacle' }, { c: 'farah', t: "Marcus wanted to do this himself, then he had a call. So you have me. I'm less exciting and more accurate." }] },
      { if: "S.flags.c7_job==='hawkr'", then: [{ place: 'c7_hawkr' }, { c: 'bee', t: "Hawkr doesn't have HR. Hawkr has me and a list. Here is my list." }] },
      { if: "S.flags.c7_job==='hl'", then: [{ place: 'boardroom' }, { c: 'arjun', t: "Grace likes us to do mid-points properly. So: a proper one. What's gone well, what hasn't, and what you'd change." }] },
      { if: "S.flags.c7_job==='research'", then: [{ place: 'menon_office' }, { c: 'menon', t: "Your mid-point review. I shall be fair. I am always fair. People mistake it for harshness because it is rare." }] },
      { if: "S.flags.c7_job==='noah'", then: [{ place: 'kitchen' }, { c: 'rosie', t: "Noah says I must 'give feedback'. In my day, feedback was the customer doesn't come back. But okay. Sit. Eat first." }] },
      { if: "S.flags.c7_job==='none'", then: [{ place: 'hall' }, { c: 'wendy', t: "Three weeks into your summer plan. I call this a review because the word 'check-in' makes me tired. Show me what you've got." }] },
      { if: "S.flags.c7_review==='strong'", then: [
        { n: "The feedback is specific, which is how you know it's real: the reasoning on the first problem, the way you asked for help before you were stuck, the fact that people want you in their meetings." },
        { th: "Don't smile too much. Okay, smile a little." }
      ] },
      { if: "S.flags.c7_review==='solid'", then: [
        { n: "Solid. Reliable. A couple of places you jumped to a conclusion before checking it, and one place where you were right and too quiet about it." },
        { th: "Solid is good. Solid is also the word people use for furniture." }
      ] },
      { if: "S.flags.c7_review==='mixed'", then: [
        { n: "Mixed. Good effort, some sharp moments, but the analysis wobbled and you didn't flag it until late. It isn't a disaster. It is a warning light." },
        { th: "There are two weeks of June and all of July and August left. A warning light at the mid-point is information, not a verdict." }
      ] },
      { if: "S.flags.c7_leak", then: [{ n: "One extra line, delivered lightly: 'Small thing. Someone mentioned you'd talked about the client at drinks. Probably harmless. Just be careful.'" }, { th: "Kenji's cousin. Of course." }] },
      { choice: [
        { t: "Ask for the one thing you should do differently in the next three weeks.", add: { career: 3, grades: 1 }, set: { c7_review_ask: 'specific' },
          then: [{ n: "You get an answer you can actually use: 'Lead with the answer, then the evidence, then the caveat. You do it backwards.' You write it on a sticky note." }] },
        { t: "Explain the context behind the weaker moments.", add: { confidence: 1 }, set: { c7_review_ask: 'context' },
          then: [{ n: "They listen. Some of it lands. Some of it sounds like an excuse even to you. You stop halfway, which is the right instinct." }] },
        { t: "Ask, directly, what a return offer would require.", if: "['sp','ib','ai','tech','pp','hawkr','hl'].indexOf(S.flags.c7_job)>=0", req: { confidence: 50 }, add: { career: 2, confidence: 2 }, set: { c7_review_ask: 'offer' },
          then: [{ n: "A pause. Then a straight answer: consistency through August, a final presentation that holds up, and people who'd vouch for you. No promises. Respect for asking." }] },
        { t: "Thank them, take notes, and process it later.", add: { energy: 2 }, set: { c7_review_ask: 'notes' } }
      ], q: 'Responding to feedback' },
      { if: "S.flags.c7_job==='ib'", then: [{ c: 'victor', t: "(leaning into the doorway) Rachel says you can read a cash-flow statement. That makes you rarer than you think. Don't get comfortable." }] },
      { if: "S.flags.c7_job==='tech'", then: [{ c: 'hana', t: "Wei Ling's notes are good. Mine are short: say 'I don't know yet' more often. In product, it's a strength." }] },
      { if: "S.flags.c7_job==='hl'", then: [{ c: 'grace', t: "(passing the glass wall, then stepping in) Arjun tells me you ask good questions. Keep asking them. Including the uncomfortable ones, through the right doors." }] },
      { if: "S.flags.c7_job==='pp'", then: [
        { if: "S.flags.c6_marcus==='confronted'", then: [{ n: "Marcus walks past the meeting room twice without coming in. The second time he looks at you a beat too long." }] },
        { if: "S.flags.c6_marcus!=='confronted'", then: [{ c: 'marcus', t: "(sticking his head in) Our future CFO! Farah, be nice. Actually don't. Interns grow under pressure. Like diamonds. Or tax liabilities." }] }
      ] },
      { n: "Then, almost as an afterthought: the Thursday deliverable. 'It's the big one for your summer. Tomorrow, end of day, or first thing Friday. We'll confirm.'" },
      { th: "The big one. Of course it's this week. Of course it's Thursday." },
      { choice: [
        { t: "Ask them to confirm the exact deadline in writing today.", add: { career: 2 }, set: { c7_deadline_clear: true },
          then: [{ n: "An email arrives at 6:12 p.m.: 'Friday 9 a.m., final.' Clarity, at least." }] },
        { t: "Assume Friday 9 a.m. and plan around it.", add: { energy: 1 } },
        { t: "Mention you have a commitment on Thursday evening.", add: { confidence: 1, career: 1 }, set: { c7_flagged: true },
          then: [{ n: "A nod. 'Noted. Let's see where we are.' It isn't a yes. It is on the record." }] }
      ], q: 'The Thursday deliverable' },
      { go: 'c7_crunch' }
    ],

    /* ---------- deadline vs promise ---------- */
    c7_crunch: [
      { fade: 'Week three|Thursday · 4:40 p.m.' },
      { n: "Thursday afternoon has a particular light: tired, golden, full of people quietly checking whether it's acceptable to leave yet. You had planned to leave at 6:15. You had a plan." },
      { run: "var F=S.flags;F.c7_who=F.c7_promise_to||'noah';" },
      { if: "S.flags.c7_job==='sp'", then: [{ place: 'c7_client' }, { c: 'daniel', t: "Bad news. The client's COO moved the steering committee to 9 a.m. tomorrow. I need the rollout recommendation page, the cannibalisation numbers and a back-up slide. Tonight." }] },
      { if: "S.flags.c7_job==='ib'", then: [{ place: 'office' }, { c: 'rachel', t: "Victor wants the credit memo's downside case before the 9 a.m. committee. The whole case. Including the customer-loss scenario you suggested. Congratulations, it was a good idea, now it's your evening." }] },
      { if: "S.flags.c7_job==='ai'", then: [{ place: 'c7_lumen' }, { c: 'ines', t: "Our biggest customer's renewal call moved to 9 a.m. Singapore time. I need your churn analysis in a form a procurement director can read. Tonight, if you can." }] },
      { if: "S.flags.c7_job==='tech'", then: [{ place: 'c7_tessera' }, { c: 'weiling', t: "Hana's review with the regional VP is first thing tomorrow. She wants the pricing-test write-up with the confidence intervals, not the pretty version. By morning." }] },
      { if: "S.flags.c7_job==='pp'", then: [{ place: 'c7_pinnacle' }, { c: 'farah', t: "The board pack closes at 9 a.m. Marcus wants the collections dashboard in it. The real one, with the receivables. My manager wants the 'clean' one. I want you to build the real one, and label it properly." }] },
      { if: "S.flags.c7_job==='hawkr'", then: [{ place: 'c7_hawkr' }, { c: 'bee', t: "The investor update goes out at 9 a.m. I need the unit economics page. Honest numbers. If we're losing money per order, I want to say how we stop." }] },
      { if: "S.flags.c7_job==='hl'", then: [{ place: 'boardroom' }, { c: 'arjun', t: "Investment committee pre-read. 9 a.m. The market-sizing section is yours, and the partner wants the downside case rebuilt with the customer-call evidence. Tonight, I'm afraid." }] },
      { if: "S.flags.c7_job==='research'", then: [{ place: 'c7_lab' }, { c: 'menon', t: "My co-author in Melbourne wants the coded dataset by her morning, which is our 7 a.m. I said you were reliable. Please make me correct." }] },
      { if: "S.flags.c7_job==='noah'", then: [{ place: 'kitchen' }, { c: 'noah', e: 'surprised', t: "Brew & Bao want the full 600-jar proposal, costing and cash-flow plan by 9 a.m., or they go with the other supplier. I can cook. I cannot spreadsheet at this speed." }] },
      { if: "S.flags.c7_job==='none'", then: [{ place: 'library' }, { c: 'mdmkoh', t: "(on the phone) My board — my sons — meet tomorrow 9 a.m. I need the pricing memo tonight. One page. Yes or no. You said one week. One week is today." }] },
      { n: "The office changes at this hour. The people with children leave at five on the dot, bags packed since 4:45. The people without children look at the people with children with a mixture of envy and respect." },
      { n: "Your inbox has fourteen unread emails. Your phone has a message from the person you made the Thursday promise to: a photo, a countdown, a single heart or a single chilli, depending on who it is." },
      { if: "S.flags.c7_prepped", then: [
        { th: "Thank you, past me. The skeleton is done. This is three hours of work, not five." }
      ] },
      { if: "!S.flags.c7_prepped", then: [
        { th: "Five hours of work. Maybe six. And it's 4:40." }
      ] },
      { if: "S.flags.c7_who==='maya'", then: [{ th: "Maya's event starts at seven. She asked me to be there. Not to help. To be there." }] },
      { if: "S.flags.c7_who==='alex'", then: [{ th: "Alex goes on stage at eight-fifteen. Five minutes. He asked me to sit where he can see me." }] },
      { if: "S.flags.c7_who==='sophia'", then: [{ th: "Mr. Tan cooks his last service at the old stall at seven. Sophia asked me to come. Sophia doesn't ask for things." }] },
      { if: "S.flags.c7_who==='noah'", then: [{ th: "Noah's market launch is at seven. He's been building toward it for a year. I said I'd run the till." }] },
      { if: "S.flags.c7_firm===false", then: [{ th: "At least I was honest that this might happen. That has to count for something. Doesn't it?" }] },
      { choice: [
        { t: "Talk to your manager now: explain the commitment and propose a concrete plan.", add: { energy: -2 },
          then: [
            { if: "S.flags.c7_review==='strong' || S.flags.c7_flagged", then: [
              { check: { stat: ['confidence', 'career'], dc: 38, label: 'Confidence + Career',
                pass: [{ n: "You lay it out: what's done, what's left, a draft by 9 p.m., the final by 8 a.m. A pause. 'That works. Thanks for telling me early instead of late.'" }, { set: { c7_project: 'delivered', c7_promise: 'kept' } }, { add: { career: 2, energy: -8 } }],
                fail: [{ n: "'I understand, but the time isn't mine to move.' Then, more kindly: 'Can you do the core tonight and polish at seven?'" }, { set: { c7_crunch_fail: true } }] } }
            ], else: [
              { check: { stat: ['confidence', 'career'], dc: 48, label: 'Confidence + Career',
                pass: [{ n: "You lay it out: what's done, what's left, a draft by 9 p.m., the final by 8 a.m. A pause. 'That works. Thanks for telling me early instead of late.'" }, { set: { c7_project: 'delivered', c7_promise: 'kept' } }, { add: { career: 2, energy: -8 } }],
                fail: [{ n: "'I understand, but the time isn't mine to move.' Then, more kindly: 'Can you do the core tonight and polish at seven?'" }, { set: { c7_crunch_fail: true } }] } }
            ] }
          ] },
        { t: "Split the work with your colleague, and put their name on the page with yours.", req: { flag: 'c7_ally', why: 'Needs: a work friend from week one' }, add: { career: 1, energy: -5, confidence: 1 }, set: { c7_project: 'shared', c7_promise: 'kept' }, tag: 'Work friend',
          then: [{ n: "Two people, one checklist, ninety focused minutes. At 6:35 you send the draft with both names on it and leave at a jog." }] },
        { t: "Go to the event on time. Finish the work after midnight.", add: { energy: -6 }, set: { c7_promise: 'kept', c7_night_work: true },
          then: [{ n: "You save everything, close the laptop and leave at 6:20 with the work still sitting in your bag like a second passenger." }] },
        { t: "Call and renegotiate: you'll come for the second half, then work late.", add: { energy: -4 }, set: { c7_promise: 'renegotiated', c7_project: 'delivered' },
          then: [{ n: "The call is short and honest. 'I'll miss the start. I won't miss the part that matters.' You hope that's true." }] },
        { t: "Stay at your desk until it's done. Send an apology.", add: { career: 2, energy: -10 }, set: { c7_promise: 'broken', c7_project: 'delivered' },
          then: [{ n: "You type the message three times. 'I'm so sorry. Work crisis. I'll make it up to you.' It looks exactly like what it is." }] },
        { t: "Tell your manager it won't be perfect by nine. Send what you have and go.", if: "S.stats.energy < 35", add: { energy: 3, career: -2 }, set: { c7_project: 'late', c7_promise: 'kept' },
          then: [{ n: "It's the honest call for the state you're in. Your manager replies 'OK' with no punctuation, which is its own kind of feedback." }] }
      ], q: 'Thursday, 4:40 p.m.' },
      { if: "S.flags.c7_crunch_fail", then: [
        { choice: [
          { t: "Agree: core tonight before the event, polish at 7 a.m.", add: { energy: -8 }, set: { c7_promise: 'renegotiated', c7_project: 'delivered' },
            then: [{ n: "You work until 7:40 and arrive late but present. The polish at 7 a.m. is grim and fine." }] },
          { t: "Ask your colleague for an hour of help.", req: { flag: 'c7_ally', why: 'Needs: a work friend from week one' }, add: { energy: -5 }, set: { c7_promise: 'kept', c7_project: 'shared' },
            then: [{ n: "They say yes before you've finished asking. You owe them a lunch. Possibly several." }] },
          { t: "Stay and finish. Send the apology.", add: { career: 1, energy: -10 }, set: { c7_promise: 'broken', c7_project: 'delivered' } }
        ], q: 'Plan B' }
      ] },
      { if: "S.flags.c7_night_work", then: [
        { check: { stat: ['energy', 'grades'], dc: 45, label: 'Energy + Academics',
          pass: [{ set: { c7_project: 'delivered' } }],
          fail: [{ set: { c7_project: 'late' } }] } }
      ] },
      { if: "S.flags.c7_promise==='broken'", go: 'c7_broken' },
      { if: "S.flags.c7_who==='maya'", go: 'c7_ev_maya' },
      { if: "S.flags.c7_who==='alex'", go: 'c7_ev_alex' },
      { if: "S.flags.c7_who==='sophia'", go: 'c7_ev_sophia' },
      { go: 'c7_ev_noah' }
    ],

    /* ---------- Friday: the work lands ---------- */
    c7_friday: [
      { fade: 'Week three|Friday · 9:03 a.m.' },
      { if: "S.flags.c7_night_work && S.flags.c7_project==='delivered'", then: [{ n: "You finished at 2:50 a.m. You re-read it at 7. It holds. Your eyes do not." }, { add: { energy: -6 } }] },
      { if: "S.flags.c7_night_work && S.flags.c7_project==='late'", then: [{ n: "At 1:30 a.m. you fell asleep on the keyboard and woke up to a page of the letter 'j'. You sent it at 9:40. Late, but honest about why." }, { add: { energy: -4 } }] },
      { if: "S.flags.c7_project==='delivered'", then: [
        { n: "The deliverable lands. A reply comes back within the hour: two questions, one correction, and the word 'good', which in professional English is a medal." },
      { n: "Somebody on the floor brings in a box of kueh for no reason. You take a pink one. Small victories taste like coconut." },
        { add: { career: 3 } }
      ] },
      { if: "S.flags.c7_project==='shared'", then: [
        { n: "Your manager replies to both of you. 'Good teamwork. Clear page.' Your colleague sends you a single celebratory emoji, then, a minute later, 'thanks for putting my name on it.'" },
        { add: { career: 2, confidence: 1 } }
      ] },
      { if: "S.flags.c7_project==='late'", then: [
        { n: "The deliverable arrives late and slightly rough. Your manager quietly fixes one slide and sends a short note: 'Next time, tell me at 4 p.m., not 9 a.m.' Fair. Survivable." },
        { add: { career: -1 } }
      ] },
      { if: "S.flags.c7_job==='none' && S.flags.c7_project!=='late'", then: [
        { sms: 'mdmkoh', t: "My sons said yes. Price up 30 cents, bundle with kopi. Invoice me. Do not overcharge, I know where Rosie lives." },
        { add: { money: 400 } }, { toast: 'Freelance fee paid · S$400' }
      ] },
      { if: "S.flags.c7_job==='none' && S.flags.c7_project==='late'", then: [
        { sms: 'mdmkoh', t: "Late. But correct. My sons liked the bundle idea. I pay you S$300, not 400. Next time on time, I pay more and I tell my friends." },
        { add: { money: 300 } }, { toast: 'Freelance fee paid · S$300' }
      ] },
      { if: "S.flags.c7_job==='noah' && S.flags.c7_project!=='late'", then: [
        { c: 'noah', e: 'laugh', t: "Brew & Bao said yes! Six hundred jars a month, 30-day terms instead of 60 because you made me ask. Rosie is pretending not to cry. She's crying." }
      ] },
      { n: "By four o'clock on Friday, everything has the loose, end-of-week hum of people who have mentally left for the weekend. Somebody's playing music quietly from a phone. Somebody else is eating crisps with the guilty concentration of a person on a diet." },
      { choice: [
        { t: "Ask what the next big piece of work could be, while the goodwill is fresh.", add: { career: 2 }, set: { c7_next: 'ask' },
          then: [{ n: "'Let me think about it over the weekend.' On Monday there's an email with your name next to something bigger. Asking works more often than people think." }] },
        { t: "Thank the people who helped you this week, by name, in person.", add: { career: 1, confidence: 1 }, set: { c7_next: 'thanks' },
          then: [{ n: "It takes ten minutes. Three people look genuinely surprised. One of them says, 'Nobody ever does that.' Now somebody does." }] },
        { t: "Log off at five sharp. You've earned a real Friday.", add: { energy: 5 }, set: { c7_next: 'rest' },
          then: [{ n: "You walk out into the late-afternoon heat, and the city feels, for the first time in three weeks, like it belongs to you again." }] }
      ], q: 'Friday afternoon' },
      { go: 'c7_after' }
    ],

    /* ---------- ending ---------- */
    c7_end: [
      { fade: 'Saturday|Bugis · 10:15 a.m.' },
      { place: 'room' },
      { n: "Three weeks. One payslip, or one rent bill. A deliverable, a promise and the gap between them. The flat smells of coffee and the chilli Noah is testing for the fourth time this morning." },
      { n: "You make coffee and stand at the window. The block opposite is having its own Saturday: an uncle airing birdcages, a family loading a car for a trip to Malaysia, a teenager practising badminton against a wall." },
      { th: "Three weeks ago, I didn't know what a 'deliverable' felt like in my body. Now I know: it feels like Thursday." },
      { if: "S.flags.c7_promise==='kept'", then: [{ th: "I kept it. It cost sleep. It was worth it. I want to remember that the next time someone tells me it has to be one or the other." }] },
      { if: "S.flags.c7_promise==='renegotiated'", then: [{ th: "I didn't get everything. I got the part that mattered by asking for it out loud. That's a skill. Who knew." }] },
      { if: "S.flags.c7_promise==='broken'", then: [{ th: "I chose the work. Maybe it was right. I still owe someone more than a message." }] },
      { if: "S.flags.c7_review==='mixed'", then: [{ th: "And the mid-point was a warning light. Six weeks to turn it into a story about recovery." }] },
      { sms: 'valentina', t: "WEEKEND AWAY. MID-JULY. I have options at every price point including 'free' because I am an inclusive leader. Spreadsheet incoming." },
      { choice: [
        { t: "Reply: “Count me in. Show me the costs first.”", add: { 'maya.friendship': 1, confidence: 1 }, set: { c7_trip_reply: 'in' },
          then: [{ sms: 'valentina', t: "A person of FINANCIAL CHARACTER. Columns for flights, rooms, food and 'regret'. You'll love it." }] },
        { t: "Reply: “Maybe. Depends on money and energy.”", add: { energy: 1 }, set: { c7_trip_reply: 'maybe' },
          then: [{ sms: 'valentina', t: "Valid. There's a free option. It involves Noah's speaker and the void deck. Don't knock it." }] },
        { t: "Leave it on read for now. Today is for doing nothing.", add: { energy: 5 }, set: { c7_trip_reply: 'later' } }
      ], q: 'July' },
      { run: "var F=S.flags; if(!F.c7_project) F.c7_project='delivered'; if(!F.c7_promise) F.c7_promise='kept'; if(!F.c7_review) F.c7_review='solid'; if(F.c7_spark===undefined) F.c7_spark=null;" },
      { if: "S.flags.c7_promise==='kept' && S.flags.c7_project!=='late'", then: [
        { memory: { id: 'c7_end_both', t: 'Both, somehow', d: 'The deadline and the promise. You asked, planned and showed up.' } }
      ] },
      { if: "S.flags.c7_promise==='renegotiated'", then: [
        { memory: { id: 'c7_end_asked', t: 'The second half', d: 'You missed the start and kept what mattered, because you said so out loud.' } }
      ] },
      { if: "S.flags.c7_promise==='broken'", then: [
        { memory: { id: 'c7_end_desk', t: 'The light on the 30th floor', d: 'You chose the work that night. You are still deciding what it cost.' } }
      ] },
      { if: "S.flags.c7_promise==='kept' && S.flags.c7_project==='late'", then: [
        { memory: { id: 'c7_end_late', t: 'Present, if not perfect', d: 'The work was late. You were not. Next time: tell them at 4 p.m.' } }
      ] },
      { set: { c7_complete: true } },
      { n: "You put the phone down. Outside, the city is doing its Saturday thing: markets, queues, someone practising the saxophone badly and joyfully. You let it." },
      { end: true }
    ]
  }
});
