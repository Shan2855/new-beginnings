/* Chapter 4 — After Hours. Append-only addition. All prior chapters and save paths are unchanged. */
STORY.add(4, {
  start: 'c4_open',
  scenes: {
    c4_open: [
      { fade: 'Saturday|Bugis · 9:12 a.m.' },
      { place: 'room' },
      { n: "The first thing you smell is burnt toast. The second is coffee. Noah is standing in the kitchen in a suit jacket and shorts, rehearsing into a spatula." },
      { c: 'noah', e: 'smile', t: "Good morning, corporate asset. My auntie wants to sell chilli oil at a pop-up market. I need a partner who knows what a margin is." },
      { if: "S.flags.internship && !['none','hold','hawkr'].includes(S.flags.internship)", then: [
        { c: 'noah', t: "You've got a summer offer. That's fantastic. Until summer, however, your rent remains extremely real." }
      ], else: [{ c: 'noah', t: "The early career round is over. The actual year has barely started. We have time." }] },
      { choice: [
        { t: 'Help him price the bottles before breakfast.', add: { career: 2, energy: -3, 'noah.trust': 3 }, set: { c4_noah_help: true }, then: [{ c: 'noah', t: "Excellent. We are officially consultants with zero clients and one spatula." }] },
        { t: 'Make breakfast for both of you and listen.', add: { energy: 6, 'noah.friendship': 3 }, then: [{ n: "Ten quiet minutes turn out to be exactly what you needed." }] },
        { t: 'Go for a solitary morning walk.', add: { energy: 9 }, then: [{ n: "Singapore is always awake, but at least your phone isn't." }] }
      ], q: 'Saturday morning' },
      { if: "S.flags.priya_secret==='recording' || S.flags.marcus_recording", then: [
        { sms: 'priya', t: "I'm at the kopitiam. Please come alone. Don't send me anything yet." }
      ], else: [
        { sms: 'priya', t: "Can I buy you a kopi? There's something about last year's case competition you should know." }
      ] },
      { go: 'c4_priya' }
    ],
    c4_priya: [
      { place: 'kopitiam' },
      { c: 'priya', t: "Last year I raised a question about a portfolio company's revenue. By the time interview season came around, everyone seemed to know I was 'difficult'." },
      { if: "S.flags.priya_burned", then: [{ c: 'priya', t: "I haven't forgotten what happened between us. I'm telling you this because somebody should, not because we're suddenly friends." }] },
      { if: "S.flags.hl_call", then: [{ c: 'priya', t: "Grace's warning could mean a lot of things. Don't turn a strange phone call into proof." }], else: [{ c: 'priya', t: "Marcus has been recruiting students through the alumni network. That isn't wrong in itself." }] },
      { choice: [
        { t: 'Ask what she can substantiate with public information.', add: { grades: 2, career: 2 }, set: { c4_evidence: 'public' }, then: [{ c: 'priya', t: "Start with the case packet. Write down facts separately from assumptions. That's all I'll say." }] },
        { t: 'Ask whether she wants to speak privately with Menon.', set: { c4_evidence: 'support' }, add: { confidence: 2 }, then: [{ c: 'priya', t: "Maybe. Let it be my decision, okay?" }] },
        { t: 'Respect her privacy and step away from the dispute.', set: { c4_evidence: 'distance' }, add: { energy: 4 }, then: [{ c: 'priya', t: "Fair. You have your own life. I just didn't want you to be blindsided." }] }
      ], q: 'Priya’s warning' },
      { memory: { id: 'c4_kopi_warning', t: 'Two cups of kopi', d: 'A reputation is not the same thing as evidence.' } },
      { place: 'hawker' },
      { n: "Noah is already waiting by the pop-up stall. Aunty Rosie has brought a carton of jars and somehow recruited two customers before you've even opened it." },
      { c: 'rosie', t: "You MBA people talk so much! People want to taste first. Then you talk." },
      { c: 'noah', t: "Eighty jars. Ingredients, label and jar cost us four dollars each. Stall rental is a hundred and twenty. Selling price: eight dollars." },
      { choice: [
        { t: '“Thirty jars to cover the fixed stall cost.”', add: { grades: 3, career: 2, 'noah.trust': 2 }, set: { c4_margin_correct: true }, then: [{ c: 'noah', t: "Four dollars contribution each. Thirty jars. Correct. We should put that on our business cards." }] },
        { t: '“Fifteen jars. A hundred and twenty divided by eight.”', then: [{ c: 'rosie', t: "Then how you pay for the chilli? Four dollar profit each, not eight." }, { c: 'noah', t: "Thirty, actually. Good thing we haven't printed the forecast." }] },
        { t: '“Let’s calculate it after checking our actual costs.”', add: { grades: 1 }, then: [{ c: 'noah', t: "Good discipline. The four-dollar variable cost is already confirmed. So break-even is thirty jars." }] }
      ], q: 'Pop-up economics' },
      { choice: [
        { t: 'Work the lunch rush, earn S$70 for your time.', add: { money: 70, energy: -9, 'noah.friendship': 2, career: 2 }, set: { c4_market: 'work' }, then: [{ n: "You sell chilli oil to an uncle who buys six jars after claiming he doesn't like spicy food." }] },
        { t: 'Make a price board and grab lunch together.', cost: { money: 8 }, add: { 'noah.trust': 3, energy: 2 }, set: { c4_market: 'design' }, then: [{ c: 'rosie', t: "Nice sign. Should be bigger. People my age have eyes also, you know." }] },
        { t: 'Wish them luck and go home to rest.', add: { energy: 12 }, set: { c4_market: 'rest' }, then: [{ c: 'noah', t: "Go. If we become millionaires in the next three hours, I'll text." }] }
      ], q: 'The lunch rush' },
      { go: 'c4_monday' }
    ],
    c4_monday: [
      { fade: 'Monday|Campus · 7:56 a.m.' },
      { place: 'menon_office' },
      { c: 'menon', t: "I have three emails about the Pinnacle Pay case. One celebrates the founder. One accuses him of fraud. One asks for clarification." },
      { c: 'menon', t: "The third is the only email I am willing to discuss in my classroom. Do you understand why?" },
      { choice: [
        { t: '“Because evidence comes before conclusions.”', add: { grades: 3, career: 2 }, set: { c4_menon: 'evidence' }, then: [{ c: 'menon', t: "Yes. Courage without accuracy becomes recklessness." }] },
        { t: '“Because students shouldn’t discuss industry partners?”', set: { c4_menon: 'caution' }, then: [{ c: 'menon', t: "No. Think critically, even when a company pays for the coffee. Just think carefully." }] },
        { t: '“Because the people who raise concerns deserve protection.”', add: { confidence: 2, grades: 1 }, set: { c4_menon: 'people' }, then: [{ c: 'menon', t: "They do. A proper channel and a documented claim protect everyone better than rumours." }] }
      ], q: 'Menon’s office' },
      { c: 'menon', t: "Friday. A public-source business analysis, in teams of three. Your internship recruiting is not the assignment. Do not confuse the two." },
      { place: 'classroom' },
      { c: 'sophia', e: 'neutral', t: "Before anyone asks, I've made a spreadsheet. It's a very normal spreadsheet. It has only seven tabs." },
      { c: 'maya', e: 'laugh', t: "I made a group chat. Zero tabs. Superior technology." },
      { c: 'alex', e: 'smile', t: "I made a playlist. I await your applause." },
      { choice: [
        { t: 'Team with Sophia and Lena: rigorous financial analysis.', add: { grades: 3, 'sophia.friendship': 2, energy: -2 }, set: { c4_team: 'sophia' } },
        { t: 'Team with Maya and Omar: customer interviews and strategy.', add: { career: 2, 'maya.friendship': 3, energy: -2 }, set: { c4_team: 'maya' } },
        { t: 'Team with Alex and Jun Hao: operations and product.', add: { career: 2, 'alex.friendship': 3 }, set: { c4_team: 'alex' } }
      ], q: 'Choose the project team' },
      { choice: [
        { t: 'Volunteer to lead, assign tasks and check deadlines.', req: { confidence: 45 }, add: { confidence: 2, career: 3, energy: -5 }, set: { c4_lead: true } },
        { t: 'Own one analytical workstream and stay accountable.', add: { grades: 3, energy: -2 }, set: { c4_lead: false } },
        { t: 'Let the others lead; make sure quieter voices get heard.', add: { 'maya.trust': 1, 'sophia.trust': 1, 'alex.trust': 1 }, set: { c4_lead: false } }
      ], q: 'How you work together' },
      { go: 'c4_career' }
    ],
    c4_career: [
      { fade: 'Tuesday|Career office · 1:10 p.m.' },
      { place: 'hall' },
      { c: 'wendy', t: "An offer is not a job until you have the agreement and the dates. Don't accept three internships and hope the calendars never meet." },
      { if: "S.flags.internship==='sp'", then: [{ sms: 'daniel', t: "Coffee next week? Bring a one-page hypothesis on a company you admire. No client work, no need to stay up." }] },
      { if: "S.flags.internship==='ib'", then: [{ sms: 'victor', t: "Read a listed company's annual report. Tell me one risk the headline numbers miss. We'll talk next week." }] },
      { if: "S.flags.internship==='ai'", then: [{ sms: 'ines', t: "Pick an AI product you use. What's one customer problem it solves? We'll compare notes before summer." }] },
      { if: "S.flags.internship==='tech'", then: [{ sms: 'hana', t: "Product exercise, if you're interested: one metric and a reason it might mislead. See you at the campus event." }] },
      { if: "S.flags.internship==='pp'", then: [{ sms: 'marcus', t: "Paperwork is almost ready. Come to the alumni reception on Thursday." }] },
      { if: "S.flags.internship==='hawkr'", then: [{ sms: 'alex', t: "Hawkr prototype has three bugs, one payment flow and a truly heroic number of TODOs. Coffee?" }] },
      { if: "!S.flags.internship || ['none','hold'].includes(S.flags.internship)", then: [{ c: 'wendy', t: "January applications open next month. Let's work on two strong examples of your experience, not seventeen identical cover letters." }] },
      { choice: [
        { t: 'Prepare a thoughtful, non-confidential work sample.', add: { career: 4, energy: -6 }, set: { c4_followup: 'sample' }, then: [{ n: "One good page is harder than ten mediocre slides. You finish it without pretending to know more than you do." }] },
        { t: 'Book an appointment to discuss commitments and dates.', add: { career: 2 }, set: { c4_followup: 'dates' }, then: [{ c: 'wendy', t: "Wonderful. A calendar. The most underrated career tool." }] },
        { t: 'Set a reminder for next week. Protect project time today.', add: { energy: 5, grades: 1 }, set: { c4_followup: 'later' } }
      ], q: 'Your next career move' },
      { if: "S.flags.hl_call", then: [
        { c: 'wendy', t: "You can attend an insight event without promising to accept any offer. Keep it transparent." },
        { choice: [
          { t: 'Tell Grace you’re happy to attend a learning event, with no commitment.', add: { career: 2 }, set: { c4_hl_interest: 'transparent' }, then: [{ sms: 'grace', t: "Appreciate the clarity. Our team will send details." }] },
          { t: 'Decline politely and prioritise your current plans.', add: { energy: 3 }, set: { c4_hl_interest: 'declined' }, then: [{ sms: 'grace', t: "Understood. Best of luck this term." }] }
        ], q: 'Harbourline invitation' }
      ] },
      { place: 'cafe' },
      { c: 'maya', e: 'smile', t: "Thursday. Valentina has found a rooftop. And a reason to dress up. Apparently the reason is Thursday." },
      { choice: [
        { t: '“Count me in.”', set: { c4_party_plan: 'yes' }, add: { 'maya.friendship': 2 } },
        { t: '“Maybe. We have a Friday presentation.”', set: { c4_party_plan: 'maybe' }, add: { grades: 1 } },
        { t: '“Dinner, yes. Late night, no.”', set: { c4_party_plan: 'early' }, add: { energy: 2 } }
      ], q: 'Thursday plans' },
      { go: 'c4_project' }
    ],
    c4_project: [
      { fade: 'Wednesday|Library · 6:15 p.m.' },
      { place: 'library' },
      { n: "Your team has collected public information on three businesses. The spreadsheet says one thing. The customer interviews suggest another." },
      { if: "S.flags.c4_team==='sophia'", then: [{ c: 'sophia', t: "The financial model is clean. The underlying assumptions, unfortunately, are not. Shall we fight about those now or after coffee?" }] },
      { if: "S.flags.c4_team==='maya'", then: [{ c: 'maya', t: "Our interviews are good, but seven customers aren't a market. Can we put that limitation on the slide?" }] },
      { if: "S.flags.c4_team==='alex'", then: [{ c: 'alex', t: "The prototype works. Well, it works if you click the button in exactly the order I tell you. This is a problem." }] },
      { choice: [
        { t: 'Run a sensitivity test: what if growth is half the forecast?', add: { grades: 3, career: 2, energy: -4 }, set: { c4_analysis: 'sensitivity' }, then: [{ n: "The recommendation changes. That is precisely why it was worth checking." }] },
        { t: 'State the data limitations clearly and propose a small pilot.', add: { grades: 2, career: 3, energy: -2 }, set: { c4_analysis: 'pilot' }, then: [{ n: "Your slide gets shorter and, annoyingly, more useful." }] },
        { t: 'Polish the visual presentation first.', add: { confidence: 2, energy: -1 }, set: { c4_analysis: 'visual' }, then: [{ n: "The deck looks beautiful. You still owe the group an answer about the assumptions." }] }
      ], q: 'The analysis' },
      { n: "Lena quietly suggests a different interpretation. Everyone is tired. One person talks over her." },
      { choice: [
        { t: 'Ask Lena to finish and investigate her point.', add: { career: 2, confidence: 2 }, set: { c4_listen: true }, then: [{ c: 'lena', t: "Thank you. In my hospital, this was exactly how we discovered our dashboard was wrong." }] },
        { t: 'Suggest everyone write their ideas down and vote.', add: { grades: 1 }, set: { c4_listen: true }, then: [{ n: "Three quiet people suddenly become the most interesting people in the room." }] },
        { t: 'Keep moving; the deadline is close.', add: { energy: 2 }, set: { c4_listen: false }, then: [{ n: "You finish ten minutes early. Lena closes her notebook." }] }
      ], q: 'Under pressure' },
      { choice: [
        { t: 'Stay one more hour and finish your part.', add: { grades: 3, energy: -8 }, set: { c4_project_ready: true } },
        { t: 'Split the remaining tasks and set a morning deadline.', add: { career: 2, energy: -2 }, set: { c4_project_ready: true } },
        { t: 'Go home now: you are running on fumes.', add: { energy: 10 }, set: { c4_project_ready: false } }
      ], q: 'Time to call it' },
      { go: 'c4_reception' }
    ],
    c4_reception: [
      { fade: 'Thursday|Raffles Place · 6:40 p.m.' },
      { place: 'tower' },
      { n: "The alumni reception is quiet enough to hear every awkward networking introduction. Across the room, Marcus is laughing with a partner. Grace is talking to a student near the window." },
      { c: 'grace', t: "Good evening, {name}. What have you learned this month that wasn't on a lecture slide?" },
      { choice: [
        { t: '“A strong story needs strong evidence.”', add: { career: 3 }, then: [{ c: 'grace', t: "And the ability to change the story when the evidence changes." }] },
        { t: '“People matter more than the perfect pitch.”', add: { confidence: 2, career: 1 }, then: [{ c: 'grace', t: "Most interviews would be better if both sides remembered that." }] },
        { t: '“That I need more sleep.”', add: { energy: 2, confidence: 1 }, then: [{ c: 'grace', t: "That is an exceptionally good answer. It will also become a recurring one." }] }
      ], q: 'Grace’s question' },
      { c: 'marcus', t: "Ah, my favourite critical thinker. There is a small alumni event next month. I can put your name on the guest list. You'll meet people who actually make decisions." },
      { choice: [
        { t: 'Accept the networking invitation, without making promises.', set: { c4_marcus_event: 'yes' }, add: { career: 3 }, then: [{ c: 'marcus', t: "Smart. I'll have my assistant send a calendar invite." }] },
        { t: 'Ask whether all students can register through the career office.', set: { c4_marcus_event: 'open' }, add: { confidence: 2, career: 1 }, then: [{ c: 'marcus', t: "You really don't like shortcuts. Fine. I'll ask." }] },
        { t: 'Decline politely. Keep professional distance.', set: { c4_marcus_event: 'no' }, add: { confidence: 2, energy: 2 }, then: [{ c: 'marcus', t: "Suit yourself. Don't mistake independence for isolation." }] }
      ], q: 'The invitation' },
      { sms: 'valentina', t: "ALUMNI ESCAPE PLAN. Rooftop at 8:30. Wear whatever makes you feel expensive. Do NOT actually spend expensive." },
      { go: 'c4_night' }
    ],
    c4_night: [
      { fade: 'Thursday|The evening is yours' },
      { choice: [
        { t: 'Join the rooftop celebration.', cost: { money: 28 }, add: { energy: -7, 'maya.friendship': 2 }, set: { c4_night: 'roof' }, go: 'c4_roof' },
        { t: 'Meet Noah and the others for supper at the hawker centre.', cost: { money: 12 }, add: { energy: -2, 'noah.friendship': 3 }, set: { c4_night: 'supper' }, go: 'c4_supper' },
        { t: 'Skip the group and enjoy a quiet evening.', add: { energy: 14 }, set: { c4_night: 'quiet' }, go: 'c4_quiet' }
      ], q: 'After hours' }
    ],
    c4_roof: [
      { place: 'rooftop' },
      { c: 'valentina', t: "The skyline is free. The mocktails are not. This is the central contradiction of Singapore." },
      { c: 'maya', e: 'laugh', t: "Come on, there's a camera timer. Nobody blink. Alex, no weird faces." },
      { c: 'alex', e: 'smirk', t: "I cannot turn off my face." },
      { choice: [
        { t: 'Take the photo with everyone.', add: { 'maya.friendship': 3, 'alex.friendship': 2 }, memory: { id: 'c4_roof_photo', t: 'Everyone in one frame', d: 'Even Sophia smiled. Eventually.' } },
        { t: 'Offer to take photos and let the others enjoy it.', add: { 'maya.trust': 3, 'alex.trust': 1 } },
        { t: 'Stay at the railing and let the skyline sink in.', add: { energy: 2, confidence: 1 } }
      ], q: 'A rooftop memory' },
      { n: "An acquaintance from the reception asks why you are being so serious about tomorrow's presentation. He waves towards the bar." },
      { choice: [
        { t: 'Order a soft drink and keep chatting.', add: { confidence: 1, energy: 2 }, then: [{ c: 'valentina', t: "Excellent. You are allowed to enjoy a night without proving anything." }] },
        { t: 'Have one drink and head out before it gets late.', cost: { money: 16 }, add: { energy: -3, 'maya.friendship': 1 }, then: [{ n: "You enjoy the music, finish your drink, and switch to water." }] },
        { t: 'Leave the bar area and join the quieter conversation.', add: { energy: 2, 'sophia.friendship': 2 } }
      ], q: 'Your pace' },
      { go: 'c4_talk' }
    ],
    c4_supper: [
      { place: 'satay' },
      { c: 'noah', t: "We have satay, sugarcane, and a chair that may or may not have three functional legs. Paradise." },
      { c: 'alex', t: "Okay. A game. Everyone says one thing they're bad at. Real thing. No 'I'm a perfectionist' nonsense." },
      { choice: [
        { t: 'Admit you sometimes work too hard to feel useful.', add: { 'noah.trust': 3, 'alex.trust': 2 }, then: [{ c: 'noah', t: "You are useful when you're eating dinner, too. Sorry to destroy your worldview." }] },
        { t: 'Tell a funny story about getting lost on the MRT.', add: { 'alex.friendship': 3, 'noah.friendship': 2 }, then: [{ n: "By the end, the story involves three stations and an entirely fictional escalator." }] },
        { t: 'Listen to the others without volunteering a confession.', add: { 'noah.trust': 1, energy: 2 } }
      ], q: 'The supper game' },
      { choice: [
        { t: 'Help clear the trays before leaving.', add: { 'noah.friendship': 2, energy: -1 }, memory: { id: 'c4_satays', t: 'Supper at the plastic tables', d: 'Good friends. No pitch deck required.' } },
        { t: 'Walk with Alex to grab takeaway dessert.', cost: { money: 6 }, add: { 'alex.friendship': 3, energy: -2 } },
        { t: 'Pay your share and get an early MRT home.', add: { energy: 5 } }
      ], q: 'One last stop' },
      { go: 'c4_talk' }
    ],
    c4_quiet: [
      { place: 'room' },
      { n: "You wash your clothes, open the window and put the phone face down. For the first time in days, there's nothing you need to impress." },
      { choice: [
        { t: 'Call home.', add: { energy: 4, confidence: 1 }, then: [{ c: 'mum', t: "Eat properly. And send a photo when you get a chance. Not of your laptop." }] },
        { t: 'Catch up on the unfinished work.', add: { grades: 3, energy: -3 }, set: { c4_project_ready: true } },
        { t: 'Cook something you miss from home.', add: { energy: 5 }, memory: { id: 'c4_home_food', t: 'A little piece of home', d: 'Dinner in your own kitchen, the good kind of ordinary.' } }
      ], q: 'A quiet Thursday' },
      { sms: 'noah', t: "you missed alex losing a game to valentina. he'll be telling the story differently tomorrow." },
      { go: 'c4_talk' }
    ],
    c4_talk: [
      { place: 'bay' },
      { if: "['dating','slow'].includes(S.flags.relationship) && ['maya','alex','sophia'].includes(S.flags.date_with)", go: 'c4_relationship' },
      { n: "You check your phone by the water. A message from the group chat: 'Tomorrow's presentation. Nobody panic.' Then one from a friend asking if you have time to talk." },
      { choice: [
        { t: 'Invite Maya to walk along the waterfront.', add: { 'maya.friendship': 3, 'maya.trust': 2 }, set: { c4_walk: 'maya' }, then: [{ c: 'maya', t: "You can tell me if all this networking and socialising gets exhausting. You don't need to be the best version of yourself all the time." }] },
        { t: 'Ask Alex how the prototype is really going.', add: { 'alex.friendship': 2, 'alex.trust': 3 }, set: { c4_walk: 'alex' }, then: [{ c: 'alex', t: "Terrifying. But I'm building it because I care, not because it'll look clever on our CVs." }] },
        { t: 'Ask Sophia if she needs a hand with anything.', add: { 'sophia.friendship': 2, 'sophia.trust': 3 }, set: { c4_walk: 'sophia' }, then: [{ c: 'sophia', t: "I could use ten minutes without talking about careers. Can we do that?" }] },
        { t: 'Enjoy the walk alone.', add: { energy: 5 }, set: { c4_walk: 'solo' } }
      ], q: 'Who do you want to spend time with?' },
      { go: 'c4_boundary' }
    ],
    c4_relationship: [
      { if: "S.flags.date_with==='maya'", then: [{ c: 'maya', e: 'shy', t: "I like us. I also want to see you on days that aren't already full of people. Can we find that time?" }] },
      { if: "S.flags.date_with==='alex'", then: [{ c: 'alex', e: 'neutral', t: "I have a habit of turning things into a joke when they're important. This is important. Where do we stand?" }] },
      { if: "S.flags.date_with==='sophia'", then: [{ c: 'sophia', e: 'neutral', t: "We can be competitors and still care about each other. But I don't want either of us to guess what the other expects." }] },
      { choice: [
        { t: 'Agree to make regular time for each other, without sacrificing your own goals.', set: { c4_romance: 'steady', relationship: 'dating' }, run: "S.rel[S.flags.date_with].trust=Math.min(100,S.rel[S.flags.date_with].trust+4);", then: [{ n: "You agree on one evening a week. Nothing dramatic. A small promise you can actually keep." }] },
        { t: 'Say you want to move slowly and keep talking honestly.', set: { c4_romance: 'slow', relationship: 'slow' }, run: "S.rel[S.flags.date_with].trust=Math.min(100,S.rel[S.flags.date_with].trust+3);", then: [{ n: "They take your hand for a moment. Slow is an answer, too." }] },
        { t: 'Be honest that you would rather stay friends for now.', set: { c4_romance: 'friends', relationship: 'friends' }, then: [{ n: "It is a difficult conversation, but you give them space to answer. There are no villains here." }] }
      ], q: 'An honest conversation' },
      { memory: { id: 'c4_bay_talk', t: 'A conversation by the water', d: 'You said what you actually meant.' } },
      { go: 'c4_boundary' }
    ],
    c4_boundary: [
      { place: 'bay' },
      { sms: 'noah', t: "menon moved our slot to 8am. this is not a drill. alarms exist for a reason" },
      { choice: [
        { t: 'Head home immediately and get a full night’s rest.', add: { energy: 12 }, set: { c4_sleep: 'early' } },
        { t: 'Stay another twenty minutes, then take the MRT.', add: { energy: 4 }, set: { c4_sleep: 'normal' } },
        { t: 'Stay late and take a cab home.', cost: { money: 24 }, add: { energy: -8, confidence: 2 }, set: { c4_sleep: 'late' } }
      ], q: 'Tomorrow comes early' },
      { go: 'c4_friday' }
    ],
    c4_friday: [
      { fade: 'Friday|Classroom · 7:59 a.m.' },
      { place: 'classroom' },
      { if: "S.flags.c4_project_ready", then: [{ n: "Your slides are finished. You even have a backup PDF. A small miracle." }], else: [{ n: "The deck still has an unfinished appendix. Nobody says 'we told you so', which is somehow worse." }, { add: { energy: -4 } }] },
      { c: 'menon', t: "You recommend investing in this business. The company reports a 20% increase in revenue, but cash collected grew only 2%. What do you want to know before deciding?" },
      { choice: [
        { t: 'Examine receivables, revenue recognition, customer concentration and payment terms.', add: { grades: 4, career: 3 }, set: { c4_case: 'strong' }, then: [{ c: 'menon', t: "Precisely. Growth and cash are different stories. Find the bridge between them." }] },
        { t: 'Ask whether the higher revenue automatically means higher profit.', add: { grades: 1 }, set: { c4_case: 'partial' }, then: [{ c: 'menon', t: "A useful question, but not the central one here. Ask whether customers are paying." }] },
        { t: 'Ask a teammate to answer and add a follow-up.', add: { career: 1, confidence: 1 }, set: { c4_case: 'team' }, then: [{ n: "You listen carefully and build on the answer rather than pretending to know." }] }
      ], q: 'The cold call' },
      { if: "S.flags.c4_case==='strong' && S.flags.c4_listen && S.flags.c4_analysis!=='visual' && S.flags.c4_project_ready", then: [
        { c: 'menon', t: "This is the first presentation today where the team has told me why it might be wrong. Excellent." },
        { add: { grades: 3, career: 2 }, set: { c4_project_result: 'excellent' }, memory: { id: 'c4_rigorous', t: 'Why we might be wrong', d: 'Menon liked the limitations slide more than the recommendation.' } }
      ], else: [
        { c: 'menon', t: "Interesting. Go back and strengthen the reasoning. I want your best work, not your prettiest slides." },
        { set: { c4_project_result: 'revise' } }
      ] },
      { choice: [
        { t: 'Thank the team and agree to make the revision together.', add: { 'maya.trust': 1, 'sophia.trust': 1, 'alex.trust': 1, grades: 2 }, set: { c4_credit: 'shared' } },
        { t: 'Ask Menon for specific, actionable feedback.', add: { grades: 3, career: 1 }, set: { c4_credit: 'feedback' } },
        { t: 'Take the afternoon off. You have done enough for today.', add: { energy: 10 }, set: { c4_credit: 'rest' } }
      ], q: 'After the presentation' },
      { go: 'c4_end' }
    ],
    c4_end: [
      { fade: 'Friday|Bugis · 10:38 p.m.' },
      { place: 'room' },
      { n: "Your room is quiet. The city is not. You open your banking app, your calendar and the pile of lecture notes that has somehow grown taller than your water bottle." },
      { choice: [
        { t: 'Make a budget and schedule for the coming midterms.', add: { grades: 2, energy: 3 }, set: { c4_midterm_plan: 'balanced' } },
        { t: 'Prioritise study: an intensive revision weekend.', add: { grades: 4, energy: -5 }, set: { c4_midterm_plan: 'study' } },
        { t: 'Make plans for a restorative weekend with friends.', add: { energy: 9, 'noah.friendship': 2 }, set: { c4_midterm_plan: 'rest' } }
      ], q: 'The weekend ahead' },
      { sms: 'wendy', t: "Career office notice: the next application window overlaps with midterms. Check your calendar before accepting interview slots." },
      { if: "S.flags.relationship==='dating' && ['maya','alex','sophia'].includes(S.flags.date_with)", then: [{ n: "A second message: a simple suggestion for next week's evening together. You smile." }] },
      { sms: 'menon', t: "Midterm case packet released Monday. No collaboration on the individual paper. Read all the footnotes." },
      { memory: { id: 'c4_after_hours', t: 'After hours', d: 'A week of small choices about the life you want to live.' } },
      { set: { c4_complete: true } },
      { n: "You turn off the living room light. For once, tomorrow can wait until tomorrow." },
      { end: true }
    ]
  }
});
