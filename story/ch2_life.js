/* Chapter 2 — Part F: money and team. Sunday's first real budget (lifestyle choices with monthly costs that later
   chapters read), Valentina's payback, and Friday's first team meeting where you choose the pitch angle. */
STORY.scenes(2, {
  sun_admin: [
    { fade: "Sunday afternoon|Bugis · The apartment" },
    { place: 'room' },
    { n: "Noah has put a whiteboard on the fridge. At the top, in red marker: 'ADULTING'. Underneath: 'Rent. Phone. Food. Transport. Fun. Regret.'" },
    { c: 'noah', e: 'smile', t: "Sit. Every first-year gets the talk. Not that talk. The money talk." },
    { c: 'noah', t: "Rent's S$2,400. Food if you're careful: S$600. Transport: S$120. Then there's everything else. 'Everything else' is where MBAs go to die." },
    { th: "Two years of savings. One city that charges S$18 for a cocktail. Let's be smart." },
    { c: 'noah', t: "First decision. Phone plan. The S$20 one has data that runs out by Wednesday. The S$65 one has everything plus roaming." },
    { choice: [
      { t: "S$20 plan. Wi-Fi is a lifestyle.", add: { money: -20 }, set: { phone_plan: 'cheap' },
        then: [{ c: 'noah', e: 'laugh', t: "Brave. You'll be standing outside Starbucks at 11 p.m. stealing signal like a raccoon." }] },
      { t: "S$65 plan. Recruiters call at bad times.", add: { money: -65, career: 1 }, set: { phone_plan: 'premium' },
        then: [{ c: 'noah', t: "Sensible. Grace Lee isn't going to wait for you to find Wi-Fi." }] }
    ], q: "Phone plan" },
    { c: 'noah', t: "Second. The gym downstairs is free but has one treadmill from 1998. The fancy one at Raffles Place is S$160 a month. Half the bankers in Singapore go there." },
    { choice: [
      { t: "Fancy gym. It's networking with sweat.", add: { money: -160, career: 1, confidence: 1 }, set: { gym: 'fancy' },
        then: [{ c: 'noah', e: 'smirk', t: "You're going to pitch someone between sets. I can see it in your eyes." }] },
      { t: "The 1998 treadmill. Character-building.", set: { gym: 'free' },
        then: [{ c: 'noah', t: "Respect. It makes a noise like a dying goose. You'll get used to it." }] },
      { t: "Skip the gym. Run along the river.", add: { confidence: 1 }, set: { gym: 'river' } }
    ], q: "Gym" },
    { c: 'noah', e: 'neutral', t: "Last one. The serious one. You have savings. Do you want a side income while you study? Most people don't bother until they're broke. Then it's too late." },
    { choice: [
      { t: "Sign up for Wendy's tutoring list. Steady, boring, real.", add: { career: 1 }, set: { side_income: 'tutoring' },
        then: [{ c: 'noah', t: "Undergrads pay S$80 an hour to be told what a p-value is. It's basically a public service." }] },
      { t: "Put S$1,000 into an index fund and forget about it.", cost: { money: 1000 }, set: { side_income: 'invest', invested: 1000 },
        then: [
          { c: 'noah', e: 'surprised', t: "Look at you. Compounding. Very grown-up." },
          { c: 'noah', t: "Rule one: don't check it every day. Rule two: you'll check it every day." },
          { memory: { id: 'first_invest', t: "S$1,000 in an index fund", d: "Rule one: don't check it every day." } }
        ] },
      { t: "Freelance: offer your old job's skills on weekends.", req: { career: 22 }, add: { money: 300 }, set: { side_income: 'freelance' }, tag: "Career",
        then: [{ n: "One LinkedIn post, two DMs, and by evening a start-up in Tanjong Pagar has paid you S$300 to fix their pitch deck. It takes four hours. You charge too little. Next time you won't." }] },
      { t: "Not yet. Focus on school.", add: { grades: 1 }, set: { side_income: 'none' } }
    ], q: "Side income" },
    { c: 'noah', e: 'smile', t: "Good. Whiteboard stays on the fridge. Every Sunday we update it. Every Sunday you'll feel shame. That's the system." },
    { go: 'sun_texts' }
  ],

  team_meet: [
    { fade: "Friday|Library room 4.2 · 5:30 p.m." },
    { place: 'library' },
    { if: "S.flags.team_merge", then: [
      { n: "Room 4.2 was booked for six. There are nine of you. Sophia stands at the whiteboard. You stand beside it. Neither of you has decided who holds the marker." },
      { c: 'sophia', e: 'smirk', t: "Co-leads. So we take turns with the marker. I'll go first. Alphabetically." },
      { me: "My name comes before yours.", e: 'smirk' },
      { c: 'sophia', e: 'laugh', t: "Not in my alphabet." }
    ], else: [
      { n: "Your team, for the first time, in one room. A whiteboard, takeaway kopi, and the specific nervous energy of people who've just tied their grades to each other." },
      { if: "S.flags.team_kenji==='you'", then: [{ c: 'kenji', t: "I've already built a model. It has a tab called 'Victory'. It's currently empty, but it's formatted." }] },
      { if: "S.flags.team_val==='you'", then: [{ c: 'valentina', t: "I've booked us a rehearsal room for the final pitch. It has a smoke machine. Don't ask how." }] },
      { if: "S.flags.team_jun==='you'", then: [{ c: 'junhao', t: "Standup meetings, 7 a.m., Monday, Wednesday, Friday. Fifteen minutes. Anyone late does pull-ups." }] },
      { if: "S.flags.team_maya==='you'", then: [{ c: 'maya', e: 'smile', t: "And I'm presenting. I've already picked the outfit. And the font. The font is non-negotiable." }] },
      { if: "S.flags.team_alex==='you'", then: [{ c: 'alex', e: 'smirk', t: "And I'm here to make the client love us. It's the only thing I've ever been reliably good at." }] },
      { if: "S.flags.team_underdog", then: [{ n: "Lena takes quiet, perfect notes. Omar draws the whole case as one clean diagram that makes everyone go 'oh'." }] },
      { if: "S.flags.team_short", then: [{ n: "Two empty chairs, waiting for whoever the programme office assigns on Monday. The empty chairs feel like a judgement." }] }
    ] },
    { n: "Harbourline's brief is one page: 'Should Harbourline increase, hold or reduce its stake in Pinnacle Pay?' Final presentation in six weeks." },
    { c: 'noah', t: "(text) Pro tip from a second-year: the brief is the brief. The real question is always the one they didn't write down." },
    { n: "Everyone looks at you. The angle you choose now sets the next six weeks." },
    { choice: [
      { t: "Growth: the four payments licences are the prize. Recommend they increase.", add: { career: 2 }, set: { pitch_angle: 'growth' },
        then: [{ th: "Safe. Pleasant. The answer Harbourline probably wants to hear. And it ignores footnote eleven entirely." }] },
      { t: "Governance: the related-party revenue is the real story. Recommend hold, with conditions.", req: { flag: 'said_footnote11', why: 'Needs: finding footnote eleven' }, add: { career: 3, confidence: 2 }, set: { pitch_angle: 'governance' }, tag: "Footnote eleven",
        then: [
          { n: "The room goes quiet. Then, one by one, people start nodding." },
          { if: "S.flags.marcus_fellowship==='fast'", then: [{ th: "And I've just agreed to work for Marcus from next month. This is going to be complicated." }, { set: { conflict_of_interest: true } }] },
          { if: "S.flags.team_kenji==='you'", then: [{ c: 'kenji', t: "Wonderful. I will add a tab called 'Uncomfortable Truths'." }] }
        ] },
      { t: "Expansion: use Vietnam as the test. If it works, increase; if not, reduce.", req: { flag: 'wk_fellow', why: "Needs: working on Marcus's fellowship case" }, add: { career: 3 }, set: { pitch_angle: 'vietnam' }, tag: "Fellowship case",
        then: [{ n: "You put your fellowship numbers on the board: a US$24 million market, fees at 1%. It's concrete. It's new. Nobody else will have it." }] },
      { t: "Ask the team first. Let the best idea win.", add: { confidence: 1 }, set: { pitch_angle: 'team' },
        then: [{ n: "Forty minutes of argument, three sticky-note walls and one vote later, the team lands on a blend of everything. Messy. Theirs. They care about it more because they chose it." }] }
    ], q: "Your pitch angle" },
    { if: "S.flags.covered_ktv", then: [
      { sms: 'valentina', t: "Darling!! My bank finally believes I'm in Singapore. Sending the S$480 now. Plus interest, in the form of a bottle of Colombian aguardiente. Do not drink it alone. Do not drink it with Kenji." },
      { add: { money: 480 } }
    ] },
    { if: "S.flags.side_income==='invest'", then: [{ th: "Checked the index fund. Up S$11. Rule two, already broken." }] },
    { go: 'cliff' }
  ],

  mon_am: [
    { fade: "Monday|Bugis · 7:10 a.m." },
    { place: 'kopitiam' },
    { n: "You've been awake since five. You've read the first page of the case eleven times. The kopitiam uncle puts down your kopi and, unprompted, a second one." },
    { c: 'noah', e: 'smile', t: "That one's for me. I told him you'd need moral support. He said, quote, 'First-year? Aiyo.'" },
    { c: 'noah', t: "Menon survival guide, from a man who was cold-called eleven times. One: answer the question he asked, not the one you prepared. Two: say a number. Three: if you don't know, say so. He can smell a bluff from the back row." },
    { if: "S.flags.menon==='bluffed' || S.flags.menon==='caught'", then: [{ c: 'noah', e: 'neutral', t: "And you bluffed him once already. He remembers. He remembers everything. He remembers my bluff from 2025." }] },
    { if: "S.flags.ch1_night==='maya'", then: [{ sms: 'maya', t: "You're going to be AMAZING. Also if you cry, cry gracefully. I'll be in row three doing supportive eyebrows." }] },
    { if: "S.flags.ch1_night==='alex'", then: [{ sms: 'alex', t: "Remember: Pinnacle Pay is a restaurant. Revenue is customers. Footnotes are the kitchen. Always check the kitchen." }] },
    { if: "S.flags.ch1_night==='sophia'", then: [{ sms: 'sophia', t: "Don't be bad. I want to beat you when you're good." }] },
    { if: "S.flags.ch1_night==='noah'", then: [{ c: 'noah', e: 'laugh', t: "And if it goes badly, there's chilli at home. Chilli fixes everything except Menon." }] },
    { choice: [
      { t: "Re-read footnote eleven one last time.", req: { flag: 'case_deep', why: 'Needs: two sessions on the case' }, add: { confidence: 2 },
        then: [{ th: "Thirty percent. Related party. Founder-owned. If he asks, I say it. Out loud. In front of ninety people. Okay." }] },
      { t: "Do Noah's breathing thing: in for four, out for six.", add: { confidence: 2, energy: 2 } },
      { t: "Cram the numbers you skipped.", if: "!S.flags.case_deep", add: { grades: 1 },
        then: [{ n: "Revenue fifty million. Growth forty percent. Stake twenty percent for four hundred million. You repeat it like a prayer all the way to the MRT." }, { set: { wk_case: 1 } }] }
    ] },
    { go: 'monday' }
  ],

  campaign: [
    { fade: "Friday|SMU · 9:00 a.m." },
    { place: 'campus' },
    { n: "An hour before the vote. The cohort group chat is a war zone: memes, polls, someone's carefully neutral 'both leads are great!!' that fools nobody." },
    { n: "Sophia has already posted a one-page plan in the chat: timeline, roles, a Gantt chart. Kenji reacted with seven fire emojis." },
    { th: "One hour. One move. What do I do with it?" },
    { choice: [
      { t: "Post your own vision in the chat: short, human, a bit funny.", add: { confidence: 1 },
        then: [{ check: { stat: 'confidence', dc: 55, label: 'Confidence',
          pass: [{ n: "Four lines and a photo of the kopitiam uncle giving a thumbs up. It gets 41 likes in ten minutes. Someone replies 'finally, a leader with snacks'." }, { inc: 'vote_bonus' }],
          fail: [{ n: "You write and delete it six times. What you post at 9:47 has a typo in Harbourline. Alex replies with a single skull emoji." }] } }] },
      { t: "Buy kopi for everyone in the hall. S$90 of pure politics.", cost: { money: 90 }, inc: 'vote_bonus',
        then: [{ n: "Ninety kopis on four trays. The uncle at the stall gives you a look that says he's seen elections before." }, { c: 'menon', t: "(passing) Bribery. Classic. Effective. Disappointing." }] },
      { t: "Talk to the undecided people one by one.", req: { career: 26 }, inc: 'vote_bonus', add: { energy: -4 },
        then: [{ n: "Twelve conversations in fifty minutes. You don't pitch. You ask each person what they want from the project. Eight of them say nobody's asked them that before." }] },
      { t: "Do nothing. Let the week speak for itself.", add: { energy: 4 },
        then: [{ th: "If I need a stunt to win, I didn't really win." }] }
    ], q: "One hour before the vote" },
    { go: 'vote' }
  ]
});
