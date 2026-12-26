/* Chapter 8 — A Weekend Away. July: one weekend.
   Parts: ch8.js (Friday payslip, Noah's news, planning with transparent costs, the night, friends' truths,
          rival cooperation, Noah's decision, Sunday night ending)
          ch8_trips.js (four weekends: Bugis at home (free), Pulau Ubin day trip, Sentosa staycation, Penang)
   Reads (optional, defaults provided): c7_job, c7_pay (else c6_job/c6_pay/internship/intern_pay), c7_spark, c7_promise,
   c7_promise_to, c7_distributor, c7_noah_hint, relationship, date_with, c5_rift, c5_rift_fixed, alex_loan, sophia_hospital.
   Sets: c8_paid, c8_trip, c8_with, c8_rival, c8_noah, c8_truth, c8_complete (+ helpers c8_partner, c8_rivalwho, c8_net). */
(function () {
  const P = window.PLACES, C = window.CAST;
  const place = (id, v) => { if (!P[id]) P[id] = v; };
  const cast = (id, v) => { if (!C[id]) C[id] = v; };
  place('c8_sentosa', { label: 'Sentosa · Beach hotel', sheet: 'locations', cell: [1, 0], tint: 'day', blur: 1 });
  place('c8_jetty', { label: 'Changi Point · Bumboat jetty', sheet: 'locations', cell: [1, 0], tint: 'day', blur: 2 });
  place('c8_ubin', { label: 'Pulau Ubin · Island trails', sheet: 'locations', cell: [0, 2], tint: 'day', blur: 2 });
  place('c8_seafood', { label: 'Changi Village · Seafood dinner', sheet: 'locations', cell: [1, 1], tint: 'warm', blur: 3 });
  place('c8_airport', { label: 'Changi Airport · Terminal 4', sheet: 'locations', cell: [0, 0], tint: 'day' });
  place('c8_penang', { label: 'George Town · Penang', sheet: 'locations', cell: [1, 1], tint: 'day', blur: 2 });
  place('c8_kopitiam', { label: "Penang · Noah's family kopitiam", sheet: 'locations', cell: [1, 1], tint: 'warm', blur: 2 });
  place('c8_hill', { label: 'Penang Hill · Sunset', sheet: 'locations', cell: [1, 0], tint: 'moon', blur: 1 });
  place('c8_voiddeck', { label: 'Block 14 · Void deck', sheet: 'locations', cell: [0, 1], tint: 'night', blur: 3 });
  cast('noahma', { name: "Noah's mum", color: '#8a5a3a', role: 'Runs the family kopitiam in George Town', bio: 'Has fed three generations of the street. Thinks Singapore is too expensive and her son is too thin.' });
  cast('noahpa', { name: "Noah's dad", color: '#5a4a3a', role: 'Retired engineer, Penang', bio: 'Speaks in short sentences. Had a heart scare in spring. Pretends he did not.' });
  cast('boatman', { name: 'Bumboat uncle', color: '#4a5a4a', role: 'Changi Point to Pulau Ubin', bio: 'Will not leave until twelve passengers are aboard. Has never once been persuaded otherwise.' });
  cast('officer', { name: 'Immigration officer', color: '#3a4a5a', role: 'Changi Airport' });
  cast('clerk', { name: 'Hotel receptionist', color: '#5a5a6a', role: 'Sentosa' });
})();

STORY.add(8, {
  start: 'c8_open',
  scenes: {
    c8_open: [
      { fade: 'July|Friday · 6:20 p.m.' },
      { run: "var F=S.flags;if(F.c7_job===undefined||F.c7_pay===undefined){var T={sp:8500,ib:10500,ai:7000,tech:9000,pp:12000,hawkr:0,hl:10500,research:2200,noah:1800,none:0},j=F.c6_job;if(!T.hasOwnProperty(j)){j=['sp','ib','ai','tech','pp','hawkr'].indexOf(F.internship)>=0?F.internship:'none';}F.c7_job=j;var p=F.c6_pay;if(typeof p!=='number'||isNaN(p)){p=(j===F.internship&&typeof F.intern_pay==='number')?F.intern_pay:T[j];}F.c7_pay=Math.max(0,Math.round(p||0));}var d=F.date_with;F.c8_partner=(['dating','slow'].indexOf(F.relationship)>=0&&['maya','alex','sophia'].indexOf(d)>=0)?d:null;F.c8_rivalwho=(F.c8_partner==='sophia')?'kenji':'sophia';" },
      { if: "S.flags.c7_job==='sp'", then: [{ place: 'c7_client' }, { c: 'daniel', t: "Six weeks in. Go home. I mean it. The client will still be indecisive on Monday." }] },
      { if: "S.flags.c7_job==='ib'", then: [{ place: 'office' }, { c: 'rachel', t: "It's Friday and it's not even eight. Leave before Victor remembers you exist. That's an order from your associate." }] },
      { if: "S.flags.c7_job==='ai'", then: [{ place: 'c7_lumen' }, { c: 'ines', t: "The onboarding test is working! Connection rate up from 41% to 58%. Go. Celebrate. Not with the GPU fridge." }] },
      { if: "S.flags.c7_job==='tech'", then: [{ place: 'c7_tessera' }, { c: 'weiling', t: "Hana approved the local-pricing test. Your name's on the doc. Now please log off. Tessera has a 'right to disconnect' poster and I'd like to obey it." }] },
      { if: "S.flags.c7_job==='pp'", then: [{ place: 'c7_pinnacle' }, { c: 'farah', t: "Go home. Have a weekend. (quieter) And thank you for labelling the appendix properly. Somebody read it." }] },
      { if: "S.flags.c7_job==='hawkr'", then: [{ place: 'c7_hawkr' }, { c: 'bee', t: "Minimum basket test, week three: lunch orders down 11%, losses per order down 70%. We're shrinking in the right direction. Go home." }] },
      { if: "S.flags.c7_job==='hl'", then: [{ place: 'boardroom' }, { c: 'arjun', t: "The partner used your 'no, but' paragraph almost word for word. Don't let it go to your head. Let it go to your weekend." }] },
      { if: "S.flags.c7_job==='research'", then: [{ place: 'c7_lab' }, { c: 'menon', t: "Melbourne says the dataset is the cleanest they've received. I said, naturally. Go home. That is not a suggestion." }] },
      { if: "S.flags.c7_job==='noah'", then: [{ place: 'kitchen' }, { c: 'rosie', t: "Six hundred jars this month. My wrists are old. Go, go. Noah is packing for Penang like a man going to war." }] },
      { if: "S.flags.c7_job==='none'", then: [{ place: 'library' }, { n: "Second-round interview booked for Tuesday. Two Rosie shifts done. Mdm Koh has referred you to a friend who runs a laundry chain and wants 'the same thing but for socks'." }] },
      { choice: [
        { t: "Leave on time. The work will be there on Monday.", add: { energy: 4 }, set: { c8_leave: 'ontime' } },
        { t: "Stay one more hour and clear the inbox so the weekend is clean.", add: { career: 1, energy: -3 }, set: { c8_leave: 'inbox' },
          then: [{ n: "Inbox zero, for the first time in your life. It lasts until 7:02 p.m." }] },
        { t: "Send a short thank-you note to someone who helped you this month.", add: { career: 1, confidence: 1 }, set: { c8_leave: 'thanks' },
          then: [{ n: "Three lines. Specific. The reply comes back in a minute: 'This made my week.' It took you ninety seconds." }] }
      ], q: 'Friday, 6:20 p.m.' },
      { place: 'mrt' },
      { n: "On the train home, your phone buzzes." },
      { n: "The carriage is full of Friday faces: ties loosened, heels in hands, a group of interns from somewhere loudly planning a night out they will regret by eleven. Someone has brought durian puffs onto the train, which is illegal in spirit if not in law." },
      { if: "!S.flags.c8_paid", then: [
        { run: "var F=S.flags,d=(F.c7_pay||0)-1150;F.c8_net=d;var g=(typeof window!=='undefined'&&window.NB)||null;if(g&&g.effects){g.effects({money:d});}else{S.stats.money=Math.max(0,S.stats.money+d);}F.c8_paid=true;" }
      ] },
      { if: "(S.flags.c7_pay||0) >= 2300", then: [{ n: "July's payslip: a full month this time. Then rent, S$1,150, leaving as quietly as it arrived. You look at the balance for a whole station." }] },
      { if: "(S.flags.c7_pay||0) > 0 && (S.flags.c7_pay||0) < 2300", then: [{ n: "July's stipend lands, and rent leaves. They nearly cancel each other out. Nearly." }] },
      { if: "!(S.flags.c7_pay>0)", then: [{ n: "No payslip. Rent goes out of savings, S$1,150, the same polite notification as always. You've started to recognise its font." }] },
      { choice: [
        { t: "Move S$400 into savings before the weekend can touch it.", cost: { money: 400 }, add: { confidence: 2 }, set: { c8_saved: true },
          then: [{ th: "Out of sight. Not gone. Future me says thanks." }] },
        { t: "Send S$150 home for Dad's birthday.", cost: { money: 150 }, add: { confidence: 1, energy: 1 }, set: { c8_sent: true },
          then: [{ sms: 'mum', t: "He says it's too much. He has already decided what to buy. It's a fishing rod. Don't ask." }] },
        { t: "Leave it. Decide the weekend first, then the money.", add: { grades: 1 }, set: { c8_money: 'later' } }
      ], q: 'The payslip' },
      { place: 'room' },
      { n: "Noah is in the living room surrounded by three half-packed bags, a cooler box of chilli oil and the expression of a man about to sit an exam he didn't study for." },
      { c: 'noah', e: 'neutral', t: "Okay. Family meeting. Short version. Two offers. One: the distributor in Penang wants to take Rosie & Noah regional. My parents' shophouse has a kitchen. My dad says 'come home and build it here'." },
      { c: 'noah', t: "Two: a food manufacturer in Tuas offered me an operations engineering job. S$6,500 a month. Proper job. My degree finally being used for something other than chilli thermodynamics." },
      { n: "He shows you both on his phone. The Penang offer: a supply agreement, fifty outlets, his family's back kitchen as the production base. The Tuas offer: a job title, a salary, a lanyard, a pension plan with a brochure featuring a smiling grey-haired couple on a beach." },
      { c: 'noah', t: "My dad has started sending me photos of the back kitchen. No words. Just photos. New tiles. A new exhaust fan. A shelf. It's the most emotional my father has ever been in writing." },
      { c: 'noah', e: 'sad', t: "I'm going to Penang tonight for the weekend to talk to them. I said I'd give everyone an answer by Monday." },
      { n: "He sits down on the arm of the sofa, which he has told you a hundred times not to sit on, and looks at the cooler box as if it might offer an opinion." },
      { c: 'noah', t: "The thing is, both of them are good. That's what nobody tells you about big decisions. It's never good versus bad. It's good versus good, and you lose one either way." },
      { if: "S.flags.c7_job==='noah'", then: [{ c: 'noah', t: "And I know you work in the business too. Whatever I decide, your summer is safe. I'm not leaving anyone stranded in August. I'm an idiot, not a monster." }] },
      { choice: [
        { t: "“What do you actually want? Not your dad, not the money. You.”", add: { 'noah.trust': 3 },
          then: [{ c: 'noah', t: "That's the question I'm running away from at 260 kilometres per hour. Ask me on Sunday." }] },
        { t: "“Either way, you've built something real. Don't forget that in the noise.”", add: { 'noah.friendship': 3 },
          then: [{ c: 'noah', e: 'smile', t: "A hill of delicious chilli. I keep forgetting. Thank you." }] },
        { t: "Help him pack, and put a note in the cooler box: “Whatever you choose.”", add: { 'noah.friendship': 2, 'noah.trust': 2 },
          then: [{ n: "He finds it while zipping the bag, reads it, and pretends something is in his eye." }] }
      ], q: "Noah's news" },
      { n: "At ten, Noah's taxi arrives. He hugs you with the cooler box still in one hand, which means it's a hug with a corner. Then the door closes and the flat is suddenly, enormously quiet." },
      { n: "It's the first time in a year the flat has been yours alone. No burnt toast tomorrow. No spatula speeches. You notice you miss them already, which is ridiculous, because he'll be back on Sunday." },
      { choice: [
        { t: "Pack properly tonight, with a list. Future you will be grateful.", add: { energy: -1, confidence: 1 }, set: { c8_packed: 'list' },
          then: [{ n: "Sunscreen, charger, a shirt you can wear to dinner, a hat you'll forget to wear. You even put the passport in a zip pocket. You'll remember that. Probably." }] },
        { t: "Call Mum while the flat is quiet.", add: { energy: 2, confidence: 1 }, set: { c8_packed: 'mum' },
          then: [{ c: 'mum', t: "A weekend away? Good. Rest. Don't spend everything. Send photos. Not of food. Of you. Fine, also of food." }] },
        { t: "Lie on the sofa in the quiet and do absolutely nothing.", add: { energy: 5 }, set: { c8_packed: 'nothing' },
          then: [{ th: "Nobody needs anything from me for eleven hours. I don't know what to do with my hands." }] }
      ], q: 'Friday night' },
      { go: 'c8_plan' }
    ],

    c8_plan: [
      { fade: 'Friday|10:40 p.m.' },
      { place: 'room' },
      { sms: 'valentina', t: "SPREADSHEET IS LIVE. Every option, every cost, nothing hidden. Including the free one. Especially the free one. Vote by midnight." },
      { n: "The spreadsheet is, admittedly, beautiful. Four columns: Bugis at home (S$0, Noah's speaker, Rosie's kitchen, the void deck). Pulau Ubin day trip (bumboat S$4.50 each way, bikes about S$12, dinner optional). Sentosa hotel deal (two rooms split, or one room just for you). Penang with Noah (flights, a guesthouse, food: the full number, up front)." },
      { n: "Each column even has a 'hidden costs' row, filled in honestly. Sentosa: 'the water costs S$6, emotionally prepare'. Penang: 'Grab rides, and a gift for Noah's mother or be shamed forever'. Ubin: 'sunscreen, and possibly a monkey tax'. Bugis: 'none, unless Rosie makes you buy chilli'." },
      { th: "The free column has the most jokes in it. Valentina really did try to make it feel like a real option. It is one." },
      { choice: [
        { t: "Set a tight cap for extras: the trip itself, and almost nothing else.", add: { confidence: 1 }, set: { c8_cap: 'tight' } },
        { t: "Allow a sensible buffer for one or two treats.", set: { c8_cap: 'some' } },
        { t: "No cap. You've worked hard. Within reason, say yes to things.", add: { energy: 1 }, set: { c8_cap: 'open' } }
      ], q: 'Your budget for extras' },
      { if: "S.flags.c8_partner==='maya'", then: [{ sms: 'maya', t: "Group or just us? I genuinely don't mind. I mind a little. I'd love one night of just us. But I'd love the group too. I'm useless. You choose." }] },
      { if: "S.flags.c8_partner==='alex'", then: [{ sms: 'alex', t: "i vote: whatever you vote. i also vote: a beach. i also vote: you. sorry. three votes. democracy is hard" }] },
      { if: "S.flags.c8_partner==='sophia'", then: [{ sms: 'sophia', t: "I have ranked the options by cost, rest value and probability of Valentina losing a passport. Group or just us? I'm genuinely happy with either." }] },
      { if: "S.stats.energy < 30", then: [{ th: "I'm running on empty. Whatever I choose, rest has to be part of it." }] },
      { choice: [
        { t: "Go with the group: Maya, Alex, Sophia, Valentina, whoever's in.", set: { c8_with: 'friends' }, add: { confidence: 1 } },
        { t: "Just the two of you this time.", if: "S.flags.c8_partner", set: { c8_with: 'partner' },
          run: "var k=S.flags.c8_partner; if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+2);" },
        { t: "On your own. You need a weekend that asks nothing of you.", set: { c8_with: 'solo' }, add: { energy: 2 } }
      ], q: 'Who with?' },
      { if: "S.flags.c8_with==='friends' && S.flags.c8_rivalwho==='kenji'", then: [{ sms: 'valentina', t: "FYI I invited Kenji. He has a laminated packing list. He's thrilled. Be nice." }] },
      { choice: [
        { t: "Bugis at home: Rosie's kitchen, the void deck, the city you live in.", set: { c8_trip: 'home' }, add: { energy: 2 }, go: 'c8_home1', tag: 'Free' },
        { t: "Pulau Ubin day trip: bumboat, bikes, mangroves.", cost: { money: 20 }, set: { c8_trip: 'daytrip' }, go: 'c8_ubin1', tag: 'Boat S$9 · bikes ~S$12 · dinner optional' },
        { t: "Sentosa staycation, splitting two rooms with the group.", if: "S.flags.c8_with==='friends'", cost: { money: 150 }, set: { c8_trip: 'staycation' }, go: 'c8_stay1', tag: 'Room share S$120 · food ~S$30' },
        { t: "Sentosa staycation, one room for the two of you.", if: "S.flags.c8_with==='partner'", cost: { money: 260 }, set: { c8_trip: 'staycation' }, go: 'c8_stay1', tag: 'Room S$220 · food ~S$40' },
        { t: "Sentosa staycation, a room of your own.", if: "S.flags.c8_with==='solo'", cost: { money: 190 }, set: { c8_trip: 'staycation' }, go: 'c8_stay1', tag: 'Room S$160 · food ~S$30' },
        { t: "Penang with Noah and the group. Two nights.", if: "S.flags.c8_with==='friends'", cost: { money: 360 }, set: { c8_trip: 'regional' }, go: 'c8_pen1', tag: 'Flights S$190 · guesthouse S$80 · food S$90' },
        { t: "Penang, the two of you, on the same flight as Noah.", if: "S.flags.c8_with==='partner'", cost: { money: 460 }, set: { c8_trip: 'regional' }, go: 'c8_pen1', tag: 'Flights S$190 · room S$170 · food S$100' },
        { t: "Penang on your own. Noah's parents insist you stay with them.", if: "S.flags.c8_with==='solo'", cost: { money: 320 }, set: { c8_trip: 'regional' }, go: 'c8_pen1', tag: 'Flights S$190 · gift S$40 · food S$90' }
      ], q: 'Where?' }
    ],

    /* ---------- Saturday golden hour: work tries to come along ---------- */
    c8_golden: [
      { fade: 'Saturday|Golden hour' },
      { if: "S.flags.c8_trip==='staycation'", then: [{ place: 'c8_sentosa' }, { n: "The sun drops towards the ships anchored off Sentosa, and for twenty minutes everything is the colour of mango: the sand, the sea, the faces, even the carpark." }] },
      { if: "S.flags.c8_trip==='regional'", then: [{ place: 'c8_penang' }, { n: "George Town at golden hour: the shophouse fronts glow peach and turquoise, the trishaw uncles light their first cigarettes, and the smell of the evening's first woks drifts down every lane." }] },
      { if: "S.flags.c8_trip==='daytrip'", then: [{ place: 'eastcoast' }, { n: "The last of the light follows the bus home from Changi, gold on the water, and the bus goes quiet, everyone salt-sticky and sun-stunned, heads against the windows." }] },
      { if: "S.flags.c8_trip==='home'", then: [{ place: 'c8_voiddeck' }, { n: "Golden hour in Bugis: the HDB blocks go amber, the uncles at the void-deck table slap down another round of Chinese chess, and somebody's radio plays a 1970s love song across the whole estate." }] },
      { n: "And then, of course, your phone buzzes. A work message. On a Saturday." },
      { if: "S.flags.c7_job==='sp'", then: [{ sms: 'daniel', t: "Sorry for the Saturday ping. Client asked about the Jurong numbers. Absolutely fine for Monday. Genuinely. Ignore this until then." }] },
      { if: "S.flags.c7_job==='ib'", then: [{ sms: 'rachel', t: "Victor wants one number double-checked on Selat. Monday 8am is fine. Probably. I'll take the blame if not." }] },
      { if: "S.flags.c7_job==='ai'", then: [{ sms: 'ines', t: "Tiny thing! The renewal customer loved your churn page and wants to 'chat to the analyst'. Next week. Enjoy your weekend!!! (I am not enjoying mine, I'm at a pitch event)" }] },
      { if: "S.flags.c7_job==='tech'", then: [{ sms: 'weiling', t: "No action needed, just FYI: Indonesia test is live. Don't look at the dashboard. I know you want to. Don't." }] },
      { if: "S.flags.c7_job==='pp'", then: [{ sms: 'farah', t: "Apologies for the weekend message. The head of finance has asked again for the appendix to be 'simplified' before the next board pack. We can discuss Monday. Please don't do anything now." }] },
      { if: "S.flags.c7_job==='hawkr'", then: [{ sms: 'bee', t: "Investor replied to the honest update. They want a call. They said 'refreshing'. I'm crying in a hawker centre. See you Monday." }] },
      { if: "S.flags.c7_job==='hl'", then: [{ sms: 'arjun', t: "ColdLink came back with a lower price. Partner wants to revisit Monday. Nothing needed now. Enjoy the weekend." }] },
      { if: "S.flags.c7_job==='research'", then: [{ sms: 'menon', t: "Melbourne has a query about company 23. It can wait until Monday. I mention it only because I know you will want to know." }] },
      { if: "S.flags.c7_job==='noah'", then: [{ sms: 'rosie', t: "Brew & Bao call. Want 200 more jar for August. I say yes already. You do the spreadsheet Monday. Enjoy holiday." }] },
      { if: "S.flags.c7_job==='none'", then: [{ sms: 'mdmkoh', t: "My laundry friend wants to meet Tuesday about socks. 10am. Wear something ironed. I told her you are very clever. Don't make me a liar." }] },
      { choice: [
        { t: "Reply in one line: “Thanks, will look first thing Monday.” Then put the phone away.", add: { career: 1, energy: 1 }, set: { c8_work_ping: 'brief' },
          then: [{ th: "Acknowledged, not answered. That's a boundary with good manners." }] },
        { t: "Deal with it now, properly. Twenty minutes, then you're free.", add: { career: 2, energy: -3 }, set: { c8_work_ping: 'now' },
          then: [{ n: "It takes thirty-five minutes, not twenty. It always does. When you look up, the best of the light has gone." }] },
        { t: "Don't open it until Monday. The weekend is the weekend.", add: { energy: 3 }, set: { c8_work_ping: 'ignore' },
          then: [{ n: "On Monday, it turns out it really could wait. It almost always can." }] }
      ], q: 'A Saturday ping' },
      { if: "S.flags.c8_with==='friends'", then: [{ c: 'valentina', t: "PHONE BAG. Everyone. Phones in the bag for the rest of the night. I'm holding it. I'm a trustworthy person. Mostly." }] },
      { if: "S.flags.c8_with==='partner'", then: [{ n: "Your partner holds up their phone, raises an eyebrow, and very deliberately puts it face-down on the table. An invitation." }] },
      { if: "S.flags.c8_with==='solo'", then: [{ th: "Nobody's going to make me put the phone away. That's the problem with freedom. You have to supply the discipline yourself." }] },
      { choice: [
        { t: "Phone away. Be here, properly, for the rest of the evening.", add: { energy: 2, confidence: 1 }, set: { c8_phone: 'away' },
          then: [{ n: "The first ten minutes, your hand keeps reaching for a pocket that's empty. Then it stops. Then you forget the phone exists." }] },
        { t: "Keep it, but on silent, for photos only.", add: { energy: 1 }, set: { c8_phone: 'photos' },
          then: [{ n: "You take eleven photos. Nine are blurry. One is perfect. One is somehow of your own thumb, artistically." }] },
        { t: "Volunteer to be the photographer, then put it away for good.", add: { 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1 }, set: { c8_phone: 'photographer' },
          then: [{ n: "One good photo of everyone, laughing at something just out of frame. Then the phone goes away. The photo will outlast the weekend by years." }] }
      ], q: 'The phone' },
      { go: 'c8_night' }
    ],

    /* ---------- Saturday night: closeness, optional ---------- */
    c8_night: [
      { fade: 'Saturday|Later' },
      { n: "The night has cooled by a degree, which in Singapore counts as weather. Somewhere a gecko clicks. The day's sunburn is starting to glow." },
      { if: "S.flags.c8_trip==='staycation'", then: [{ place: 'c8_sentosa' }] },
      { if: "S.flags.c8_trip==='regional'", then: [{ place: 'c8_penang' }] },
      { if: "S.flags.c8_trip==='daytrip'", then: [{ place: 'eastcoast' }] },
      { if: "S.flags.c8_trip==='home'", then: [{ place: 'c8_voiddeck' }] },
      { if: "S.flags.c8_partner && S.flags.c8_with!=='solo'", then: [
        { n: "Eventually the others drift off, or there were never any others, and it's just the two of you and the particular quiet of a city at midnight." },
        { if: "S.flags.c8_partner==='maya'", then: [{ c: 'maya', e: 'shy', t: "Can I tell you something boring? I'm happy. Just happy. No plan attached. It's weird. I keep waiting for the to-do list." }] },
        { if: "S.flags.c8_partner==='alex'", then: [{ c: 'alex', e: 'shy', t: "I haven't made a joke in eleven minutes. That's a record. I think it means I'm relaxed. Or broken. With you it's relaxed." }] },
        { if: "S.flags.c8_partner==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I haven't checked my email since lunch. Don't tell anyone. Actually, tell everyone. I want it on my record." }] },
        { choice: [
          { t: "Ask, quietly, if they'd like to stay together tonight.", add: { energy: -2 }, set: { c8_close: true },
            run: "var k=S.flags.c8_partner; if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+4);S.rel[k].trust=Math.min(100,S.rel[k].trust+2);}",
            then: [
              { n: "They answer with a smile and a yes that leaves no doubt, and take your hand." },
              { fade: 'Later|' },
              { n: "Morning arrives slowly, the way good mornings do." }
            ] },
          { t: "A long walk, a long kiss, and goodnight at the door.",
            run: "var k=S.flags.c8_partner; if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+3);}",
            then: [{ n: "You walk until your feet complain, and say goodnight twice because the first one didn't take." }] },
          { t: "Talk until 2 a.m. about everything that isn't work.", add: { energy: -3 },
            run: "var k=S.flags.c8_partner; if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+4);}",
            then: [{ n: "Childhood pets. Worst haircuts. What you'd do with a year off. You learn three things you didn't know, and one you'll never forget." }] }
        ], q: 'Midnight' }
      ] },
      { if: "!S.flags.c8_partner && S.flags.c7_spark && S.flags.c8_with==='friends'", then: [
        { n: "Somehow you end up alone with the person you haven't been able to stop noticing since June. Nobody planned it. Everybody else suddenly needed to be somewhere else." },
        { if: "S.flags.c7_spark==='maya'", then: [{ c: 'maya', e: 'shy', t: "So. The steps. And the crates. And whatever this is. Are we going to keep being very mature about it?" }] },
        { if: "S.flags.c7_spark==='alex'", then: [{ c: 'alex', e: 'shy', t: "I'm going to say something without a punchline. Ready? I like you. That's it. That's the bit." }] },
        { if: "S.flags.c7_spark==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I've run the analysis. It's inconclusive. I'd like more data. That was a joke. Mostly. I like you." }] },
        { choice: [
          { t: "Say it back: you like them too, and you'd like to see where it goes, slowly.",
            then: [
              { if: "S.rel[S.flags.c7_spark] && S.rel[S.flags.c7_spark].romance >= 18", then: [
                { n: "The smile you get is worth every awkward week. Slowly. A word you both like." },
                { run: "var k=S.flags.c7_spark; S.flags.date_with=k; S.flags.relationship='slow'; S.flags.c8_new_couple=k; if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+4);S.rel[k].trust=Math.min(100,S.rel[k].trust+2);}" }
              ], else: [
                { n: "They take a breath. 'I said it, and I meant it, and... I think I need to be sure it isn't just July talking. Can we keep being us, and see?' It isn't a no. It isn't a yes. It's honest." },
                { run: "var k=S.flags.c7_spark; if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+3);}" }
              ] }
            ] },
          { t: "Be honest: you feel it, but you want to stay friends for now.", set: { c7_spark: null, c8_spark_kind: true },
            then: [{ n: "It stings, and it's kind, and you both laugh at how dramatic you're being by a beach, or a void deck, or wherever this is. Friends. Real ones." }] },
          { t: "Don't decide tonight. Just sit together a little longer.",
            run: "var k=S.flags.c7_spark; if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+2);}",
            then: [{ n: "Neither of you names it. Both of you know it. That's enough for one night." }] }
        ], q: 'Midnight' }
      ] },
      { if: "!S.flags.c8_partner && !(S.flags.c7_spark && S.flags.c8_with==='friends') && S.flags.c8_with==='friends'", then: [
        { n: "The group ends up lying on the ground in a row, looking up. Singapore doesn't really have stars. It has planes, which Valentina insists on naming." },
        { c: 'valentina', t: "That one is Gerald. Gerald is going to Dubai. Gerald has a complicated relationship with his mother." },
        { choice: [
          { t: "Name the next plane. Give it a whole tragic backstory.", add: { confidence: 2, 'maya.friendship': 1, 'alex.friendship': 2 },
            then: [{ c: 'alex', e: 'laugh', t: "Brenda. Going to Perth. Left her husband for a pastry chef. Good for Brenda." }] },
          { t: "Say, out loud, that you're glad you came to Singapore.", add: { 'maya.trust': 2, 'sophia.trust': 2, 'alex.trust': 1 },
            then: [{ n: "Nobody makes a joke. That's how you know they agree." }] },
          { t: "Fall asleep mid-plane. Someone puts a towel over you.", add: { energy: 6 } }
        ], q: 'Planes, not stars' }
      ] },
      { if: "S.flags.c8_with==='solo'", then: [
        { n: "On your own, the night is very quiet. You realise it's the first time in months nobody has needed anything from you." },
        { if: "S.flags.c7_spark", then: [{ th: "My phone lights up with a name I've been thinking about since June. Just a photo of their dinner. Nothing else. It's somehow the best message I've had all week." }] },
        { choice: [
          { t: "Write in a notebook: what you want the next year to look like.", add: { confidence: 2, grades: 1 },
            then: [{ th: "Not a five-year plan. A one-year wish list. Sophia would be horrified. Sophia would also ask to see it." }] },
          { t: "Reply to the message. Keep it light. Let it be what it is.", if: "S.flags.c7_spark",
            run: "var k=S.flags.c7_spark; if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+2);}",
            then: [{ n: "A photo back of your own dinner. A thumbs-up. A 'see you Monday?'. Small. Warm. Enough." }] },
          { t: "Sleep nine hours, phone off.", add: { energy: 9 } }
        ], q: 'Alone, in a good way' }
      ] },
      { go: 'c8_truths' }
    ],

    /* ---------- a friend's real worry ---------- */
    c8_truths: [
      { fade: 'Saturday|Very late' },
      { n: "Whoever is still awake has that loose, honest feeling that comes after a long day outdoors and a big dinner: limbs heavy, guard down, everything slightly funnier and slightly sadder than it would be at noon." },
      { n: "There's a point in every weekend away when the jokes run out and somebody says the true thing. Tonight it's waiting for you to notice who." },
      { choice: [
        { t: "Sit with Maya, who has been checking her phone and then putting it face down.", if: "S.flags.c8_with==='friends' || (S.flags.c8_with==='partner' && S.flags.c8_partner==='maya')", set: { c8_truth: 'maya', c8_truth_call: false }, go: 'c8_t_maya', tag: 'Maya' },
        { t: "Find Alex, who went quiet halfway through dinner.", if: "S.flags.c8_with==='friends' || (S.flags.c8_with==='partner' && S.flags.c8_partner==='alex')", set: { c8_truth: 'alex', c8_truth_call: false }, go: 'c8_t_alex', tag: 'Alex' },
        { t: "Join Sophia, who has been reading the same email for twenty minutes.", if: "S.flags.c8_with==='friends' || (S.flags.c8_with==='partner' && S.flags.c8_partner==='sophia')", set: { c8_truth: 'sophia', c8_truth_call: false }, go: 'c8_t_sophia', tag: 'Sophia' },
        { t: "Call Maya. Her last message said 'can we talk sometime'.", if: "S.flags.c8_with==='solo'", set: { c8_truth: 'maya', c8_truth_call: true }, go: 'c8_t_maya', tag: 'Call Maya' },
        { t: "Call Alex. He's been posting at 3 a.m. all week.", if: "S.flags.c8_with==='solo'", set: { c8_truth: 'alex', c8_truth_call: true }, go: 'c8_t_alex', tag: 'Call Alex' },
        { t: "Call Sophia. She sent a photo of the shuttered stall and nothing else.", if: "S.flags.c8_with==='solo'", set: { c8_truth: 'sophia', c8_truth_call: true }, go: 'c8_t_sophia', tag: 'Call Sophia' },
        { t: "Step out to the five-foot way, where Noah is sitting alone.", if: "S.flags.c8_trip==='regional'", set: { c8_truth: 'noah', c8_truth_call: false }, go: 'c8_t_noah', tag: 'Noah' },
        { t: "Answer Noah's late-night call from Penang.", if: "S.flags.c8_trip!=='regional'", set: { c8_truth: 'noah', c8_truth_call: true }, go: 'c8_t_noah', tag: 'Noah' }
      ], q: 'Who needs you tonight?' }
    ],

    c8_t_maya: [
      { if: "S.flags.c8_truth_call", then: [{ n: "She picks up on the first ring, which tells you everything." }] },
      { c: 'maya', e: 'sad', t: "My parents called. They've 'met a family'. A very nice family with a very nice son, in Delhi. They want me to come home after graduation and 'settle'. And the producer job, the thing I actually want, they call it my 'hobby'." },
      { c: 'maya', t: "Riya married someone she loves, and somehow that made it worse. Now it's my turn, apparently. Like a queue." },
      { n: "She pulls her knees up and wraps her arms around them. For the first time since you met her, she looks younger than her age, not older." },
      { if: "S.flags.c8_partner==='maya'", then: [{ c: 'maya', e: 'sad', t: "And they don't know about you. Not properly. I've been too scared. I hate that I've been too scared." }] },
      { choice: [
        { t: "“What do you want your life to look like? Forget them for a second.”", add: { 'maya.trust': 4 },
          then: [{ c: 'maya', t: "Singapore. The events company. Someone who thinks my notebook is a business plan. Choosing for myself. Is that selfish?" }] },
        { t: "“Your parents aren't wrong to love you. They're wrong about the hobby.”", add: { 'maya.trust': 3, 'maya.friendship': 1 },
          then: [{ c: 'maya', e: 'smile', t: "That's... exactly it. They're not villains. They're just loud and scared and from a different decade." }] },
        { t: "Let her vent without saying anything at all for a while.", add: { 'maya.friendship': 3 },
          then: [{ n: "Ten minutes of everything she hasn't said to anyone. You just listen. At the end she laughs, wet-eyed, and says 'thank you for being furniture'." }] }
      ], q: "Maya's worry" },
      { choice: [
        { t: "Offer to help her show her parents the producer offer as a real career: salary, path, the client list.", add: { 'maya.trust': 2, career: 1 },
          then: [{ c: 'maya', t: "A business case for my own life. That's the most MBA thing anyone has ever said to me. ...It might actually work on my dad." }] },
        { t: "Tell her it isn't selfish to choose her own life, and you'll back her either way.", add: { 'maya.trust': 3 },
          then: [{ c: 'maya', e: 'shy', t: "Either way. You say that like it's simple. It helps that someone thinks it is." }] },
        { t: "Ask what Riya thinks.", add: { 'maya.friendship': 2 },
          then: [{ c: 'maya', e: 'laugh', t: "Riya thinks I should 'tell them in August, in person, with sweets'. Riya is a genius. I'll never tell her that." }] }
      ], q: 'What would help' },
      { if: "S.flags.c8_partner==='maya'", then: [
        { choice: [
          { t: "“When you're ready to tell them about us, I'll be there. Not before.”", run: "if(S.rel.maya){S.rel.maya.trust=Math.min(100,S.rel.maya.trust+4);}",
            then: [{ c: 'maya', e: 'shy', t: "Not before. You keep giving me my own timing. I don't know what I did to deserve that." }] },
          { t: "Admit it hurts a little that they don't know. Gently.", run: "if(S.rel.maya){S.rel.maya.trust=Math.min(100,S.rel.maya.trust+2);S.rel.maya.romance=Math.min(100,S.rel.maya.romance+1);}",
            then: [{ c: 'maya', t: "It should hurt a little. I'm glad you said it. I'll tell them. Soon. With sweets." }] }
        ], q: 'Us' }
      ] },
      { choice: [
        { t: "Promise to check in properly next week, and put it in your calendar.", add: { confidence: 1 }, set: { c8_truth_next: 'checkin' },
          run: "if(S.rel.maya){S.rel.maya.trust=Math.min(100,S.rel.maya.trust+2);}",
          then: [{ n: "A calendar invite, sent at 1:14 a.m., titled 'Maya (no agenda)'. It's accepted in under a minute." }] },
        { t: "Hug them, and say the plain thing: you're glad they told you.",
          run: "if(S.rel.maya){S.rel.maya.friendship=Math.min(100,S.rel.maya.friendship+3);}",
          then: [{ n: "Some things don't need a plan. They need someone to hear them out loud, and then not make it weird. You manage both." }] },
        { t: "Say goodnight and let them rest. It's been a lot.", add: { energy: 2 } }
      ], q: 'Before goodnight' },
      { memory: { id: 'c8_truth_maya', t: 'A queue she never joined', d: "Maya's parents want her home and settled. She wants Singapore, the notebook and her own choices." } },
      { go: 'c8_morning' }
    ],

    c8_t_alex: [
      { if: "S.flags.c8_truth_call", then: [{ n: "He answers with a joke. You wait. The joke runs out. Then he answers properly." }] },
      { c: 'alex', e: 'sad', t: "Bee showed me the real runway this week. Three months. Maybe four if the minimum-basket test keeps working. Investors want to see two more months of data before they'll talk." },
      { c: 'alex', t: "And I've still got the big tech offer sitting there. If I take it, Hawkr loses its product person three months before it might die. If I don't, I might go down with the ship and have nothing." },
      { n: "He's peeling the label off a bottle in one long strip, the way people do when they need their hands to have a job." },
      { if: "S.flags.alex_loan", then: [{ c: 'alex', t: "And I still owe you money. I haven't forgotten. I think about it every time I buy a coffee." }] },
      { if: "S.flags.c7_job==='hawkr'", then: [{ c: 'alex', e: 'sad', t: "And you work there. So this isn't just my problem. That's the part that keeps me up." }] },
      { choice: [
        { t: "“What would you tell Bee to do, if it were her?”", add: { 'alex.trust': 4 },
          then: [{ c: 'alex', t: "...I'd tell her to be honest with the team about the offer and set a date. Ugh. Why are you like this." }] },
        { t: "“Fear of losing is a bad reason to stay and a bad reason to go.”", add: { 'alex.trust': 3 },
          then: [{ c: 'alex', e: 'neutral', t: "That's annoyingly correct. Okay. What are the good reasons? ...I'll make a list. A real one." }] },
        { t: "Make him laugh first. Then ask.", add: { 'alex.friendship': 3 },
          then: [{ c: 'alex', e: 'laugh', t: "Okay, okay. I'm laughing. Now ask me. ...I'm scared I'm only good at starting things." }] }
      ], q: "Alex's worry" },
      { choice: [
        { t: "Offer to look at Hawkr's runway numbers with him and Bee, honestly.", add: { career: 1, 'alex.trust': 2 },
          then: [{ c: 'alex', t: "With Bee. Not behind her back. Yes. That's the version where I don't feel like a traitor." }] },
        { t: "Tell him he doesn't owe you anything, money included, while he figures this out.", if: "S.flags.alex_loan", add: { 'alex.trust': 4 },
          then: [{ c: 'alex', e: 'shy', t: "I'm still paying it back. In satay, plus interest. But... thank you. It helps to breathe." }] },
        { t: "Remind him he got a laugh from strangers last month by telling the truth.", add: { 'alex.friendship': 2, 'alex.trust': 2 },
          then: [{ c: 'alex', e: 'smile', t: "The true story worked. Maybe that's the whole lesson. Tell Bee the true story." }] }
      ], q: 'What would help' },
      { choice: [
        { t: "Promise to check in properly next week, and put it in your calendar.", add: { confidence: 1 }, set: { c8_truth_next: 'checkin' },
          run: "if(S.rel.alex){S.rel.alex.trust=Math.min(100,S.rel.alex.trust+2);}",
          then: [{ n: "A calendar invite, sent at 1:14 a.m., titled 'Alex (no agenda)'. It's accepted in under a minute." }] },
        { t: "Hug them, and say the plain thing: you're glad they told you.",
          run: "if(S.rel.alex){S.rel.alex.friendship=Math.min(100,S.rel.alex.friendship+3);}",
          then: [{ n: "Some things don't need a plan. They need someone to hear them out loud, and then not make it weird. You manage both." }] },
        { t: "Say goodnight and let them rest. It's been a lot.", add: { energy: 2 } }
      ], q: 'Before goodnight' },
      { memory: { id: 'c8_truth_alex', t: 'Three months of runway', d: 'Alex is afraid he is only good at starting things. Hawkr has three months, maybe four.' } },
      { go: 'c8_morning' }
    ],

    c8_t_sophia: [
      { if: "S.flags.c8_truth_call", then: [{ n: "She picks up and says 'I'm fine' before you've said hello." }] },
      { c: 'sophia', e: 'sad', t: "The renovated centre has new rents. Double. Ba can't afford it, and his back can't do it. Ma wants him to retire. He says retiring is 'waiting to die in a nice flat'." },
      { c: 'sophia', t: "I've done the maths. If I give them most of my internship salary, they can keep the stall for a year. I've been staring at the transfer screen for twenty minutes." },
      { n: "She shows you the screen. The amount is typed in. Her thumb is resting next to the confirm button, not on it. It has been resting there, she admits, since dinner." },
      { if: "S.flags.sophia_hospital", then: [{ c: 'sophia', t: "You were there at the clinic. You saw his face when the doctor said 'rest'. He heard 'stop'." }] },
      { choice: [
        { t: "“Is the stall what he wants, or what he's afraid of losing?”", add: { 'sophia.trust': 4 },
          then: [{ c: 'sophia', t: "...I don't know. I've never asked him. I've only ever run the numbers. That's my whole personality and it's not helping." }] },
        { t: "“Don't transfer anything tonight. Decisions at midnight are bad decisions.”", add: { 'sophia.trust': 3, grades: 1 },
          then: [{ c: 'sophia', e: 'smile', t: "That's my line. You stole my line. ...Fine. I'll close the app." }] },
        { t: "Listen while she talks about the stall's first years, the ones she remembers from childhood.", add: { 'sophia.friendship': 3 },
          then: [{ n: "Homework at table 6. Learning to count change at seven. Falling asleep on rice sacks. She talks for twenty minutes and doesn't once mention a number." }] }
      ], q: "Sophia's worry" },
      { choice: [
        { t: "Suggest a family conversation: what Mr. Tan wants his days to look like, not just the stall.", add: { 'sophia.trust': 3 },
          then: [{ c: 'sophia', t: "Ask him what he wants. Revolutionary. I'll do it on Sunday, over lunch, when he can't escape." }] },
        { t: "Brainstorm options together: a smaller stall, teaching his recipes, part-time at a friend's.", add: { career: 1, 'sophia.trust': 2 },
          then: [{ c: 'sophia', e: 'smile', t: "Uncle Lim at the new centre needs a cook two mornings a week. Ba would hate it for one week and love it after. Oh my god. That might work." }] },
        { t: "Tell her she's allowed to want her own life too.", add: { 'sophia.trust': 4 },
          then: [{ c: 'sophia', e: 'sad', t: "Page 41. 'Tell Mum and Dad they can stop working.' I wrote it as a gift. I never thought it might be one I'd have to give myself too." }] }
      ], q: 'What would help' },
      { choice: [
        { t: "Promise to check in properly next week, and put it in your calendar.", add: { confidence: 1 }, set: { c8_truth_next: 'checkin' },
          run: "if(S.rel.sophia){S.rel.sophia.trust=Math.min(100,S.rel.sophia.trust+2);}",
          then: [{ n: "A calendar invite, sent at 1:14 a.m., titled 'Sophia (no agenda)'. It's accepted in under a minute." }] },
        { t: "Hug them, and say the plain thing: you're glad they told you.",
          run: "if(S.rel.sophia){S.rel.sophia.friendship=Math.min(100,S.rel.sophia.friendship+3);}",
          then: [{ n: "Some things don't need a plan. They need someone to hear them out loud, and then not make it weird. You manage both." }] },
        { t: "Say goodnight and let them rest. It's been a lot.", add: { energy: 2 } }
      ], q: 'Before goodnight' },
      { memory: { id: 'c8_truth_sophia', t: 'The transfer screen', d: "Sophia nearly gave her salary to keep her father's stall. She decided to ask him what he wants first." } },
      { go: 'c8_morning' }
    ],

    c8_t_noah: [
      { if: "S.flags.c8_truth_call", then: [{ n: "His voice is small and far away, with a motorbike passing somewhere behind it." }] },
      { if: "!S.flags.c8_truth_call", then: [{ n: "He's on a plastic stool on the five-foot way outside his parents' shop, the shutters down behind him, a can of chrysanthemum tea sweating in his hand." }] },
      { c: 'noah', e: 'sad', t: "My dad had a heart scare in March. Nobody told me until May. 'We didn't want to disturb your studies.' He's fine. He's not fine. My mum runs the kopitiam alone now." },
      { c: 'noah', t: "And the thing I can't say out loud: if I come home, it feels like admitting London was a failure, and Singapore was a detour. Like everything I did was just a long way round to the place I started." },
      { n: "He laughs at himself, a short, unhappy sound. Across the lane, a neighbour's shutter rattles down. A moth circles the single bulb above the shop sign." },
      { choice: [
        { t: "“Coming home with a business isn't going back. It's arriving.”", add: { 'noah.trust': 4 },
          then: [{ c: 'noah', t: "Arriving. Okay. I'm going to need you to say that at my parents' kopitiam, loudly, in front of my uncles." }] },
        { t: "“Your dad's okay. You don't have to decide out of guilt.”", add: { 'noah.trust': 3 },
          then: [{ c: 'noah', e: 'neutral', t: "Guilt is doing a lot of the talking. You're right. I need to hear what the rest of me says." }] },
        { t: "Just be there. Let the silence do some of the work.", add: { 'noah.friendship': 3 },
          then: [{ n: "A motorbike, a dog, a radio somewhere playing Cantonese oldies. He breathes out for what sounds like the first time in a week." }] }
      ], q: "Noah's worry" },
      { choice: [
        { t: "Ask what Rosie would say.", add: { 'noah.friendship': 2 },
          then: [{ c: 'noah', e: 'laugh', t: "'Go or stay, but stop crying into my shallots.' She'd also cry. Secretly. Into the shallots." }] },
        { t: "Remind him he doesn't have to decide everything by Monday. Just the next step.", add: { 'noah.trust': 3 },
          then: [{ c: 'noah', t: "The next step. Not the whole staircase. I can do a step." }] },
        { t: "Tell him you'll miss him if he goes, and you'll be fine. Both true.", add: { 'noah.trust': 2, 'noah.friendship': 2 },
          then: [{ c: 'noah', e: 'sad', t: "Both true. That's your favourite thing. It's becoming mine." }] }
      ], q: 'What would help' },
      { choice: [
        { t: "Promise to check in properly next week, and put it in your calendar.", add: { confidence: 1 }, set: { c8_truth_next: 'checkin' },
          run: "if(S.rel.noah){S.rel.noah.trust=Math.min(100,S.rel.noah.trust+2);}",
          then: [{ n: "A calendar invite, sent at 1:14 a.m., titled 'Noah (no agenda)'. It's accepted in under a minute." }] },
        { t: "Hug them, and say the plain thing: you're glad they told you.",
          run: "if(S.rel.noah){S.rel.noah.friendship=Math.min(100,S.rel.noah.friendship+3);}",
          then: [{ n: "Some things don't need a plan. They need someone to hear them out loud, and then not make it weird. You manage both." }] },
        { t: "Say goodnight and let them rest. It's been a lot.", add: { energy: 2 } }
      ], q: 'Before goodnight' },
      { memory: { id: 'c8_truth_noah', t: 'The long way round', d: "Noah is afraid that going home means admitting the detour. You told him it might mean arriving." } },
      { go: 'c8_morning' }
    ],

    /* ---------- rival cooperation ---------- */
    c8_rival: [
      { fade: 'Sunday|Morning' },
      { if: "S.flags.c8_with==='friends'", then: [
        { if: "S.flags.c8_trip==='staycation'", then: [{ place: 'c8_sentosa' }, { n: "Sunday morning, the hotel runs a beach scavenger hunt for guests. Teams of two. Valentina pairs people by drawing names from a bucket hat." }] },
        { if: "S.flags.c8_trip==='daytrip'", then: [{ place: 'eastcoast' }, { n: "Sunday morning. The group reconvenes at East Coast for 'recovery cycling'. Valentina declares a race to the jetty. Teams of two, one tandem bike each." }] },
        { if: "S.flags.c8_trip==='regional'", then: [{ place: 'c8_penang' }, { n: "Sunday morning in George Town. Noah's mother sets the group a challenge: buy the ingredients for her char kway teow at Chowrasta market, in pairs, for under RM40, without speaking English if you can help it." }] },
        { if: "S.flags.c8_trip==='home'", then: [{ place: 'kitchen' }, { n: "Sunday morning, Rosie's Kitchen. Rosie announces a cook-off: two-person teams, one wok each, one hour, one dish. 'Loser washes all the pots.'" }] },
        { if: "S.flags.c8_rivalwho==='sophia'", then: [{ c: 'sophia', e: 'smirk', t: "We're partnered. Of course we are. The universe has a sense of humour, and it's mine." }] },
        { if: "S.flags.c8_rivalwho==='kenji'", then: [{ c: 'kenji', t: "We're partnered. I've prepared a framework. It has four quadrants. One of them is 'winning'." }] },
        { choice: [
          { t: "Split the work by strengths and actually listen to each other.", add: { confidence: 1 }, set: { c8_rival_game: 'team' },
            then: [{ n: "It turns out the two most competitive people in the group make a terrifyingly good team when they stop competing with each other. You win, by a lot." }] },
          { t: "Compete with your own teammate over who's in charge.", add: { energy: -2 }, set: { c8_rival_game: 'clash' },
            then: [{ n: "You argue about strategy for so long that Valentina and Maya win while you're still debating. It's very funny to everyone except the two of you." }] },
          { t: "Let them lead, and see what you learn.", add: { grades: 1 }, set: { c8_rival_game: 'follow' },
            then: [{ n: "They lead well, and they notice that you let them. Second place. Better conversation." }] }
        ], q: 'Teams of two' }
      ] },
      { if: "S.flags.c8_with!=='friends' && S.flags.c8_trip==='regional'", then: [
        { place: 'c8_penang' },
        { n: "Sunday morning in Penang. Your phone buzzes over Noah's mother's breakfast: a request for a video call." },
        { if: "S.flags.c8_rivalwho==='sophia'", then: [{ sms: 'sophia', t: "I know you're in Penang. Ten minutes. Business, not pleasure. Well. Some pleasure. Eat the roti canai for me." }] },
        { if: "S.flags.c8_rivalwho==='kenji'", then: [{ sms: 'kenji', t: "I know you are in Penang. Ten minutes on video? I have a strategic proposal. I have prepared a one-pager. It is two pages." }] },
        { choice: [
          { t: "Take the call now, on the five-foot way.", add: { energy: -1 }, set: { c8_rival_game: 'meet' } },
          { t: "Ask for a voice note instead. You're on holiday.", add: { energy: 2 }, set: { c8_rival_game: 'call' } }
        ], q: 'Sunday morning' }
      ] },
      { if: "S.flags.c8_with!=='friends' && S.flags.c8_trip!=='regional'", then: [
        { place: 'maxwell' },
        { n: "Sunday evening. A message arrives as you're putting the weekend away." },
        { if: "S.flags.c8_rivalwho==='sophia'", then: [{ sms: 'sophia', t: "Maxwell, 8 p.m.? Business, not pleasure. Well. Some pleasure. The chicken rice is non-negotiable." }] },
        { if: "S.flags.c8_rivalwho==='kenji'", then: [{ sms: 'kenji', t: "Are you free for a chicken rice and a strategic proposal? I have prepared a one-pager. It is two pages." }] },
        { choice: [
          { t: "Go. You're curious.", add: { energy: -2 }, set: { c8_rival_game: 'meet' } },
          { t: "Go, but bring the energy of someone who still has to unpack.", add: { energy: -1 }, set: { c8_rival_game: 'tired' } },
          { t: "Suggest a video call instead. You're exhausted.", add: { energy: 2 }, set: { c8_rival_game: 'call' } }
        ], q: 'Sunday evening' }
      ] },
      { if: "S.flags.c8_rivalwho==='sophia'", then: [
        { c: 'sophia', e: 'neutral', t: "Proposal. In August we both get return-offer conversations, or we don't. Either way, we'll be negotiating. Most people walk in with no idea what the market pays. I'd like to change that for both of us." },
        { n: "She says it the way she says everything important: fast, precise, looking slightly to the left of your face, as if eye contact would make the numbers less true." },
        { c: 'sophia', t: "We share real numbers: what our firms pay, what our classmates were offered, what's negotiable. We practise on each other. Brutally. And we stop pretending we're not competing for the same kind of future. We are. We can still help each other get there." }
      ] },
      { if: "S.flags.c8_rivalwho==='kenji'", then: [
        { c: 'kenji', t: "Proposal. In August, return-offer negotiations. I have collected salary data from eleven classmates, anonymised. It is incomplete. With yours, and your network, it is less incomplete." },
        { c: 'kenji', t: "We share everything. We practise negotiating on each other. I will be a very difficult HR manager. I have been practising a disappointed face." },
        { n: "He demonstrates the disappointed face. It is genuinely upsetting. For a moment you believe you have let down an entire HR department." }
      ] },
      { choice: [
        { t: "Agree. Share real numbers and practise together. A rising tide.", add: { career: 3, confidence: 1 }, set: { c8_rival: 'cooperate' },
          run: "if(S.flags.c8_rivalwho==='sophia'&&S.rel.sophia){S.rel.sophia.trust=Math.min(100,S.rel.sophia.trust+4);S.rel.sophia.friendship=Math.min(100,S.rel.sophia.friendship+2);}",
          then: [
            { if: "S.flags.c8_rivalwho==='sophia'", then: [{ c: 'sophia', e: 'smile', t: "Good. I've already made the spreadsheet. I made it in March. I was waiting for you to be ready." }] },
            { if: "S.flags.c8_rivalwho==='kenji'", then: [{ c: 'kenji', t: "Excellent. I will send the calendar invite. It will have an agenda. Please read the agenda." }] }
          ] },
        { t: "Agree to practise together, but keep your own numbers private for now.", add: { career: 1, confidence: 1 }, set: { c8_rival: 'cooperate', c8_rival_partial: true },
          then: [{ n: "A fair compromise. You'll sharpen each other without showing every card. It still counts as trust, just with a seatbelt." }] },
        { t: "Decline politely. You'd rather keep it competitive.", add: { confidence: 2 }, set: { c8_rival: 'compete' },
          then: [
            { if: "S.flags.c8_rivalwho==='sophia'", then: [{ c: 'sophia', e: 'smirk', t: "Fine. Then I'll simply have to beat you. I was looking forward to it either way." }] },
            { if: "S.flags.c8_rivalwho==='kenji'", then: [{ c: 'kenji', t: "Understood. I will compete with you respectfully. And with a laser pointer." }] }
          ] }
      ], q: 'The proposal' },
      { n: "Afterwards, you sit for a moment without talking about work at all. It turns out that once the competition is out in the open, there's a lot of room left for everything else: bad films, worse jokes, the strange loneliness of being good at things." },
      { if: "S.flags.c8_rival==='cooperate' && S.flags.c8_rival_game==='clash'", then: [{ th: "Funny. We couldn't agree on a team game. We agreed on this in a minute." }] },
      { choice: [
        { t: "Practise one round right now. They play HR: “This is our final offer.”", if: "S.flags.c8_rival==='cooperate'",
          then: [{ check: { stat: ['confidence', 'career'], dc: 50, label: 'Confidence + Career',
            pass: [{ n: "You thank them, restate what you bring, name a number with a reason, and then stop talking. The silence is excruciating. They crack first. 'Okay. That was good. Annoyingly good.'" }, { set: { c8_rival_practice: 'pass' } }, { add: { confidence: 2, career: 1 } }],
            fail: [{ n: "You fill the silence. You apologise for asking. You negotiate against yourself twice. 'Again,' they say. 'That's what practice is for.' They're right." }, { set: { c8_rival_practice: 'fail' } }, { add: { grades: 1 } }] } }] },
        { t: "Save it for August. Today is still a weekend.", if: "S.flags.c8_rival==='cooperate'", add: { energy: 2 } },
        { t: "Shake on it. May the better analyst win.", if: "S.flags.c8_rival==='compete'", add: { confidence: 1 },
          run: "if(S.flags.c8_rivalwho==='sophia'&&S.rel.sophia){S.rel.sophia.friendship=Math.min(100,S.rel.sophia.friendship+2);}" },
        { t: "Make a bet: whoever gets the better offer buys chicken rice for a month.", if: "S.flags.c8_rival==='compete'", add: { confidence: 2 }, set: { c8_rival_bet: true },
          then: [{ n: "A handshake, a grin, and a bet that will be extremely expensive in chicken rice for somebody." }] }
      ], q: 'Sealing it' },
      { go: 'c8_noahtalk' }
    ],

    /* ---------- Sunday morning: the bill, and the morning after ---------- */
    c8_morning: [
      { fade: 'Sunday|Early' },
      { n: "Sunday mornings on a weekend away have their own rules: nobody is allowed to mention Monday, everybody is allowed a second breakfast, and the first person to check their work email has to buy the coffee." },
      { if: "S.flags.c8_trip==='staycation'", then: [{ place: 'c8_sentosa' }, { n: "The breakfast buffet opens at seven. By 7:04 there is a strategy, and the strategy is waffles." }] },
      { if: "S.flags.c8_trip==='regional'", then: [{ place: 'c8_kopitiam' }, { n: "Noah's mother has been awake since five. Breakfast is roti canai, nasi lemak, half-boiled eggs, kaya toast and 'a little bit of noodles', for each person." }] },
      { if: "S.flags.c8_trip==='daytrip'", then: [{ place: 'bedroom' }, { n: "You wake up and discover muscles in your legs you didn't know existed, each one filing an individual complaint." }] },
      { if: "S.flags.c8_trip==='home'", then: [{ place: 'room' }, { n: "Rosie bangs on the door at seven with a bag of you char kway. 'Noah not here, so I feed you. Don't argue. Eat.'" }] },
      { if: "S.flags.c8_with==='friends'", then: [
        { sms: 'valentina', t: "Weekend split for the extras (taxis, snacks, the thing Alex broke): S$24 each. Transfer whenever. No stress. Some stress." },
        { n: "A private message follows, from a friend who has been quieter than usual about money this summer: 'can I pay you back for my share in august? bit tight this month. sorry. don't tell anyone.'" },
        { choice: [
          { t: "Cover their share quietly. No interest, no reminder.", cost: { money: 24 }, add: { confidence: 1, 'alex.trust': 2, 'maya.trust': 1 }, set: { c8_bill: 'covered' },
            then: [{ n: "You transfer both shares and reply 'already done, don't worry'. A heart emoji comes back, then 'thank you. really.'" }] },
          { t: "Suggest to Valentina that next time the group splits by what each person actually spent.", add: { career: 1, 'maya.friendship': 1 }, set: { c8_bill: 'fairer' },
            then: [{ c: 'valentina', t: "A tiered split. By consumption. You beautiful nerd. Yes. New policy for all future chaos." }] },
          { t: "Pay your own share and reply kindly: “no rush, August is fine.”", add: { energy: 1 }, set: { c8_bill: 'own' },
            then: [{ n: "You pay your S$24, and send a kind reply. They pay Valentina in August, as promised. Nobody else ever knows." }, { add: { money: -24 } }] }
        ], q: 'The split' }
      ] },
      { if: "S.flags.c8_with==='partner'", then: [
        { n: "Over breakfast, the bill question finally comes up. Your partner wants to pay for this whole trip. You have very different payslips this summer, and you both know it." },
        { choice: [
          { t: "Split everything fifty-fifty. Clean and equal.", add: { confidence: 1 }, set: { c8_bill: 'equal' },
            run: "var k=S.flags.c8_partner; if(S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+1);" },
          { t: "Take turns: they get this trip, you get the next one.", add: { energy: 1 }, set: { c8_bill: 'turns' },
            run: "var k=S.flags.c8_partner; if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+2);" },
          { t: "Talk honestly about money: who earns what this summer, and what feels fair.", add: { confidence: 2 }, set: { c8_bill: 'talk' },
            run: "var k=S.flags.c8_partner; if(S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+4);",
            then: [{ n: "It's the least romantic conversation of the weekend and maybe the most important. You agree: proportional, honest, revisited when things change." }] }
        ], q: 'Who pays?' }
      ] },
      { if: "S.flags.c8_with==='solo'", then: [
        { n: "You check the banking app. The weekend cost almost exactly what the spreadsheet said it would. You feel unreasonably proud of this." },
        { choice: [
          { t: "Buy Noah a small souvenir: a ridiculous keychain shaped like a chilli.", cost: { money: 8 }, add: { 'noah.friendship': 2 }, set: { c8_bill: 'gift' } },
          { t: "Move whatever you didn't spend straight into savings.", add: { confidence: 2 }, set: { c8_bill: 'saved' } },
          { t: "Close the app. Money is a Monday problem.", add: { energy: 2 }, set: { c8_bill: 'later' } }
        ], q: 'The bill' }
      ] },
      { choice: [
        { t: "Eat slowly, and make everyone tell their favourite moment of the weekend.", if: "S.flags.c8_with!=='solo'", add: { energy: 2, confidence: 1 },
          then: [{ n: "Everyone's favourite moment is a different one. Three of them involve a disaster. The best weekends are mostly disasters, remembered kindly." }] },
        { t: "Sleep in another hour. You're on holiday.", add: { energy: 5 } },
        { t: "Go for an early walk while the air is still cool.", add: { energy: 2, confidence: 1 },
          then: [{ th: "The morning before the heat. The city, or the island, before everyone wakes up. This is the bit I'll remember." }] }
      ], q: 'Sunday morning' },
      { go: 'c8_rival' }
    ],

    /* ---------- Noah decides ---------- */
    c8_noahtalk: [
      { if: "S.flags.c8_trip==='regional'", then: [
        { fade: "Sunday|George Town · Noah's family kopitiam" },
        { place: 'c8_kopitiam' },
        { n: "The kopitiam is closed on Sunday afternoons, which means it's full of family: uncles, a cousin's baby, Noah's mother cooking for twenty as if it were a light snack." },
        { c: 'noahma', t: "You are the Singapore friend. Sit. Eat. Noah says you are very clever. Clever people also need to eat." },
        { c: 'noahpa', t: "(shaking your hand, firmly, briefly) Thank you for looking after him. He doesn't eat vegetables." },
        { c: 'noah', t: "(quietly) The distributor came this morning. The offer's real. Fifty outlets in Penang and KL in year one. My dad has cleared half the back kitchen. Nobody's said anything. Everyone's said everything." },
        { c: 'noahma', t: "(putting a plate in front of Noah) Whatever you decide, you eat first. Deciding on an empty stomach is how your father bought that car." },
        { c: 'noahpa', t: "The car was fine." },
        { n: "It was not fine, according to four separate uncles, all of whom tell you about the car at length while Noah stares at his noodles like they might contain the answer." }
      ] },
      { if: "S.flags.c8_trip!=='regional'", then: [
        { fade: 'Sunday|Block 14 · 10:40 p.m.' },
        { place: 'corridor' },
        { n: "Noah gets back from Penang at ten, drops his bag inside the door and comes straight back out to the corridor, where you're already sitting with two cans of chrysanthemum tea." },
        { c: 'noah', t: "The distributor's offer is real. Fifty outlets, Penang and KL, year one. My dad has cleared half the back kitchen. My mum fed me for three days without asking a single question. Which is how I know she has a hundred." },
        { c: 'noah', e: 'sad', t: "My dad didn't ask me to come home. Not once. He just showed me the kitchen. That's worse. You can argue with a request. You can't argue with a shelf." },
        { n: "Down in the car park, a cat walks the length of a parked car's roof with the confidence of a landlord. Somewhere a television plays the evening news in Mandarin. Noah turns the can around and around in his hands." }
      ] },
      { if: "S.flags.c7_distributor==='asked'", then: [{ c: 'noah', t: "He said you asked about payment terms. He was impressed. So I asked too. Thirty days, deposit on the first order. You've ruined me for normal conversations." }] },
      { if: "S.flags.c7_job==='noah'", then: [{ c: 'noah', t: "And if I go, the Singapore side stays with Rosie, smaller. Your summer's safe either way. I'd still want you to help set it up, if you wanted. Paid. Obviously paid." }] },
      { choice: [
        { t: "Ask what the Tuas job would give him that the business can't.", add: { 'noah.trust': 2 },
          then: [{ c: 'noah', t: "Certainty. A salary. My mum's friends knowing what to call me. ...None of those are things I actually want. Huh." }] },
        { t: "Ask what Rosie said.", add: { 'noah.friendship': 2 },
          then: [{ c: 'noah', e: 'laugh', t: "She said 'go, the recipe already travelled from Tiong Bahru to Bugis, it can survive the Causeway'. Then she cried into the shallots. As predicted." }] },
        { t: "Ask how his dad is, really.", add: { 'noah.trust': 3 },
          then: [{ c: 'noah', e: 'sad', t: "Slower. Proud. Pretending. He showed me the back kitchen like it was a gift he'd been saving for years. Maybe it was." }] }
      ], q: 'Before he decides' },
      { n: "He goes quiet for a long time. Somewhere a motorbike passes. Somewhere else, a family is laughing at a television show. The world carries on deciding small things while he decides a large one." },
      { c: 'noah', t: "I said I'd decide by Monday. It's nearly Monday. What do you think? And then I'm going to decide anyway, so no pressure." },
      { choice: [
        { t: "“Go. Your family, your name on the jar, a real market. Build it.”", add: { 'noah.trust': 2 }, set: { c8_noah: 'go', c8_noah_how: 'advised' },
          then: [{ c: 'noah', e: 'smile', t: "Go. Okay. I think I needed someone to say it in a normal voice, not a dramatic one. I'm going. After August. I'll keep the Singapore side with Rosie." }] },
        { t: "“Stay. Take the Tuas job, keep the business growing here with Rosie on weekends.”", add: { 'noah.friendship': 2 }, set: { c8_noah: 'stay', c8_noah_how: 'advised' },
          then: [{ c: 'noah', t: "Stay. A salary, Rosie, Singapore, you. I can grow the business slower and still sleep. Okay. I'll tell my dad. He'll understand. He'll sulk, but he'll understand." }] },
        { t: "“What will you regret at forty? Answer that, and you've decided.”", add: { 'noah.trust': 3 }, set: { c8_noah_how: 'his' },
          then: [
            { if: "S.flags.c8_truth==='noah' || (S.rel.noah && S.rel.noah.trust >= 40)", then: [
              { c: 'noah', e: 'sad', t: "(a long silence) Not going. I'd regret not going. Not because of guilt. Because I want to build it where my dad can watch." },
              { set: { c8_noah: 'go' } }
            ], else: [
              { c: 'noah', t: "(a long silence) Leaving before I'm ready. I'm not ready. Maybe next year. Maybe never. I'll take the Tuas job and keep the business growing with Rosie. That's my answer. Mine." },
              { set: { c8_noah: 'stay' } }
            ] }
          ] }
      ], q: "Noah's decision" },
      { if: "S.flags.c8_noah==='go'", then: [
        { th: "The flat without Noah. No burnt toast. No spatula speeches. I'm happy for him. I'm going to be very bad at the next roommate." },
        { choice: [
          { t: "Tell him you're proud of him, and start planning his farewell supper.", add: { 'noah.friendship': 3 },
            then: [{ c: 'noah', e: 'laugh', t: "Satay. Plastic chairs. The three-legged one. Non-negotiable." }] },
          { t: "Ask if you can visit Penang at Christmas.", add: { 'noah.trust': 2 },
            then: [{ c: 'noah', e: 'smile', t: "My mother has already decided you're coming. She's made a list of what to feed you. It's long." }] }
        ], q: 'Go' }
      ] },
      { if: "S.flags.c8_noah==='stay'", then: [
        { th: "Burnt toast and spatula speeches, for another year at least. Selfishly, I'm relieved. Unselfishly, I hope it's the right call for him." },
        { choice: [
          { t: "Tell him it's a brave choice too. Staying isn't settling.", add: { 'noah.trust': 2 },
            then: [{ c: 'noah', t: "Staying isn't settling. I'm writing that on the labels as well. The labels are getting crowded." }] },
          { t: "Offer to help him plan how to grow the business in Singapore on weekends.", add: { 'noah.friendship': 2, career: 1 },
            then: [{ c: 'noah', e: 'smile', t: "Weekend CEO. Weekday engineer. Rosie as chairman of the board. It's a terrible structure. I love it." }] }
        ], q: 'Stay' }
      ] },
      { go: 'c8_end' }
    ],

    /* ---------- ending ---------- */
    c8_end: [
      { fade: 'Sunday|11:50 p.m.' },
      { n: "Home. Your bag hits the floor of your room with the specific thud of a weekend ending. You don't unpack it. You lie on the bed fully dressed and stare at the ceiling for a while, replaying the best bits." },
      { place: 'bedroom' },
      { if: "S.flags.c8_trip==='home'", then: [{ n: "You didn't go anywhere, and somehow you feel further away from work than you have all summer. The city you live in turns out to be a place you can visit." }] },
      { if: "S.flags.c8_trip==='daytrip'", then: [{ n: "Sunburn on one arm only, from the side of the bike that faced the sea. A bag of Ubin sand in your shoe that you will find for the next three weeks." }] },
      { if: "S.flags.c8_trip==='staycation'", then: [{ n: "Twenty-five minutes from home, and it felt like a holiday. Your skin smells of sunscreen. Your bank app is mildly disappointed but not surprised." }] },
      { if: "S.flags.c8_trip==='regional'", then: [{ n: "A different country for two nights. A suitcase that smells of chilli and kopi. A passport, safely, absolutely, definitely in the drawer. You check twice." }] },
      { if: "S.stats.energy < 25", then: [{ th: "I'm tired in a good way and a bad way. Monday is going to be a test." }] },
      { if: "S.flags.c8_cap==='tight'", then: [{ th: "I set a tight cap and mostly kept it. My spreadsheet is smug. So am I." }] },
      { if: "S.flags.c8_cap==='some'", then: [{ th: "One or two treats, as planned. Nothing I'll regret when August rent comes round." }] },
      { if: "S.flags.c8_cap==='open'", then: [{ th: "No cap. I said yes to things. I'd do it again. I'll be a little careful in August." }] },
      { choice: [
        { t: "Unpack properly and sleep. Monday will be kinder for it.", add: { energy: 6 }, set: { c8_sunday: 'sleep' } },
        { t: "Write down three things you learned this weekend about the people you love.", add: { confidence: 2 }, set: { c8_sunday: 'notes' },
          then: [{ th: "One: everyone's carrying something. Two: most people just want to be asked. Three: Valentina's spreadsheets are genuinely excellent." }] },
        { t: "Plan August: the final project, the return offer, and one more weekend for yourself.", add: { career: 2, energy: -1 }, set: { c8_sunday: 'plan' },
          then: [{ th: "Six weeks left. Do the work, keep the promises, say the true thing early. That's the whole plan." }] }
      ], q: 'Sunday night' },
      { fade: 'Monday|7:45 a.m.' },
      { place: 'mrt' },
      { n: "Monday arrives on schedule, as Mondays do. On the train, your thumb hovers over the chat with the friend whose worry you heard on Saturday night." },
      { choice: [
        { t: "Send them one line: “Thinking of you. Here if you want to talk more.”", add: { confidence: 1 }, set: { c8_followup: true },
          run: "var k=S.flags.c8_truth; if(S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+3);",
          then: [{ n: "The reply comes before your stop: a single word, 'thank you', and then, a minute later, 'really'." }] },
        { t: "Leave it. They'll come to you when they're ready.", add: { energy: 1 } },
        { t: "Use the commute to plan the week ahead instead.", add: { career: 2 },
          then: [{ th: "Final project scoping, a check-in with my manager, and one evening that belongs to nobody. Good week." }] }
      ], q: 'Monday morning' },
      { run: "var F=S.flags; if(!F.c8_trip) F.c8_trip='home'; if(!F.c8_with) F.c8_with='solo'; if(!F.c8_rival) F.c8_rival='compete'; if(!F.c8_noah) F.c8_noah='stay'; if(!F.c8_truth) F.c8_truth='noah';" },
      { if: "S.flags.c8_trip==='home'", then: [{ memory: { id: 'c8_end_home', t: 'A holiday at home', d: 'The void deck, Rosie’s kitchen, and the city you live in. It cost nothing and you came back rested.' } }] },
      { if: "S.flags.c8_trip==='daytrip'", then: [{ memory: { id: 'c8_end_ubin', t: 'One island over', d: 'A bumboat, a bicycle, a thieving monkey and the quietest Saturday of the year.' } }] },
      { if: "S.flags.c8_trip==='staycation'", then: [{ memory: { id: 'c8_end_sentosa', t: 'Twenty-five minutes away', d: 'Sentosa, a hotel deal with a carpark view, and a karaoke rematch nobody will forget.' } }] },
      { if: "S.flags.c8_trip==='regional'", then: [{ memory: { id: 'c8_end_penang', t: 'Penang, from above', d: "A passport scare, Noah's mother's cooking, a sunset over the strait, and a decision made at his family's table." } }] },
      { set: { c8_complete: true } },
      { n: "The train doors open. The city rushes in: heat, kopi, a thousand people with somewhere to be. Six weeks of summer left. You step out into it, right where you chose to be." },
      { end: true }
    ]
  }
});
