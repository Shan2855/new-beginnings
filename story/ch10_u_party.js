/* Chapter 10 (stakes upgrade) — Part B: Valentina's graduation riverboat party (superlatives, a public reveal, romance that
   follows what is already true), Friday's last-chance decision (u10_last_chance), packing the flat, and graduation day. */
(function () {
  var bump = function (ax, n) { return "var k=S.flags.u10_partner; if(k && S.rel[k]) S.rel[k]." + ax + "=Math.min(100,S.rel[k]." + ax + "+" + n + ");"; };

  STORY.scenes(10, {
    u10_party: [
      { fade: "Thursday|Singapore River · 8:00 p.m." },
      { place: 'u10_riverboat' },
      { n: "Valentina has hired a bumboat. An actual bumboat, with a bumboat uncle who was not told it would be a party and is coping heroically. Fairy lights, a speaker, forty graduates and a cooler the size of a sofa." },
      { c: 'valentina', t: "Tickets are sixty dollars, which covers food, drinks and the bumboat uncle's emotional damages. OR you can work for it." },
      { choice: [
        { t: "Pay the S$60 and enjoy it.", cost: { money: 60 }, set: { u10_ticket: 'paid' }, add: { energy: 3 }, tag: "S$60",
          then: [{ n: "You hand over the money and, for the first time in two years, don't calculate how many hawker meals that is. It's twelve. You calculated. Old habits." }] },
        { t: "Volunteer as DJ for the first hour. Free entry.", set: { u10_ticket: 'dj' }, add: { energy: -3, confidence: 2 },
          then: [{ n: "You play exactly one Celine Dion song, as tradition now demands. The bumboat uncle requests Teresa Teng. You comply. He is suddenly very happy." }] },
        { t: "Help Valentina carry the cooler down the steps. Also free entry.", set: { u10_ticket: 'carry' }, add: { energy: -4, 'noah.friendship': 1 },
          then: [{ c: 'valentina', t: "This is why we're friends. Also because you're the only one who didn't drop it. Kenji dropped it twice. The cooler has trust issues now." }] }
      ], q: "Boarding" },
      { if: "!S.flags.u10_cup_win", then: [{ n: "The first round is paid for by the last-class prize, exactly as threatened. Your rival hands you a drink with a small bow. Defeat tastes like lime soda." }] },
      { c: 'valentina', t: "Game time! Never Have I Ever: MBA edition. If you've done it, you drink. Lime soda counts. Kenji, you can drink water, we know you." },
      { choice: [
        { t: "\"Never have I ever pretended to understand a finance lecture.\"", add: { energy: 1, 'alex.friendship': 1 },
          then: [{ n: "Thirty-nine people drink. The fortieth is Kenji, who then quietly drinks anyway. The boat erupts." }] },
        { t: "\"Never have I ever cried in a library.\"", add: { 'maya.friendship': 1, 'sophia.friendship': 1 },
          then: [{ n: "Everyone drinks. Including you. Including, astonishingly, Menon, who has joined by video call and will not explain." }] },
        { t: "\"Never have I ever signed something because of a deadline.\"", add: { confidence: 1 },
          then: [{ n: "A pause. Then about half the boat drinks, slowly, and looks at each other. Valentina says, \"Okay, therapy later, party now.\"" }] }
      ], q: "Never have I ever" },
      { n: "Halfway down the river, under the Elgin Bridge, Valentina grabs the microphone." },
      { c: 'valentina', t: "THE CLASS SUPERLATIVES. Voted anonymously. Kenji counted. Kenji counted twice." },
      { run: "var F=S.flags; var s='Most likely to cold-call Menon back'; if(!F.u10_partner) s='Best plus-one to absolutely everything'; if(F.u5_cup_result==='winner') s='Most likely to turn a party into a case competition'; if(F.c9_review) s='Most likely to read the footnotes'; if(F.c10_offer==='startup') s='Most likely to pay us all in equity'; if(F.u9_overcommit) s='Most likely to accept two jobs at once'; F.u10_award=s;" },
      { if: "S.flags.u10_award==='Most likely to turn a party into a case competition'", then: [{ c: 'valentina', t: "For 'Most likely to turn a party into a case competition': the Case Cup champion! Nobody was surprised! Speech!" }] },
      { if: "S.flags.u10_award==='Most likely to read the footnotes'", then: [{ c: 'valentina', t: "For 'Most likely to read the footnotes'... and then make an entire company read them too: you know who you are! Speech!" }] },
      { if: "S.flags.u10_award==='Most likely to pay us all in equity'", then: [{ c: 'valentina', t: "For 'Most likely to pay us all in equity': our very own broke founder! Speech! Keep it short, you're not billing us!" }] },
      { if: "S.flags.u10_award==='Most likely to accept two jobs at once'", then: [{ c: 'valentina', t: "For 'Most likely to accept two jobs at once': someone who had a VERY interesting August! Speech!" }] },
      { if: "S.flags.u10_award==='Best plus-one to absolutely everything'", then: [{ c: 'valentina', t: "For 'Best plus-one to absolutely everything': the person who came to every birthday, every wedding and one funeral for a goldfish! Speech!" }] },
      { if: "S.flags.u10_award==='Most likely to cold-call Menon back'", then: [{ c: 'valentina', t: "For 'Most likely to cold-call Menon back': the bravest, most annoying person in seminar room 3-1! Speech!" }] },
      { choice: [
        { t: "Give a short, funny speech.", add: { confidence: 2 }, set: { u10_speech_boat: 'funny' },
          then: [{ me: "I'd like to thank my agent, Noah; my mother, who wanted a doctor; and Kenji, for counting twice. I was on the list the first time too.", e: 'smirk' }, { n: "The boat roars. The bumboat uncle honks the horn, which may be approval or a navigational emergency." }] },
        { t: "Say something true, quickly, before you can stop yourself.", add: { 'maya.friendship': 2, 'alex.friendship': 2, 'sophia.friendship': 2 }, set: { u10_speech_boat: 'true' },
          then: [{ me: "Two years ago I didn't know anyone on this boat. Now I can't imagine a single one of my best days without at least four of you in it. That's it. Somebody push me in the river.", e: 'smile' }, { n: "Nobody pushes you in the river. Three people hug you. One of them is Kenji, who immediately pretends it was an accident." }] },
        { t: "Roast Kenji instead. He counted twice; he can take it.", add: { 'noah.friendship': 1, energy: 1 }, set: { u10_speech_boat: 'roast' },
          then: [{ me: "Kenji counted twice. Kenji has never in his life done anything once. Kenji has a backup toothbrush for his backup toothbrush.", e: 'laugh' }, { c: 'kenji', t: "That is accurate and I am proud of it." }] }
      ], q: "Your superlative" },
      { c: 'valentina', t: "And finally, the award for 'Couple nobody saw coming'... it's me. And Noah. Since February. Thank you, goodnight, Noah come here." },
      { n: "The boat explodes. Maya screams. Alex demands to see receipts. Rosie, on a video call from her flat, says \"I knew\" with enormous dignity." },
      { go: 'u10_party_heart' }
    ],

    u10_party_heart: [
      { n: "Later, the boat idles near Clarke Quay. The music softens. People drift to the edges in twos and threes." },
      { if: "S.flags.u10_partner", then: [
        { if: "S.flags.u10_partner==='maya'", then: [{ c: 'maya', e: 'shy', t: "Come to the front with me. I want to look at the river with you before Valentina makes everyone do a conga line. She's threatening a conga line." }] },
        { if: "S.flags.u10_partner==='alex'", then: [{ c: 'alex', e: 'smile', t: "Front of the boat. You and me. No bit. Okay, one bit: I'm going to say 'I'm the king of the world' and you're going to let me." }] },
        { if: "S.flags.u10_partner==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I've planned nothing for the rest of tonight. Nothing. It's very uncomfortable. Come stand with me while I suffer." }] },
        { n: "At the front of the boat, the city slides past in gold. They lean into you. And then, because it's been sitting in both of you all week, Saturday comes up." },
        { if: "S.flags.u10_kind==='relocate' || (S.flags.u10_kind==='merger' && S.flags.c9_startup!=='hawkr' && S.flags.c9_startup!=='noah') || S.flags.u10_kind==='abroad'", then: [
          { if: "S.flags.u9_commitment==='partner_sg'", then: [{ th: "Last August I promised them Singapore. Together. Now there's a plane ticket in my drafts folder." }] },
          { if: "S.flags.u10_partner==='maya'", then: [{ c: 'maya', e: 'neutral', t: "If you go, I won't ask you not to. I'd just like to be asked what I think, before, not after." }] },
          { if: "S.flags.u10_partner==='alex'", then: [{ c: 'alex', e: 'neutral', t: "If you go, I'll visit so much your new neighbours think I live there. If you stay, I'll pretend I'm not relieved. Just... tell me which before Saturday." }] },
          { if: "S.flags.u10_partner==='sophia'", then: [{ c: 'sophia', e: 'neutral', t: "I've modelled both scenarios. Both work. One works better for me. I'm not going to tell you which, because it's your decision. It's killing me." }] }
        ], else: [
          { th: "Saturday's decision doesn't move my life to another country. It still moves it. They know that." }
        ] },
        { choice: [
          { t: "\"I want us. And I want us both to keep our own lives inside that.\"", set: { u10_us: 'together' }, run: bump('trust', 3) + bump('romance', 2),
            then: [{ n: "They don't answer with words. They take your hand, and the boat goes under a bridge, and in the dark for three seconds you kiss like people who've decided something. Somewhere behind you, the conga line begins." }] },
          { t: "\"I don't know yet. I want to decide it with you, not for you.\"", set: { u10_us: 'open' }, run: bump('trust', 3),
            then: [{ n: "\"Good,\" they say. \"That's the right answer. That's the only right answer.\" They stay leaning into you until the conga line comes for you both." }] },
          { t: "\"I think we're heading in different directions. I'd rather say it kindly now.\"", set: { u10_us: 'apart' },
            then: [{ n: "It lands softly and still lands. They're quiet for a long time. \"I think I knew. Thank you for not letting it drift.\" They squeeze your hand once and let go. You're still friends by the time the boat docks. It hurts anyway." }] }
        ], q: "At the front of the boat" },
        { if: "S.flags.u10_us==='apart'", then: [{ run: "S.flags.c10_partner=null; S.flags.u10_partner=null; S.flags.relationship='friends';" }] }
      ] },
      { if: "!S.flags.u10_partner && !S.flags.u10_us", then: [
        { run: "var F=S.flags, R=S.rel, c=null, best=0; ['maya','alex','sophia'].forEach(function(k){ if(k===F.u10_friend && F.u8_support==='self') return; var r=(R[k]&&R[k].romance)||0; if(r>=28 && r>best){ best=r; c=k; } }); F.u10_spark=c;" },
        { if: "S.flags.u10_spark", then: [
          { if: "S.flags.u10_spark==='maya'", then: [{ c: 'maya', e: 'shy', t: "Can I tell you something stupid before we all scatter? I've wondered about us. For about a year. I'm saying it now because Saturday is a deadline and I'm an events planner. I respect deadlines." }] },
          { if: "S.flags.u10_spark==='alex'", then: [{ c: 'alex', e: 'shy', t: "Okay. No bit. Before graduation turns everyone into a LinkedIn post: I've liked you for a long time. Like that. You can say nothing. You can push me in the river. Both valid." }] },
          { if: "S.flags.u10_spark==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I wrote a list of reasons not to say this. It was very long. I'm saying it anyway. I like you. Not as a rival. That's the whole sentence." }] },
          { choice: [
            { t: "\"Me too. Let's find out, slowly, wherever we both land.\"", set: { u10_spark_yes: true },
              run: "var F=S.flags, k=F.u10_spark; F.relationship='slow'; F.date_with=k; F.u10_partner=k; F.c10_partner=k; F.u10_us='open'; if(S.rel[k]){ S.rel[k].romance=Math.min(100,S.rel[k].romance+4); S.rel[k].trust=Math.min(100,S.rel[k].trust+3); }",
              then: [{ n: "They laugh with relief. Then neither of you is laughing. The kiss is short, surprised and very sure. Valentina, from across the boat, fires a party popper directly at you both." }, { memory: { id: 'u10_river_yes', t: "Under Elgin Bridge", d: "Graduation week, a bumboat, and a feeling finally said out loud." } }] },
            { t: "\"I'm so glad you said it. I don't feel the same, and I love you as my friend.\"", set: { u10_spark_yes: false },
              run: "var k=S.flags.u10_spark; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+3);",
              then: [{ n: "They nod. \"Okay. Good. I needed to know before Saturday, not wonder for ten years.\" Then they drag you into the conga line, which is the most loving thing anyone does all night." }] }
          ], q: "Before everyone scatters" }
        ], else: [
          { n: "You end up at the back of the boat with Noah, Valentina, Kenji and Celeste, legs dangling over the water, arguing about which hawker centre is best. Nobody is pairing off. Nobody minds." },
          { choice: [
            { t: "Toast to the best single years of your life.", add: { confidence: 2 }, set: { u10_single_toast: true },
              then: [{ th: "My own time, my own plans, my people on a boat. That isn't something missing. That's a whole life." }] },
            { t: "Lead the conga line. Someone has to.", add: { energy: 2, 'noah.friendship': 1 },
              then: [{ n: "You lead forty graduates in a conga line around a bumboat. The bumboat uncle joins at the back. It's the best five minutes of the year." }] }
          ], q: "The back of the boat" }
        ] }
      ] },
      { n: "Last song. Valentina plays it twice because nobody's ready to get off the boat." },
      { memory: { id: 'u10_bumboat', t: "The graduation bumboat", d: "Forty graduates, one conga line, and a bumboat uncle who joined at the back." } },
      { go: 'u10_lc' }
    ],

    /* ---------- Friday: the last chance ---------- */
    u10_lc: [
      { fade: "Friday|Decision day" },
      { place: 'empty_flat' },
      { n: "Friday. The flat is half boxes. Your gown hangs on the back of the door like a very formal ghost. The last-chance message sits in your phone, waiting." },
      { choice: [
        { t: "Call Mum before you decide.", set: { u10_lc_call: 'mum' },
          then: [{ c: 'mum', t: "Beta, I'm your mother, so I want you close. I'm also your mother, so I want you to be brave. Both. Do what you'll still be glad about when you're my age. Also eat breakfast." }] },
        { t: "Call your partner, and decide nothing until you've both talked.", if: "S.flags.u10_partner", set: { u10_lc_call: 'partner' },
          run: "var k=S.flags.u10_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+2);",
          then: [{ n: "Forty minutes on the phone. They ask good questions and give no answers, deliberately. At the end: \"Whatever you pick, I'm in the next conversation. That's my only condition.\"" }] },
        { t: "Ask Noah, who is sitting on a box eating your last biscuits.", set: { u10_lc_call: 'noah' }, add: { 'noah.friendship': 1 },
          then: [{ c: 'noah', t: "Which one makes you feel scared and excited, versus just scared? Pick the first one. Also these biscuits are stale. I'm eating them anyway. That's loyalty." }] },
        { t: "Don't ask anyone. You already know.", set: { u10_lc_call: 'self' }, add: { confidence: 2 },
          then: [{ th: "Two years of asking everyone. This one is mine." }] }
      ], q: "Before you decide" },
      { if: "S.flags.u10_friend_help", then: [{ n: "On the table: what your friend made you. A board, or a marked-up term sheet, or a model with scenarios. It doesn't decide for you. It makes the decision honest." }] },
      { if: "S.flags.u10_menon_card", then: [{ th: "Menon's index card. Two regrets. I know which one I hoped to see." }] },
      { if: "S.flags.u10_kind==='relocate'", then: [
        { if: "S.flags.u9_commitment==='partner_sg' && S.flags.u10_partner", then: [{ th: "I promised them Singapore. This would break that, or ask them to bend their whole life to fit it." }] },
        { if: "S.flags.u9_commitment==='home'", then: [{ th: "I promised Mum I'd seriously consider home. Jakarta is closer to home than Singapore. Barely. It counts. Does it count?" }] },
        { choice: [
          { t: "Take it. A bigger job, a new city, a fresh start inside the fresh start.", set: { u10_relocated: true, u10_last_chance: 'relocate:taken' }, add: { career: 3, confidence: 1 },
            then: [{ n: "You send the yes at 11:14 a.m. It feels like jumping off the high board. The water is a long way down and you're grinning anyway." }] },
          { t: "Ask for six months in Singapore first, then the move.", tag: "Negotiate",
            then: [{ check: { stat: ['career', 'confidence'], dc: 50, label: 'Negotiation',
              pass: [{ n: "'We can do January. Six months here, then Jakarta.' A bridge, not a cliff." }, { set: { u10_relocated: true, u10_reloc_later: true, u10_last_chance: 'relocate:deferred' } }],
              fail: [{ n: "'We need someone in July or not at all.' You thank them and decline. Singapore it is, and the original offer stands." }, { set: { u10_last_chance: 'relocate:declined' } }] } }] },
          { t: "Decline. Stay in Singapore with the original offer.", set: { u10_last_chance: 'relocate:declined' }, add: { energy: 2 },
            then: [{ n: "You decline warmly. They say the original role is waiting, unchanged. Some opportunities are about saying yes. This one was about knowing what you'd already said yes to." }] }
        ], q: "The move" }
      ] },
      { if: "S.flags.u10_kind==='merger'", then: [
        { if: "S.flags.u9_commitment==='cofounder'", then: [{ th: "I promised my co-founders I'd go full-time the day I graduate. Tomorrow. This would turn that promise into a job title in someone else's company." }] },
        { choice: [
          { t: "Take the deal. Jobs, salaries, a payout and sleep.", set: { u10_merged: true, u10_last_chance: 'merger:taken' }, add: { energy: 4 },
            then: [
              { if: "S.flags.c9_startup==='hawkr'", then: [{ c: 'alex', e: 'neutral', t: "Real salaries. I'm going to buy a chair. An actual chair. ...I'm also going to miss the beanbags so much it's embarrassing." }] },
              { if: "S.flags.c9_startup==='noah'", then: [{ c: 'rosie', t: "My recipe in every GreenLeaf. My name very small on label. Hm. Okay. Small name, big kitchen. Fine. Fine!" }] },
              { if: "S.flags.c9_startup!=='hawkr' && S.flags.c9_startup!=='noah'", then: [{ c: 'adaeze', t: "Jakarta it is. You'll hate the traffic and love the market. Pack light. Bring Rosie's chilli." }, { set: { u10_merged: false, u10_relocated: true, u10_last_chance: 'seed:taken' } }] }
            ] },
          { t: "Turn it down. Stay independent, stay broke, stay yours.", set: { u10_last_chance: 'merger:declined' }, add: { confidence: 3 },
            then: [
              { if: "S.flags.c9_startup==='hawkr'", then: [{ sms: 'celeste', t: "Declined? Respect. You're going to make this so hard for me. Lifetime series: now with market share." }] },
              { if: "S.flags.c9_startup==='noah'", then: [{ c: 'rosie', t: "Good. My name stays big. Small kitchen, big name. Better." }] },
              { if: "S.flags.c9_startup!=='hawkr' && S.flags.c9_startup!=='noah'", then: [{ c: 'adaeze', t: "Staying in Singapore? Then grow slower and prove me wrong. I'd enjoy being wrong. It happens annually." }] }
            ] }
        ], q: "Security or the thing you built" }
      ] },
      { if: "S.flags.u10_kind==='abroad'", then: [
        { choice: [
          { t: "Accept London. New city, full funding, a cold you've never experienced.", set: { u10_abroad: true, u10_last_chance: 'abroad:taken' }, add: { grades: 2 },
            then: [{ sms: 'menon', t: "Menon: Good. London will be cruel about your methods. That is what you need. Write to me. I will reply within a day and pretend it took a week." }] },
          { t: "Stay with Menon in Singapore.", set: { u10_last_chance: 'abroad:declined' }, add: { energy: 2 },
            then: [{ sms: 'menon', t: "Menon: You declined London to stay with me. I am not flattered. I am slightly flattered. Monday, 9 a.m. Bring the good coffee." }] }
        ], q: "London or Singapore" }
      ] },
      { if: "S.flags.u10_kind==='final'", then: [
        { n: "The final round is at 10 a.m. The flat still has to be emptied by tonight. Your energy is a rumour." },
        { choice: [
          { t: "Go. Iron the only shirt you haven't packed and give it everything.", set: { u10_final_went: true },
            then: [
              { place: 'office' },
              { run: "var F=S.flags; var b=(F.c9_search_plan==='focused' ? 6 : (F.c9_search_plan==='alumni' ? 5 : 3)) + (F.c10_year==='next' ? 4 : 0) + (F.c9_thanks ? 2 : 0) + (F.u9_case==='strong' ? 3 : (F.u9_case==='ok' ? 1 : 0)) + (F.u10_cup_win ? 2 : 0) + (F.u10_final_who==='northlight' ? 2 : 0); F.u10_found = (S.stats.career + b) >= 50; F.c10_found=F.u10_found;" },
              { if: "S.flags.u10_found", then: [
                { n: "Forty-five minutes. A case about clinic queues. You open with the answer, name the assumption, and when they push back, you put the two versions side by side on the whiteboard. Somebody senior writes something down and underlines it." },
                { n: "At 4:40 p.m., among the half-packed boxes, your phone rings. The voice says 'We'd love to have you.' You sit down on a box labelled KITCHEN (FRAGILE) and it collapses gently under you." },
                { set: { u10_last_chance: 'final:taken', u10_found_sal: 110000 } },
                { memory: { id: 'u10_the_yes', t: "Forty coffees, one yes", d: "A final round the day before graduation, and a box labelled KITCHEN (FRAGILE)." } }
              ], else: [
                { n: "It goes well. Not well enough. At 5 p.m. they call, which almost nobody does: 'Close. Genuinely close. Keep going.'" },
                { set: { u10_last_chance: 'final:lost' } },
                { th: "Still searching at graduation. Okay. Lots of people are. I know what I want. That's not nothing." }
              ] }
            ] },
          { t: "Skip it. You've decided you want a month to breathe before choosing anything.", set: { u10_last_chance: 'final:declined' }, add: { energy: 6 },
            then: [{ th: "Saying no to a final round with no other offer. Either the bravest or the dumbest thing I've done. Probably both. Mum must never know." }] }
        ], q: "The final round" }
      ] },
      { if: "!S.flags.u10_last_chance", then: [{ run: "S.flags.u10_last_chance=(S.flags.u10_kind||'none')+':declined';" }] },
      { go: 'u10_flat' }
    ],

    u10_flat: [
      { place: 'empty_flat' },
      { n: "Friday night. The flat that held two years of your life fits in nine boxes and one suitcase. Some of it has to go." },
      { choice: [
        { t: "Sell the furniture on the community marketplace.", set: { u10_flat: 'sold' }, add: { energy: -2 },
          run: "var F=S.flags; if(!F.u10_sold_paid){ F.u10_sold_paid=true; if(window.NB && window.NB.effects) window.NB.effects({money:180}); else S.stats.money+=180; }", tag: "+S$180",
          then: [{ n: "A couple buys the desk, the lamp and the chair where you wrote every case write-up. They're starting an MBA in August. You almost warn them. You don't. Some things should be discovered." }] },
        { t: "Give everything to Rosie, who will 'find someone who needs it'.", set: { u10_flat: 'rosie' }, add: { 'noah.friendship': 1, confidence: 1 },
          then: [{ c: 'rosie', t: "Rice cooker, okay. Lamp, okay. This chair, terrible, but okay. Everything has a next owner. Same like people." }] },
        { t: "Keep the rice cooker. Everything else can go.", set: { u10_flat: 'cooker' }, add: { energy: 1 },
          then: [{ th: "Every hawker dinner, every exam-week congee, every midnight egg. The rice cooker comes with me. It's not negotiable." }] }
      ], q: "Nine boxes" },
      { go: 'u10_grad' }
    ],

    /* ---------- Saturday: graduation ---------- */
    u10_grad: [
      { fade: "Saturday|Graduation hall · 10:00 a.m." },
      { place: 'grad_hall' },
      { n: "Three weeks ago, Mum asked the question on video, too close to the camera: 'Should we come?'" },
      { choice: [
        { t: "Fly Mum and Papa in for the ceremony.", cost: { money: 1200 }, set: { c10_parents: 'here' }, add: { confidence: 2 }, tag: "S$1,200",
          then: [{ n: "And so they're here: Mum in her best sari, Papa with his new knee and a camera he doesn't know how to use, both sitting in row J like they've won something." },
            { if: "S.flags.c9_flight_home", then: [{ th: "In November I flew home for his surgery. Today he flew here for mine. He walked up the stairs without the rail, and looked at me while he did it." }] }] },
        { t: "They watch the livestream, with half the family.", set: { c10_parents: 'stream' },
          then: [{ n: "Somewhere across the sea, a laptop is propped on a dining table, surrounded by aunties. Your phone has already received forty-one heart emojis." }] },
        { t: "Ask Rosie to sit in for family, and video-call Mum afterwards.", set: { c10_parents: 'rosie' },
          then: [{ n: "Rosie is in row J in a dress nobody has ever seen, holding a sign: MY NEIGHBOUR. It is perfect." }] }
      ], q: "Family" },
      { if: "S.flags.c9_family==='tension' && !S.flags.c9_fam_repair", then: [
        { sms: 'mum', t: "Beta. I know last August I pushed too hard. I'm sorry. Whatever you decided this week, I'm proud. That's all. That's the message." },
        { choice: [
          { t: "Reply: 'I'm sorry too. I love you. Thank you for everything.'", set: { c9_family: 'blessing', u10_fam_repair: true }, add: { confidence: 1 } },
          { t: "Reply with a photo of you in the gown.", set: { u10_fam_repair: true },
            then: [{ sms: 'mum', t: "OH. Okay. I'm crying in the vegetable shop. The vegetable man is also crying." }] }
        ], q: "Mum" }
      ] },
      { c: 'director', t: "Before we confer degrees, a few words from a member of the graduating class, chosen by their peers." },
      { if: "S.flags.u10_cup_win || S.flags.u10_speech_boat==='true' || S.stats.grades>=75", then: [
        { n: "You. Apparently after the last cold call, or the speech on the boat, or, as Valentina claims, because she rigged it. You walk to the lectern with a folded page and a dry mouth." },
        { choice: [
          { t: "Talk about the first night: strangers in a queue who became family.", add: { confidence: 2, 'noah.friendship': 1 }, set: { c10_speech: 'family' },
            then: [{ me: "Two years ago, most of us didn't know a single person in this city. Look around. That's the degree that matters most.", e: 'smile' }] },
          { t: "Talk about evidence and courage: asking the uncomfortable question, carefully.", add: { grades: 1, confidence: 1 }, set: { c10_speech: 'courage' },
            then: [{ me: "Courage without accuracy is just noise. Accuracy without courage is just a footnote. Be both.", e: 'neutral' }, { n: "In the faculty row, Menon writes something down. Later you learn it was your line." }] },
          { t: "Talk about losing: the slot, the case, the thing you didn't get.", add: { confidence: 2 }, set: { c10_speech: 'losing' },
            then: [{ me: "Some of us didn't get the thing we wanted most this year. I didn't, at least once. It turns out a no is a direction, not a destination.", e: 'neutral' }, { n: "Somewhere in row F, Celeste puts her hand over her heart, then turns it into a fencing salute." }] },
          { t: "Keep it short and make them laugh.", add: { confidence: 1, energy: 1 }, set: { c10_speech: 'funny' },
            then: [{ me: "I was told to keep this under three minutes. Kenji has prepared a slide deck on how I'm doing. I'm doing badly.", e: 'smirk' }, { n: "The hall laughs. Kenji raises his laser pointer in salute." }] }
        ], q: "The class speech" }
      ], else: [
        { n: "Kenji gives the class speech. It has a structure, three takeaways and a callback to orientation week. Halfway through his voice breaks, and the whole hall waits for him." },
        { choice: [
          { t: "Start the applause to give him a moment.", add: { confidence: 1 },
            then: [{ n: "One clap, then a hundred. Kenji laughs, wipes his eyes and finishes without notes. It's better than the one he wrote." }] },
          { t: "Catch his eye and give him a thumbs-up.", add: { energy: 1 },
            then: [{ n: "He sees it. He nods. He keeps going." }] }
        ], q: "Kenji's speech" }
      ] },
      { n: "Names, one after another. Rows of rented gowns standing and sitting like a slow wave. Then your row. Then you. Your name, pronounced correctly, which feels like a small miracle." },
      { if: "S.flags.u10_partner", then: [{ n: "From a few rows away, a very specific cheer you'd know anywhere. They graduate twenty names later and you return the favour, louder." }] },
      { n: "Somewhere, Noah shouts something not appropriate for a graduation ceremony, and Valentina has brought a tambourine." },
      { n: "Afterwards, in the scrum outside the hall, two worlds collide." },
      { if: "S.flags.c10_parents==='here'", then: [{ n: "Mum has found Rosie. Rosie has found Mum. They are holding each other's forearms and discussing you as if you are not there, in a mixture of English, Hindi, Hokkien and pure feeling." }] },
      { if: "S.flags.c10_parents!=='here'", then: [{ n: "Rosie has Mum on video, phone held at arm's length, and the two of them are discussing you as if you are not there, in a mixture of English, Hindi, Hokkien and pure feeling." }] },
      { choice: [
        { t: "Let them talk. Go and find Menon for a handshake.", add: { grades: 1 }, set: { u10_grad_moment: 'menon' },
          then: [{ c: 'menon', t: "Congratulations. Your cold-call answer in week one was wrong, by the way. I have been waiting two years to tell you. It was also brave. Go away before I say anything else." }] },
        { t: "Interrupt, and introduce them properly: 'Mum, this is the reason I survived.'", add: { confidence: 1, 'noah.friendship': 1 }, set: { u10_grad_moment: 'rosie' },
          then: [{ c: 'rosie', t: "I feed. Only. Your child did everything. ...I feed a lot, though." }, { c: 'mum', t: "Then thank you for feeding. Nobody else could make this one eat." }] },
        { t: "Find Noah and Valentina and get the first ridiculous photo of the day.", add: { energy: 2 }, set: { u10_grad_moment: 'photo' },
          then: [{ n: "Noah holds you upside down. Valentina plays the tambourine. Kenji, in the background, is caught mid-sneeze. It's the photo you'll frame." }] }
      ], q: "Outside the hall" },
      { go: 'u10_choose' }
    ],

    u10_choose: [
      { place: 'lawn' },
      { n: "Outside, the campus green is chaos: gowns, parents, flowers, someone's grandmother directing photographs like a film director. You find a quiet bench for five minutes, and let yourself think about what comes next." },
      { run: "var F=S.flags; F.c10_has_job = !!((F.u10_has_job && !(F.c10_offer==='other' && false)) || F.u10_found || F.u10_merged); F.u10_founder = (F.c10_offer==='startup' && !F.u10_merged); F.c10_can_scholar = !!(F.c10_offer==='study' || F.u10_abroad || S.stats.grades>=70); F.c10_partner=F.u10_partner||null;" },
      { if: "S.stats.money >= 20000", then: [{ th: "My savings are a real cushion now. Two years ago I was checking prices on kopi." }] },
      { if: "S.stats.money >= 6000 && S.stats.money < 20000", then: [{ th: "My savings aren't huge, but they're mine, and enough to decide without fear." }] },
      { if: "S.stats.money < 6000", then: [{ th: "Money is tight. It always has been. But I've never once gone under, and I know where every dollar went." }] },
      { choice: [
        { t: "Singapore. This city became home.", if: "!S.flags.u10_relocated && !S.flags.u10_abroad", set: { c10_where: 'sg' } },
        { t: "The new city the job is taking you to.", if: "S.flags.u10_relocated", set: { c10_where: 'abroad' } },
        { t: "London, and the cold.", if: "S.flags.u10_abroad", set: { c10_where: 'abroad' } },
        { t: "Home, near Mum and Papa, for a while.", set: { c10_where: 'home' } },
        { t: "Wherever your partner is going.", if: "S.flags.u10_partner && S.flags.c9_together==='distance'", set: { c10_where: 'partner' } },
        { t: "Somewhere new. Keep it open.", set: { c10_where: 'open' } }
      ], q: "Where next" },
      { choice: [
        { t: "Build a six-month emergency fund before anything else.", add: { confidence: 1 }, set: { c10_money: 'cushion' } },
        { t: "Send S$2,000 home for Papa and Mum.", cost: { money: 2000 }, set: { c10_money: 'home' }, tag: "S$2,000" },
        { t: "Put S$3,000 of savings into the company.", if: "S.flags.u10_founder", cost: { money: 3000 }, set: { c10_money: 'invest' }, tag: "S$3,000" },
        { t: "Spend S$1,500 on a month of travel before the next thing starts.", cost: { money: 1500 }, add: { energy: 6 }, set: { c10_money: 'travel' }, tag: "S$1,500" },
        { t: "Keep it simple: pay what you owe and keep going.", set: { c10_money: 'simple' } }
      ], q: "Your savings" },
      { choice: [
        { t: "The work. Build a career you're proud of.", if: "S.flags.c10_has_job", set: { c10_focus: 'career' }, tag: "Career" },
        { t: "The company. Make it work, whatever it takes.", if: "S.flags.u10_founder", set: { c10_focus: 'startup' }, tag: "Start-up" },
        { t: "Us. Build a life with the person you love.", if: "S.flags.u10_partner", set: { c10_focus: 'love' }, tag: "Love" },
        { t: "Family. Be there for the people who raised you.", set: { c10_focus: 'home' }, tag: "Home" },
        { t: "The questions. Research, and maybe a PhD.", if: "S.flags.c10_can_scholar", set: { c10_focus: 'scholar' }, tag: "Scholar" },
        { t: "Honestly? Finding out. Staying open to whatever comes.", set: { c10_focus: 'hopeful' }, tag: "Open" }
      ], q: "What matters most next" },
      { choice: [
        { t: "A photo with the whole cohort, everyone squeezed into one frame.", add: { 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1 }, set: { c10_photo: 'cohort' } },
        { t: "A photo with Noah, Valentina and Rosie, the people from the first night.", add: { 'noah.friendship': 2 }, set: { c10_photo: 'home' } },
        { t: "A photo with your partner.", if: "S.flags.u10_partner", run: bump('romance', 2), set: { c10_photo: 'partner' } },
        { t: "A photo with your parents, or your phone held up so they're in it anyway.", set: { c10_photo: 'family' } }
      ], q: "The photo" },
      { memory: { id: 'u10_gown', t: "Your name, pronounced correctly", d: "Graduation day. Noah shouted something inappropriate. Valentina brought a tambourine." } },
      { go: 'u10_calc' }
    ]
  });
})();
