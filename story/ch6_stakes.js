/* Season 1 v2 pilot payoff — prior Case Cup results create materially different
   access to a paid campus project. Existing Chapter 6 graph stays untouched. */
STORY.scenes(6, {
  u6_cup_open: [
    { if: "S.flags.u5_cup_invite==='priority'", go: 'u6_cup_priority' },
    { if: "S.flags.u5_cup_invite==='open'", go: 'u6_cup_retry' },
    { go: 'u6_open' }
  ],
  u6_cup_priority: [
    { fade: "January|Bugis · 8:06 a.m." },
    { place: 'room' },
    { sms: 'grace', t: "Remember the meal-prep owner from the Case Cup? They want the winning team back for a short, paid university project. S$160 for your individual contribution. Two evenings. Let me know." },
    { n: "The prize was one night. The win has now opened a real door." },
    { set: { u6_cup_access: 'earned' } },
    { go: 'u6_cup_project' }
  ],
  u6_cup_retry: [
    { fade: "January|Bugis · 8:06 a.m." },
    { place: 'room' },
    { sms: 'grace', t: "As promised: the runner-up team can send a one-page memo to the meal-prep founder. She's looking for a paid student contributor. Can you make the case for what you'd improve?" },
    { n: "No promised meeting. No guaranteed money. A chance to turn second place into something real." },
    { choice: [
      { t: "Spend the time. Propose short payment terms, a pilot, and weekly cash monitoring.", add: { energy: -4, career: 1 }, then: [{ set: { u6_cup_access: 'recovered' } }, { sms: 'grace', t: "This is much better than your contest pitch. S$160 for your individual contribution on the short project. Available?" }, { go: 'u6_cup_project' }] },
      { t: "Send a revenue projection without revisiting cash flow.", add: { energy: -1 }, then: [{ set: { u6_cup_access: 'rejected' } }, { sms: 'grace', t: "Thank you. Cash availability is still the missing piece. We'll proceed with another team this time." }] },
      { t: "Decline: protect your time for the new term and internship plans.", add: { energy: 3 }, set: { u6_cup_access: 'declined' } }
    ], q: "Second place: earn one more chance" },
    { go: 'u6_open' }
  ],
  u6_cup_project: [
    { choice: [
      { t: "Take the short paid project. Two evenings, plus feedback.", add: { energy: -5 }, set: { u6_cup_project: 'accepted' }, go: 'u6_cup_delivery' },
      { t: "Decline politely. Ask to stay in touch for future recruiting.", add: { career: 1, energy: 3 }, set: { u6_cup_project: 'declined' }, then: [{ sms: 'grace', t: "Understood. I appreciate the clear answer." }] }
    ], q: "Opportunity or time?" },
    { go: 'u6_open' }
  ],
  u6_cup_delivery: [
    { place: 'cafe' },
    { n: "You meet the owner and Lena with a simple forecast. The owner says the new client wants a $900 ingredient purchase before delivery, but the kitchen only has $700 available until Friday." },
    { choice: [
      { t: "Negotiate a deposit of at least S$200, confirm delivery terms and run a small pilot.", set: { u6_cup_project: 'strong', u6_cup_referral: true }, add: { career: 3, grades: 1 }, then: [{ n: "The owner calls the buyer. By the time you leave, there is a signed pilot and a deposit arrangement. She asks whether she can recommend your team to the alumni business network." }] },
      { t: "Recommend a smaller first batch, within the cash she actually has.", set: { u6_cup_project: 'solid', u6_cup_referral: true }, add: { career: 2 }, then: [{ n: "It is a smaller order with less immediate revenue, but a safe start. The owner appreciates it." }] },
      { t: "Recommend accepting immediately and assuming Friday's cash arrives early.", set: { u6_cup_project: 'mixed', u6_cup_referral: false }, then: [{ n: "Lena catches the gap before the owner signs. You revise the memo with her. The owner accepts the corrected work, but asks that Lena lead the next conversation." }] }
    ], q: "The first real client" },
    { if: "!S.flags.u6_cup_paid", then: [{ add: { money: 160 }, set: { u6_cup_paid: true }, memory: { id: 'u6_cup_invoice', t: 'A S$160 project', d: 'A real piece of work from the Case Cup connection, completed and paid.' } }] },
    { if: "S.flags.u6_cup_referral", then: [{ sms: 'grace', t: "The founder wrote to me. Good work. I'll mention this when suitable alumni opportunities come up. Not a promise of an offer; it helps." }] },
    { go: 'u6_open' }
  ]
});
window.NB.story.ch[6].start = 'u6_cup_open';
