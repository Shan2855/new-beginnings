/* Chapter 6 — Part B: sector-specific preparation for players who accepted a Chapter 3 offer (no re-applying),
   the Pinnacle Pay paperwork (handled ethically or not), Hawkr's seed round (stipend only if it closes), a commitment
   test (Harbourline, if the history supports it, or terms/renegotiation), clean withdrawal, and late options. */
STORY.scenes(6, {
  c6_sp: [
    { fade: "14 March|Strand & Pike · Problem-solving day" },
    { place: 'office' },
    { n: "Strand & Pike's Singapore office: glass, plants that are definitely real, and a coffee machine that Daniel greets like an old enemy." },
    { c: 'daniel', t: "As promised. Terrible coffee. First-day tradition, a few months early. Meera's running the case. She's nicer than me. She hides it better." },
    { if: "S.flags.c6_sector_prep==='cases'", then: [{ th: "Twenty practice cases with Sophia glaring at me. My brain does structure on its own now. Like a reflex. Like sneezing." }] },
    { n: "Twelve future interns around a long table. Name cards. A tray of kueh. A girl from the other MBA programme already has her laptop open and three highlighters lined up like surgical instruments. You recognise the energy. You used to be the energy." },
    { c: 'meera', t: "A Malaysian clinic chain. Forty clinics. Profits in Malaysia have fallen for two years. The CEO wants to open twenty clinics in Singapore. Where do you start?" },
    { choice: [
      { t: "“Before Singapore: why are Malaysian profits falling? If it's a problem in how they run clinics, expansion exports the problem.”", add: { career: 2 }, inc: ['c6p', 'c6p'], set: { c6_sp_case: 'root' },
        then: [{ c: 'meera', t: "Yes. Most candidates run straight at the shiny question. The CEO's question is rarely the client's real problem." }] },
      { t: "“Size the Singapore market: how many patients, what they pay, how many clinics already compete.”", add: { grades: 1 }, inc: 'c6p', set: { c6_sp_case: 'size' },
        then: [{ c: 'meera', t: "Reasonable. But you've accepted the premise that expansion is the answer. Have you checked?" }] },
      { t: "“Acquire a Singapore chain. It's faster than building.”", set: { c6_sp_case: 'jump' },
        then: [{ c: 'meera', t: "That's a solution. I haven't heard the problem yet. Neither have you." }] }
    ], q: "The clinic chain" },
    { n: "Twenty minutes later you've estimated the Singapore opportunity. Meera taps your adoption assumption with one finger." },
    { c: 'meera', t: "You assume a quarter of patients switch clinics within a year. Singaporeans stay with their family GP for decades. That number is fantasy." },
    { choice: [
      { t: "Concede the assumption, show what happens if it's a tenth, and say whether the answer still holds.", add: { confidence: 2 }, inc: ['c6p', 'c6p'], set: { c6_sp_push: 'flex' },
        then: [{ c: 'meera', t: "At a tenth, it's still worth doing in two neighbourhoods but not twenty clinics. Good. You changed your mind for a reason. That's the job." }] },
      { t: "Apologise and drop the number entirely.", add: { confidence: -1 }, set: { c6_sp_push: 'fold' },
        then: [{ c: 'meera', t: "Don't drop it. Fix it. A partner pushing back is not a partner asking you to give up." }] },
      { t: "Defend it firmly. You did the research.", add: { confidence: 1 }, inc: 'c6p', set: { c6_sp_push: 'defend' },
        then: [{ c: 'meera', t: "Conviction is good. Show me the research and I'll believe you. Without it, it's volume." }] }
    ], q: "Meera's pushback" },
    { c: 'daniel', t: "Last bit of admin. Staffing preference for your summer. You'll get your first or second choice, probably." },
    { choice: [
      { t: "Healthcare. Today's case was the most alive you've felt in a room all year.", add: { career: 1 }, set: { c6_sp_practice: 'health' } },
      { t: "Public sector. Big problems, real stakes, terrible coffee everywhere.", add: { confidence: 1 }, set: { c6_sp_practice: 'public' } },
      { t: "Tech and digital. Learn the language the next decade speaks.", add: { career: 1 }, set: { c6_sp_practice: 'digital' } }
    ], q: "Your staffing preference" },
    { place: 'satay' },
    { n: "Afterwards, Daniel takes the interns-to-be for satay. Over the third stick, he becomes honest in the way tired people do." },
    { c: 'daniel', t: "Ask me one real question. Not 'what's the culture like'. A real one." },
    { choice: [
      { t: "“How do people here protect their evenings and still do good work?”", add: { energy: 2 }, set: { c6_sp_q: 'hours' },
        then: [{ c: 'daniel', t: "They say no early, in writing, with a reason. And they don't apologise for having a life. Took me four years to learn that. You can have it free." }] },
      { t: "“How do I get staffed on the cases that matter?”", add: { career: 2 }, set: { c6_sp_q: 'staffing' },
        then: [{ c: 'daniel', t: "Be the person whose slides never need checking twice. Then tell the staffing team what you want. They're people. Bring them kopi." }] },
      { t: "“What do you wish someone had told you in your first summer?”", add: { confidence: 1, career: 1 }, set: { c6_sp_q: 'wish' },
        then: [{ c: 'daniel', t: "That being kind to the analyst at 11 p.m. matters more than being brilliant at 11 a.m. They remember. Everyone remembers." }] }
    ], q: "One real question" },
    { go: 'c6_temptation' }
  ],

  c6_ib: [
    { fade: "2 March|Crane Whitfield · 8:00 a.m." },
    { place: 'office' },
    { n: "A windowless room, eight candidates-turned-interns, eight laptops, and an associate with a stopwatch and the warmth of a filing cabinet. Three hours. One model. Go." },
    { if: "S.flags.c6_sector_prep==='course' || S.flags.c6_sector_prep==='kenji'", then: [{ th: "Income statement, balance sheet, cash flow. Link, link, link. My fingers know this now." }] },
    { n: "Question one of the written section: “Depreciation rises by S$10. The tax rate is 20%. Walk through the three statements.”" },
    { choice: [
      { t: "“Net income falls S$8. Add back the S$10 non-cash charge: cash rises S$2, thanks to the tax saving. Equipment falls S$10, equity falls S$8, cash up S$2. It balances.”", add: { grades: 2 }, inc: ['c6p', 'c6p'], set: { c6_ib_test: 'right' } },
      { t: "“Net income falls S$10 and cash falls S$10.”", set: { c6_ib_test: 'wrong' },
        then: [{ th: "Wait. Depreciation isn't cash. And tax... I'll come back to it. I won't come back to it." }] },
      { t: "“Nothing changes. Depreciation is non-cash.”", inc: 'c6p', set: { c6_ib_test: 'half' },
        then: [{ th: "Half right. It's non-cash, but tax is very much cash. Ugh." }] }
    ], q: "The depreciation question" },
    { n: "Two hours in, your balance sheet is out by S$1,240. The associate's stopwatch is very loud." },
    { choice: [
      { t: "Trace the cash flow statement line by line until you find the broken link.", add: { energy: -3 }, inc: ['c6p', 'c6p'], set: { c6_ib_model: 'traced' },
        then: [{ n: "Twenty-two minutes. A sign error in working capital. The balance check turns to zero. You nearly cheer. You don't. You're a professional. You do a very small fist." }] },
      { t: "Hard-code a plug so it balances, and move on.", set: { c6_ib_model: 'plug' },
        then: [{ n: "It balances. For about four minutes, until the associate scrolls to the cell with a typed-in number." }, { c: 'victor', t: "(later) A plug is a lie with a cell reference. Don't do it in June. Don't do it ever." }] },
      { t: "Finish the rest of the model first, then come back to the error.", inc: 'c6p', set: { c6_ib_model: 'later' },
        then: [{ n: "You finish everything else with eight minutes to spare and find the error in six. Tight. Sweaty. Done." }] }
    ], q: "It doesn't balance" },
    { place: 'cafe' },
    { n: "At 11:00 exactly the associate says 'stop'. Eight people lift their hands off eight keyboards like pianists at the end of a concert nobody enjoyed. Someone in the corner whispers 'my circularity broke' and nobody has the heart to ask." },
    { n: "Afterwards, Victor buys you coffee personally, which you're told has happened twice in recorded history." },
    { c: 'victor', t: "Summer analysts here work some weekends. Most weekends, in a busy month. If that's a problem, tell me now, not in July." },
    { choice: [
      { t: "Name your one non-negotiable clearly, early, and offer to make up the time.", add: { confidence: 2 }, set: { c6_ib_boundary: 'clear' },
        then: [{ c: 'victor', t: "One protected thing, said in March, with a plan. That's not a problem. That's management. Most people just disappear and apologise later." }] },
      { t: "“No problem at all.”", add: { career: 1, energy: -2 }, set: { c6_ib_boundary: 'none' },
        then: [{ c: 'victor', t: "Everyone says that in March. Let's see what you say in July." }] },
      { t: "Ask how the team protects people from burning out.", add: { career: 1, confidence: 1 }, set: { c6_ib_boundary: 'asked' },
        then: [{ c: 'victor', t: "Nobody asks that. We have a rule: one protected weekend a month, and I enforce it. Badly. But I enforce it." }] }
    ], q: "Victor's question" },
    { go: 'c6_temptation' }
  ],

  c6_ai: [
    { fade: "April|Lumen AI · Sprint, day one" },
    { place: 'startup_loft' },
    { n: "Lumen AI has moved into a bigger loft. More bean bags. Same espresso machine, now wearing a name tag that says 'FOOTNOTE ELEVEN' in Inès's handwriting." },
    { c: 'ines', t: "Two days. A hospital group wants our model to sort GP referral letters: urgent, soon, routine. Their nurses currently do it by hand. Tell me what we build first." },
    { if: "S.flags.c6_sector_prep==='users'", then: [{ th: "Joy at the polyclinic said: the danger isn't the slow letters. It's the urgent one that looks routine. Start there." }] },
    { choice: [
      { t: "One department first, the model suggests a category, and a nurse confirms every letter. Measure missed urgent cases above everything.", add: { career: 2 }, inc: ['c6p', 'c6p'], set: { c6_ai_scope: 'safe' },
        then: [{ c: 'ines', t: "Human in the loop, one department, the right failure metric. That's a pilot a hospital can say yes to. Bien." }] },
      { t: "All departments at once. Go big or go home.", set: { c6_ai_scope: 'big' },
        then: [{ c: 'ines', t: "And when it misses one urgent cardiology letter in week one, the whole hospital says no forever. Smaller." }] },
      { t: "Wait until the model is near-perfect before showing anyone.", inc: 'c6p', set: { c6_ai_scope: 'wait' },
        then: [{ c: 'ines', t: "Perfect never arrives. Safe and useful arrives. Aim for that." }] }
    ], q: "What to build first" },
    { n: "By the evening of day one, the whiteboard is a battlefield of arrows and sticky notes. Someone has drawn the hospital as a castle. Someone else has drawn the model as a dragon. Inès has drawn a small coffee cup in the corner and labelled it 'actual priority'." },
    { n: "Day two. An engineer named Faisal has an idea. 'My cousin works at another hospital. She can send us real referral letters tonight. We'll just delete the names.'" },
    { choice: [
      { t: "“No. Only data the hospital provides under an agreement, properly de-identified. Deleting names isn't enough.”", add: { confidence: 1 }, inc: ['c6p', 'c6p'], set: { c6_ai_data: 'proper' },
        then: [{ c: 'ines', t: "(overhearing) Correct. Faisal, I love your energy. I will hate the lawsuit. We do this properly or not at all." }] },
      { t: "“Ask Inès first.”", inc: 'c6p', set: { c6_ai_data: 'ask' },
        then: [{ c: 'ines', t: "Thank you for asking. The answer is no. Patient data comes through agreements, not cousins." }] },
      { t: "“It'll speed us up. Let's do it.”", add: { confidence: -2 }, set: { c6_ai_data: 'risky' },
        then: [{ c: 'ines', t: "Stop. Both of you. That's someone's medical history. Names are not the only thing that identifies a person." }, { th: "She's right. I knew she was right before she said it." }] }
    ], q: "Faisal's shortcut" },
    { n: "On the way out, Inès hands you a document: your option grant. 0.05%, four-year vesting, one-year cliff." },
    { choice: [
      { t: "Ask what happens to the options if you don't return full-time.", add: { grades: 1 }, set: { c6_ai_options: 'asked' },
        then: [{ c: 'ines', t: "With a one-year cliff and a ten-week internship? Honestly, nothing vests unless you come back. I'd rather you know now than feel tricked in August." }, { th: "So the options are a promise, not a payment. Good to know before I start dreaming about flats." }] },
      { t: "Sign it without reading too carefully. It's options. What could go wrong?", set: { c6_ai_options: 'signed' },
        then: [{ th: "Probably nothing. Probably. I should read the vesting section later. I write 'later' on a sticky note and lose the sticky note." }] },
      { t: "Ask, politely, whether the grant could be a little larger.", req: { confidence: 52 }, set: { c6_ai_options: 'negotiated' }, tag: "Negotiate",
        then: [{ check: { stat: ['confidence', 'career'], dc: 45, label: 'Confidence + Career',
          pass: [{ c: 'ines', t: "Ha. You asked nicely, with a reason. 0.07%. Don't tell Faisal." }, { add: { confidence: 2 } }],
          fail: [{ c: 'ines', t: "Not this year. But I like that you asked. Ask again when you have more leverage." }] } }] }
    ], q: "The option grant" },
    { go: 'c6_temptation' }
  ],

  c6_tech: [
    { fade: "April|Tessera · PRD review" },
    { place: 'office' },
    { n: "Hana reviews your one-page product document in a meeting room with a view of the whole bay and a bowl of fruit nobody eats. She has printed it. She has written in the margins. In green ink." },
    { if: "S.flags.c6_sector_prep==='users'", then: [{ c: 'hana', t: "Eleven group interviews at hawker centres. The uncle who wants everyone to pay 'like a gentleman' is now my favourite user persona." }] },
    { c: 'hana', t: "One question. How will you know version one worked?" },
    { choice: [
      { t: "“Groups who split once split again within fourteen days.”", add: { grades: 1 }, inc: ['c6p', 'c6p'], set: { c6_tech_metric: 'repeat' },
        then: [{ c: 'hana', t: "Repeat use. Yes. It tells you whether the product earned a second chance." }] },
      { t: "“Time to settle a bill drops below a minute.”", inc: 'c6p', set: { c6_tech_metric: 'speed' },
        then: [{ c: 'hana', t: "Good as a supporting metric. Fast and unused is still unused." }] },
      { t: "“Downloads in the first month.”", set: { c6_tech_metric: 'downloads' },
        then: [{ c: 'hana', t: "Downloads tell you about marketing. Coming back tells you about the product. We had this conversation in your interview." }, { th: "We did. She remembers. Of course she remembers." }] }
    ], q: "The success metric" },
    { n: "Hana writes something in the margin in green. You cannot read it upside down. You will think about it for the rest of the week." },
    { n: "An engineer named Priyanka joins the call. 'Your v1 scans crumpled hawker receipts with OCR. That's six weeks of work. Minimum.'" },
    { choice: [
      { t: "Cut scope: manual entry first, receipt scanning later.", add: { career: 1 }, inc: ['c6p', 'c6p'], set: { c6_tech_scope: 'cut' },
        then: [{ c: 'hana', t: "The smallest thing that's still useful. You said it in your interview. Now you've done it." }] },
      { t: "Ask Priyanka what she could build in two weeks.", add: { career: 2 }, inc: ['c6p', 'c6p'], set: { c6_tech_scope: 'ask' },
        then: [{ n: "Priyanka blinks, then sketches something better than your plan in four minutes. You make sure her name is on the next version of the document." }] },
      { t: "Insist. The scanning is the magic.", set: { c6_tech_scope: 'insist' },
        then: [{ c: 'hana', t: "Magic that ships in August helps nobody in June. Let's talk about this in your first week." }] }
    ], q: "The engineer's pushback" },
    { c: 'hana', t: "Last thing. Team matching. Three teams want summer interns." },
    { choice: [
      { t: "Payments: high stakes, real money, strict rules.", add: { career: 1 }, set: { c6_tech_team: 'payments' } },
      { t: "Maps and local: hawker centres, buses, neighbourhood life.", add: { confidence: 1 }, set: { c6_tech_team: 'local' } },
      { t: "Trust and safety: scams, fraud, protecting users.", add: { grades: 1 }, set: { c6_tech_team: 'trust' } }
    ], q: "Team matching" },
    { go: 'c6_temptation' }
  ],

  c6_temptation: [
    { fade: "Late March|An email you didn't expect" },
    { place: 'bedroom' },
    { if: "S.flags.hl_call || S.flags.c4_hl_interest==='transparent' || S.flags.insight_week==='yes' || S.flags.insight_week==='maybe'", then: [
      { sms: 'grace', t: "Grace Lee, Harbourline. An unexpected opening in our summer class. I know you've accepted elsewhere, and I would never ask anyone to break a commitment lightly. If circumstances change, call me. If not, I'll respect that more than you'd think." },
      { th: "Harbourline. The internship everyone wanted in week one. Ten and a half thousand a month. And I gave my word to someone else." },
      { choice: [
        { t: "Decline graciously. You gave your word, and you meant it.", add: { confidence: 2, career: 1 }, set: { c6_hl_reply: 'declined' },
          then: [{ sms: 'grace', t: "Understood. Honestly, that's the answer I'd have given at your age, if I'd been braver. Let's talk about full-time next year." }] },
        { t: "Call your firm, explain honestly, return the signing bonus, and withdraw to take Harbourline.", set: { c6_hl_reply: 'switched' },
          run: "var F=S.flags, o=F.internship, b=({sp:1500,ib:3000,tech:2000,ai:0}[o]||0)+(F.bonus_extra||0); var p=Math.min(S.stats.money,b); S.stats.money-=p; F.c6_bonus_owed=b-p; F.c6_withdrew_from=o; F.c6_withdrew=true; F.internship='hl'; F.c6_job='hl';",
          then: [
            { n: "The call is the hardest twelve minutes of your year. You don't make up an excuse. You say what happened, apologise for the inconvenience, and offer to return the signing bonus in full." },
            { if: "S.flags.c6_bonus_owed > 0", then: [{ n: "You transfer what you can today and agree a written schedule for the rest from your summer pay. They accept. It isn't comfortable. It's honest." }] },
            { if: "S.flags.c6_withdrew_from==='sp'", then: [{ sms: 'daniel', t: "Disappointed, not angry. You called instead of emailing, and you were straight with me. That counts. Good luck. The coffee there is better, sadly." }] },
            { if: "S.flags.c6_withdrew_from==='ib'", then: [{ sms: 'victor', t: "Noted. You called. Most people send a two-line email at midnight. I won't forget either thing." }] },
            { if: "S.flags.c6_withdrew_from==='ai'", then: [{ sms: 'ines', t: "Merde. Okay. Thank you for telling me yourself. Go learn things. Come back and build with me one day." }] },
            { if: "S.flags.c6_withdrew_from==='tech'", then: [{ sms: 'hana', t: "Thank you for the honest call. It's a loss for us. I'll make sure your PRD stays on the whiteboard." }] },
            { sms: 'grace', t: "Welcome to Harbourline. I appreciate how you handled the other firm. It tells me more than your interview did." },
            { add: { career: 3, confidence: -1 } }
          ] },
        { t: "Ask Grace to stay in touch for full-time recruiting next year.", add: { career: 2 }, set: { c6_hl_reply: 'later' },
          then: [{ sms: 'grace', t: "Gladly. Have a wonderful summer. Learn things. Come and tell me what they were." }] }
      ], q: "Harbourline calls" }
    ], else: [
      { n: "An email from your future firm: 'Please confirm your start date and working arrangements.' A form with three boxes. One of them says 'Anything else?'" },
      { th: "Anything else. The most dangerous box on any form." },
      { choice: [
        { t: "Confirm everything as offered. Simple is good.", add: { energy: 1 }, set: { c6_terms: 'as_offered' },
          then: [{ n: "Two clicks. A confirmation email. A calendar invite for 9 a.m. on your first day. It's real now." }] },
        { t: "Ask, politely and with a reason, for one protected evening a week.", add: { confidence: 2 }, set: { c6_terms: 'evening' },
          then: [{ check: { stat: 'confidence', dc: 50, label: 'Confidence',
            pass: [{ n: "The reply: 'Of course. Thank you for flagging early. Let your manager know which evening.' Asking was the hardest part." }, { set: { c6_terms_ok: true } }],
            fail: [{ n: "The reply: 'We can't guarantee this, but your manager will try.' Not a yes. Not a no. A start." }] } }] },
        { t: "Ask whether you could start one week later, to rest after finals.", set: { c6_terms: 'later' },
          then: [{ check: { stat: ['confidence', 'career'], dc: 45, label: 'Confidence + Career',
            pass: [{ n: "'We can do that. Enjoy the week.' A whole week. You almost forward it to Mum." }, { add: { energy: 3 } }, { set: { c6_terms_ok: true } }],
            fail: [{ n: "'Unfortunately the start date is fixed for the whole intern class.' Fair. You asked. Nothing lost." }] } }] }
      ], q: "Anything else?" }
    ] },
    { go: 'c6_thread' }
  ],

  c6_pp: [
    { fade: "March|Bugis · The onboarding pack" },
    { place: 'bedroom' },
    { n: "Forty-one pages. You finally read them. On page 33, Clause 7: Confidentiality." },
    { n: "“The Employee shall not disclose to any person, authority, regulator or body any information concerning the Company or its affiliates, including information obtained prior to the commencement of employment, and shall not make any statement that may reasonably be regarded as disparaging...”" },
    { th: "'Including information obtained prior to employment.' That's not protecting trade secrets. That's every conversation I've ever had about footnote eleven." },
    { if: "S.flags.c6_elective==='negotiation'", then: [{ th: "Week three of Negotiation Lab: never sign the first draft of anything written entirely by the other side." }] },
    { choice: [
      { t: "Take it to Wendy and the law school's free advice clinic before signing.", add: { grades: 1 }, inc: 'c6p', set: { c6_pp_clause: 'review' },
        then: [
          { place: 'hall' },
          { n: "A volunteer law student and a supervising lawyer read Clause 7 twice. They give you general information, not formal legal advice, and are careful to say so." },
          { n: "'Protecting genuine business secrets is normal,' the lawyer says. 'Wording that tries to stop someone raising concerns with the authorities, or that reaches back to everything you knew before joining, is much broader than usual. Ask them to narrow it, in writing.'" }
        ] },
      { t: "Email Tasha directly and ask to narrow Clause 7.", add: { confidence: 1 }, inc: 'c6p', set: { c6_pp_clause: 'ask' },
        then: [{ me: "(email) Hi Tasha, thank you for the pack. Could Clause 7 be limited to the Company's confidential information obtained during my employment, and confirm it doesn't restrict any disclosure the law permits or protects?", e: 'neutral' }] },
      { t: "Sign it. Everyone signs these. It's boilerplate.", add: { confidence: -1 }, set: { c6_pp_clause: 'signed' },
        then: [{ n: "You sign, scan, send. Tasha replies with a smiley face. Something in your stomach doesn't smile back." }] }
    ], q: "Clause 7" },
    { if: "S.flags.c6_pp_clause==='review'", then: [{ me: "(email) Hi Tasha, could Clause 7 be limited to confidential information obtained during my employment, and confirm it doesn't restrict any disclosure the law permits or protects?", e: 'neutral' }] },
    { if: "S.flags.c6_pp_clause==='signed'", go: 'c6_pp_signed' },
    { sms: 'tasha', t: "Hi! Marcus would like to discuss your question personally. He's free for coffee Thursday at 8 a.m. at Tanglin. (Sorry, I just forward things.)" },
    { go: 'c6_pp_marcus' }
  ],

  c6_pp_marcus: [
    { fade: "Thursday|Tanglin · 8:00 a.m." },
    { place: 'club' },
    { n: "Marcus has already ordered for both of you. Eggs Benedict. Of course." },
    { c: 'marcus', t: "Clause 7. Our lawyers are paranoid. They write everything like a hostage note. I've told them a hundred times." },
    { c: 'marcus', t: "Fine. We'll add a line: nothing stops you doing anything the law protects. Done. But your past conversations about my company stay private. That's just courtesy between colleagues. Agreed?" },
    { th: "He gave me the legal part immediately. The 'courtesy' part is the part he actually wants." },
    { choice: [
      { t: "Accept the carve-out in writing, and say plainly you won't agree to anything about what you knew before joining.", add: { confidence: 2 }, inc: 'c6p', set: { c6_pp_terms: 'fair' },
        then: [{ c: 'marcus', t: "...You'd be wasted at most companies. Fine. Tasha will send the revised version." }, { n: "The revised clause arrives that afternoon. You read it three times. It says what it should say." }] },
      { t: "Thank him, and withdraw from the internship. Clearly, politely, today.", add: { confidence: 3 }, set: { c6_pp_terms: 'withdrew', c6_withdrew: true, c6_withdrew_from: 'pp', c6_late_next: 'thread' },
        then: [
          { me: "I appreciate the offer, Marcus. I don't think I'm the right person for this role. I'm withdrawing, and I'll confirm by email today.", e: 'neutral' },
          { c: 'marcus', t: "That's a big decision over eggs." },
          { c: 'marcus', t: "I hope you know what you're walking away from. Most people don't, until later." },
          { n: "He pays without looking at the bill. You send the email from the MRT. Your hands only shake a little." },
          { memory: { id: 'c6_withdraw_pp', t: "Walking away over eggs", d: "You withdrew from Pinnacle Pay, clearly and politely, in person and in writing." } },
          { go: 'c6_late' }
        ] },
      { t: "Agree to the whole thing to keep the peace.", add: { career: 1, confidence: -2 }, set: { c6_pp_terms: 'broad' },
        then: [{ c: 'marcus', t: "Wonderful. Welcome aboard, properly." }, { th: "Did I just agree to stay quiet about things I knew before I'd even started? I think I did." }] }
    ], q: "Marcus's 'courtesy'" },
    { go: 'c6_pp_work' }
  ],

  c6_pp_signed: [
    { fade: "Two weeks later|An elective seminar" },
    { place: 'classroom' },
    { n: "A guest lecturer in your elective puts a slide up: 'Clauses to watch in employment contracts.' The third example is almost word for word your Clause 7." },
    { th: "Oh. Oh no. I signed that." },
    { choice: [
      { t: "Email Tasha asking for written confirmation that the clause doesn't restrict anything the law protects.", add: { confidence: 2 }, inc: 'c6p', set: { c6_pp_terms: 'clarified' },
        then: [{ sms: 'tasha', t: "Hi! Legal confirms nothing in the agreement restricts disclosures permitted or protected by law. Revised letter attached. (Honestly, good catch.)" }] },
      { t: "Withdraw from the internship before it starts. Clearly and politely.", add: { confidence: 3 }, set: { c6_pp_terms: 'withdrew', c6_withdrew: true, c6_withdrew_from: 'pp', c6_late_next: 'thread' },
        then: [{ n: "A phone call to Tasha, then a short, polite email to Marcus. He doesn't reply. Tasha does: 'Understood. Best of luck. (Privately: respect.)'" }, { go: 'c6_late' }] },
      { t: "Leave it. It's probably fine.", set: { c6_pp_terms: 'broad' },
        then: [{ th: "Probably fine. There's that word again." }] }
    ], q: "Signed, then read" },
    { go: 'c6_pp_work' }
  ],

  c6_pp_work: [
    { place: 'office' },
    { sms: 'tasha', t: "Good news! Marcus has personally assigned you to the Vietnam expansion workstream: supplier onboarding and partner payments. Start date 2 June." },
    { th: "The Vietnam supplier. The one Priya can't stop thinking about. Marcus wants me inside that exact room." },
    { choice: [
      { t: "Ask to be placed on a different workstream, explaining you want to avoid any conflict of interest.", add: { confidence: 2 }, inc: 'c6p', set: { c6_pp_stream: 'other' },
        then: [{ sms: 'tasha', t: "Noted. You're on SME merchant onboarding in Singapore instead. Marcus said 'fine' with a full stop. That's a lot, for him." }] },
      { t: "Accept, and promise yourself to keep company work and outside questions completely separate.", inc: 'c6p', set: { c6_pp_stream: 'firewall' },
        then: [{ th: "Rule one: nothing I learn inside Pinnacle leaves Pinnacle. Rule two: nothing I already know gets used inside. I write both rules on a card and keep it in my wallet." }] },
      { t: "Accept enthusiastically. It's the most important project.", add: { career: 2 }, set: { c6_pp_stream: 'vietnam' },
        then: [{ th: "It is the most important project. That's exactly what worries me about why I'm on it." }] }
    ], q: "The Vietnam workstream" },
    { go: 'c6_thread' }
  ],

  c6_hawkr: [
    { fade: "March|Hawkr · Seed round" },
    { place: 'startup_loft' },
    { n: "Hawkr has graduated from a café table to a co-working loft in Bugis, which means a whiteboard, a door that locks, and a kettle Dev has named 'Series A'." },
    { c: 'bee', t: "Third investor meeting this week. If this one says yes, we raise S$1.2 million and everyone gets paid this summer, including you. If not, we keep going on fumes. Fumes are not a business model." },
    { if: "S.flags.c5_hawkr_honest", then: [{ c: 'bee', t: "Also, Uncle Lim told the investor's analyst that 'the honest one' signed him up. Apparently that's you. Apparently that's a selling point." }, { inc: 'hk6' }] },
    { n: "The investor, a precise woman in a linen blazer, leans forward. 'What's your take rate, and how many stalls leave after three months?'" },
    { choice: [
      { t: "Give the real numbers: 15% take rate, 22% of stalls leave within three months, and what you're doing about it.", add: { career: 2, 'alex.trust': 2 }, inc: ['hk6', 'hk6', 'c6p'], set: { c6_hk_answer: 'honest' },
        then: [{ n: "She writes '22%' and circles it. Then she writes 'knows it' and underlines that twice." }] },
      { t: "Round things favourably: “Churn is in the low teens and falling.”", add: { confidence: 1 }, set: { c6_hk_answer: 'spin' },
        then: [{ n: "She asks to see the cohort table. Dev pulls it up. It says twenty-two. The room temperature drops four degrees." }] },
      { t: "Let Bee answer. It's her company.", add: { 'alex.friendship': 1 }, inc: 'hk6', set: { c6_hk_answer: 'bee' },
        then: [{ c: 'bee', t: "Twenty-two percent, mostly older stalls who don't use phones much. We're piloting a printed-receipt mode. Uncle Lim is our test case." }] }
    ], q: "The investor's question" },
    { n: "Two days later, a term sheet. S$1.2 million at a S$6 million valuation. Bee wanted ten. Alex is pacing. Dev is apologising to the kettle." },
    { c: 'alex', e: 'sad', t: "Six. She thinks we're worth six. I think we're worth more. I also think we have five months of cash. Those thoughts are fighting." },
    { choice: [
      { t: "Advise taking it: fair terms from a serious investor beat a dream valuation that never closes.", add: { grades: 1, 'alex.trust': 2 }, inc: ['hk6', 'c6p'], set: { c6_hk_terms: 'take' },
        then: [{ c: 'bee', t: "Okay. Okay. We take it. I'm going to cry. I'm going to cry in the lift so Dev doesn't see." }] },
      { t: "Suggest asking for S$7 million, with a clear reason, and accepting six if she says no.", req: { confidence: 50 }, inc: ['hk6', 'hk6'], add: { confidence: 2 }, set: { c6_hk_terms: 'counter' }, tag: "Negotiate",
        then: [{ check: { stat: ['confidence', 'career'], dc: 48, label: 'Confidence + Career',
          pass: [{ n: "She meets you at S$6.5 million. 'You asked properly, with a reason,' she says. 'Most founders just say a bigger number louder.'" }],
          fail: [{ n: "'Six,' she says pleasantly. 'But I respect the ask.' The deal stays on the table. Nobody's worse off for asking." }] } }] },
      { t: "Tell them to hold out for ten. Believe in the vision.", set: { c6_hk_terms: 'hold' },
        then: [{ n: "Bee writes back asking for ten. The investor replies, kindly, that she'll 'revisit in six months'." }] }
    ], q: "The term sheet" },
    { run: "var F=S.flags; var s=(F.hk6||0) + (F.vc_contact?1:0) + (F.hawkr_prize?1:0) + (F.sprint_win?1:0) + ((F.c5_demo==='straight'||F.c5_demo==='numbers')?1:0) + ((F.c6_sector_prep==='model'||F.c6_sector_prep==='network')?1:0); F.c6_hawkr_raised = F.c6_hk_terms!=='hold' && s>=4;" },
    { if: "S.flags.c6_hawkr_raised", then: [
      { n: "The money lands on a Tuesday. Dev refreshes the bank app eleven times. Bee reads the balance out loud, then sits on the floor." },
      { c: 'bee', t: "Summer stipends. S$1,500 a month from June, for everyone, including you. It's not a bank salary. It's a real one." },
      { c: 'alex', e: 'laugh', t: "WE'RE ALIVE. We're efficiently, officially, legally alive." },
      { choice: [
        { t: "Hug Alex, Bee and Dev in a pile on the loft floor.", add: { 'alex.friendship': 3, confidence: 1 }, set: { c6_hk_moment: 'pile' },
          then: [{ memory: { id: 'c6_hawkr_raise', t: "A pile on the loft floor", d: "Hawkr closed its seed round. Dev cried. So did Bee. So did you, slightly." } }] },
        { t: "Find Alex alone on the fire stairs afterwards.", add: { 'alex.trust': 3 }, run: "if(S.flags.date_with==='alex' && S.rel.alex){ S.rel.alex.romance=Math.min(100,S.rel.alex.romance+2); }", set: { c6_hk_moment: 'stairs' },
          then: [{ c: 'alex', e: 'shy', t: "I kept thinking: if it died, I'd have to find out who I am without it. And now I don't have to. Yet. Thank you for being here for the 'yet'." }] }
      ], q: "The money lands" }
    ], else: [
      { n: "No money this round. The investor says 'come back in six months with three more months of data'. Bee says that's start-up for 'maybe'. Alex says it's start-up for 'ouch'." },
      { c: 'bee', t: "We can't pay stipends this summer. I'm so sorry. I'd understand completely if you need to do something that pays. Please don't stay out of guilt." },
      { choice: [
        { t: "Stay anyway: equity only, and figure out your budget.", add: { 'alex.trust': 3, confidence: 1 }, set: { c6_hk_stay: 'unpaid' },
          then: [{ c: 'alex', e: 'surprised', t: "You're staying. Unpaid. In this economy. You absolute lunatic. Thank you." }] },
        { t: "Withdraw honestly and take a paid summer role. Stay friends with the company.", add: { confidence: 1 }, set: { c6_hk_stay: 'withdrew', c6_withdrew: true, c6_withdrew_from: 'hawkr', c6_late_next: 'thread' },
          then: [{ c: 'bee', t: "That's the most grown-up thing anyone's said in this loft. Your one percent stays yours for the work you've done. Come to our launch party." }, { go: 'c6_late' }] },
        { t: "Propose part-time: three days at Hawkr, and paid weekend shifts elsewhere.", add: { energy: -2 }, set: { c6_hk_stay: 'parttime' },
          then: [{ c: 'bee', t: "Three days is more than we deserve. Deal. Dev will build you a calendar. Dev builds everyone calendars when he's emotional." }] }
      ], q: "No stipend" }
    ] },
    { go: 'c6_thread' }
  ],

  c6_late: [
    { fade: "April|Career office · Late in the season" },
    { place: 'hall' },
    { c: 'wendy', t: "Late in the season, not too late. Here's what's genuinely open. None of these is a consolation prize. They're just less loud." },
    { choice: [
      { t: "Prof. Menon's research assistant: a summer project on corporate governance. S$2,200 a month.", add: { grades: 2 }, inc: 'c6p', set: { internship: 'research', c6_job: 'research' },
        then: [{ c: 'menon', t: "You'll read annual reports for ten weeks and tell me which ones are lying politely. You'll hate it and then you'll be very good at it. Monday the second. Bring a highlighter." }] },
      { t: "Work full-time with Noah and Rosie on the chilli business. About S$1,800 a month as your share.", add: { 'noah.trust': 3 }, inc: 'c6p', set: { internship: 'noah', c6_job: 'noah' },
        then: [{ c: 'noah', e: 'surprised', t: "Full-time? With us? Rosie, they said full-time! ...She's crying. She says it's the onions. There are no onions." }] },
      { t: "Call Grace at Harbourline and ask about the summer class.", if: "(S.flags.hl_call || S.flags.c4_hl_interest==='transparent' || S.flags.insight_week==='yes' || S.flags.insight_week==='maybe') && S.flags.c6_withdrew_from!=='hl'", req: { career: 30 }, inc: 'c6p', set: { internship: 'hl', c6_job: 'hl' }, tag: "Harbourline",
        then: [{ c: 'grace', t: "I heard you withdrew from somewhere. I also heard how. One spot left, and the interview is a formality. Don't make me regret saying that." }] },
      { t: "Join Hawkr with Alex for the summer.", if: "S.flags.c6_ch3_job!=='hawkr' && S.rel.alex && S.rel.alex.friendship>=12", set: { internship: 'hawkr', c6_job: 'hawkr' },
        then: [{ c: 'alex', e: 'laugh', t: "Yes! YES. Bee, we have an adult! ...Stipend if the raise closes, honestly. Otherwise it's equity and noodles." }] },
      { t: "No job this summer: rest, study, and search properly for full-time.", add: { energy: 6 }, set: { internship: 'none', c6_job: 'none' },
        then: [{ c: 'wendy', t: "A summer to breathe and search is a plan, not a failure. I'll put you on the full-time list. You'll be first in the queue in August." }] }
    ], q: "A different summer" },
    { if: "S.flags.c6_late_next==='may'", go: 'c6_april' },
    { go: 'c6_thread' }
  ]
});
