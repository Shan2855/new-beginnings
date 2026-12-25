/* Chapter 3 — Coffee Chats. Career week: Saturday → Friday of week two.
   Parts: ch3.js (A: Saturday — the fallout, Marcus or the river, the phone)
          ch3_career.js (B: Monday class + career fair, Tuesday coffee chats)
          ch3_social.js (C: game night, the kitchen launch, Thursday night out)
          ch3_offers.js (D: superday interviews, offers, negotiation)
          ch3_date.js (E: Friday — the date, and the call)
   Outline: docs/story/CHAPTER_3.md. */
STORY.add(3, {
  start: 'c3_open',
  scenes: {
    c3_open: [
      { run: "var F=S.flags; if(!F.alex_team) F.alex_team = F.ch2_end && F.ch2_end!==true ? F.ch2_end : 'sophia'; if(F.ch1_kiss===true) F.ch1_kiss=F.ch1_night; F.c3_love = F.ch2_kiss || F.ch1_kiss || null;" },
      { fade: "Saturday|Bugis · 12:04 a.m." },
      { place: 'bedroom' },
      { if: "S.flags.alex_team==='sophia'", go: 'c3_alexcall' },
      { if: "S.flags.alex_team==='merged'", go: 'c3_menon' },
      { go: 'c3_sophiatext' }
    ],

    c3_alexcall: [
      { n: "You call Alex back. He picks up on the first ring, like he's been holding the phone." },
      { c: 'alex', e: 'sad', t: "Hi. Okay. Before you hang up: Sophia asked me first, that part's true. But I said yes because of the bootcamp." },
      { c: 'alex', t: "Two years ago. Product bootcamp in Bangalore. We weren't a thing. We were a week. Then she went back to her plan and I went back to pretending I didn't care." },
      { c: 'alex', e: 'neutral', t: "I joined her team because if I'm in the same room as her for six weeks, I'll finally find out if there's anything left. I didn't want you to hear it from Maya first." },
      { if: "S.flags.c3_love==='alex'", then: [
        { c: 'alex', e: 'shy', t: "And — the KTV corridor, the satay — that wasn't me being confused. That was real. Which is exactly why this is so badly timed." }
      ] },
      { choice: [
        { t: "\"Thank you for telling me. Go find out. I mean it.\"", add: { 'alex.trust': 6 }, set: { alex_call: 'blessing' },
          then: [{ c: 'alex', e: 'surprised', t: "...You're annoyingly good at this. I was ready for a fight. I had arguments." }] },
        { t: "\"You could have just told me before 4:59.\"", add: { 'alex.trust': 2, 'alex.friendship': -1 }, set: { alex_call: 'hurt' },
          then: [{ c: 'alex', e: 'sad', t: "Yeah. I could have. I'm a coward with good hair. That's the whole review." }] },
        { t: "\"Is there anything left? Honestly?\"", req: { 'alex.trust': 10 }, add: { 'alex.trust': 4, 'alex.romance': 2 }, set: { alex_call: 'deep' }, tag: "Trust",
          then: [{ c: 'alex', e: 'neutral', t: "...I don't know. When she sang on that sofa, something moved. When you paid for my laksa without saying anything, something else moved. I'm a very confused building." }] }
      ] },
      { go: 'c3_sat' }
    ],

    c3_sophiatext: [
      { n: "You read Sophia's message for the fourth time. 'You don't know what you've started.' Then the calendar invite from Marcus Wee. Breakfast. Saturday. Just us." },
      { sms: 'sophia', t: "Also. I saw Marcus's assistant add you to his calendar. He invited me last week. Don't let him order for you. It's how he starts." },
      { choice: [
        { t: "Reply: \"Truce for the weekend?\"", add: { 'sophia.trust': 3 },
          then: [{ sms: 'sophia', t: "Truce until Monday 8 a.m. Then I go back to destroying you." }] },
        { t: "Reply: \"You lost one person. You'll survive.\"", add: { 'sophia.friendship': -2, confidence: 1 },
          then: [{ sms: 'sophia', t: "I lost the person who reads rooms. You'll find out why that matters." }] }
      ] },
      { go: 'c3_sat' }
    ],

    c3_menon: [
      { n: "Menon's email glows on your screen. 'Harbourline has asked to meet your merged team on Monday. So has Pinnacle Pay. Come to my office first. Close the door.'" },
      { sms: 'sophia', t: "Co-lead. I've made a shared doc. It's called 'Rules'. Rule 1: we don't fight in front of the team. Rule 2: we fight a lot in private." },
      { choice: [
        { t: "Add a rule: \"Rule 3: one of us brings snacks.\"", add: { 'sophia.friendship': 3 },
          then: [{ sms: 'sophia', t: "Accepted. You're the snacks. Obviously." }] },
        { t: "Add a rule: \"Rule 3: nobody talks to Marcus alone.\"", add: { 'sophia.trust': 4 }, set: { marcus_pact: true },
          then: [{ sms: 'sophia', t: "...Good rule. I already broke it once. I'll tell you on Monday." }] }
      ] },
      { go: 'c3_sat' }
    ],

    c3_sat: [
      { fade: "Saturday|7:20 a.m." },
      { place: 'room' },
      { n: "Two options for the morning, both arriving by text before you've found your second sock." },
      { if: "S.flags.alex_team==='you' || S.flags.marcus_fellowship==='fast' || S.flags.marcus_fellowship==='pending'", then: [
        { sms: 'recruiter', t: "Marcus Wee: Tanglin, 8 a.m. I'll order. You'll thank me." }
      ] },
      { sms: 'junhao', t: "Dragon boat tryouts. Kallang, 8 a.m. Bring water. Bring courage. Don't bring Kenji's laptop." },
      { choice: [
        { t: "Breakfast with Marcus Wee.", if: "S.flags.alex_team==='you' || S.flags.marcus_fellowship==='fast' || S.flags.marcus_fellowship==='pending'", go: 'c3_marcus' },
        { t: "Dragon-boat tryouts.", go: 'c3_river' },
        { t: "Sleep in. You've earned one morning.", add: { energy: 12 },
          then: [{ n: "You sleep until eleven. Noah has left a note on your door: 'Kallang was chaos. Kenji's laptop survived. Barely.'" }, { set: { skipped_sat: true } }, { go: 'c3_phone' }] }
      ] }
    ],

    c3_marcus: [
      { place: 'club' },
      { n: "Tanglin again. The same glide of waiters, the same fans, the same feeling that the room was built to make you lower your voice." },
      { c: 'marcus', t: "Eggs Benedict. You remember. Good. Memory is the most underrated skill in business." },
      { if: "S.flags.marcus_fellowship==='fast'", then: [
        { c: 'marcus', t: "You're already family — the fellowship starts next month. So let's talk about the next level. A S$5,000 signing bonus. Today. A thank-you for loyalty." }
      ], else: [
        { c: 'marcus', t: "The fellowship. S$1,500 a month. And — because I like you — a S$5,000 signing bonus, paid today. No case. No waiting list." }
      ] },
      { c: 'marcus', t: "One small thing. Menon's case. Footnote eleven. Who else has been asking about it? Just so I can... clarify things for people." },
      { th: "There it is. The real menu." },
      { choice: [
        { t: "Take the bonus and give him a name. It's just a name.", add: { money: 5000, career: 2, confidence: -3 }, set: { marcus_deal: 'named', marcus_fellowship: 'fast' },
          then: [
            { me: "Priya. Priya Raman asked me about it.", e: 'neutral' },
            { c: 'marcus', t: "Priya. Of course. Thank you. That's very helpful." },
            { n: "The bonus hits your account before the coffee does. S$5,000. It feels exactly as good as you'd hoped, and then, slowly, it doesn't." },
            { memory: { id: 'marcus_name', t: "A name for S$5,000", d: "You gave Marcus Priya's name." } }
          ] },
        { t: "Take the bonus. Tell him you don't know anything.", add: { money: 5000, career: 1 }, set: { marcus_deal: 'quiet', marcus_fellowship: 'fast' },
          then: [{ c: 'marcus', t: "Of course. You're new. Nobody tells the new people anything." }, { n: "He smiles. He doesn't believe you. You keep the money anyway." }] },
        { t: "Record him on your phone, under the napkin.", req: { confidence: 60 }, add: { confidence: 2 }, set: { marcus_recording: true, marcus_deal: 'declined' }, tag: "Risky",
          then: [
            { n: "Your thumb finds the voice memo button. Your heart is so loud you're sure he can hear it." },
            { c: 'marcus', t: "...between us, the company in the footnote helps us look bigger while we raise money. Every founder does it. Harbourline knows. Harbourline likes the number." },
            { th: "Forty-one seconds. Saved. Legally grey. Possibly the most important thing on my phone." },
            { me: "Let me think about the bonus.", e: 'neutral' },
            { memory: { id: 'recording', t: "Forty-one seconds", d: "\"Harbourline knows. Harbourline likes the number.\"" } }
          ] },
        { t: "Decline politely and leave before the eggs.", add: { confidence: 3 }, set: { marcus_deal: 'declined', marcus_fellowship: 'declined' },
          then: [{ c: 'marcus', t: "Leaving before the eggs. Nobody leaves before the eggs." }, { c: 'marcus', t: "You'll find Singapore is a small city. I'll see you around. I see everyone around." }] }
      ] },
      { go: 'c3_phone' }
    ],

    c3_river: [
      { place: 'river' },
      { n: "Kallang River at 8 a.m.: mist on the water, a row of long red boats with dragon heads, and Jun Hao with a whistle he clearly considers a part of his body." },
      { c: 'junhao', t: "Twenty paddlers per boat. One drummer. One steerer. Zero excuses. Life jackets on. Kenji, the laptop stays on land." },
      { n: "Maya is there 'for the team photos', in matching neon. Alex is there because Jun Hao told him he couldn't. Valentina brought a speaker. Jun Hao confiscated the speaker." },
      { c: 'maya', e: 'laugh', t: "I'm going to be the drummer. I've decided. I have rhythm. I have a black belt. I have a voice that carries." },
      { c: 'junhao', t: "The drummer is earned." },
      { c: 'maya', e: 'flirty', t: "Then watch me earn it, Captain." },
      { n: "Jun Hao, for the first time in recorded history, loses his place in his clipboard." },
      { choice: [
        { t: "Tease Maya later: \"Captain?\"", add: { 'maya.friendship': 3 }, set: { maya_junhao: 'teased' },
          then: [{ c: 'maya', e: 'shy', t: "Shut up. He has very good forearms. That's a neutral observation. Scientifically." }] },
        { t: "Push them together. Tell Jun Hao Maya would make a great drummer.", add: { 'maya.friendship': 2 }, set: { maya_junhao: 'pushed' },
          then: [{ c: 'junhao', t: "...Noted. The drummer is earned. But. Noted." }] },
        { t: "Say nothing. You notice a small, surprising sting.", if: "S.rel.maya.romance >= 8", add: { 'maya.romance': 1 }, set: { maya_junhao: 'stung' },
          then: [{ th: "Why do I mind? I don't mind. I mind a little." }] }
      ] },
      { n: "Then the actual tryout: four hundred metres, full effort, twenty strangers learning to breathe together." },
      { check: { stat: 'energy', dc: 40, label: 'Energy',
        pass: [
          { n: "Somewhere around the third hundred metres, the boat stops being twenty people and becomes one animal. It's the best feeling you've had since landing." },
          { c: 'junhao', t: "You. Seat seven. Monday and Thursday, 6 a.m. Welcome to the team." },
          { set: { dragon_boat: true } }, { add: { confidence: 3 } },
          { memory: { id: 'dragon_boat', t: "Seat seven", d: "Twenty strangers became one animal for four hundred metres." } }
        ],
        fail: [
          { n: "At two hundred metres your arms quit, then your lungs, then your dignity. The boat lists. Kenji, on the bank, screams 'MY BAG' as a wave reaches the laptop." },
          { n: "You dive for it. Fully clothed. The bag survives. You are now a legend for entirely the wrong reasons." },
          { c: 'junhao', t: "Not on the boat. But you saved equipment under pressure. Come back in a month." },
          { set: { dragon_boat: false, saved_laptop: true } }, { add: { energy: -6 } }
        ] } },
      { if: "S.flags.alex_team==='sophia'", then: [
        { n: "On the bank afterwards, Alex hands you a towel and doesn't say anything for a while." },
        { c: 'alex', e: 'smile', t: "For the record, you looked heroic. Wet, but heroic." }
      ] },
      { go: 'c3_phone' }
    ],

    c3_phone: [
      { fade: "Saturday night|Your phone" },
      { place: 'bedroom' },
      { n: "Saturday night. Your phone is a small, glowing pile of other people's feelings. You have the energy for three real conversations before you fall asleep." },
      { go: 'c3_hub' }
    ],

    c3_hub: [
      { if: "(S.flags.ph_n||0) >= 3", go: 'c3_hubend' },
      { choice: [
        { t: "Alex: \"you up? not in a weird way. maybe in a weird way.\"", if: "!S.flags.r_alex", set: { r_alex: true }, inc: 'ph_n', go: 'ph_alex', tag: "Alex" },
        { t: "Sophia: a link to a dive shop. No message.", if: "!S.flags.r_sophia", set: { r_sophia: true }, inc: 'ph_n', go: 'ph_sophia', tag: "Sophia" },
        { t: "Maya: \"emergency. group chat. you need to see this.\"", if: "!S.flags.r_maya", set: { r_maya: true }, inc: 'ph_n', go: 'ph_maya', tag: "Maya" },
        { t: "Noah: \"kitchen inspection monday. i'm being very calm. (i'm not)\"", if: "!S.flags.r_noah", set: { r_noah: true }, inc: 'ph_n', go: 'ph_noah', tag: "Noah" },
        { t: "Mum: a photo of your old bedroom.", if: "!S.flags.r_mum", set: { r_mum: true }, inc: 'ph_n', go: 'ph_mum', tag: "Family" }
      ], q: "Reply to three" }
    ],

    ph_alex: [
      { sms: 'alex', t: "you up? not in a weird way. maybe in a weird way." },
      { sms: 'alex', t: "real question. if you could have any job in the world, not the sensible one, the one you'd do for free. what is it" },
      { choice: [
        { t: "\"Honestly? Building something of my own.\"", add: { 'alex.trust': 3 }, set: { founder_dream: true },
          then: [{ sms: 'alex', t: "ok so funny you say that. i've been talking to two founders. food-tech. hawker ordering app. they want an MBA. they're at the career fair monday. come say hi?" }, { set: { startup_lead: true } }] },
        { t: "\"Something that pays enough to stop worrying.\"", add: { 'alex.friendship': 2 },
          then: [{ sms: 'alex', t: "the dream of every person who has ever checked their balance before ordering laksa. respect." }] },
        { t: "\"You first.\"", add: { 'alex.romance': 2, 'alex.trust': 1 },
          then: [{ sms: 'alex', t: "food critic. for hawker stalls only. paid in satay. ...and i'd want someone next to me telling me i'm wrong about stall two." }, { sms: 'alex', t: "that's not subtle is it" }] }
      ] },
      { go: 'c3_hub' }
    ],

    ph_sophia: [
      { sms: 'sophia', t: "(link) Night dive course · Beginners · Fridays" },
      { sms: 'me', t: "Page 41?" },
      { sms: 'sophia', t: "I don't know why I sent that. Delete it." },
      { choice: [
        { t: "\"Not deleting it. Book two places.\"", req: { 'sophia.trust': 12 }, add: { 'sophia.romance': 4 }, set: { dive_invite: true }, tag: "Romance",
          then: [{ sms: 'sophia', t: "...That's not how rivalry works." }, { sms: 'sophia', t: "Fridays at 8. I'm not saying yes. I'm saying Fridays at 8." }] },
        { t: "\"You should do it. For you, not the notebook.\"", add: { 'sophia.trust': 4 },
          then: [{ sms: 'sophia', t: "That's the nicest thing anyone's said to me this month. It's a low bar. You still cleared it." }] },
        { t: "\"Deleted.\" (Don't.)", add: { 'sophia.friendship': 1 },
          then: [{ sms: 'sophia', t: "Thank you. ...You didn't, did you." }] }
      ] },
      { go: 'c3_hub' }
    ],

    ph_maya: [
      { sms: 'maya', t: "emergency. group chat. you need to see this." },
      { n: "The cohort chat is on fire. Someone has posted an anonymous 'Hot Ranking of Section B'. You are number four. Kenji is number two, which has caused a genuine crisis." },
      { sms: 'maya', t: "I'm number 6!!! SIX. Below a man who brought a laser pointer to orientation." },
      { if: "S.flags.forwarded_spreadsheet || S.flags.maya_spite", then: [{ sms: 'maya', t: "first a spreadsheet says I say yes to whoever makes me feel important, now this. Is this a city of lists???" }] },
      { choice: [
        { t: "\"Whoever made this has terrible taste. You're number one.\"", add: { 'maya.romance': 3, 'maya.friendship': 1 },
          then: [{ sms: 'maya', t: "...ok that was smooth. I'm screenshotting it for evidence. For legal reasons." }] },
        { t: "\"Want to find out who made it? I have theories.\"", add: { 'maya.friendship': 3 },
          then: [{ sms: 'maya', t: "YES. Detective mode. Tomorrow. Bring snacks. I suspect Valentina. I always suspect Valentina." }, { set: { ranking_hunt: true } }] },
        { t: "\"Ignore it. It's anonymous for a reason.\"", add: { 'maya.trust': 2 },
          then: [{ sms: 'maya', t: "You're right. You're always annoyingly right at midnight." }] }
      ] },
      { go: 'c3_hub' }
    ],

    ph_noah: [
      { sms: 'noah', t: "kitchen inspection monday. i'm being very calm. (i'm not)" },
      { if: "S.flags.kitchen_deal", then: [
        { sms: 'noah', t: "NEA officer at 9. If we fail, no licence, no cafés, no chilli empire. Rosie says 'don't worry'. Rosie also says the extractor is 'fine'. The extractor is NOT fine." }
      ], else: [
        { sms: 'noah', t: "I found a shared kitchen in Geylang. S$300 for a trial month. If the inspection fails I'm going back to engineering and I will be sad in a very stable way." }
      ] },
      { choice: [
        { t: "\"I'll be there at 7 a.m. We'll fix the extractor together.\"", add: { 'noah.trust': 4, energy: -4 }, set: { inspection_help: true },
          then: [{ sms: 'noah', t: "you're the best flatmate in the history of flatmates. i'm making you a jar with your name on it. ok a napkin with your name on it." }] },
        { t: "Send him a checklist you find online.", add: { 'noah.friendship': 2 }, set: { inspection_help: 'list' },
          then: [{ sms: 'noah', t: "a checklist. with tick boxes. you know how to calm an engineer." }] }
      ] },
      { go: 'c3_hub' }
    ],

    ph_mum: [
      { sms: 'mum', t: "(photo) We kept your room the same. Papa says don't touch anything. He dusts it on Sundays." },
      { th: "The faded posters. The desk with the scratch I made in Year 9. The bed I swore I'd never miss." },
      { choice: [
        { t: "Call them. Right now.", add: { confidence: 3, energy: 3 }, set: { called_home3: true },
          then: [{ n: "Forty minutes. Dad tells the same joke twice. Mum asks if you're 'seeing anyone' in a tone that suggests she's already started planning. You hang up feeling three inches taller." }] },
        { t: "Text back: \"Miss you. Busy week. Call Sunday.\"", add: { confidence: 1 } }
      ] },
      { go: 'c3_hub' }
    ],

    c3_hubend: [
      { run: "var F=S.flags; F.unanswered = ['alex','sophia','maya','noah','mum'].filter(function(k){return !F['r_'+k];});" },
      { n: "You fall asleep with the phone on your chest. Two threads stay unanswered. People notice these things." },
      { if: "!S.flags.r_noah && S.flags.kitchen_deal", then: [{ th: "(Noah's inspection. I should have answered Noah.)" }] },
      { go: 'c3_sunday' }
    ]
  }
});
