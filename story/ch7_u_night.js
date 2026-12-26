/* Chapter 7 (stakes upgrade) — Part D: the Interns' Revenge Karaoke Tribunal (a scored team game with a wheel, a truth
   jar and a duet), then the walk home: a meaningful decision for partners, an optional, mutual almost-date for single
   players. Sets u7_ktv (points), u7_ktv_result (won/lost), u7_duet, u7_partner_step, c7_spark, u7_kiss, and only by
   mutual choice relationship slow → dating. Goes to u7_end. */
STORY.scenes(7, {
  u7_ktv: [
    { fade: 'Week three|Friday · Bugis · 9:05 p.m.' },
    { place: 'karaoke' },
    { n: "KTV Room 7: a sofa shaped like a horseshoe, a screen the size of a regret, two microphones, one tambourine with a crack in it, and a laminated song book that has seen things." },
    { c: 'valentina', t: "Welcome to the Interns' Revenge Karaoke Tribunal! Two teams. Points for performance, courage and crimes against music. The losing team buys supper. The wheel is final. The wheel is law." },
    { n: "She produces the wheel. It's a paper plate with a split pin through the middle. Segments include DUET, IMPRESSION, CALL YOUR MUM and one that just says WHY." },
    { if: "S.flags.u7_spend==='treat' && S.flags.u7_spend_amt>=180", then: [
      { n: "On the table, a paper plate with HERO written on it in eyeliner. Your plaque. Everyone applauds when you sit down. Kenji bows, slightly too low." },
      { add: { confidence: 1 } }
    ], else: [
      { c: 'valentina', t: "Room plus food tower, S$18 each. Or, under the Tribunal's hardship clause, you can pay in performance: open the night with a solo. Dealer's choice." },
      { choice: [
        { t: "Pay your share.", cost: { money: 18 }, set: { u7_ktv_pay: 'paid' } },
        { t: "Invoke the hardship clause. Open the night.", set: { u7_ktv_pay: 'perform' },
          then: [
            { check: { stat: 'confidence', dc: 42, label: 'Confidence',
              pass: [{ n: "You pick an old Jay Chou song you only half know and commit completely. By the chorus Jun Hao is doing backing vocals and Noah is crying with pride. Debt repaid with interest." }, { inc: 'u7_ktv' }],
              fail: [{ n: "You pick a song with a forty-second instrumental intro and stand there for all forty seconds holding the mic like a candle. Then you sing. It's fine. The intro will haunt you." }] } }
          ] }
      ], q: 'Paying for the room' }
    ] },
    { c: 'kenji', t: "Team captains: Valentina and myself. I have a draft strategy. It uses a matrix. Choose wisely." },
    { choice: [
      { t: "Team Valentina: Chaos. Maya, Noah, a tambourine.", add: { 'maya.friendship': 1, 'noah.friendship': 1 }, set: { u7_team: 'chaos' },
        then: [{ c: 'valentina', t: "Excellent. Our strategy is “more”. More volume, more confidence, more tambourine." }] },
      { t: "Team Kenji: Frameworks. Sophia, Jun Hao, an actual plan.", add: { 'sophia.friendship': 1, grades: 1 }, set: { u7_team: 'frameworks' },
        then: [{ c: 'kenji', t: "Welcome. Phase one is warm-up. Phase two is harmony. Phase three is domination. Please don't laugh at phase three." }] },
      { t: "Free agent: “I'll sing for whichever team is losing.”", add: { 'alex.friendship': 1, confidence: 1 }, set: { u7_team: 'free' },
        then: [{ c: 'alex', e: 'smirk', t: "A mercenary. I respect it. I also sense betrayal in your future." }] }
    ], q: 'Pick a side' },
    { n: "Round one: each player picks a song for the team. The screen waits. The tambourine waits. Destiny, in a laminated book, waits." },
    { choice: [
      { t: "A power ballad. The big one. The key change is a cliff and you are going over it.", set: { u7_song: 'ballad' },
        then: [
          { check: { stat: ['confidence', 'energy'], dc: 50, label: 'Confidence + Energy',
            pass: [{ n: "You hit the key change. You HIT it. Kenji stands up involuntarily. Sophia, who never shows emotion in public, mouths “what”. Two points to your team and a permanent place in the group chat's history." }, { inc: ['u7_ktv', 'u7_ktv'] }],
            fail: [{ n: "You approach the key change like a car approaching a bridge that's out. You go over it. You do not land. The room cheers anyway, because courage is points too. One point." }, { inc: 'u7_ktv' }] } }
        ] },
      { t: "A group anthem everyone knows. Drag the whole room in.", add: { 'maya.friendship': 1, 'alex.friendship': 1, 'noah.friendship': 1 }, set: { u7_song: 'anthem' },
        then: [{ n: "Ten people screaming the same chorus off-key is, scientifically, the happiest sound in Singapore. One point, and a hug from someone you didn't know you'd hug." }, { inc: 'u7_ktv' }] },
      { t: "Freestyle your company's compliance training to the instrumental of a boy-band song.", set: { u7_song: 'compliance' },
        then: [
          { check: { stat: ['confidence', 'grades'], dc: 46, label: 'Confidence + Academics',
            pass: [{ n: "“Don't click the link, girl, don't click the link / Report it to IT before you think.” Valentina falls off the sofa. Jun Hao requests a copy of the lyrics for his own workplace. Two points." }, { inc: ['u7_ktv', 'u7_ktv'] }],
            fail: [{ n: "You run out of compliance before you run out of song. The last forty seconds is just you saying “phishing” rhythmically. Noah gives you a point out of solidarity. Kenji objects. The wheel overrules him." }, { inc: 'u7_ktv' }] } }
        ] }
    ], q: 'Round one: the song' },
    { n: "Round two: the wheel. Valentina spins it with the solemnity of a judge. It wobbles, clicks, and stops on... IMPRESSION OF YOUR MANAGER. Thirty seconds. In character." },
    { choice: [
      { t: "Do it. Full commitment. The voice, the walk, the catchphrase.", set: { u7_dare: 'impression' },
        then: [
          { n: "You do the voice. You do the walk. You do the catchphrase. People who have never met your manager are crying. People who have met their own managers are crying harder." },
          { inc: ['u7_ktv', 'u7_ktv'] },
          { if: "S.flags.u7_vault==='leak'", then: [{ c: 'kenji', t: "(filming) For my cousin. He'll love it. He sits next to your manager's assistant." }, { th: "...Kenji." }, { set: { u7_impression_leak: true } }] }
        ] },
      { t: "Swap it for CALL YOUR MUM on speaker and get her to sing.", add: { confidence: 1 }, set: { u7_dare: 'mum' },
        then: [
          { c: 'mum', t: "Why is it so loud? Who are all these people? ...A song? Now? Okay. Okay, one verse. Your father is recording me. Stop recording me." },
          { n: "Your mother sings one verse of a song from 1983 down the phone to a room full of strangers, and it's in tune, and it's beautiful, and the whole room goes quiet and then explodes. Two points. Your mother has won the night." },
          { inc: ['u7_ktv', 'u7_ktv'] }
        ] },
      { t: "Refuse on professional grounds. Take the forfeit: a shot of the KTV's mysterious blue drink.", add: { energy: -2 }, set: { u7_dare: 'forfeit' },
        then: [{ n: "The blue drink tastes like a swimming pool that's been to a party. You keep your professional dignity. You lose your sense of taste until Tuesday. No points, but Kenji salutes you." }] }
    ], q: 'Round two: the wheel' },
    { n: "Intermission. The food tower arrives: chicken wings, fries, and something deep-fried that nobody can identify and everybody eats. Kenji leans across with the expression of a man about to start a war." },
    { c: 'kenji', t: "Your team is ahead. Statistically, this is when overconfident teams collapse. I've read about it. I'm merely sharing research." },
    { choice: [
      { t: "Trash-talk back: “Kenji, your framework has four quadrants and all of them are losing.”", add: { confidence: 1 }, set: { u7_trash: 'back' },
        then: [{ n: "The room goes “ooooh”. Kenji clutches his chest. “The quadrants are FINE.” Valentina awards a bonus point for verbal violence." }, { inc: 'u7_ktv' }] },
      { t: "Offer him the last chicken wing as a peace treaty.", add: { energy: 1 }, set: { u7_trash: 'wing' },
        then: [{ c: 'kenji', t: "(accepting it with enormous dignity) A gesture of respect. I will remember this when I destroy you." }] },
      { t: "Slip out to the corridor for two minutes of quiet with whoever follows you.", set: { u7_trash: 'corridor' },
        then: [
          { if: "S.flags.c7_partner", then: [{ n: "Your partner follows thirty seconds later, “to get ice”. There is no ice. There's a corridor that smells of air freshener and a minute and a half of not being in a group." }, { run: "var k=S.flags.c7_partner;if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+2);}" }] },
          { if: "!S.flags.c7_partner", then: [{ n: "Noah follows you out, of course, and hands you a fry. “Overstimulated?” “Overstimulated.” “Same.” You stand in comfortable silence until Valentina bangs on the door." }, { add: { 'noah.friendship': 1, energy: 2 } }] }
        ] }
    ], q: 'Intermission' },
    { n: "Round three: the Truth Jar. You draw a folded napkin. It says, in Maya's handwriting: “The most embarrassing thing you've done at work this month.”" },
    { choice: [
      { t: "Tell the true one: the crisis, from the inside, including the worst moment.", add: { confidence: 1 }, set: { u7_truth: 'crisis' },
        then: [
          { if: "S.flags.u7_crisis==='solved'", then: [{ n: "You tell it like a heist film. The room boos the villain, who is a spreadsheet. When you get to the fix, Jun Hao actually applauds. Point." }] },
          { if: "S.flags.u7_crisis!=='solved'", then: [{ n: "You tell it straight, including the part where it went wrong. The room goes quiet in a kind way. Three people tell their own worst-week story afterwards. Somehow that's a point too." }] },
          { inc: 'u7_ktv' }
        ] },
      { t: "The reply-all. You replied all. To four hundred people. With a picture of your lunch.", set: { u7_truth: 'replyall' },
        then: [{ n: "It's not true, but it's so believable that everyone tells their own reply-all story and nobody checks yours. Point. You are a monster." }, { inc: 'u7_ktv' }] },
      { t: "Turn it around: “Pass. But I'll tell you Kenji's.”", add: { 'alex.friendship': 1 }, set: { u7_truth: 'kenji' },
        then: [{ c: 'kenji', t: "You don't KNOW mine. ...Wait. How do you know about the laser pointer? WHO TOLD YOU ABOUT THE LASER POINTER." }, { n: "Nobody did. You guessed. The room is in pieces. Kenji demands a recount. The wheel denies it." }] }
    ], q: 'Round three: the Truth Jar' },
    { n: "Final round. Valentina spins one last time. It lands, inevitably, on DUET. “Choose your partner,” she says, in the voice of a priest." },
    { choice: [
      { t: "Your partner. Obviously.", if: "S.flags.c7_partner", set: { u7_duet: 'partner' },
        run: "var k=S.flags.c7_partner;if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+3);}",
        then: [
          { if: "S.flags.c7_partner==='maya'", then: [{ n: "Maya picks a Bollywood duet and does the choreography from Thursday. You do the arms. Halfway through, she stops singing and just watches you sing, smiling like you've done something she's going to tell someone about." }] },
          { if: "S.flags.c7_partner==='alex'", then: [{ n: "Alex picks the cheesiest love song in the book and sings it at you with absolute sincerity, one knee on the sofa. Everyone groans. You both mean it a little more than the room realises." }] },
          { if: "S.flags.c7_partner==='sophia'", then: [{ n: "Sophia refuses, then picks a slow Cantopop song nobody else knows, and sings the harmony perfectly, and doesn't look at the screen once. She looks at you. Kenji forgets to heckle." }] },
          { inc: ['u7_ktv', 'u7_ktv'] }
        ] },
      { t: "Maya. She'll make it a production.", if: "!S.flags.c7_partner", set: { u7_duet: 'maya' },
        run: "if(S.rel.maya){S.rel.maya.friendship=Math.min(100,S.rel.maya.friendship+2);S.rel.maya.romance=Math.min(100,S.rel.maya.romance+(S.rel.maya.romance>=10?2:0));}",
        then: [
          { if: "S.rel.maya.romance >= 15", then: [{ n: "She picks a duet that's slightly too romantic for a room full of classmates and doesn't apologise. On the last chorus she bumps your shoulder and leaves her shoulder there. The room makes a noise. You both ignore the noise." }], else: [{ n: "She turns it into a full musical: entrances, exits, one dramatic fake faint. It's pure friendship, the loud kind, and you wouldn't trade it." }] },
          { inc: ['u7_ktv', 'u7_ktv'] }
        ] },
      { t: "Alex. He'll ham it up shamelessly.", if: "!S.flags.c7_partner", set: { u7_duet: 'alex' },
        run: "if(S.rel.alex){S.rel.alex.friendship=Math.min(100,S.rel.alex.friendship+2);S.rel.alex.romance=Math.min(100,S.rel.alex.romance+(S.rel.alex.romance>=10?2:0));}",
        then: [
          { if: "S.rel.alex.romance >= 15", then: [{ n: "He sings the cheesy bits straight at you, eyebrows doing most of the work. On the last line he drops the joke for exactly one second, and the second is long enough to notice." }], else: [{ n: "He does a full boy-band routine, including a slide on his knees that ends in the tambourine. The room loses its mind. Best duet partner in the cohort, scientifically." }] },
          { inc: ['u7_ktv', 'u7_ktv'] }
        ] },
      { t: "Sophia. Nobody expects it, least of all her.", if: "!S.flags.c7_partner", set: { u7_duet: 'sophia' },
        run: "if(S.rel.sophia){S.rel.sophia.friendship=Math.min(100,S.rel.sophia.friendship+2);S.rel.sophia.romance=Math.min(100,S.rel.sophia.romance+(S.rel.sophia.romance>=10?2:0));}",
        then: [
          { if: "S.rel.sophia.romance >= 15", then: [{ n: "She says no three times, then sings the harmony like she's been rehearsing it in the shower for years. Near the end she glances at you instead of the screen, and forgets a word, and Sophia never forgets a word." }], else: [{ n: "She sings like she's taking an exam: technically flawless, terrified, brilliant. Afterwards she says, “Never tell anyone,” and then tells everyone how well she did." }] },
          { inc: ['u7_ktv', 'u7_ktv'] }
        ] },
      { t: "Noah. Two roommates, one microphone, zero shame.", set: { u7_duet: 'noah' }, add: { 'noah.friendship': 3 },
        then: [{ n: "Noah insists on a duet from a musical. He sings both parts. You get one line. It's the best line. He gives it to you with a bow. One point, plus a standing ovation from Rosie by video call." }, { inc: 'u7_ktv' }] }
    ], q: 'Final round: DUET' },
    { if: "(S.flags.u7_ktv||0) >= 6", then: [
      { n: "Valentina reads the scores off the back of a receipt. Your team wins by two. Kenji demands a recount, then concedes with genuine grace, then demands a rematch in July." },
      { set: { u7_ktv_result: 'won' } }, { add: { confidence: 2 } },
      { memory: { id: 'u7_ktv_win', t: 'The Tribunal', d: 'Your team won the Interns’ Revenge Karaoke Tribunal. The wheel is law. The wheel loves you.' } }
    ], else: [
      { n: "Valentina reads the scores off the back of a receipt. Your team loses by one. One point. Kenji is already doing a victory lap of the horseshoe sofa. Losers buy supper." },
      { set: { u7_ktv_result: 'lost' } },
      { choice: [
        { t: "Pay your part of supper with dignity. S$15.", cost: { money: 15 }, add: { 'maya.friendship': 1 }, set: { u7_supper: 'paid' },
          then: [{ n: "Prata at 1 a.m. for twelve. Kenji orders a plain prata and eats it with the satisfaction of a conqueror." }] },
        { t: "Invoke the hardship clause: sing the closing song solo, on your knees, as penance.", set: { u7_supper: 'penance' },
          then: [{ n: "You sing “My Heart Will Go On” on your knees to Kenji, who accepts the tribute like a Roman emperor. The losing team's supper debt is formally forgiven. Losing has never felt so much like winning." }] }
      ], q: 'Losers buy supper' }
    ] },
    { go: 'u7_walk' }
  ],

  /* ---------------- the walk home ---------------- */
  u7_walk: [
    { fade: 'Saturday|Bugis · 12:40 a.m.' },
    { place: 'city' },
    { if: "S.flags.c7_partner", go: 'u7_walk_partner' },
    { if: "(S.flags.u7_flirt && S.rel[S.flags.u7_flirt] && S.rel[S.flags.u7_flirt].romance >= 10) || (['maya','alex','sophia'].indexOf(S.flags.u7_duet)>=0 && S.rel[S.flags.u7_duet].romance >= 12)", go: 'u7_walk_almost' },
    { n: "The group splinters at the junction: a taxi here, a night bus there, Valentina still holding the wheel like a trophy. You and Noah walk home through streets that smell of rain that hasn't arrived." },
    { c: 'noah', t: "Good night. Very good night. Your mum won it, to be clear. Not you. Your mum." },
    { choice: [
      { t: "Ask him, finally, what Penang said.", add: { 'noah.trust': 2 }, set: { u7_walk_noah: 'penang' },
        then: [{ c: 'noah', e: 'sad', t: "My dad's cleared half the back kitchen. New tiles. A new exhaust fan. He hasn't asked me to come. He's just... building a place for me to come to. That's worse. You can argue with a request." }] },
      { t: "Walk in comfortable silence and let the night be the night.", add: { energy: 2, 'noah.friendship': 1 }, set: { u7_walk_noah: 'quiet' } },
      { t: "Tell him you're glad you're not doing any of this alone.", add: { 'noah.friendship': 2, confidence: 1 }, set: { u7_walk_noah: 'glad' },
        then: [{ c: 'noah', e: 'smile', t: "Don't. I'll cry, and I'm wearing my good shirt. It's my only shirt. That's why it's good." }] }
    ], q: 'Walking home' },
    { go: 'u7_end' }
  ],

  u7_walk_partner: [
    { if: "S.flags.c7_partner==='maya'", then: [
      { n: "Maya walks with her arm through yours, still humming the duet. At the corner of Arab Street she stops." },
      { c: 'maya', e: 'shy', t: "Riya's wedding in December. Delhi. My parents will be there, and forty aunties, and a cousin who thinks I'm still in consulting. I want you there. As my person. Officially. In front of everyone. Which is terrifying, because then it's real." }
    ] },
    { if: "S.flags.c7_partner==='alex'", then: [
      { n: "Alex walks backwards in front of you for a block, doing bits about the wheel. Then he stops walking backwards." },
      { c: 'alex', e: 'neutral', t: "I need to say a not-funny thing again. A logistics company in Jakarta offered me a job. If Hawkr runs out of money in December, I might take it. I haven't told Bee. If I go... would we try? Long-distance? You can say you don't know. I don't know." }
    ] },
    { if: "S.flags.c7_partner==='sophia'", then: [
      { n: "Sophia walks very straight, very fast, as if the pavement is a deadline. Then she slows down so much you nearly bump into her." },
      { c: 'sophia', t: "My parents don't know about us. I've told them you're “a friend from school who's good at spreadsheets”. Which is true. It's just not the whole truth. I want to tell them. Sunday. If I tell them, it's real. My mother will feed you until you die." }
    ] },
    { if: "S.flags.relationship==='slow'", then: [{ th: "We've been calling it slow for months. Slow was safe. This doesn't sound like slow any more." }] },
    { choice: [
      { t: "“Yes.” No hedging. Mean it with your whole face.", set: { u7_partner_step: 'yes' },
        run: "var k=S.flags.c7_partner;if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+4);S.rel[k].trust=Math.min(100,S.rel[k].trust+2);}if(S.flags.relationship==='slow'&&S.rel[k]&&S.rel[k].romance>=20){S.flags.relationship='dating';S.flags.u7_official=true;}",
        then: [
          { if: "S.flags.c7_partner==='maya'", then: [{ c: 'maya', e: 'laugh', t: "Yes? Just yes? Oh no. I have to tell my mother. I have to tell forty aunties. I'm so happy I feel sick." }] },
          { if: "S.flags.c7_partner==='alex'", then: [{ c: 'alex', e: 'smile', t: "Yes. Okay. I didn't prepare for yes. I prepared four rebuttals. I'm deleting the rebuttals." }] },
          { if: "S.flags.c7_partner==='sophia'", then: [{ c: 'sophia', e: 'smile', t: "Sunday, then. Wear something my mother can't criticise. That's nothing. Wear something anyway." }] },
          { if: "S.flags.u7_official", then: [{ n: "Somewhere between one streetlight and the next, slow stops being slow. Neither of you says it. Both of you know." }] }
        ] },
      { t: "“I want to. Can we talk about what it means for after graduation first? I don't want to promise something I can't see.”", set: { u7_partner_step: 'talk' },
        run: "var k=S.flags.c7_partner;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+4);}",
        then: [
          { n: "It's not the romantic answer. It's the honest one. You sit on a low wall outside a shuttered shop and talk for an hour about visas and cities and what you'd each give up. Nobody decides anything. Everyone feels closer." },
          { if: "S.flags.c7_partner==='alex'", then: [{ c: 'alex', t: "That's the most adult conversation I've ever had on a wall. I hate it. Thank you." }] }
        ] },
      { t: "“Not yet. I'm not saying no. I'm saying not this summer.”", set: { u7_partner_step: 'notyet' },
        run: "var k=S.flags.c7_partner;if(S.rel[k]){S.rel[k].romance=Math.max(0,S.rel[k].romance-1);S.rel[k].trust=Math.min(100,S.rel[k].trust+1);}",
        then: [{ n: "A pause, long enough to hurt a little. Then a small nod. “Not yet is allowed. I'll ask again. Maybe you'll ask first.” They hold your hand the rest of the way, a little tighter than before." }] }
    ], q: 'The not-funny question' },
    { memory: { id: 'u7_walk_partner', t: 'A question on Arab Street', d: 'After the karaoke, your partner asked something real. You answered it.' } },
    { go: 'u7_end' }
  ],

  u7_walk_almost: [
    { run: "var F=S.flags;F.u7_almost=(['maya','alex','sophia'].indexOf(F.u7_duet)>=0)?F.u7_duet:F.u7_flirt;" },
    { if: "S.flags.u7_almost==='maya'", then: [
      { n: "Somehow everyone else takes a taxi and Maya is walking the same way as you, though she lives in the opposite direction. Neither of you mentions geography." },
      { c: 'maya', e: 'shy', t: "So. That duet. We should... do something without nine people and a paper plate deciding things for us. Like a meal. With chairs. Just two chairs." }
    ] },
    { if: "S.flags.u7_almost==='alex'", then: [
      { n: "Alex walks you to the MRT, which is not on his way, and pretends to be fascinated by a closed bubble-tea shop when you reach the gantry." },
      { c: 'alex', e: 'smirk', t: "Okay, I'm just going to say it, badly: dinner. You and me. No wheel. No tambourine. A table with two chairs and I'll try not to do bits the whole time. Most of the time." }
    ] },
    { if: "S.flags.u7_almost==='sophia'", then: [
      { n: "Sophia, who always leaves first, is still there when everyone else has gone. She's holding her phone like a shield and not looking at it." },
      { c: 'sophia', t: "I have a proposal. It isn't business. I'd like to have dinner with you. Just us. I've considered the risks. I've decided I'm willing to be embarrassed." }
    ] },
    { if: "S.flags.u5_misread && S.flags.u5_misread===S.flags.u7_almost && !S.flags.u5_misread_fixed", then: [{ th: "After October I thought we'd lost the easy thing between us. Apparently it was only hiding." }] },
    { choice: [
      { t: "“Yes. Just us. Next week.”", set: { c7_spark: null, u7_date_yes: true },
        run: "var k=S.flags.u7_almost;S.flags.c7_spark=k;if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+3);}",
        then: [{ n: "They grin like you've both just got away with something. You haven't. You've got away with nothing yet. That's the fun part." }] },
      { t: "Lean in for a goodnight kiss, slowly, giving them every chance to say no.", if: "S.rel[S.flags.u7_almost] && S.rel[S.flags.u7_almost].romance >= 20", set: { u7_kiss: true },
        run: "var k=S.flags.u7_almost;S.flags.c7_spark=k;if(S.rel[k]){S.rel[k].romance=Math.min(100,S.rel[k].romance+4);}",
        then: [{ n: "They don't say no. They meet you halfway. It's brief, and soft, and someone's phone buzzes in a pocket in the middle of it and neither of you checks. Afterwards you both laugh, embarrassed and delighted, under a streetlight that's seen worse." }] },
      { t: "“I really like you. As a friend. I don't want to get that wrong.”", set: { u7_almost_no: 'friends' },
        run: "var k=S.flags.u7_almost;if(S.rel[k]){S.rel[k].friendship=Math.min(100,S.rel[k].friendship+3);S.rel[k].romance=Math.max(0,S.rel[k].romance-3);}",
        then: [{ n: "A wince, then a real smile. “Okay. Good. Honest is good. Friends who duet. That's a category.” It's fine. It is genuinely, slightly sadly, fine." }] },
      { t: "“Ask me again in August? Work is eating me alive and I want to be a person when I say yes.”", set: { u7_spark_later: true },
        run: "var k=S.flags.u7_almost;S.flags.u7_spark_later=k;if(S.rel[k]){S.rel[k].trust=Math.min(100,S.rel[k].trust+2);}",
        then: [{ n: "“August. I'm putting it in my calendar. I'm not joking. I'm literally putting it in my calendar.” They literally put it in their calendar." }] }
    ], q: 'The almost-date' },
    { if: "S.flags.c7_spark", then: [{ memory: { id: 'u7_almost_date', t: 'The almost-date', d: 'After the karaoke tribunal, someone asked for two chairs and no wheel. You said yes.' } }] },
    { go: 'u7_end' }
  ]
});
