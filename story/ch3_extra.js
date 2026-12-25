/* Chapter 3 — Part F: the project team's first real meeting (Monday), offer-day lunch where friends get their own
   wins and losses (Thursday), and the Venture Sprint pitch competition (Friday morning: prize money, an angel investor). */
STORY.scenes(3, {
  team_mtg: [
    { fade: "Monday|Library room 4.2 · 11:00 a.m." },
    { place: 'library' },
    { n: "First real project meeting. Harbourline's brief on the screen: increase, hold or reduce the stake in Pinnacle Pay. First deliverable due Friday: a two-page issue tree and a plan." },
    { if: "S.flags.team_merge || S.flags.alex_team==='merged'", then: [
      { n: "Nine people, two leads, one whiteboard. Sophia has colour-coded the meeting agenda. You have brought snacks, per Rule 3." },
      { c: 'sophia', e: 'neutral', t: "Item one: we split into two workstreams. I take the numbers, you take the story. Objections?" }
    ], else: [
      { if: "S.flags.team_kenji==='you'", then: [{ c: 'kenji', t: "I've finished the model. Version one. It has forty-one tabs. The forty-first is called 'Do Not Open'." }] },
      { if: "S.flags.team_val==='you'", then: [{ c: 'valentina', t: "And I've finished the mood board. It's mostly gold. Gold means trust. Also it's my favourite colour." }] },
      { if: "S.flags.team_underdog", then: [{ c: 'omar', t: "I drew the whole case as one diagram over the weekend. It's on the back of a rent bill. I hope that's acceptable." }, { c: 'lena', t: "And I've summarised the Vietnam filings. There's something odd about the directors." }, { set: { lena_directors: true } }] },
      { if: "S.flags.team_short", then: [{ n: "Two new teammates arrive, assigned by the programme office: a quiet engineer named Wei and a very loud ex-salesman named Bruno, who immediately calls you 'boss'." }] }
    ] },
    { n: "Twenty minutes in, the first fight. Someone wants to build the whole recommendation around growth. Someone else thinks that's ignoring the obvious problem in the footnotes." },
    { if: "S.flags.team_kenji==='you' && S.flags.team_val==='you'", then: [{ c: 'kenji', t: "The numbers say growth." }, { c: 'valentina', t: "The numbers are boring, darling. The story is the scandal." }, { c: 'kenji', t: "There's no scandal. There's a footnote." }, { c: 'valentina', t: "Every scandal starts as a footnote." }] },
    { choice: [
      { t: "Make a call as the lead: the footnote goes on page one.", add: { confidence: 2, career: 1 }, set: { team_call: 'governance' },
        then: [{ n: "Silence. Then nods. Someone writes 'RELATED-PARTY REVENUE' in huge letters at the top of the whiteboard. It feels like crossing a line you can't uncross." }] },
      { t: "Split the difference: growth story, with risks in an appendix.", add: { career: 1 }, set: { team_call: 'balanced' },
        then: [{ n: "Everyone is mildly unhappy, which in group projects is called consensus." }] },
      { t: "Ask everyone to argue the opposite side for five minutes.", req: { grades: 55 }, add: { career: 2, grades: 1 }, set: { team_call: 'debate' }, tag: "Leadership",
        then: [{ n: "Kenji argues for scandal. Valentina argues for spreadsheets. It's hilarious, then useful, then genuinely brilliant. You learn more in five minutes than in the last hour." }, { memory: { id: 'flip', t: "Argue the other side", d: "Kenji for scandal. Valentina for spreadsheets." } }] }
    ] },
    { if: "S.flags.lena_directors", then: [{ th: "Lena found something odd about the Vietnam directors. So did Priya. That's not a coincidence." }] },
    { n: "Afterwards, a junior from Harbourline emails: they'd 'love an informal look' at the team's direction before Friday. Very friendly. Very fast. Very interested." },
    { go: 'c3_fair' }
  ],

  offer_lunch: [
    { fade: "Thursday|Lunch · The hawker centre" },
    { place: 'hawker' },
    { n: "Offer-day lunch. The whole crew at two pushed-together tables, a mountain of chicken rice, and phones face-up so everyone can show their news." },
    { if: "S.flags.internship==='ib' || S.flags.internship==='sp' || S.flags.internship==='tech' || S.flags.internship==='ai'", then: [{ n: "When you show yours, the table erupts. Valentina stands on her chair. A hawker uncle claps without knowing why." }] },
    { if: "S.flags.internship==='hawkr'", then: [{ n: "When you say 'Hawkr, no salary, 1%', there's a pause, then Alex starts a slow clap that nobody else joins and then everybody joins." }] },
    { if: "S.flags.internship==='none' || !S.flags.internship", then: [{ n: "You show a GIF of a dog in a raincoat. Maya hugs you so hard you briefly see stars." }] },
    { n: "Then everybody else's news, one by one." },
    { c: 'maya', e: 'laugh', t: "Tessera! Events-and-partnerships intern. They want me to plan their regional launch party. I'm going to make it the best party Singapore has ever seen. Mummy says it isn't a real job. Mummy can come to the party." },
    { c: 'valentina', t: "Lumen AI! Inès says I'm 'chaos with a plan'. I'm putting it on my business cards." },
    { if: "S.flags.internship==='ai'", then: [{ c: 'valentina', t: "And now we're colleagues, darling. I'm going to sit next to you and talk constantly." }] },
    { c: 'kenji', t: "Crane Whitfield rejected me." },
    { n: "The table goes quiet. Kenji pushes his rice around. 'Victor said I was too slow in the interview. I built the best model in the room. He said nobody reads the model.'" },
    { choice: [
      { t: "\"Kenji, you belong somewhere that reads the model. Lumen. Strand. Somewhere that wants a brain like yours.\"", add: { career: 1 }, set: { kenji_comforted: true },
        then: [{ c: 'kenji', t: "...Somewhere that reads the model. I like that. I'll make a matrix of them." }, { n: "And he does, right there, on a napkin. Everyone helps. By dessert, Kenji has three firms to email and is smiling again." }] },
      { t: "Make him laugh: re-enact Victor timing your DCF.", add: { confidence: 1 }, set: { kenji_comforted: true },
        then: [{ n: "Your Victor impression — the watch tap, the 'eighty-one seconds' — is so accurate that Kenji laughs rice out of his nose. It's disgusting. It's the best moment of the week." }] },
      { t: "Offer to introduce him to Daniel at Strand & Pike.", if: "S.flags.met_daniel", add: { career: 1 }, set: { kenji_comforted: 'intro' },
        then: [{ c: 'kenji', t: "You'd do that? For me? ...I'll prepare a deck. About myself. With a fanfare." }] }
    ] },
    { if: "S.flags.alex_team==='sophia' || S.flags.alex_team==='merged'", then: [{ n: "Sophia arrives late, sits at the end, and says nothing about the Harbourline call everyone knows she got. Alex slides her a plate of chicken rice without looking at her. She eats it without looking at him." }] },
    { if: "S.flags.dragon_boat", then: [{ n: "Jun Hao, it emerges, got an offer from a logistics company and turned it down to stay with the dragon-boat team for the regatta. Nobody understands this. Maya, apparently, completely understands it." }] },
    { n: "The bill arrives. S$64 for nine people. Nobody fights over it. Somehow, in two weeks, you've become the kind of friends who just split it." },
    { add: { money: -8 } },
    { go: 'c3_thunight' }
  ],

  pitch_comp: [
    { fade: "Friday|Venture Sprint · 10:00 a.m." },
    { place: 'hall' },
    { n: "The Venture Sprint: the school's start-up pitch competition. Three minutes, three judges, one S$5,000 prize. The hall is half full of students and half full of people who look like they own yachts." },
    { n: "The judges: a venture capitalist in a fleece vest, a hawker-chain founder in a polo shirt, and — of course — Marcus Wee, front row centre, applauding everyone a little too warmly." },
    { if: "S.flags.chilli_order==='won' || S.flags.kitchen_deal", then: [{ c: 'noah', e: 'shy', t: "So I may have entered Noah's Ark Chilli. And I may need a co-presenter. Who's good at talking. Who isn't me." }, { set: { pitch_entry: 'chilli' } }], else: [
      { if: "S.flags.o_hk || S.flags.hawkr_help || S.flags.alex_hawkr", then: [{ c: 'alex', e: 'smile', t: "Bee and Dev entered Hawkr. Bee has stage fright. Dev has 'engineer voice'. Please. I'm begging. Co-pitch with me." }, { set: { pitch_entry: 'hawkr' } }] }
    ] },
    { if: "!S.flags.pitch_entry", then: [
      { n: "You're here as an audience member, which turns out to be its own sport: free coffee, live gossip, and watching Kenji ask a founder a question so precise the founder visibly ages." },
      { choice: [
        { t: "Introduce yourself to the venture capitalist afterwards.", add: { career: 2 }, set: { vc_contact: true },
          then: [{ n: "Her name is Adaeze. She's funny, ferocious, and tells you that the best founders she's backed were all 'the person at the party who asked how the party made money'. You decide to be that person." }] },
        { t: "Ask the hawker-chain founder for career advice.", add: { confidence: 2 },
          then: [{ n: "He started with one stall at nineteen and now has forty. His advice: 'Taste everything. Trust nobody's numbers. Pay your suppliers on time.' You write it on your hand." }] }
      ] },
      { go: 'c3_friday' }
    ] },
    { n: "Backstage. Your heart is going like a dragon-boat drum. Your co-presenter looks worse." },
    { choice: [
      { t: "Open with a story, then the numbers.", add: { confidence: 1 },
        then: [{ check: { stat: 'confidence', dc: 55, label: 'Confidence',
          pass: [{ n: "You start with Rosie's husband, thirty-one years at the wok, or with Valentina's declined card at karaoke. The room goes quiet in the good way. Then the numbers land on people who are already listening." }, { inc: 'pitch_pts' }],
          fail: [{ n: "The story runs long. You see the timer turn red at 2:40 and have to cram every number into twenty seconds. It's... not great." }] } }] },
      { t: "Lead with the numbers: margins, orders, growth.", add: { career: 1 },
        then: [{ check: { stat: 'career', dc: 36, label: 'Career',
          pass: [{ n: "Clean, tight, every number defensible. The venture capitalist stops scrolling her phone at slide two." }, { inc: 'pitch_pts' }],
          fail: [{ n: "The numbers are right, but they come out flat. The hawker-chain founder politely stifles a yawn." }] } }] }
    ] },
    { n: "Q&A. The venture capitalist goes first. 'What happens when a big player copies you?'" },
    { choice: [
      { t: "\"They can copy the product. They can't copy the relationships.\"", inc: 'pitch_pts' },
      { t: "\"We'll move faster than them.\"", then: [{ n: "'Everyone says that,' she says, not unkindly." }] }
    ] },
    { n: "Then Marcus raises his hand. 'Lovely pitch. Quick question for the presenter, not the company: you've been asking about related-party revenue at Pinnacle. Do you think founders should be judged by their footnotes?'" },
    { n: "The hall goes very still. It is, very clearly, not a question about the pitch." },
    { choice: [
      { t: "\"I think everyone should be judged by what's true, sir. Footnotes included.\"", req: { confidence: 54 }, add: { confidence: 3 }, inc: 'pitch_pts', set: { public_answer: 'brave' }, tag: "Integrity",
        then: [{ n: "A beat. Then someone at the back starts clapping. Then more. Marcus smiles and claps too, exactly as long as everyone else, not one second more." }] },
      { t: "\"I'm here to talk about chilli, sir.\" Smile.", add: { 'noah.friendship': 1 }, inc: 'pitch_pts', set: { public_answer: 'deflect' },
        then: [{ n: "Laughter. Even the venture capitalist grins. Marcus laughs loudest of all. You've survived, and given him nothing." }] },
      { t: "Freeze.", add: { confidence: -3 }, set: { public_answer: 'froze' } }
    ] },
    { run: "S.flags.sprint_win = (S.flags.pitch_pts||0) >= 2;" },
    { if: "S.flags.sprint_win", then: [
      { n: "The results. Third place: a drone company. Second: a skincare brand for men 'who don't know they need skincare'. First place..." },
      { n: "Your co-presenter screams. You hear it before you hear the name. S$5,000, a giant cardboard cheque, and a photo where you're both blinking." },
      { if: "S.flags.pitch_entry==='chilli'", then: [{ c: 'noah', e: 'laugh', t: "FIVE THOUSAND. I can pay Rosie six months' rent. I can buy a real extractor. I can buy LABELS THAT AREN'T NAPKINS." }, { n: "Noah insists on giving you a cut. You split it: S$1,000 for you, the rest for the business." }, { add: { money: 1000, 'noah.trust': 5 } }, { set: { chilli_prize: true } }] },
      { if: "S.flags.pitch_entry==='hawkr'", then: [{ c: 'alex', e: 'laugh', t: "FOUR MORE MONTHS OF RUNWAY. Bee is crying. Dev is crying. I'm crying. Are you crying? You should be crying." }, { n: "Bee insists you take S$1,000 for your trouble. You try to refuse. Bee is stronger than she looks." }, { add: { money: 1000, 'alex.trust': 4 } }, { set: { hawkr_prize: true } }] },
      { n: "Afterwards, the venture capitalist hands you her card. 'If you ever start something of your own, I want to be the first call.'" },
      { set: { vc_contact: true } },
      { memory: { id: 'sprint', t: "The giant cardboard cheque", d: "First place at the Venture Sprint. Both of you blinking." } }
    ], else: [
      { n: "Third place: a drone company. Second: your team, by one point. First: a skincare brand for men 'who don't know they need skincare'." },
      { n: "No cheque. But the hawker-chain founder finds you afterwards and orders a hundred jars, or signs up for Hawkr on the spot. 'The pitch was average,' he says. 'The product isn't.'" },
      { add: { 'noah.trust': 2, 'alex.trust': 2 } }
    ] },
    { go: 'c3_friday' }
  ]
});
