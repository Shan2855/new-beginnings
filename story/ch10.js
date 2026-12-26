/* Chapter 10 — Your New Chapter. The following May: year two in brief, graduation week and the epilogue.
   Parts: ch10.js (year two, last class, Pinnacle Pay update, the party, packing up, goodbyes)
   · ch10_end.js (final decisions, graduation, ending computation, epilogues, season end).
   Reads the whole season with defaults. Sets c10_ending ('career' / 'startup' / 'love' / 'home' / 'hopeful' / 'scholar')
   and c10_complete, then { end: true }. There is no Chapter 11: the engine saves chapter 11 as the season-complete sentinel. */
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
  if (!C.bee) C.bee = { name: 'Bee', color: '#7a6a2a', role: 'Hawkr co-founder (operations)',
    bio: 'Ex-logistics. Stronger than she looks. Counts every dollar twice.' };
})();

STORY.add(10, {
  start: 'c10_open',
  scenes: {
    c10_open: [
      { fade: "The following May|Nine months later" },
      { place: 'campus' },
      { run: "var F=S.flags, R=S.rel; F.c10_partner=(['dating','slow'].indexOf(F.relationship)>=0 && ['maya','alex','sophia'].indexOf(F.date_with)>=0) ? F.date_with : null; F.c10_offer=F.c9_offer||'search'; F.c10_noah=(F.c8_noah==='go') ? 'go' : 'stay'; F.c10_maya_sg=!!(F.maya_wedding_help || F.c8_truth==='maya' || ((R.maya&&R.maya.trust)||0)>=45); F.c10_alex_hawkr=!!(F.hawkr_prize || (F.c9_job==='hawkr' && F.c9_good) || (F.c8_truth==='alex' && !!F.c9_alex_help) || F.c9_startup==='hawkr'); F.c10_sophia_sg=!!(F.c8_truth==='sophia' || F.sophia_hospital); F.c10_review=!!F.c9_review; F.c10_found=false;" },
      { n: "Year two happened the way years do here: slowly, then all at once. A monsoon, a Chinese New Year, three exam seasons that each felt like the last one, and a group chat that never, ever went quiet." },
      { n: "Now it's May again. The campus green is full of people in rented gowns taking photos with their parents. In five days, you graduate." },
      { n: "You collect your own gown from a harassed volunteer in the hall. It's black, slightly too long, and smells faintly of the last four hundred people who rented it. The hood is a colour the brochure calls 'academic burgundy'." },
      { c: 'valentina', t: "Put it on! Put it on! Okay, you look like a very serious bat. A distinguished bat. Turn around. Yes. Graduation bat." },
      { c: 'kenji', t: "I have prepared a schedule for graduation week. It is colour-coded. Purple is for crying. There is more purple than I expected." },
      { if: "S.flags.c10_noah==='go'", then: [{ sms: 'noah', t: "landing friday. bringing chilli, a suit, and emotions. clear your schedule. also your fridge." }], else: [{ sms: 'noah', t: "moving boxes arrive friday. so do my emotions. clear your schedule. also your fridge." }] },
      { if: "S.flags.c10_partner", then: [{ n: "And a message from the person you love, sent at 6:03 a.m. because they knew you'd be awake: a photo of a calendar with Saturday circled four times." }] },
      { th: "Five days. Five days, and then the thing I came here for is finished, and the thing I didn't know I came here for keeps going." },
      { if: "S.flags.c10_offer==='return' || S.flags.c10_offer==='other'", then: [{ th: "A signed offer in my drawer since August. Year two felt different with it: lighter, and somehow more serious." }] },
      { if: "S.flags.c10_offer==='startup'", then: [{ th: "Year two was classes by day and the company by night. I've learned more from customers saying no than from any lecture. Sorry, Menon." }] },
      { if: "S.flags.c10_offer==='study'", then: [{ th: "Classes, research and PhD applications. I have never read so many footnotes. Menon would be proud. Menon would never say so." }] },
      { if: "S.flags.c10_offer==='search'", then: [{ th: "No signed offer in August. A plan instead. Year two was the year of coffee chats." }] },
      { choice: [
        { t: "Year two was about the work: classes, a TA job for Menon, and doing things properly.", add: { grades: 3, money: 2400, energy: -4 }, set: { c10_year: 'work' }, tag: "+S$2,400",
          then: [{ n: "Marking forty first-year case papers taught you something unexpected: how it feels to be on the other side of a cold call. You were kinder than Menon. Slightly." }] },
        { t: "Year two was about people: dinners, weekend trips, and saying yes.", cost: { money: 600 }, add: { energy: 4, confidence: 2, 'maya.friendship': 3, 'alex.friendship': 3, 'sophia.friendship': 3 }, set: { c10_year: 'people' }, tag: "S$600",
          then: [{ n: "A Malacca weekend, a Batam ferry that broke down, a karaoke rematch Valentina still won't discuss. Your camera roll is mostly blurry and entirely happy." }] },
        { t: "Year two was about what comes next: building, searching or researching, every spare hour.", add: { career: 4, energy: -5 }, set: { c10_year: 'next' },
          then: [{ n: "Your calendar became a weapon. Your friends started booking time with you through it, as a joke. Mostly as a joke." }] }
      ], q: "Year two, looking back" },
      { if: "S.flags.c10_offer==='search'", then: [
        { n: "January came and went. Then March. Then a final-round interview in April, at Kampung Health, a regional health-tech company Lena introduced you to." },
        { run: "var F=S.flags; F.c10_search_bonus=(F.c9_search_plan==='focused' ? 6 : (F.c9_search_plan==='alumni' ? 5 : 3)) + (F.c10_year==='next' ? 4 : 0) + (F.c9_thanks ? 2 : 0) + (F.c9_good ? 3 : 0);" },
        { run: "var F=S.flags; F.c10_found = (S.stats.career + (F.c10_search_bonus||0)) >= 52; if(F.c10_found){ F.c10_found_sal=110000; }" },
        { if: "S.flags.c10_found", then: [
          { sms: 'recruiter', t: "Kampung Health: We're delighted to offer you the role of Strategy Manager, S$110,000 base. Start date flexible after graduation." },
          { th: "Eight months of searching. Forty coffees. One yes. And it's a yes to something I actually want." },
          { choice: [
            { t: "Accept, and thank Lena first.", add: { confidence: 2 }, set: { c10_found_take: true },
              then: [{ c: 'lena', t: "I only made an introduction. You did the interviews. But I accept bubble tea as thanks." }] },
            { t: "Ask for a week to think. You've waited this long; you can choose properly.", add: { confidence: 1 }, set: { c10_found_take: true },
              then: [{ n: "You take the week. You say yes on day four, because by day two you already knew." }] },
            { t: "Turn it down. It isn't the right fit, and you can afford to wait.", req: { money: 6000 }, set: { c10_found: false, c10_found_take: false },
              then: [{ n: "It's the hardest email you've ever sent. It's also honest. Wendy sends you a GIF of a cat saluting." }] }
          ], q: "The yes" }
        ], else: [
          { n: "Kampung Health chose someone else. They called to tell you why, which almost nobody does. 'Close. Keep going.'" },
          { th: "Still searching at graduation. Okay. Lots of people are. I know what I want now; that's not nothing." }
        ] }
      ] },
      { if: "S.flags.c10_offer==='startup'", then: [
        { run: "var F=S.flags; F.c10_venture_ok = !!(F.c9_good || F.c10_year==='next' || S.stats.career>=55);" },
        { if: "S.flags.c9_startup==='hawkr'", then: [
          { if: "S.flags.c10_venture_ok", then: [{ n: "Hawkr now serves four neighbourhoods. Toa Payoh orders more satay per person than anywhere else in Singapore. Bee has a whiteboard titled 'NOT DEAD YET', and she updates the date every Monday." }],
            else: [{ n: "Hawkr is alive, barely. Two neighbourhoods, a smaller team and a second round of investor meetings in June. Bee's whiteboard says 'NOT DEAD YET', and some Mondays that's a brave sentence." }] }
        ] },
        { if: "S.flags.c9_startup==='noah'", then: [
          { if: "S.flags.c10_venture_ok", then: [{ n: "Rosie's chilli is now in twelve GreenLeaf stores and three Penang cafés. The labels are real. The recipe is still Rosie's. She inspects every batch like a general." }],
            else: [{ n: "The chilli company is small and stubborn: five stores, a weekend market and a waiting list for Rosie's sambal. Nobody is getting rich. Nobody is quitting either." }] }
        ] },
        { if: "S.flags.c9_startup==='own'", then: [
          { if: "S.flags.c10_venture_ok", then: [{ n: "A hundred customer conversations later, your venture has eleven paying customers and a Monday meeting with Adaeze that you now look forward to, mostly." }],
            else: [{ n: "A hundred customer conversations later, you've changed the idea twice. Adaeze calls that 'progress'. Your bank account calls it 'concerning'." }] }
        ] }
      ] },
      { go: 'c10_memories' }
    ],

    c10_menon: [
      { fade: "Monday|The last class" },
      { place: 'classroom' },
      { n: "Seminar room 3-1. The same room where Menon cold-called you in week one of first year. The same chair, possibly the same air-conditioning, definitely the same laser pointer in Kenji's bag." },
      { n: "Everyone is in the room, which has never once happened on a Monday. Maya is wearing sunglasses indoors for reasons she refuses to explain. Alex has brought pastries 'for morale'. Sophia has brought a notebook, out of habit, and keeps opening and closing it." },
      { c: 'alex', e: 'smirk', t: "Last class. I've been dreading this for two years and now I'm sad about it. This is Stockholm syndrome." },
      { c: 'sophia', e: 'neutral', t: "I calculated it. I have been cold-called by Menon forty-three times. I answered correctly thirty-one times. I'm still upset about the twelve." },
      { c: 'maya', e: 'laugh', t: "I've been cold-called four times. I answered with a question every time. He let me. I think he's scared of me." },
      { c: 'menon', t: "Final cold call of your degree. I will choose someone at random." },
      { n: "He doesn't choose at random. He has never chosen at random. He looks straight at you." },
      { c: 'menon', t: "{name}. What did you learn here that you will still believe in ten years?" },
      { choice: [
        { t: "\"That evidence comes before conclusions, even when the conclusion is the one I want.\"", add: { grades: 2 }, set: { c10_lesson: 'evidence' },
          then: [{ c: 'menon', t: "Good. And harder to live by than to say, as some of you discovered this year." }] },
        { t: "\"That the people in the room matter more than the slide on the screen.\"", add: { confidence: 2 }, set: { c10_lesson: 'people' },
          then: [{ c: 'menon', t: "Sentimental. Also correct. I will deny saying so." }] },
        { t: "\"That 'I don't know yet, here's how I'd find out' is a complete answer.\"", add: { grades: 1, confidence: 1 }, set: { c10_lesson: 'humility' },
          then: [{ c: 'menon', t: "It took you two years to give me that answer. Most people take twenty." }] },
        { t: "\"Honestly? That I need more sleep.\"", add: { energy: 3 }, set: { c10_lesson: 'sleep' },
          then: [{ n: "The whole room laughs. Menon, for the first time anyone can remember, laughs too. Kenji drops his laser pointer." }] }
      ], q: "The last cold call" },
      { c: 'menon', t: "That is all. You are, regrettably, educated. Go and be useful." },
      { n: "People start packing up. You hang back." },
      { choice: [
        { t: "Thank him properly for this year.", add: { grades: 1 }, set: { c10_menon_thanks: true },
          then: [
            { if: "S.flags.c9_mystery==='reported' || S.flags.c9_mystery==='handed_over'", then: [{ c: 'menon', t: "You did the hard thing in the boring way. That is the only way it ever works. Thank you." }],
              else: [{ c: 'menon', t: "Thank yourself. I only asked the questions. You had to sit in the chair." }] }
          ] },
        { t: "Ask him what he hopes you'll do next.", add: { career: 1 },
          then: [{ c: 'menon', t: "I hope you will do something you can explain honestly to the person you were in week one. That is all any of us can do." }] },
        { t: "Give him a box of index cards back, with one question written on the top card.", set: { c10_menon_cards: true },
          then: [{ n: "He reads the card. His mouth twitches. He puts the box on his shelf, between two books he wrote." }] }
      ], q: "After class" },
      { if: "S.flags.c10_offer==='study'", then: [{ c: 'menon', t: "And you. The PhD offers arrive next week. Whatever they say, your research associate contract starts in July. Bring coffee. Not the cheap kind." }] },
      { memory: { id: 'c10_last_class', t: "The last cold call", d: "Seminar room 3-1, where it started. Menon laughed." } },
      { go: 'c10_priya' }
    ],

    c10_priya: [
      { place: 'kopitiam' },
      { n: "Priya graduated a year ahead of you. She works in audit now, and she still buys the kopi." },
      { if: "S.flags.c10_review", then: [
        { c: 'priya', t: "The independent review published its summary last month. Related-party transactions weren't adequately disclosed. The board added two independent directors and tightened its revenue policies. Marcus hasn't returned to the mentoring programme." },
        { c: 'priya', t: "No drama. No headlines. Just a company being made to explain itself. That's what we asked for." },
        { if: "S.flags.c9_mystery==='stepped_back'", then: [{ c: 'priya', t: "And thank you, for being kind when you stepped back. People forget how much that matters." }] }
      ], else: [
        { if: "S.flags.c9_mystery==='unresolved' || S.flags.c9_mystery==='reported'", then: [
          { c: 'priya', t: "Still no independent review. The concern is on record, though, with dates. Pinnacle Pay's auditor has changed, which might mean something or nothing. I've learned to wait." }
        ], else: [
          { c: 'priya', t: "Nothing public has changed at Pinnacle Pay. Maybe one day. I've stopped needing it to, which is its own kind of freedom." }
        ] }
      ] },
      { if: "S.flags.c9_employer==='pp'", then: [{ th: "And I'm about to start there. I'll keep my eyes open, and my notes in a drawer." }] },
      { choice: [
        { t: "\"Thank you for never turning it into a rumour.\"", add: { confidence: 1 },
          then: [{ c: 'priya', t: "Thank you for the same. Most people can't tell a question from an accusation. You can." }] },
        { t: "Ask how she's doing, not as a whistleblower, as a person.", add: { energy: 1 }, set: { c10_priya_friend: true },
          then: [{ c: 'priya', e: 'smile', t: "Good, actually. New flat. New hobby. Pottery. I'm terrible at it. It's wonderful being terrible at something nobody's grading." }] }
      ], q: "Priya" },
      { go: 'c10_party' }
    ],

    c10_party: [
      { fade: "Wednesday|The last party" },
      { place: 'rooftop' },
      { c: 'valentina', t: "Welcome to the final party of the class! Dress code: whatever makes you feel like you survived. Budget: still not expensive. I've learned NOTHING else, but I learned that." },
      { choice: [
        { t: "Wear your nicest outfit and split the cost of a proper table with friends.", cost: { money: 80 }, add: { confidence: 2, 'maya.friendship': 2 }, set: { c10_party: 'table' }, tag: "S$80" },
        { t: "Come as you are. Soft drinks, good company.", add: { energy: 2 }, set: { c10_party: 'easy' } },
        { t: "Bring Rosie's chilli as a party gift and let it start conversations.", cost: { money: 20 }, add: { 'noah.friendship': 2 }, set: { c10_party: 'chilli' }, tag: "S$20" }
      ], q: "Arriving" },
      { n: "Everyone is here. Maya, Alex and Sophia. Kenji, Jun Hao, Lena, Omar. People you met in a welcome-party queue two years ago, and people you only got to know properly last month." },
      { n: "The rooftop is the same one from the alumni escape plan in first year. The skyline hasn't changed. Everyone in front of it has." },
      { c: 'alex', e: 'smile', t: "I've hidden a tray of curry puffs behind the DJ booth. In case of emergency. The emergency is that I'm going to miss everyone." },
      { c: 'maya', e: 'laugh', t: "Nobody cry before eleven. That's the rule. After eleven, it's open season." },
      { c: 'sophia', e: 'smirk', t: "I've made a list of everyone I want to say goodbye to properly. It's sorted by sentiment. You're near the top. Don't let it go to your head." },
      { c: 'junhao', t: "I would like to make an announcement. I have laughed twice today. This is a personal record. That is all." },
      { c: 'kenji', t: "I have prepared a short presentation on our two years together. It has eleven slides. Valentina has said I may show three." },
      { choice: [
        { t: "Insist Kenji shows all eleven.", add: { confidence: 1 }, set: { c10_kenji: true },
          then: [{ n: "Slide nine is a photo of you asleep in the library, captioned 'Critical Path'. The room screams. Kenji looks the happiest you've ever seen him." }] },
        { t: "Give a short toast instead, to everyone who made this place feel like home.", req: { confidence: 45 }, add: { confidence: 2, 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1 }, set: { c10_toast: true },
          then: [{ me: "To the people who sat next to us when we didn't know anyone. That's all of you. Thank you.", e: 'smile' }, { n: "Half the rooftop raises a glass. The other half is already crying." }] },
        { t: "Find Lena and Omar, who are sitting quietly at the edge.", add: { energy: 1 }, set: { c10_quiet_friends: true },
          then: [{ c: 'omar', t: "We were just saying: in Cairo I taught teenagers. Here I learned I was a teenager again. In a good way." }, { c: 'lena', t: "And I learned I can be a nurse and a strategist. I don't have to pick." }] }
      ], q: "The party" },
      { go: 'c10_goodbyes' }
    ],

    c10_goodbyes: [
      { run: "var F=S.flags; F.c10_gb=0;" },
      { n: "Later, the music gets softer and the conversations get more honest. There's time for a couple of real talks before the lights come on." },
      { go: 'c10_gb_hub' }
    ],

    c10_gb_hub: [
      { if: "(S.flags.c10_gb||0) >= 2", go: 'c10_lastsong' },
      { choice: [
        { t: "Find Maya by the railing.", if: "!S.flags.c10_gb_maya", set: { c10_gb_maya: true }, inc: 'c10_gb', go: 'c10_gb_maya' },
        { t: "Find Alex at the snack table, obviously.", if: "!S.flags.c10_gb_alex", set: { c10_gb_alex: true }, inc: 'c10_gb', go: 'c10_gb_alex' },
        { t: "Find Sophia, who is checking her notebook in a corner.", if: "!S.flags.c10_gb_sophia", set: { c10_gb_sophia: true }, inc: 'c10_gb', go: 'c10_gb_sophia' },
        { t: "That's enough talking. Find the dance floor.", if: "(S.flags.c10_gb||0) >= 1", add: { confidence: 1 }, go: 'c10_lastsong' }
      ], q: "One last conversation" }
    ],

    c10_gb_maya: [
      { if: "S.flags.c10_partner==='maya'", then: [{ c: 'maya', e: 'shy', t: "Two years ago, you were the stranger in the queue who laughed at my joke. Now look at us. I'd like to keep looking at us." }],
        else: [
          { if: "S.flags.c10_maya_sg", then: [{ c: 'maya', e: 'laugh', t: "Valentina and I signed our first five weddings! Five! One of them is a couple who met at a hawker centre. I'm making it ALL satay." }],
            else: [{ c: 'maya', e: 'smile', t: "I start in Mumbai next month. My mother has already told the whole building. I'm terrified, and I think it's the right kind of terrified." }] }
        ] },
      { choice: [
        { t: "Tell her she was the first person who made Singapore feel like home.", add: { 'maya.friendship': 3, 'maya.trust': 2 } },
        { t: "Make her promise to invite you to the first wedding she plans.", add: { 'maya.friendship': 2 },
          then: [{ c: 'maya', e: 'laugh', t: "Invite you? You're working it. Unpaid. As tradition demands." }] }
      ], q: "Maya" },
      { go: 'c10_gb_hub' }
    ],

    c10_gb_alex: [
      { if: "S.flags.c10_partner==='alex'", then: [{ c: 'alex', e: 'smile', t: "No bit. I'm really glad it was you. Okay, small bit: I've saved you the last curry puff. That's commitment." }],
        else: [
          { if: "S.flags.c10_alex_hawkr", then: [{ c: 'alex', e: 'laugh', t: "Hawkr's still alive! Bee says we're 'default not-dead'. That's start-up for 'thriving'. I'm choosing to hear 'thriving'." }],
            else: [{ c: 'alex', e: 'neutral', t: "Jakarta in July. Real salary, real chair. I'll miss the chaos. I'll be back to build something again. Not yet." }] }
        ] },
      { if: "S.flags.alex_loan", then: [{ c: 'alex', t: "And thank you, still, for the S$1,000 in first year. You believed in me before the bank did." }] },
      { choice: [
        { t: "Tell him the performance was always fun, but the guy under it is better.", add: { 'alex.trust': 3, 'alex.friendship': 2 } },
        { t: "Steal the curry puff and run.", add: { 'alex.friendship': 3, energy: -1 },
          then: [{ c: 'alex', e: 'laugh', t: "BETRAYAL. On graduation week. I'm telling Bee." }] }
      ], q: "Alex" },
      { go: 'c10_gb_hub' }
    ],

    c10_gb_sophia: [
      { if: "S.flags.c10_partner==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I wrote a page in my notebook about the next five years. You're in it. In pen. I don't use pen for anything I'm not sure about." }],
        else: [
          { if: "S.flags.c10_sophia_sg", then: [{ c: 'sophia', e: 'neutral', t: "I'm staying in Singapore. Ba retired from the rice pot. Ma didn't retire from anything. I see them every Sunday. I'm happier than my nineteen-year-old self would understand." }],
            else: [{ c: 'sophia', e: 'smile', t: "Hong Kong in July. Ma has packed me three tins of biscuits for a twelve-month rotation. I think she's planning to visit monthly." }] }
        ] },
      { choice: [
        { t: "\"You were the best rival I could have asked for.\"", add: { 'sophia.friendship': 3, 'sophia.trust': 1 },
          then: [{ c: 'sophia', e: 'smirk', t: "Were? I'm still going to beat you at everything. We just won't be in the same room for it." }] },
        { t: "Ask her what's on page forty-two now.", add: { 'sophia.trust': 3 },
          then: [{ c: 'sophia', e: 'shy', t: "Page forty-two is blank. On purpose. First blank page I've ever left. It's for whatever I don't plan." }] }
      ], q: "Sophia" },
      { go: 'c10_gb_hub' }
    ],

    /* ---------- Packing up ---------- */
    c10_flat: [
      { fade: "Thursday|Bugis · Moving day" },
      { place: 'empty_flat' },
      { n: "The flat where everything started is half in boxes. There are pale rectangles on the walls where posters used to be, and a single spatula lying in state on top of a box marked KITCHEN (NOAH)." },
      { if: "S.flags.c10_noah==='go'", then: [
        { c: 'noah', e: 'smile', t: "I flew down from Penang for exactly two reasons. Your graduation, and to make sure you don't throw away my spatula. Priorities." }
      ], else: [
        { c: 'noah', e: 'smile', t: "Two years. This flat, this kitchen, that terrible sofa. My lease ends Friday too. I'm moving to Tiong Bahru. Very grown-up. There's a plant." }
      ] },
      { choice: [
        { t: "Keep the burnt-toast trophy, the welcome-party name tag and the first chilli jar label.", add: { 'noah.friendship': 2 }, set: { c10_keep: 'memories' },
          then: [{ c: 'noah', t: "You kept the name tag. From the first night. You're secretly the most sentimental person I know." }] },
        { t: "Travel light: donate almost everything to the block's swap shelf.", add: { energy: 2, confidence: 1 }, set: { c10_keep: 'light' },
          then: [{ n: "Rosie 'inspects' the swap shelf and takes your rice cooker 'for safekeeping'. You will never see it again." }] },
        { t: "Sell the furniture properly and put the money aside.", add: { money: 300, energy: -3 }, set: { c10_keep: 'sell' }, tag: "+S$300",
          then: [{ n: "A student from the incoming class buys the terrible sofa for S$60. You warn them. They don't listen. Nobody ever does." }] }
      ], q: "What to keep" },
      { n: "Behind the wardrobe, wedged against the wall, you find an envelope gone soft with two years of humidity. Your name on the front, in Noah's terrible handwriting. Dated the week you arrived." },
      { c: 'noah', e: 'surprised', t: "Oh no. Oh no, I forgot about that. I wrote it the first week, in case you, I don't know, hated it here and left. Don't read it. Read it. Don't." },
      { choice: [
        { t: "Read it out loud, right now.", add: { 'noah.friendship': 3, confidence: 1 }, set: { c10_letter_noah: 'read' },
          then: [{ n: "'Dear new roommate. If you're leaving early, it's okay. Singapore is a lot. But try the prata place downstairs first, and talk to Aunty Rosie, and give it one more month. Most good things take one more month. — N.' Noah covers his face with a cushion for the entire reading." }] },
        { t: "Put it in your pocket to read on the plane.", add: { 'noah.trust': 2 }, set: { c10_letter_noah: 'later' },
          then: [{ c: 'noah', e: 'shy', t: "Good. Read it at thirty thousand feet, where I can't see your face." }] },
        { t: "Write a reply on the back and hide it behind his kitchen box.", add: { 'noah.trust': 2, 'noah.friendship': 1 }, set: { c10_letter_noah: 'reply' },
          then: [{ n: "You write three lines. He'll find it in a week, unpacking in a new kitchen. He'll text you a photo of it, and then a string of crying emojis that goes on for a really long time." }] }
      ], q: "The envelope" },
      { n: "Noah sits on a box. The box sags. Neither of you mentions it." },
      { c: 'noah', t: "Can I tell you something? The first night, when you arrived jet-lagged with one suitcase and that face. I thought: this one's going to be fine. I was right. Annoyingly, I'm always right." },
      { choice: [
        { t: "\"You made a strange city feel like home. I'll never forget that.\"", add: { 'noah.trust': 3, 'noah.friendship': 2 },
          then: [{ c: 'noah', e: 'sad', t: "Stop it. I've only just stopped crying from the airport last August." }] },
        { t: "\"Best roommate. Worst toast.\"", add: { 'noah.friendship': 3 },
          then: [{ c: 'noah', e: 'laugh', t: "That's going on my tombstone. Beside 'chilli visionary'." }] },
        { t: "Hug him without saying anything. He knows.", add: { 'noah.friendship': 2, 'noah.trust': 2 } }
      ], q: "Noah" },
      { place: 'corridor' },
      { n: "Aunty Rosie is waiting in the corridor, holding a tiffin carrier and pretending she was just passing by. She has never once just passed by." },
      { if: "S.flags.helped_rosie", then: [{ c: 'rosie', t: "So. You go now. First day in Singapore, you carried my bags up the Bugis stairs. Three bags! I knew then. This one has manners." }], else: [{ c: 'rosie', t: "So. You go now. I knew from the first week. You came to my door with Noah, asking about my kitchen, very polite, very hungry." }] },
      { if: "S.flags.c9_startup==='noah'", then: [{ c: 'rosie', t: "But you don't really go. You are my partner. Partner means I can still shout at you on the phone." }] },
      { choice: [
        { t: "Give her a framed photo of the first chilli stall.", cost: { money: 40 }, add: { 'noah.friendship': 1 }, set: { c10_rosie_gift: true }, tag: "S$40",
          then: [{ c: 'rosie', t: "Aiyoh. Look how bad the sign was. I will hang it in the kitchen. So everyone knows we started ugly." }] },
        { t: "Promise to come back and eat at her kitchen every time you're in Bugis.", add: { confidence: 1 },
          then: [{ c: 'rosie', t: "Every time. If you come to Bugis and don't eat, I will know. I always know." }] },
        { t: "Ask for one last cooking lesson before you leave.", add: { energy: -2, 'noah.friendship': 2 }, set: { c10_rosie_lesson: true },
          then: [{ n: "One last lesson: kaya, from scratch, stirred for forty minutes. Rosie says it's 'acceptable'. It's the best review you've had in two years." }] }
      ], q: "Aunty Rosie" },
      { go: 'c10_tans' }
    ],

    c10_tans: [
      { fade: "Thursday evening|Toa Payoh" },
      { place: 'flat' },
      { n: "Mrs. Tan has invited you to dinner. In this family, that is not an invitation. It's a summons." },
      { n: "The flat is small and spotless. A rice cooker older than you. A shelf of trophies from a school Sophia attended twenty years ago. On the fridge, a newspaper clipping about the stall from 2004, laminated, slightly curling at one corner." },
      { c: 'mrtan', t: "Thirty years at the stall. Every morning, four-thirty. You know why? Because people need to eat lunch. Simple. Business is simple. People make it complicated with slides." },
      { if: "S.flags.c9_job==='none' || S.flags.c9_sat==='tans'", then: [{ c: 'mrtan', t: "The trolley. I still use. And I tell everybody a very big MBA designed it." }] },
      { if: "S.flags.c10_partner==='sophia'", then: [{ c: 'mrstan', t: "You eat more. You are too thin for someone dating my daughter. People will think I don't feed you." }],
        else: [{ c: 'mrstan', t: "Eat. You graduate, you still must eat. Degree doesn't fill stomach." }] },
      { choice: [
        { t: "Help Mrs. Tan wash up, properly, the way she likes it.", add: { 'sophia.friendship': 2, energy: -1 },
          then: [{ c: 'mrstan', t: "Hm. You hold the plate correctly now. Two years ago, terrible. Now, okay." }] },
        { t: "Ask Mr. Tan about the stall's first year, thirty years ago.", add: { 'sophia.trust': 2 },
          then: [{ c: 'mrtan', t: "First year, we nearly closed. Nobody knew us. Then one auntie told another auntie. That's business. Not marketing. Aunties." }] }
      ], q: "Dinner with the Tans" },
      { go: 'c10_heart' }
    ],

    c10_heart: [
      { if: "!S.flags.c10_partner", go: 'c10_solo' },
      { fade: "Friday|The night before graduation" },
      { place: 'gardens' },
      { if: "S.flags.c9_together==='distance'", then: [{ n: "Nine months of knowing that a long-distance year was coming: start dates in different cities, a shared calendar already set up for after graduation, and a promise to be honest the whole way. Now the start dates are weeks away." }] },
      { if: "S.flags.c9_together==='sg'", then: [{ n: "Nine months of building something here: Sunday markets, a shared spare key, and an ongoing argument about the correct temperature for an air-conditioner." }] },
      { if: "S.flags.c10_partner==='maya'", then: [{ c: 'maya', e: 'smile', t: "So. Tomorrow you graduate, and the day after, we have to decide what our life looks like. No pressure. Just everything." }] },
      { if: "S.flags.c10_partner==='alex'", then: [{ c: 'alex', e: 'neutral', t: "So. Tomorrow you're a graduate. The day after, we're two adults with plans that don't automatically line up. I'm trying not to make a joke. It's hard." }] },
      { if: "S.flags.c10_partner==='sophia'", then: [{ c: 'sophia', e: 'neutral', t: "I've drafted a plan for us. Then I tore it up, because it should be ours, not mine. So. What do you want?" }] },
      { choice: [
        { t: "\"I want us. And I want us both to keep our own lives inside that.\"", run: "var k=S.flags.c10_partner; if(k && S.rel[k]){ S.rel[k].trust=Math.min(100,S.rel[k].trust+3); S.rel[k].romance=Math.min(100,S.rel[k].romance+2); }", set: { c10_us: 'together' },
          then: [{ n: "They lean into your shoulder. \"Good. Same. Let's figure out the details like two sensible people. Tomorrow. Tonight let's not.\"" }] },
        { t: "\"I don't know yet. I want to decide it with you, not for you.\"", run: "var k=S.flags.c10_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+3);", set: { c10_us: 'open' },
          then: [{ n: "\"That's the most honest thing anyone's ever said to me on a bench,\" they say. \"I'll take it.\"" }] },
        { t: "\"I think we've grown in different directions. I'd rather say it while we still like each other this much.\"", set: { c10_us: 'apart', relationship: 'friends' },
          then: [{ n: "A long silence. Then a nod. \"I think I've been waiting for one of us to say it.\" You hold hands anyway, for a long time, as friends who were once more." }] }
      ], q: "The night before" },
      { if: "S.flags.c10_us==='apart'", then: [{ run: "S.flags.c10_partner=null;" }] },
      { memory: { id: 'c10_bench', t: "The night before", d: "A bench under the Supertrees and an honest answer." } },
      { go: 'c10_decide' }
    ],

    c10_solo: [
      { fade: "Friday|The night before graduation" },
      { place: 'bay' },
      { n: "The night before graduation, you walk along Marina Bay alone, on purpose. The water is black and gold. A busker is playing a song you half-know." },
      { if: "S.flags.c9_together==='apart'", then: [{ th: "Last August we chose to let each other go, kindly. We still text on birthdays. It was the right call, and I'm glad it was them." }] },
      { if: "S.flags.c9_together==='single' || !S.flags.c9_together", then: [{ th: "Two years, and no great romance. Instead: Noah, Rosie, a cohort of brilliant weirdos, and a version of me I actually like. That's not a consolation prize." }] },
      { choice: [
        { t: "Sit on the steps and write a letter to yourself from the first night.", add: { confidence: 2 }, set: { c10_letter: true },
          then: [{ n: "'Dear jet-lagged you with one suitcase: it works out. Not the way you planned. Better, in parts. Eat Rosie's food.'" }] },
        { t: "Call Noah and make him walk with you.", add: { 'noah.friendship': 2 },
          then: [{ c: 'noah', t: "I'm in pyjamas. I'm coming anyway. This is what friendship costs." }] },
        { t: "Drop a coin in the busker's case and request a song for the class.", cost: { money: 5 }, add: { energy: 2 }, tag: "S$5",
          then: [{ n: "He plays it slower than the original. It's better that way." }] }
      ], q: "Alone, on purpose" },
      { go: 'c10_decide' }
    ]
  }
});
