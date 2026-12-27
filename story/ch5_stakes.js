/* Season 1 v2 pilot — Chapter 5's Saturday-night cold open.
   New scenes only. No existing scene arrays or save paths are changed.
   Every outcome (including skipping or losing) reaches the existing Sunday scene. */
STORY.scenes(5, {
  u5_cup_open: [
    { fade: "Saturday|Bugis · 5:42 p.m." },
    { place: 'room' },
    { n: "You are halfway through deciding whether to cook or order dinner when your phone buzzes. Then it buzzes again. Then someone knocks on the door very, very loudly." },
    { c: 'noah', e: 'surprised', t: "Apparently one team dropped out of the alumni Case Cup. One slot. Three people. Doors close in forty minutes. Winner gets six hundred dollars and a chance to pitch to a real business owner." },
    { sms: 'maya', t: "WE HAVE A SLOT. I have a blazer, approximately one functioning brain cell and zero confidence in Kenji's maths. Please tell me you're free." },
    { sms: 'sophia', t: "Kenji has booked the other slot. He says his team is an 'obvious finalist'. I would like to test that hypothesis." },
    { n: "The midterm packet arrives tomorrow. You could have a quiet night, protect the time you need for yourself, or bet a few hours on something unexpected. No entry fee. No guaranteed prize." },
    { choice: [
      { t: "Enter. Pick a teammate and compete for the cash prize.", set: { u5_cup_entered: true }, add: { energy: -4 }, go: 'u5_cup_team' },
      { t: "Go as a spectator. Back your friends without joining the competition.", set: { u5_cup_entered: false, u5_cup_result: 'spectator' }, add: { 'maya.friendship': 2, 'alex.friendship': 2 }, go: 'u5_cup_spectator' },
      { t: "Skip it. Meet Noah for a cheap supper instead.", set: { u5_cup_entered: false, u5_cup_result: 'declined' }, add: { energy: 8, 'noah.trust': 2 }, go: 'u5_cup_skip' }
    ], q: "The Case Cup: forty minutes to decide" }
  ],
  u5_cup_team: [
    { place: 'campus' },
    { n: "Lena, a former nurse in the cohort, has already claimed the one remaining chair. One of your friends will be the third member. You cannot take all three." },
    { choice: [
      { t: "Sophia: sharper financial analysis, even if you clash.", set: { u5_cup_team: 'sophia', u5_cup_score: 2 }, add: { 'sophia.trust': 2, energy: -2 }, then: [{ c: 'sophia', e: 'smirk', t: "Look at us, collaborating without an argument. I give it fourteen minutes." }] },
      { t: "Maya: reads customers and knows how to win a room.", set: { u5_cup_team: 'maya', u5_cup_score: 1 }, add: { 'maya.friendship': 2 }, then: [{ c: 'maya', e: 'smile', t: "I am going to make these terrifying alumni like us. You two are in charge of making us right." }] },
      { t: "Alex: product instincts and creative improvisation.", set: { u5_cup_team: 'alex', u5_cup_score: 1 }, add: { 'alex.friendship': 2, confidence: 2 }, then: [{ c: 'alex', e: 'smirk', t: "Team name: NO SLIDES LEFT BEHIND. No? Okay, let's win first." }] }
    ], q: "Pick your competing team" },
    { c: 'lena', t: "I want us to have everyone's name on the deck. I didn't come all the way here to be somebody else's unnamed research assistant." },
    { choice: [
      { t: "Agree on equal credit and an equal share of any winnings.", set: { u5_cup_credit: 'equal' }, add: { career: 1 }, then: [{ c: 'lena', t: "Good. Then let's go and earn it." }, { run: "S.flags.u5_cup_score+=1;" }] },
      { t: "Volunteer to lead the pitch and take responsibility for the final recommendation.", set: { u5_cup_credit: 'lead' }, add: { confidence: 3, energy: -3 }, then: [{ c: 'lena', t: "Fine. We all get the same prize share. You answer the panel's hardest question." }] }
    ], q: "Who takes responsibility?" },
    { go: 'u5_cup_case' }
  ],
  u5_cup_case: [
    { place: 'hall' },
    { n: "Three teams have fifty minutes. A local meal-prep company is busy every evening but making very little money. The founder wants to know which new corporate contract to accept." },
    { c: 'grace', t: "You get one slide, one recommendation, and one chance to defend it. We are not grading font sizes." },
    { n: "Contract A: 100 meals weekly, S$12 revenue per meal, S$8 variable cost per meal, and S$100 weekly delivery cost. Contract B: 70 meals weekly, S$15 revenue per meal, S$8 variable cost per meal, and S$120 weekly delivery cost. Assume fixed kitchen costs will not change." },
    { choice: [
      { t: "Contract B at S$370 incremental weekly profit versus S$300 for A.", set: { u5_cup_math: true }, add: { grades: 2 }, then: [{ run: "S.flags.u5_cup_score+=2;" }, { c: 'lena', t: "Seventy times seven, less a hundred and twenty. Yes. We can explain that in one sentence." }] },
      { t: "Contract A. It produces more weekly revenue, so it should make more money.", set: { u5_cup_math: false }, then: [{ c: 'lena', t: "Wait. Revenue isn't contribution. A earns three hundred after delivery, B earns three-seventy. We need to correct this before the pitch." }] },
      { t: "Request more information about each customer before committing.", set: { u5_cup_math: false }, add: { career: 1 }, then: [{ c: 'lena', t: "Good risk question. But they'll still want today's base-case numbers: three hundred and three-seventy. Let's use those and identify the uncertainty." }, { run: "S.flags.u5_cup_score+=1;" }] }
    ], q: "The case: choose on incremental profit" },
    { n: "The second page changes everything. Contract B's buyer is a new company with a ninety-day payment term. The owner has only two weeks of cash left. Contract A pays every Friday." },
    { if: "S.flags.c4_analysis==='sensitivity' || S.flags.c4_analysis==='pilot'", then: [{ th: "This is exactly why we tested the assumptions last week." }, { run: "S.flags.u5_cup_score+=1;" }] },
    { choice: [
      { t: "Recommend A initially: cash flow matters more when the company may run out of cash.", set: { u5_cup_strategy: 'cash' }, add: { career: 2 }, then: [{ run: "S.flags.u5_cup_score+=2;" }, { c: 'lena', t: "A smaller profit the owner can actually collect. I like it." }] },
      { t: "Recommend B only if the owner secures a deposit or shorter payment terms; otherwise take A.", set: { u5_cup_strategy: 'negotiate' }, add: { career: 3, energy: -2 }, then: [{ run: "S.flags.u5_cup_score+=3;" }, { n: "The founder has a real negotiation proposal, not merely an opinion." }] },
      { t: "Stick with B's higher projected profit; assume the owner can find financing.", set: { u5_cup_strategy: 'risk' }, add: { confidence: 2 }, then: [{ c: 'lena', t: "That assumes funding will show up before the bills do. We need to say that assumption out loud." }] }
    ], q: "New information: the cash crunch" },
    { n: "Your laptop freezes. Fifteen minutes left. The venue's printer is jammed. Across the room, Kenji's slides are already up on the big screen." },
    { choice: [
      { t: "Rebuild the answer with a marker on the provided whiteboard.", set: { u5_cup_recovery: 'board' }, add: { confidence: 3, energy: -4 }, then: [{ run: "S.flags.u5_cup_score+=1;" }, { n: "Lena sketches the cash timeline. It turns out the ugly chart is the clearest thing in the room." }] },
      { t: "Spend S$18 at the nearby print shop and take a cab back.", cost: { money: 18 }, set: { u5_cup_recovery: 'print' }, add: { energy: -2 }, then: [{ run: "S.flags.u5_cup_score+=2;" }, { n: "Three printouts. Four minutes to spare. The receipt stings a little." }] },
      { t: "Ask your teammate to take over the laptop while you practise.", set: { u5_cup_recovery: 'delegate' }, add: { career: 1, energy: -1 }, then: [{ run: "S.flags.u5_cup_score+=1;" }, { n: "You swallow your pride. They fix it faster than you could have." }] }
    ], q: "Fifteen minutes left" },
    { go: 'u5_cup_stage' }
  ],
  u5_cup_stage: [
    { place: 'hall' },
    { n: "The audience fills up. Your third teammate takes their place. Lena looks at the floor, then at you. Kenji passes your table and mouths 'good luck' with the least convincing smile in Singapore." },
    { c: 'grace', t: "One last question. If your recommendation fails in three months, what will you have missed?" },
    { choice: [
      { t: "Show the downside, propose a paid pilot, and name the condition that makes you walk away.", set: { u5_cup_defense: 'pilot' }, add: { career: 2, grades: 1 }, then: [{ run: "S.flags.u5_cup_score+=2;" }, { c: 'grace', t: "Now I can distinguish a recommendation from a leap of faith." }] },
      { t: "Promise the owner growth. Lead with energy and confidence.", set: { u5_cup_defense: 'pitch' }, add: { confidence: 2 }, then: [{ c: 'grace', t: "I believe you can sell the idea. I still need to know what could go wrong." }] },
      { t: "Ask Lena to explain the operational risk she noticed; add your cash-flow reasoning.", set: { u5_cup_defense: 'team' }, add: { career: 2 }, then: [{ run: "S.flags.u5_cup_score+=2;" }, { c: 'lena', t: "Capacity. If they take a contract that leaves no room for regular customers, they could lose the profitable part of the business." }, { c: 'grace', t: "Good. That's a real business answer." }] }
    ], q: "The final question" },
    { run: "var F=S.flags; F.u5_cup_result=F.u5_cup_score>=10?'winner':F.u5_cup_score>=6?'runner':'lost';" },
    { if: "S.flags.u5_cup_result==='winner'", then: [
      { n: "Third place. Second place. A pause. Grace reads your team's name. Lena makes a sound you will never let her forget. You actually won." },
      { add: { money: 200, career: 3, confidence: 3 }, set: { u5_cup_invite: 'priority' }, memory: { id: 'u5_cup_winner', t: 'Case Cup champions', d: 'Your team won S$600. Your equal share: S$200, and a warm business introduction.' } },
      { c: 'grace', t: "The prize is split three ways. The founder also asked to see your team again. Not an internship offer. A proper introduction. Use it." }
    ], else: [
      { if: "S.flags.u5_cup_result==='runner'", then: [
        { n: "Second place. Kenji's team takes the trophy. You can feel the almost-won sitting in your chest." },
        { add: { money: 60, career: 1 }, set: { u5_cup_invite: 'open' }, memory: { id: 'u5_cup_runner', t: 'Second place', d: 'S$60 runner-up share. One question cost the team the trophy.' } },
        { c: 'grace', t: "Very close. The runner-up award is a hundred and eighty dollars for the team. If you want an introduction, ask me with a better memo next month." }
      ], else: [
        { n: "Your team comes third. No prize money. No founder meeting. The applause sounds a little too loud." },
        { add: { confidence: -4 }, set: { u5_cup_invite: 'none' }, memory: { id: 'u5_cup_lost', t: 'The case we lost', d: 'The last question exposed a gap. You left without a prize.' } },
        { c: 'lena', t: "I hate losing. I also know exactly what we need to get better at now." }
      ] }
    ] },
    { c: 'kenji', e: 'neutral', t: "Interesting night. You lot were better than I expected." },
    { choice: [
      { t: "Congratulate the other teams, whatever the result. Ask for honest feedback.", set: { u5_cup_reputation: 'gracious' }, add: { career: 2 }, then: [{ c: 'kenji', t: "Fine. I'll send you my cash forecast. Don't tell anyone I helped." }] },
      { t: "Tell Kenji exactly which part of his analysis was weak.", set: { u5_cup_reputation: 'rival' }, add: { confidence: 2 }, then: [{ c: 'kenji', t: "I see. Next time let's find out which of us is right." }] },
      { t: "Leave the competition behind and thank your teammates privately.", set: { u5_cup_reputation: 'team' }, add: { 'sophia.friendship': 1, 'maya.friendship': 1, 'alex.friendship': 1 }, then: [{ n: "You take a photo together beside the projector. The result will matter tomorrow. The people matter tonight." }] }
    ], q: "Winning or losing with the cohort" },
    { go: 'u5_cup_night' }
  ],
  u5_cup_spectator: [
    { place: 'hall' },
    { n: "You stand near the back as Lena presents her team's numbers. Maya waves from the second row. Kenji thinks no one can hear him practising his final line. Everyone can." },
    { c: 'lena', t: "The real issue isn't revenue. It's the buyer's payment terms." },
    { choice: [
      { t: "Stay until the results and celebrate with your friends.", add: { 'maya.friendship': 2, 'sophia.friendship': 1, 'alex.friendship': 1, energy: -2 }, then: [{ n: "You cheer embarrassingly loudly. Someone records it." }] },
      { t: "Leave a note of encouragement and head somewhere quiet.", add: { energy: 5 }, then: [{ n: "Sometimes supporting someone means showing up briefly and meaning it." }] }
    ], q: "In the audience" },
    { go: 'u5_cup_night' }
  ],
  u5_cup_skip: [
    { place: 'kopitiam' },
    { c: 'noah', e: 'smile', t: "I respect anyone who chooses noodles over a sixty-minute unpaid case interview. It takes strength of character." },
    { choice: [
      { t: "Buy both of you S$12 worth of supper.", cost: { money: 12 }, add: { 'noah.friendship': 3, energy: 4 } },
      { t: "Split a quiet, inexpensive meal at home.", add: { energy: 5, 'noah.trust': 2 } }
    ], q: "An evening off" },
    { sms: 'maya', t: "we survived! Come say hi later if you're awake. No pressure." },
    { go: 'u5_cup_night' }
  ],
  u5_cup_night: [
    { place: 'bay' },
    { n: "At ten, the river is glowing. The group chat erupts: Saturday-night food, karaoke, and apparently a dare involving a terrible song. You are free to say yes or no." },
    { choice: [
      { t: "Go to karaoke and accept the embarrassing duet challenge.", cost: { money: 28 }, add: { 'maya.friendship': 2, 'alex.friendship': 2, energy: -5 }, set: { u5_cup_night: 'karaoke' }, then: [{ place: 'karaoke' }, { c: 'alex', e: 'laugh', t: "This is the greatest crime against rhythm I've ever witnessed. Again!" }, { n: "The room sings along. Even Sophia. Especially Sophia." }, { memory: { id: 'u5_duet', t: 'The worst duet in Bugis', d: 'For one song, nobody cared about grades or job offers.' } }] },
      { t: "Take a quieter riverside walk with someone you care about.", set: { u5_cup_night: 'walk' }, go: 'u5_cup_walk' },
      { t: "Head home. Keep the money and get real sleep before the midterm packet arrives.", add: { energy: 10 }, set: { u5_cup_night: 'rest' }, then: [{ n: "You shut the door, set an alarm, and resist checking the group chat." }] }
    ], q: "The night isn't over" },
    { go: 'u5_cup_close' }
  ],
  u5_cup_walk: [
    { place: 'bay' },
    { if: "['dating','slow'].includes(S.flags.relationship) && ['maya','alex','sophia'].includes(S.flags.date_with)", then: [
      { if: "S.flags.date_with==='maya'", then: [{ c: 'maya', e: 'smile', t: "I'm glad you chose tonight with me. Can we not talk about résumés for ten whole minutes?" }] },
      { if: "S.flags.date_with==='alex'", then: [{ c: 'alex', e: 'smirk', t: "You know, my favourite part of tonight is this very unmarketable bit. Walking with you. Zero total addressable market." }] },
      { if: "S.flags.date_with==='sophia'", then: [{ c: 'sophia', e: 'shy', t: "I don't know why you make me forget what time it is. I'm normally excellent at time." }] },
      { choice: [
        { t: "Ask if they'd like a kiss goodnight.", then: [
          { if: "S.flags.relationship==='dating' || (S.rel[S.flags.date_with] && S.rel[S.flags.date_with].trust>=15)", then: [
            { set: { u5_cup_moment: 'kiss' }, run: "var r=S.rel[S.flags.date_with]; if(r){r.romance=Math.min(100,r.romance+3);r.trust=Math.min(100,r.trust+1);}" },
            { n: "They smile and say yes. The city keeps moving around you. For a few seconds you don't." }
          ], else: [{ set: { u5_cup_moment: 'respectful' }, n: "They squeeze your hand. 'Not tonight, okay?' You smile and tell them that's absolutely fine." }] }
        ] },
        { t: "Talk through how you both want to make time for each other.", set: { u5_cup_moment: 'promise' }, run: "var r=S.rel[S.flags.date_with]; if(r)r.trust=Math.min(100,r.trust+3);", then: [{ n: "You agree to one proper evening next week, without pretending midterms don't exist." }] },
        { t: "Enjoy the walk without asking for anything more.", set: { u5_cup_moment: 'quiet' }, add: { energy: 3 } }
      ], q: "Just the two of you" }
    ], else: [
      { c: 'maya', e: 'smile', t: "There are exactly three things I want from a Saturday: food, a laugh and a reason to stay out past ten." },
      { c: 'alex', e: 'smirk', t: "I can supply two of those. Food is a negotiable extra." },
      { c: 'sophia', e: 'smile', t: "For once, I vote that we forget the rankings." },
      { choice: [
        { t: "Invite Maya for a one-on-one dessert another evening.", add: { 'maya.romance': 3, 'maya.trust': 1 }, set: { u5_cup_crush: 'maya' }, then: [{ c: 'maya', e: 'shy', t: "Just us? Okay. Pick somewhere with very good cake." }] },
        { t: "Tell Alex you like the person behind the jokes.", add: { 'alex.romance': 3, 'alex.trust': 1 }, set: { u5_cup_crush: 'alex' }, then: [{ c: 'alex', e: 'shy', t: "Oh. That's... a very good line. And I think you mean it." }] },
        { t: "Tease Sophia about being your favourite rival over coffee.", add: { 'sophia.romance': 3, 'sophia.trust': 1 }, set: { u5_cup_crush: 'sophia' }, then: [{ c: 'sophia', e: 'shy', t: "Coffee. No pitch decks. We might be capable of this." }] },
        { t: "Keep it a friends' night. You like the group exactly as it is.", add: { 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1 }, set: { u5_cup_crush: 'none' }, then: [{ n: "You all keep walking until someone's stomach growls. A good night doesn't need to become a date." }] }
      ], q: "Where is the chemistry?" }
    ] },
    { go: 'u5_cup_close' }
  ],
  u5_cup_close: [
    { place: 'room' },
    { n: "11:48 p.m. A final notification lights your room. The midterm packet drops at midnight." },
    { if: "S.flags.u5_cup_invite==='priority'", then: [{ sms: 'grace', t: "I’ll introduce the team to the founder after midterms. Make sure you remain available. And nice work tonight." }] },
    { if: "S.flags.u5_cup_invite==='open'", then: [{ sms: 'grace', t: "Send a stronger one-page cash-flow memo after midterms if you're still interested. The door isn't closed." }] },
    { if: "S.flags.u5_cup_result==='lost'", then: [{ sms: 'noah', t: "you lost one case. not your career. midnight toast?" }] },
    { if: "S.flags.u5_cup_moment==='promise' || (S.flags.u5_cup_crush && S.flags.u5_cup_crush!=='none')", then: [{ n: "There is another message you don't open quite yet. A little reminder that life happens outside the library, too." }] },
    { set: { u5_cup_complete: true } },
    { go: 'u5_sunday' }
  ]
});
/* Existing version's c5_open remains addressable for saved sessions. */
window.NB.story.ch[5].start = 'u5_cup_open';
