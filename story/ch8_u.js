/* Chapter 8 (stakes upgrade) — A Weekend Away. July: one weekend, rebuilt as an event spine.
   Parts: ch8_u.js (setup, Friday hook: payslip + Noah's news, transparent planning, Saturday night's avoided question,
          the friend's worry, Sunday night and the difficult return-to-work message)
          ch8_u_trips.js (four distinct weekends: Block 14 at home (free), Pulau Ubin day trip, Sentosa staycation,
          Penang; each with a competition, an embarrassing moment and a consequential surprise)
          ch8_u_sun.js (Sunday: the repair route, the rival's proposal, backing a friend or yourself, Noah's decision)
   Reads (all optional): c7_job/u7_job, c7_pay, relationship, date_with, c7_spark, c7_promise, c7_promise_to, u7_who,
          u7_evening, u7_spend, u7_spend_amt, u7_invest_in, u7_manager, u7_crisis, u7_cliff, u7_owe_sophia, u7_ktv_result,
          u5_misread, u5_misread_fixed, u5_collision, u5_rival_offer, u5_founder_intro, c5_family.
   Sets legacy: c8_paid, c8_trip, c8_with, c8_rival, c8_noah, c8_truth, c8_complete (+ helpers c8_partner, c8_rivalwho, c8_net).
   Sets new: u8_surprise, u8_question, u8_repair, u8_support, u8_comp, u8_monday, u8_adaeze, u8_complete
          (+ helpers u8_rtarget, u8_rkind, u8_qkind, u8_support_who, u8_hero, u8_cap). */
(function () {
  const P = window.PLACES, C = window.CAST;
  const place = (id, v) => { if (!P[id]) P[id] = v; };
  const cast = (id, v) => { if (!C[id]) C[id] = v; };
  place('u8_homestay', { label: 'Pulau Ubin · Kampong homestay, storm night', sheet: 'locations', cell: [0, 2], tint: 'night', blur: 3 });
  place('u8_market', { label: 'George Town · Chowrasta market, morning', sheet: 'locations', cell: [1, 1], tint: 'day', blur: 3 });
  /* normally defined by the legacy story/ch8.js; guarded in case load order ever changes */
  place('c8_voiddeck', { label: 'Block 14 · Void deck', sheet: 'locations', cell: [0, 1], tint: 'night', blur: 3 });
  place('c8_kopitiam', { label: "Penang · Noah's family kopitiam", sheet: 'locations', cell: [1, 1], tint: 'warm', blur: 2 });
  cast('noahma', { name: "Noah's mum", color: '#8a5a3a', role: 'Runs the family kopitiam in George Town', bio: 'Has fed three generations of the street. Thinks Singapore is too expensive and her son is too thin.' });
  cast('noahpa', { name: "Noah's dad", color: '#5a4a3a', role: 'Retired engineer, Penang', bio: 'Speaks in short sentences. Had a heart scare in spring. Pretends he did not.' });
  cast('unclelim', { name: 'Uncle Lim', color: '#5a5a3a', role: 'Block 12 carrom champion, 74', bio: 'Undefeated on the void deck since 1998. Plays in a singlet and slippers. Trash-talks in four dialects.' });
  cast('mdmyeo', { name: 'Mdm Yeo', color: '#6a5a4a', role: 'Runs a kampong homestay on Pulau Ubin', bio: 'Born on the island. Has seen every kind of city person get stranded by weather. Has opinions about all of them.' });
  cast('adaeze', { name: 'Adaeze Okafor', color: '#7a3a2a', role: 'Partner, Tidewater Ventures', bio: 'Nigerian, 40s, blazer, big laugh. In Singapore for one day. Has a cancelled slot and no patience for small talk.' });
  window.NB.story.ch[8].start = 'u8_open';
})();

STORY.scenes(8, {
  /* ================= Friday: the hook ================= */
  u8_open: [
    { fade: 'July|Friday · 6:12 p.m.' },
    { place: 'mrt' },
    /* the released legacy graph stays addressable (and lint-reachable) through an explicit opt-in flag only */
    { if: "S.flags.u8_use_legacy===true", go: 'c8_open' },
    { run: "var F=S.flags;if(F.c7_job===undefined||F.c7_pay===undefined){var T={sp:8500,ib:10500,ai:7000,tech:9000,pp:12000,hawkr:0,hl:10500,research:2200,noah:1800,none:0},j=F.c6_job;if(!T.hasOwnProperty(j)){j=['sp','ib','ai','tech','pp','hawkr'].indexOf(F.internship)>=0?F.internship:'none';}F.c7_job=j;var p=F.c6_pay;if(typeof p!=='number'||isNaN(p)){p=(j===F.internship&&typeof F.intern_pay==='number')?F.intern_pay:T[j];}F.c7_pay=Math.max(0,Math.round(p||0));}F.u8_job=F.u7_job||F.c7_job;var d=F.date_with;F.c8_partner=(['dating','slow'].indexOf(F.relationship)>=0&&['maya','alex','sophia'].indexOf(d)>=0)?d:null;F.c8_rivalwho=(F.c8_partner==='sophia')?'kenji':'sophia';var t=null,k='na';if(F.u7_evening==='missed'||F.c7_promise==='broken'){t=F.u7_who||F.c7_promise_to||'noah';k='evening';}else if(F.u5_collision==='dropped'||F.u5_collision==='exam'){t=F.c8_partner||'maya';k='collision';}else if(F.u5_rival_offer==='joined'){t=F.c8_rivalwho;k='rival';}F.u8_rtarget=t;F.u8_rkind=k;F.u8_comp='na';F.u8_hero=(F.u7_spend==='treat'&&(F.u7_spend_amt||0)>=180);" },
    { n: "Six weeks into the internship. The carriage is full of Friday faces: ties loosened, heels in hands, a group of interns loudly planning a night they'll regret by eleven." },
    { sms: 'noah', t: "Are you home. Don't panic. Okay, panic a little. Come home. Bring nothing. I have a cooler box." },
    { if: "!S.flags.c8_paid", then: [
      { run: "var F=S.flags,d=(F.c7_pay||0)-1150;F.c8_net=d;var g=(typeof window!=='undefined'&&window.NB)||null;if(g&&g.effects){g.effects({money:d});}else{S.stats.money=Math.max(0,S.stats.money+d);}F.c8_paid=true;" }
    ] },
    { if: "(S.flags.c7_pay||0) >= 2300", then: [{ n: "Then the bank: July's payslip, a full month this time. Then rent, S$1,150, leaving as quietly as it arrived. You look at the balance for a whole station." }] },
    { if: "(S.flags.c7_pay||0) > 0 && (S.flags.c7_pay||0) < 2300", then: [{ n: "Then the bank: July's stipend lands, and rent leaves. They nearly cancel each other out. Nearly." }] },
    { if: "!(S.flags.c7_pay>0)", then: [{ n: "Then the bank: no payslip, just rent, S$1,150, out of savings in the same polite font as always." }] },
    { if: "S.flags.u7_spend==='buffer'", then: [{ th: "The buffer I built in June is still sitting there, untouched, smug. Good. Something tells me this weekend will test it." }] },
    { if: "S.flags.u7_spend==='home' && S.flags.u7_spend_amt>0", then: [{ sms: 'mum', t: "Your father did the physio. He can climb the stairs without saying “aiyo”. He says thank you. He said it to the wall, but it was for you." }] },
    { if: "S.flags.u7_spend==='home' && !(S.flags.u7_spend_amt>0)", then: [{ sms: 'mum', t: "He still plays your birthday voice note for visitors. The neighbour now knows your voice better than her own son's." }] },
    { choice: [
      { t: "Move S$300 into savings before the weekend can touch it.", cost: { money: 300 }, add: { confidence: 2 }, set: { c8_saved: true, u8_pay: 'save' },
        then: [{ th: "Out of sight. Not gone. Future me says thanks, in advance, sarcastically." }] },
      { t: "Send S$100 home for no reason except that you finally can.", cost: { money: 100 }, add: { confidence: 1 }, set: { c8_sent: true, u8_pay: 'home' },
        then: [{ sms: 'mum', t: "What is this for? ...For nothing? Nobody sends money for nothing. Your father says it's a trick. He's already decided what to buy. It's a fishing rod. Don't ask." }] },
      { t: "Leave it. Decide the weekend first, then the money.", add: { grades: 1 }, set: { u8_pay: 'later' } }
    ], q: 'The payslip' },
    { fade: 'Friday|Block 14 · 6:51 p.m.' },
    { place: 'room' },
    { n: "Noah is in the living room surrounded by three half-packed bags, a cooler box of chilli oil and the expression of a man about to sit an exam he didn't study for." },
    { c: 'noah', e: 'neutral', t: "Family meeting. Short version. Two offers. One: the Penang distributor wants to take Rosie & Noah regional. Fifty outlets. My parents' shophouse kitchen as the base. My dad says “come home and build it here”." },
    { c: 'noah', t: "Two: a food manufacturer in Tuas offered me an operations engineering job. S$6,500 a month. A lanyard. A pension brochure with a grey-haired couple laughing on a beach." },
    { if: "S.flags.u7_invest_in==='noah'", then: [{ c: 'noah', e: 'surprised', t: "And the sample order went out on Tuesday. On your money, partly. The distributor tasted it. He hasn't replied. I've refreshed my email four hundred times. My thumb has a cramp." }] },
    { if: "S.flags.u7_invest_in==='noah_time'", then: [{ c: 'noah', t: "And your costing model is why the distributor took me seriously. He said “who did your numbers?” I said “a shareholder”. You're a shareholder. Of sweat." }] },
    { c: 'noah', e: 'sad', t: "I'm flying to Penang at ten-forty tonight to talk to them. I said I'd answer everyone by Monday. And my mother says, and I quote, “Bring the Singapore friend.” She said it in a voice. You don't say no to the voice." },
    { choice: [
      { t: "“What do you actually want? Not your dad, not the money. You.”", add: { 'noah.trust': 3 }, set: { u8_noahq: 'want' },
        then: [{ c: 'noah', t: "That's the question I'm running away from at nine hundred kilometres an hour. Ask me on Sunday." }] },
      { t: "“Either way, you've built something real. Don't let anyone shrink that.”", add: { 'noah.friendship': 3 }, set: { u8_noahq: 'built' },
        then: [{ c: 'noah', e: 'smile', t: "A hill of delicious chilli. I keep forgetting it's a hill. Thank you." }] },
      { t: "Help him pack, and hide a note in the cooler box: “Whatever you choose.”", add: { 'noah.friendship': 2, 'noah.trust': 2 }, set: { u8_noahq: 'note' },
        then: [{ n: "He finds it while zipping the bag, reads it, and announces that the chilli fumes are very strong today." }] }
    ], q: "Noah's news" },
    { n: "At 8:40 his taxi arrives. He hugs you with the cooler box still in one hand, which makes it a hug with a corner. Then the door closes and the flat is suddenly, enormously quiet." },
    { choice: [
      { t: "Pack properly tonight, with a list. Future you will be grateful.", add: { energy: -1, confidence: 1 }, set: { u8_packed: 'list' },
        then: [{ n: "Sunscreen, charger, a shirt for dinner, a hat you'll forget to wear. You even put your passport in the laptop sleeve, “where it'll be safe”. Remember that." }] },
      { t: "Call Mum while the flat is quiet.", add: { energy: 2, confidence: 1 }, set: { u8_packed: 'mum' },
        then: [{ c: 'mum', t: "A weekend away? Good. Rest. Don't spend everything. Send photos. Not of food. Of you. Fine, also of food." }] },
      { t: "Lie on the sofa in the silence and do absolutely nothing.", add: { energy: 5 }, set: { u8_packed: 'nothing' },
        then: [{ th: "Nobody needs anything from me for eleven hours. I don't know what to do with my hands." }] }
    ], q: 'Friday night' },
    { go: 'u8_plan' }
  ],

  u8_plan: [
    { fade: 'Friday|9:10 p.m.' },
    { sms: 'valentina', t: "SPREADSHEET IS LIVE. Every option, every cost, nothing hidden. Including the free one. ESPECIALLY the free one. Vote by midnight or I choose for you and I will choose chaos." },
    { n: "It is, admittedly, beautiful. Four columns, every cost up front, and a row called “hidden costs” filled in honestly." },
    { n: "Block 14 at home: S$0. “Rosie's kitchen, the void deck, the Block 12 rivalry. Hidden costs: none, unless Rosie makes you buy chilli.”" },
    { n: "Pulau Ubin day trip: S$20. “Bumboat S$9 return, bikes S$11. Hidden costs: sunscreen, a monkey tax, chilli crab if we lose the rally.”" },
    { n: "Sentosa staycation: S$150 a head for a shared room, S$260 for a couple's room, S$190 alone. “Hidden costs: the water is S$6. Emotionally prepare.”" },
    { n: "Penang with Noah: S$360 shared, S$460 for two, S$320 alone at Noah's parents'. “Flights, beds, food, a gift for Noah's mother or be shamed forever.”" },
    { if: "S.flags.u8_hero", then: [{ sms: 'valentina', t: "Also: the Tribunal remembers its Hero. Your share of any group dinner this weekend is on the group. Non-negotiable. I've already told everyone." }] },
    { th: "The free column has the most jokes in it. Valentina really tried to make it feel like a real option. It is one." },
    { choice: [
      { t: "Tight cap: the trip itself and almost nothing else.", add: { confidence: 1 }, set: { u8_cap: 'tight' } },
      { t: "A sensible buffer for one or two treats.", set: { u8_cap: 'some' } },
      { t: "No cap. You've worked hard. Within reason, say yes to things.", add: { energy: 1 }, set: { u8_cap: 'open' } }
    ], q: 'Your budget for extras' },
    { if: "S.flags.c8_partner==='maya'", then: [{ sms: 'maya', t: "group or just us? I don't mind. I mind a little. one night of just us would be nice. but the group would be nice. I'm useless. you choose" }] },
    { if: "S.flags.c8_partner==='alex'", then: [{ sms: 'alex', t: "i vote whatever you vote. i also vote beach. i also vote you. that's three votes. democracy is hard" }] },
    { if: "S.flags.c8_partner==='sophia'", then: [{ sms: 'sophia', t: "I've ranked the options by cost, rest value and probability of Valentina losing a passport. Group or just us? I'm genuinely fine with either." }] },
    { if: "!S.flags.c8_partner && S.flags.c7_spark", then: [{ th: "And somewhere in the group chat is the person from the almost-date, who has voted for the same option as me three times now. Coincidence. Probably." }] },
    { choice: [
      { t: "With the group: Maya, Alex, Sophia, Valentina, whoever's in.", set: { c8_with: 'friends' }, add: { confidence: 1 } },
      { t: "Just the two of you this time.", if: "S.flags.c8_partner", set: { c8_with: 'partner' },
        run: "var k=S.flags.c8_partner;if(S.rel[k])S.rel[k].romance=Math.min(100,S.rel[k].romance+2);" },
      { t: "On your own. A weekend that asks nothing of you.", set: { c8_with: 'solo' }, add: { energy: 2 } }
    ], q: 'Who with?' },
    { if: "S.flags.c8_with==='friends' && S.flags.c8_rivalwho==='kenji'", then: [{ sms: 'valentina', t: "FYI Kenji's coming. He has a laminated packing list. He's thrilled. Be nice." }] },
    { choice: [
      { t: "Block 14 at home: Rosie's kitchen, the void deck, the city you live in.", set: { c8_trip: 'home' }, add: { energy: 2 }, go: 'u8_home1', tag: 'Free' },
      { t: "Pulau Ubin day trip: bumboat, bikes, a rally.", cost: { money: 20 }, set: { c8_trip: 'daytrip' }, go: 'u8_ubin1', tag: 'S$20 · boat S$9 · bikes S$11' },
      { t: "Sentosa staycation, sharing rooms with the group.", if: "S.flags.c8_with==='friends'", cost: { money: 150 }, set: { c8_trip: 'staycation' }, go: 'u8_stay1', tag: 'S$150 · room share S$120 · food S$30' },
      { t: "Sentosa staycation, one room for the two of you.", if: "S.flags.c8_with==='partner'", cost: { money: 260 }, set: { c8_trip: 'staycation' }, go: 'u8_stay1', tag: 'S$260 · room S$220 · food S$40' },
      { t: "Sentosa staycation, a room of your own.", if: "S.flags.c8_with==='solo'", cost: { money: 190 }, set: { c8_trip: 'staycation' }, go: 'u8_stay1', tag: 'S$190 · room S$160 · food S$30' },
      { t: "Penang with Noah and the group. Two nights.", if: "S.flags.c8_with==='friends'", cost: { money: 360 }, set: { c8_trip: 'regional' }, go: 'u8_pen1', tag: 'S$360 · flights S$190 · guesthouse S$80 · food S$90' },
      { t: "Penang, the two of you, on Noah's flight.", if: "S.flags.c8_with==='partner'", cost: { money: 460 }, set: { c8_trip: 'regional' }, go: 'u8_pen1', tag: 'S$460 · flights S$190 · room S$170 · food S$100' },
      { t: "Penang on your own. Noah's parents insist you stay with them.", if: "S.flags.c8_with==='solo'", cost: { money: 320 }, set: { c8_trip: 'regional' }, go: 'u8_pen1', tag: 'S$320 · flights S$190 · gift S$40 · food S$90' }
    ], q: 'Where?' }
  ],

  /* ================= Saturday night: the question someone has been avoiding ================= */
  u8_night: [
    { fade: 'Saturday|Golden hour' },
    { n: "Golden hour, the one hour of the day when everything, even a carpark, looks like a film. Your phone buzzes. Work. Of course." },
    { n: "“No rush, but could you take a quick look at something before Monday? Five minutes.” There is no such thing as five minutes. There is always something before Monday." },
    { choice: [
      { t: "Look now. Five minutes, then back to the weekend. Probably.", add: { career: 1, energy: -3 }, set: { u8_ping: 'now' },
        then: [{ n: "It's twenty-five minutes. It's a real problem and you're glad you saw it. Somebody you came with watches you type with an expression that's somewhere between respect and pity." }] },
      { t: "Reply: “Will look first thing Monday.” Then put the phone in your bag.", add: { confidence: 1 }, set: { u8_ping: 'monday' },
        then: [
          { if: "S.flags.u7_manager==='doubt'", then: [{ th: "Is that risky right now, with where things stand? Maybe. A boundary you only keep when it's safe isn't a boundary." }] },
          { n: "The reply comes in a minute: a thumbs up. The sky goes from gold to pink. You actually see it." }
        ] },
      { t: "Turn on an out-of-office until Monday and don't even open it.", add: { energy: 3 }, set: { u8_ping: 'ooo' },
        then: [
          { if: "S.flags.u7_manager==='trust'", then: [{ n: "On Monday you'll find out it was nothing urgent. Trust gives you room. You used the room." }] },
          { if: "S.flags.u7_manager!=='trust'", then: [{ n: "On Monday you'll find out it was something, slightly. Not a disaster. A note in someone's head with your name on it." }, { add: { career: -1 } }] }
        ] }
    ], q: 'Five minutes' },
    { run: "var b=null,bv=-1;['maya','alex','sophia'].forEach(function(k){var r=S.rel[k];if(r&&r.romance>bv){bv=r.romance;b=k;}});S.flags.u8_crush=(S.flags.c8_with==='partner'&&S.rel[S.flags.c8_partner])?S.flags.c8_partner:b;" },
    { n: "Just after the work message, the light does the thing it only does for ten minutes: everything goes gold and soft, and even your phone screen looks romantic." },
    { choice: [
      { t: "Send a photo of the sky to the person you keep thinking about. No caption.", set: { u8_dusk: 'text' },
        run: "var k=S.flags.u8_crush;if(S.rel[k])S.rel[k].romance=Math.min(100,S.rel[k].romance+1);" },
      { t: "Get everyone into one photo, and for once get in it yourself.", add: { confidence: 1, 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1 }, set: { u8_dusk: 'photo' },
        then: [{ n: "You are blurry, mid-laugh, half out of frame. It becomes everyone's lock screen within the hour. Nobody can explain why it's so good. It just is." }] },
      { t: "Put the phone away and just watch it. All ten minutes.", add: { energy: 3 }, set: { u8_dusk: 'watch' },
        then: [{ th: "No photo. That's the point. Some things are only yours if nobody else has them." }] }
    ], q: 'Golden hour' },
    { if: "S.flags.u8_dusk==='text' && S.rel[S.flags.u8_crush] && S.rel[S.flags.u8_crush].romance >= 10", then: [
      { if: "S.flags.u8_crush==='maya'", then: [{ sms: 'maya', t: "Is this you telling me the sky is pretty or telling me something else? Either way: it IS pretty. So are some other things. Goodnight-ish." }] },
      { if: "S.flags.u8_crush==='alex'", then: [{ sms: 'alex', t: "ok this is very unfair, i was being productive and now i'm smiling at my phone in public like a teenager" }] },
      { if: "S.flags.u8_crush==='sophia'", then: [{ sms: 'sophia', t: "A photo with no caption. Bold. Inefficient. ...I'm saving it." }] },
      { choice: [
        { t: "Flirt back: “I saw it and thought of you. That's the whole caption.”", set: { u8_flirt: true },
          run: "var k=S.flags.u8_crush;if(S.rel[k])S.rel[k].romance=Math.min(100,S.rel[k].romance+3);",
          then: [{ n: "Three dots appear, disappear, appear. Then a single emoji you'll be decoding until Tuesday." }] },
        { t: "Keep it light: “Just sharing the view, nothing more!”", set: { u8_flirt: false },
          then: [{ n: "“Haha of course,” they reply. Friendly. Fine. A door gently left as it was." }] }
      ], q: 'Their reply' }
    ] },
    { if: "S.flags.u8_dusk==='text' && !(S.rel[S.flags.u8_crush] && S.rel[S.flags.u8_crush].romance >= 10)", then: [
      { n: "The reply is a thumbs up and “nice!!”. Friendly. Exactly as warm as you've earned so far. Fair enough." }
    ] },
    { if: "S.flags.c8_trip==='home'", then: [{ fade: 'Saturday|Block 14 void deck · 10:40 p.m.' }, { place: 'c8_voiddeck' }, { n: "The barbecue pit is down to embers. Someone's speaker plays a Teresa Teng song at a respectful volume. The uncles have gone home. The void deck belongs to whoever's left." }] },
    { if: "S.flags.c8_trip==='daytrip'", then: [{ fade: 'Saturday|Pulau Ubin · 10:40 p.m.' }, { place: 'u8_homestay' }, { n: "The storm has passed. The porch drips. Somewhere in the dark, frogs are holding a very loud meeting. The island has no streetlights, so the stars have nothing to compete with." }] },
    { if: "S.flags.c8_trip==='staycation'", then: [{ fade: 'Saturday|Sentosa · 10:40 p.m.' }, { place: 'c8_sentosa' }, { n: "The beach at night: the sea black and quiet, the ships out in the strait lit up like a floating city, sand still warm from the day." }] },
    { if: "S.flags.c8_trip==='regional'", then: [{ fade: 'Saturday|Penang Hill · 10:40 p.m.' }, { place: 'c8_hill' }, { n: "Penang Hill after the last tourists have gone. George Town glitters below, the bridge stitched across the strait in lights. The air is ten degrees cooler and smells of rain and frangipani." }] },
    { run: "var F=S.flags,pres=[];if(F.c8_with==='friends'){pres=['maya','alex','sophia'];}else if(F.c8_with==='partner'){pres=[F.c8_partner];}if(F.c8_trip==='regional'){pres.push('noah');}var m=F.u5_misread,a=null,k=null;if(m&&!F.u5_misread_fixed&&pres.indexOf(m)>=0){a=m;k='misread';}else if(F.c8_partner&&pres.indexOf(F.c8_partner)>=0){a=F.c8_partner;k='future';}else if(F.c7_spark&&pres.indexOf(F.c7_spark)>=0&&!F.c8_partner){a=F.c7_spark;k='spark';}else if(pres.indexOf('noah')>=0){a='noah';k='leave';}else if(F.c8_with==='solo'){a='mum';k='home';}else{a=pres[0]||'mum';k=a==='mum'?'home':'happy';}F.u8_question=a;F.u8_qkind=k;" },
    { if: "S.flags.u8_qkind==='misread'", then: [
      { n: "Late, when it's just the two of you still awake, they say it without looking at you, which is how you know it's been rehearsed." },
      { if: "S.flags.u8_question==='maya'", then: [{ c: 'maya', e: 'sad', t: "Can I ask something I've been not-asking since October? That message. Did you ignore it on purpose? Because I've built a whole theory and I'd like to know if it's wrong." }] },
      { if: "S.flags.u8_question==='alex'", then: [{ c: 'alex', e: 'neutral', t: "Okay, I'm going to ask the thing. October. That message. Were you annoyed with me, or did I make it up? I've told myself both stories. Both are bad." }] },
      { if: "S.flags.u8_question==='sophia'", then: [{ c: 'sophia', t: "I need to ask about October. I've drafted this question eleven times. Did you misread my message, or did you read it correctly and decide I wasn't worth replying to?" }] },
      { if: "S.flags.u8_question==='noah'", then: [{ c: 'noah', e: 'sad', t: "October. When you went quiet on me. I never asked. I'm asking now, on a mountain, where you can't escape. Was it me?" }] },
      { choice: [
        { t: "“I misread it. Then I was too embarrassed to fix it, and the embarrassment got bigger than the mistake.”", set: { u8_qans: 'honest', u8_misread_resolved: true },
          run: "var k=S.flags.u8_question;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+5);S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2);}",
          then: [{ n: "A long breath out, like they've been holding it since October. “That's so stupid.” “I know.” “That's so stupid and so normal.” And then you're both laughing, nine months late and right on time." }] },
        { t: "“A bit on purpose. I was hurt. I should have said so instead of going quiet.”", set: { u8_qans: 'raw', u8_misread_resolved: true },
          run: "var k=S.flags.u8_question;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+3);}",
          then: [{ n: "It lands harder than the first answer would have. They're quiet. Then: “Thank you for not pretending.” It's not comfortable. It's clean." }] },
        { t: "“Can we not do this on holiday?”", set: { u8_qans: 'dodge' },
          run: "var k=S.flags.u8_question;if(S.rel[k]){S.rel[k].trust=Math.max(0,S.rel[k].trust-3);}",
          then: [{ n: "“Sure.” It's the smallest word and it closes a door very quietly. You'll notice the draught for weeks." }] }
      ], q: 'Since October' }
    ] },
    { if: "S.flags.u8_qkind==='future'", then: [
      { n: "When the others drift off, your partner sits closer and asks the question you've both been stepping around since June." },
      { if: "S.flags.u8_question==='maya'", then: [{ c: 'maya', t: "After graduation. What happens to us? My visa, your job, your mum, my mum, forty aunties. I'm not asking for a plan. I'm asking if there's a version where we're in the same city." }] },
      { if: "S.flags.u8_question==='alex'", then: [{ c: 'alex', t: "What happens to us after graduation? Hawkr might die. You might get an offer in another country. I'm a big fan of not thinking about things. I'm thinking about this one." }] },
      { if: "S.flags.u8_question==='sophia'", then: [{ c: 'sophia', t: "I have a five-year plan. You've been in it since February. I've never asked whether I'm in yours. I'm asking." }] },
      { choice: [
        { t: "“I want us in the same city. I'll make my choices with that in mind, and I'll tell you before I decide anything big.”", set: { u8_qans: 'commit', u8_future: 'together' },
          run: "var k=S.flags.u8_question;if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+3);S.rel[k].trust=Math.min(100,S.rel[k].trust+3);}",
          then: [{ n: "They don't say anything for a while. They just lean into you, and the leaning says it. Somewhere a speaker plays a love song by accident, and neither of you is cynical enough to mind." }] },
        { t: "“I don't know yet. I want to work it out with you, not around you.”", set: { u8_qans: 'open', u8_future: 'open' },
          run: "var k=S.flags.u8_question;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+4);}",
          then: [{ n: "“With, not around. Okay. I can live in “don't know” if we're in it together.” It's not a promise. It might be better than one." }] },
        { t: "Make a joke about the forty aunties and change the subject.", set: { u8_qans: 'dodge', u8_future: 'dodge' },
          run: "var k=S.flags.u8_question;if(S.rel[k]){S.rel[k].trust=Math.max(0,S.rel[k].trust-2);}",
          then: [{ n: "They laugh, a beat late. They let you change the subject. They also file it away, and you both know it's filed." }] }
      ], q: 'After graduation' }
    ] },
    { if: "S.flags.u8_qkind==='spark'", then: [
      { n: "The person from the almost-date ends up next to you, again, by what is definitely a coincidence for the fourth time this weekend." },
      { if: "S.flags.u8_question==='maya'", then: [{ c: 'maya', e: 'shy', t: "So. The almost-date. Was it a date? Is this a date? I need to know what I'm allowed to feel at a void deck." }] },
      { if: "S.flags.u8_question==='alex'", then: [{ c: 'alex', e: 'smirk', t: "Question I've been avoiding with bits all weekend: are we a thing? A small thing? A thing with a soft launch? I'm fine with any size. I'm not fine with not knowing." }] },
      { if: "S.flags.u8_question==='sophia'", then: [{ c: 'sophia', t: "I'd like to define the terms. Of us. I find ambiguity unbearable, as you know. Is this something?" }] },
      { choice: [
        { t: "“Yes. Something. Let's find out what size.”", set: { u8_qans: 'yes' },
          run: "var k=S.flags.u8_question,F=S.flags;if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+4);}if(S.rel[k]&&S.rel[k].romance>=22&&['dating','slow'].indexOf(F.relationship)<0){F.relationship='slow';F.date_with=k;F.u8_newly='slow';}",
          then: [{ n: "A grin that starts small and keeps going. Then a kiss, brief and a bit clumsy and entirely mutual, interrupted by someone shouting about the last satay stick. You don't let go of each other's hand for the rest of the night." }] },
        { t: "“I like you. I'd like to go slowly and not make it a whole thing yet.”", set: { u8_qans: 'slow' },
          run: "var k=S.flags.u8_question;if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+2);S.rel[k].trust=Math.min(100,S.rel[k].trust+2);}",
          then: [{ n: "“Slowly. I can do slowly. I'm very bad at slowly. I'll practise.” Their shoulder stays against yours. That's a start." }] },
        { t: "“I think we're better as friends. I'm sorry if the almost-date said otherwise.”", set: { u8_qans: 'friends' },
          run: "var k=S.flags.u8_question;if(S.rel[k]){S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2);S.rel[k].romance=Math.max(0,S.rel[k].romance-4);}",
          then: [{ n: "A pause. “Okay. Thank you for saying it while it's still small.” They mean it. It still stings a little, on both sides. Friends sometimes cost that." }] }
      ], q: 'Was it a date?' }
    ] },
    { if: "S.flags.u8_qkind==='leave'", then: [
      { c: 'noah', e: 'sad', t: "Can I ask the thing I keep not asking? If I go home to build this... would you be okay? Not the flat. You. Would you be okay?" },
      { choice: [
        { t: "“Yes. I'd miss you every day. And yes.”", set: { u8_qans: 'yes' }, add: { 'noah.trust': 4 },
          then: [{ c: 'noah', t: "Every day. Okay. That's the right amount. I'd have been offended by less." }] },
        { t: "“No. But that's not a reason to stay.”", set: { u8_qans: 'honest' }, add: { 'noah.trust': 3, 'noah.friendship': 2 },
          then: [{ c: 'noah', e: 'sad', t: "...That's the most generous sad thing anyone's ever said to me." }] },
        { t: "“Don't make me answer that on a mountain.”", set: { u8_qans: 'dodge' }, add: { 'noah.friendship': 1 },
          then: [{ c: 'noah', t: "Fair. Mountains make everything sound like a film. Ask me again at sea level." }] }
      ], q: 'Would you be okay?' }
    ] },
    { if: "S.flags.u8_qkind==='home'", then: [
      { n: "Your phone buzzes. Mum, on video, at an hour when she's usually asleep. The background is your parents' kitchen. Your father is pretending not to listen from the next room." },
      { c: 'mum', t: "I'll just ask. Nobody asks it, so I'll ask. After you graduate, are you coming home? Not for a visit. Home." },
      { choice: [
        { t: "“I don't know yet, Ma. That's the truth. I'll tell you when I know.”", set: { u8_qans: 'open' }, add: { confidence: 1 },
          then: [{ c: 'mum', t: "Okay. “I don't know” is honest. Your aunty's son says “definitely” and we all know he's lying." }] },
        { t: "“Probably not. I'm building something here. I want you to see it.”", set: { u8_qans: 'stay' }, add: { confidence: 2 },
          then: [{ c: 'mum', t: "(a long pause) ...Then we'll come and see it. Your father will complain about the humidity. He'll love it." }] },
        { t: "“Yes. I think so. I miss you.”", set: { u8_qans: 'home' }, add: { energy: 2 },
          then: [{ c: 'mum', t: "(she covers her mouth with her hand) Don't decide for us. Decide for you. ...But I heard it. I'm keeping it." }] }
      ], q: 'Are you coming home?' }
    ] },
    { if: "S.flags.u8_qkind==='happy'", then: [
      { n: "Late, when the others are arguing about whether chapteh is a sport, the friend beside you asks something nobody asks at a void deck." },
      { c: 'maya', t: "Are you actually happy here? Not busy. Not successful. Happy. You never say. You always ask everyone else." },
      { choice: [
        { t: "Tell the truth, the complicated version.", set: { u8_qans: 'honest' }, add: { confidence: 2, 'maya.trust': 3 },
          then: [{ n: "It takes ten minutes. It has good parts and lonely parts and a part you didn't know until you said it out loud. She just listens. Afterwards you feel lighter by a whole backpack." }] },
        { t: "“Mostly. Ask me again in August.”", set: { u8_qans: 'later' }, add: { 'maya.friendship': 1 },
          then: [{ c: 'maya', t: "August. I'm writing it down. You know I'll actually ask." }] },
        { t: "Turn it around: “Are you?”", set: { u8_qans: 'turn' }, add: { 'maya.trust': 2 },
          then: [{ c: 'maya', e: 'sad', t: "...Nobody ever turns it around. No. Not entirely. I'll tell you. Not tonight. Soon." }] }
      ], q: 'Are you happy?' }
    ] },
    { fade: 'Saturday|Midnight' },
    { choice: [
      { t: "Stay up talking until the sky starts to go grey.", add: { energy: -4, 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1 }, set: { u8_midnight: 'talk' },
        then: [
          { if: "S.flags.c8_trip==='daytrip'", then: [{ n: "Frogs, stars, Mdm Yeo snoring through a wall. The conversation goes to strange, honest places: first loves, worst jobs, what everyone was like at fifteen." }] },
          { if: "S.flags.c8_trip!=='daytrip'", then: [{ n: "The conversation goes to strange, honest places: first loves, worst jobs, the thing everyone was most afraid of at fifteen. You'll be tired tomorrow. Worth it." }] }
        ] },
      { t: "Sleep. Tomorrow has things in it.", add: { energy: 6 }, set: { u8_midnight: 'sleep' },
        then: [{ n: "You're asleep before you finish deciding to sleep. Your body has been waiting for permission all summer." }] },
      { t: "Twenty minutes alone first. Just you and wherever you are.", add: { confidence: 1, energy: 2 }, set: { u8_midnight: 'alone' },
        then: [{ th: "A year ago I didn't know this city. Now I know which uncle sells the best kopi and which friend needs asking twice. That's a life. I built that." }] }
    ], q: 'Midnight' },
    { go: 'u8_truth' }
  ],
  u8_goodnight: [
    { choice: [
      { t: "Promise you'll check on them next week, and put it in your calendar in front of them.", add: { confidence: 1 }, set: { u8_gn: 'promise' },
        run: "var k=S.flags.c8_truth;if(S.rel[k])S.rel[k].trust=Math.min(100,S.rel[k].trust+2);",
        then: [{ n: "They watch you type it in. “You're such a nerd,” they say, and it's the warmest thing anyone has said to you all week." }] },
      { t: "A long hug, no words.", set: { u8_gn: 'hug' },
        run: "var k=S.flags.c8_truth;if(S.rel[k])S.rel[k].friendship=Math.min(100,S.rel[k].friendship+2);",
        then: [{ n: "It goes on a bit longer than either of you expected. Neither of you is the one who lets go first. Eventually the mosquitoes decide." }] },
      { t: "Make them laugh before they sleep. End the night on something light.", add: { energy: 1 }, set: { u8_gn: 'laugh' },
        then: [{ n: "Your impression of Valentina presenting the spreadsheet does it. They laugh until they cry, and then they just cry for a second, and then they laugh again. Good night." }] }
    ], q: 'Before goodnight' },
    { go: 'u8_sunday' }
  ],

  /* ================= one more conversation: whose worry ================= */
  u8_truth: [
    { n: "Later, when it's quieter, there's room for one more real conversation before sleep. You can feel who needs it." },
    { if: "S.flags.c8_with==='solo'", then: [{ n: "You're on your own, so it happens the modern way: four people online in the group chat at midnight, and one of them typing, stopping, typing." }] },
    { choice: [
      { t: "Maya. She's been checking her phone and putting it away all day.", set: { c8_truth: 'maya' }, go: 'u8_t_maya', tag: 'Maya' },
      { t: "Alex. He's been too funny all weekend, which with Alex means something's wrong.", set: { c8_truth: 'alex' }, go: 'u8_t_alex', tag: 'Alex' },
      { t: "Sophia. She cancelled two calls from her mother today.", set: { c8_truth: 'sophia' }, go: 'u8_t_sophia', tag: 'Sophia' },
      { t: "Noah. Whatever the weekend is for you, it's a decision for him.", set: { c8_truth: 'noah' }, go: 'u8_t_noah', tag: 'Noah' }
    ], q: 'Who needs you tonight?' }
  ],
  u8_t_maya: [
    { c: 'maya', e: 'sad', t: "My parents think the events thing is a phase. Riya's wedding is in December and my mother has introduced me to three “very nice boys from good families” by WhatsApp since June. I have a deposit, a client list and a mother who thinks I'm wasting an MBA." },
    { choice: [
      { t: "“Show them the numbers. Deposits, bookings, margin. Parents respect a spreadsheet.”", add: { 'maya.trust': 2, career: 1 }, set: { u8_tr: 'numbers' },
        then: [{ c: 'maya', e: 'laugh', t: "Fight my mother with Excel. That's the most you thing anyone's ever suggested. ...It might work." }] },
      { t: "“You don't need them to approve to be right. You need them to see you.”", add: { 'maya.trust': 4 }, set: { u8_tr: 'seen' },
        then: [{ c: 'maya', t: "See me. Yeah. That's the whole thing, isn't it. That's always the whole thing." }] },
      { t: "Just listen. Don't fix anything.", add: { 'maya.friendship': 3 }, set: { u8_tr: 'listen' },
        then: [{ n: "She talks for half an hour. You fix nothing. At the end she says, “That was perfect, you were perfect, never become a consultant.”" }] }
    ], q: "Maya's worry" },
    { go: 'u8_goodnight' }
  ],
  u8_t_alex: [
    { c: 'alex', e: 'neutral', t: "Seven months of runway is now five. The round in September might not happen. If it doesn't, Bee and Dev lose their savings and I lose the only thing I've ever built that wasn't someone else's idea. I've been funny all weekend because the alternative is this." },
    { choice: [
      { t: "“Let's look at the numbers tomorrow. All of them. Two people are better than one at 2 a.m. maths.”", add: { 'alex.trust': 3, career: 1 }, set: { u8_tr: 'numbers' },
        then: [{ c: 'alex', t: "You'd do that? On a weekend? ...Okay. Bring coffee. Bring a calculator. Bring your judgemental face." }] },
      { t: "“If it dies, you're still the person who built it. That doesn't die.”", add: { 'alex.trust': 4 }, set: { u8_tr: 'seen' },
        then: [{ c: 'alex', e: 'sad', t: "I'm going to pretend that didn't make me emotional. It didn't. It's the sea air. We're nowhere near the sea." }] },
      { t: "Just sit with him. No solutions.", add: { 'alex.friendship': 3 }, set: { u8_tr: 'listen' },
        then: [{ n: "He talks, then stops talking, then you both watch the dark for a while. At the end he says, “Thanks for not making it a pitch.”" }] }
    ], q: "Alex's worry" },
    { go: 'u8_goodnight' }
  ],
  u8_t_sophia: [
    { c: 'sophia', e: 'sad', t: "The stall's gone. My parents want to open a small cloud kitchen with the lease money. I've run the numbers. It's possible. It's also exactly the life I spent ten years escaping. And they've asked me to run the business side. On weekends. Forever." },
    { choice: [
      { t: "“Run the numbers again, but for a version you could hand to someone else in a year.”", add: { 'sophia.trust': 3, career: 1 }, set: { u8_tr: 'numbers' },
        then: [{ c: 'sophia', t: "An exit plan before the entry. That's... annoyingly sensible. You'd make a good CFO and a terrible romantic." }] },
      { t: "“You're allowed to love them and still say no.”", add: { 'sophia.trust': 4 }, set: { u8_tr: 'seen' },
        then: [{ c: 'sophia', e: 'sad', t: "Nobody has ever said that to me in that order. Love first. No second. ...Thank you." }] },
      { t: "Just listen.", add: { 'sophia.friendship': 3 }, set: { u8_tr: 'listen' },
        then: [{ n: "She speaks for twenty minutes without once using a framework. You've never heard her do that. Neither has she, probably." }] }
    ], q: "Sophia's worry" },
    { go: 'u8_goodnight' }
  ],
  u8_t_noah: [
    { if: "S.flags.c8_trip!=='regional'", then: [{ n: "Noah calls from Penang at midnight, from what sounds like a corridor in his parents' house." }] },
    { c: 'noah', e: 'sad', t: "My dad's slower since spring. He showed me the back kitchen like it was a present he'd been saving for years. New tiles. A new exhaust fan. He didn't ask me to come home. That's worse. You can argue with a request. You can't argue with a shelf." },
    { choice: [
      { t: "“Ask him what he wants. Out loud. He might surprise you.”", add: { 'noah.trust': 3 }, set: { u8_tr: 'ask' },
        then: [{ c: 'noah', t: "Ask my father a direct emotional question. In Hokkien. Before breakfast. ...You're a monster. Okay. Tomorrow." }] },
      { t: "“You're allowed to want it for yourself, not just for him.”", add: { 'noah.trust': 4 }, set: { u8_tr: 'seen' },
        then: [{ c: 'noah', e: 'sad', t: "For myself. Huh. I hadn't put me in the sentence." }] },
      { t: "Make him laugh. He's had enough serious for one day.", add: { 'noah.friendship': 3 }, set: { u8_tr: 'laugh' },
        then: [{ n: "You do your impression of Rosie selling chilli. He laughs so hard his mother shouts at him from another room. It's the right medicine." }] }
    ], q: "Noah's worry" },
    { go: 'u8_goodnight' }
  ],

  /* ================= Sunday night and Monday's message ================= */
  u8_end: [
    { fade: 'Sunday|11:50 p.m.' },
    { place: 'bedroom' },
    { n: "Home. Your bag hits the floor with the specific thud of a weekend ending. You don't unpack. You lie on the bed fully dressed and replay the best bits." },
    { if: "S.flags.c8_trip==='home'", then: [{ n: "You didn't go anywhere, and somehow you feel further from work than you have all summer. The city you live in turns out to be a place you can visit." }] },
    { if: "S.flags.c8_trip==='daytrip'", then: [{ n: "A sunburn on one arm only. Mud in places mud should not be. A bag of Ubin sand in your shoe that you'll find for three weeks." }] },
    { if: "S.flags.c8_trip==='staycation'", then: [{ n: "Twenty-five minutes from home, and it felt like a holiday. Your skin smells of sunscreen. Your bank app is mildly disappointed but not surprised." }] },
    { if: "S.flags.c8_trip==='regional'", then: [{ n: "A different country for two nights. A suitcase that smells of chilli and kopi. A passport, definitely, absolutely in the drawer. You check twice." }] },
    { if: "S.flags.u8_cap==='tight'", then: [{ th: "I set a tight cap and mostly kept it. My spreadsheet is smug. So am I." }] },
    { if: "S.flags.u8_cap==='open'", then: [{ th: "No cap. I said yes to things. I'd do it again. I'll be careful in August." }] },
    { choice: [
      { t: "Unpack properly and sleep. Monday will be kinder for it.", add: { energy: 6 }, set: { u8_sunday_night: 'sleep' } },
      { t: "Write down three things you learned this weekend about the people you love.", add: { confidence: 2 }, set: { u8_sunday_night: 'notes' },
        then: [{ th: "One: everyone's carrying something. Two: most people just want to be asked. Three: Valentina's spreadsheets should be studied by governments." }] },
      { t: "Plan August: the final project, the offer, and one evening a week that belongs to nobody.", add: { career: 2, energy: -1 }, set: { u8_sunday_night: 'plan' },
        then: [{ th: "Six weeks left. Do the work, keep the promises, say the true thing early. That's the whole plan." }] }
    ], q: 'Sunday night' },
    { fade: 'Sunday|11:58 p.m.' },
    { n: "Your phone buzzes on the pillow. Two minutes to midnight. Work." },
    { if: "S.flags.u8_job==='pp'", then: [
      { set: { u8_monday: 'pp_hr' } },
      { sms: 'farah', t: "HR wants to see you at 9 tomorrow. Marcus has raised “a concern about information security”. Bring nothing. Say little. Ask for the concern in writing. I'm sorry. I'll be there." }
    ] },
    { if: "S.flags.u8_job==='noah'", then: [
      { set: { u8_monday: 'recipe_meeting' } },
      { sms: 'rosie', t: "Brew & Bao recipe man comes Monday 9am with a lawyer. A LAWYER. For chilli. Noah in Penang till noon. I need you. I am old but I am not stupid. Bring your calculator face." }
    ] },
    { if: "S.flags.u8_job==='none'", then: [
      { set: { u8_monday: 'contract_offer' } },
      { sms: 'interviewer', t: "We'd like to offer you a 6-month contract role from 1 September, S$4,800/month, with review for permanent. It's below the range you mentioned. We need an answer by Wednesday." }
    ] },
    { if: "S.flags.u8_job==='research'", then: [
      { set: { u8_monday: 'phd_condition' } },
      { sms: 'menon', t: "Melbourne's condition for co-authorship: a commitment to apply for their PhD programme this year. I told them that was inappropriate. They did not withdraw it. We must discuss. 8 a.m. Bring an opinion." }
    ] },
    { if: "S.flags.u8_job==='hawkr'", then: [
      { set: { u8_monday: 'down_round' } },
      { sms: 'bee', t: "Term sheet came. It's a down round. Half the valuation. Alex hasn't seen it. I need you to model what this does to everyone's shares before he does. 8 a.m. Bring kopi. Bring two." }
    ] },
    { if: "['sp','ib','ai','tech','hl'].indexOf(S.flags.u8_job)>=0", then: [
      { if: "S.flags.u7_manager==='trust'", then: [
        { set: { u8_monday: 'shortlist_rival' } },
        { n: "“You're on the shortlist for the return offer. So is Arif. One final project each, same client, presentations on 21 August. They'll compare you directly. Also: the client wants the final deck a week early.”" }
      ] },
      { if: "S.flags.u7_manager==='neutral'", then: [
        { set: { u8_monday: 'moved_up' } },
        { n: "“The client wants the final presentation moved forward. It's now 14 August, not the 21st. I know. I'm sorry. Everything you'd planned for that week, assume it's gone.”" }
      ] },
      { if: "S.flags.u7_manager==='doubt'", then: [
        { set: { u8_monday: 'conditional' } },
        { n: "“Heads-up before Monday: this year return offers will be conditional on the final project. Yours specifically. I'd rather you hear it from me at midnight than from HR at nine. 8:30, my desk.”" }
      ] }
    ] },
    { if: "S.flags.u8_surprise==='flight_change' && S.flags.u8_flight==='free_rebook'", then: [{ th: "And I'm not even back until Monday lunchtime. Of course. Of course it's this Monday." }] },
    { if: "S.flags.u8_support==='friend' && (S.flags.u8_monday==='moved_up' || S.flags.u8_monday==='shortlist_rival')", then: [{ th: "And I've just promised a friend that week. The exact week. I said yes on a beach and the calendar heard me." }] },
    { choice: [
      { t: "Reply now, calm and short: “Understood. I'll be there and I'll be ready.”", add: { career: 1, energy: -2 }, set: { u8_reply: 'calm' },
        then: [{ n: "Sent. Then you lie in the dark and draft the whole of Monday in your head, twice, with better lines each time." }] },
      { t: "Send it to the person who was with you this weekend, and ask what they'd do.", set: { u8_reply: 'share' },
        then: [{ n: "The reply comes in under a minute: “Sleep first. Then do the honest thing, early. Also I'm proud of you. Also go to sleep.”" }] },
      { t: "Don't reply. It's midnight. You'll handle it at a human hour.", add: { energy: 4 }, set: { u8_reply: 'later' },
        then: [{ th: "Whatever Monday is, it'll still be Monday at eight. I'll be better at it if I've slept." }] }
    ], q: '11:58 p.m.' },
    { run: "var F=S.flags;if(!F.c8_trip)F.c8_trip='home';if(!F.c8_with)F.c8_with='solo';if(!F.c8_rival)F.c8_rival='compete';if(!F.c8_noah)F.c8_noah='stay';if(!F.c8_truth)F.c8_truth='noah';if(!F.u8_surprise)F.u8_surprise='none';if(!F.u8_repair)F.u8_repair='na';if(!F.u8_support)F.u8_support='self';if(F.u8_question===undefined)F.u8_question=null;if(!F.u8_monday)F.u8_monday='none';" },
    { if: "S.flags.c8_trip==='home'", then: [{ memory: { id: 'u8_end_home', t: 'Block 14 Olympics', d: 'A free weekend at home: Rosie’s curry puffs, Uncle Lim’s carrom board and the void deck at midnight.' } }] },
    { if: "S.flags.c8_trip==='daytrip'", then: [{ memory: { id: 'u8_end_ubin', t: 'Stranded on Ubin', d: 'A rally, a monkey, a storm, and a night on a kampong porch when the last boat didn’t come.' } }] },
    { if: "S.flags.c8_trip==='staycation'", then: [{ memory: { id: 'u8_end_sentosa', t: 'Overbooked', d: 'Sentosa: a cancelled room, a bathrobe in a wedding photo, and a beach at night.' } }] },
    { if: "S.flags.c8_trip==='regional'", then: [{ memory: { id: 'u8_end_penang', t: 'Penang, from above', d: "A passport scare, Noah's mother's market challenge, a hill at night and a flight that changed everything about Monday." } }] },
    { set: { c8_complete: true, u8_complete: true } },
    { n: "You put the phone face down on the pillow. Outside, a motorbike, a cat, a television in Mandarin. Six weeks of summer left, and every one of them already has a name written on it." },
    { end: true }
  ]
});
