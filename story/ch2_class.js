/* Chapter 2 — Part G: Tuesday's marketing class. A live pricing case built on Noah's chilli (chilli_price carries into Chapter 3). */
STORY.scenes(2, {
  tue_class: [
    { fade: "Tuesday|Marketing Core · 2:00 p.m." },
    { place: 'classroom' },
    { n: "Prof. Ong teaches marketing the way other people do stand-up. She walks in holding a jar, puts it on the lectern, and waits for the room to go quiet." },
    { c: 'ong', t: "This was left in the staff room this morning with a note. 'For whoever teaches pricing. Please help. — A desperate second-year.'" },
    { n: "It's a jar of Noah's chilli. With the napkin label. You'd know that handwriting anywhere." },
    { if: "S.flags.chilli_ready || S.flags.kitchen_deal", then: [{ th: "Noah. You absolute madman. You actually did it." }] },
    { c: 'ong', t: "Facts. Cost to make: S$4.20 a jar. Supermarket chilli sells for S$6. A fancy imported one is S$16. Cafés keep 35% of the shelf price. So. What should this jar sell for?" },
    { c: 'valentina', t: "Twenty-five dollars, with a better label and a story about a grandmother. People pay for grandmothers." },
    { c: 'kenji', t: "I'd need to build a demand curve. I'll have it by Thursday." },
    { c: 'ong', t: "Kenji, sit down. {name}, you've gone a strange colour. Do you know this chilli?" },
    { choice: [
      { t: "\"S$14. Premium but believable. The café keeps S$4.90, Noah gets S$9.10, more than double his cost.\"", add: { grades: 3, career: 2 }, set: { chilli_price: 14 }, tag: "Do the maths",
        then: [
          { c: 'ong', t: "Price, split, margin, all in one breath. Somebody's been paying attention. The answer's in the right zone." },
          { c: 'ong', t: "One more. At S$9.10 a jar, how many jars a month to cover S$900 rent if his margin per jar is S$4.90?" },
          { choice: [
            { t: "\"About 184 jars. Nine hundred divided by 4.90.\"", add: { grades: 2, confidence: 2 }, set: { chilli_breakeven: true },
              then: [{ c: 'ong', t: "Correct. Six jars a day. That's a business, not a hobby. Tell your desperate second-year." }] },
            { t: "\"About 99 jars. Nine hundred divided by 9.10.\"",
              then: [{ c: 'ong', t: "You used his revenue, not his margin. He still has to make the chilli. Close. Fix it." }, { add: { grades: 1 } }] }
          ] }
        ] },
      { t: "\"S$6. Match the supermarket and sell lots.\"", add: { grades: 1 }, set: { chilli_price: 6 },
        then: [{ c: 'ong', t: "At S$6, the café keeps S$2.10 and he gets S$3.90. Below his cost of S$4.20. Congratulations: every jar he sells makes him poorer." }, { add: { confidence: -2 } }] },
      { t: "\"S$22. Valentina's right. Sell the story.\"", add: { 'maya.friendship': 0, confidence: 1 }, set: { chilli_price: 22 },
        then: [{ c: 'ong', t: "Bold. Fat margin, small market. It works if the story is real and the label doesn't look like a napkin. Right now it looks like a napkin." }] },
      { t: "Confess: \"It's my friend's. He made it in our kitchen.\"", add: { confidence: 2, 'noah.trust': 2 }, set: { chilli_price: 'class' },
        then: [
          { n: "The room turns toward you. Ninety people, one jar, and your flatmate's honour." },
          { c: 'ong', t: "Wonderful. Then you'll take this back to him with the class's advice. Show of hands: who would pay S$12 for this jar?" },
          { n: "Sixty-one hands. Ong writes '61/90 at S$12' on the board and circles it twice." },
          { c: 'ong', t: "That's not a hobby. That's market research, delivered by accident." }
        ] }
    ], q: "Price Noah's chilli" },
    { c: 'ong', t: "Homework: everyone tastes it. Write one paragraph on what you'd change. I'll pass your notes to the desperate second-year." },
    { n: "The jar goes round. Spoon by spoon, ninety people taste it. Somebody coughs. Jun Hao asks for a second spoon, deadpan. It's empty by the end of the row." },
    { sms: 'noah', t: "Bro. My phone just exploded. 34 messages from your class. Someone called it 'aggressively delicious'. I'm printing that on the label." },
    { if: "S.flags.chilli_breakeven", then: [{ sms: 'noah', t: "Also someone said 184 jars to break even?? That's six a day. I can do six a day. I can do sixty a day. Okay maybe twenty." }] },
    { add: { 'noah.friendship': 2 } },
    { go: 'recruit_hub' }
  ]
});
