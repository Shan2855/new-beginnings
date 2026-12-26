/* Chapter 10 — Part C: graduation week, continued. A moment from year two (c10_memories), the capstone and the
   career office's last check-in (c10_capstone), and the last song of the party (c10_lastsong). */
STORY.scenes(10, {
  c10_memories: [
    { place: 'room' },
    { n: "That night, packing the first box, you find your phone's photo album from year two and lose an hour to it. Some moments you scroll past. One makes you stop." },
    { choice: [
      { t: "November: Papa's knee operation.", set: { c10_mem: 'papa' }, go: 'c10_mem_papa' },
      { t: "February: Chinese New Year reunion dinner at the Tans'.", set: { c10_mem: 'cny' }, go: 'c10_mem_cny' },
      { t: "December: Noah, chilli and a very long night.", set: { c10_mem: 'noah' }, go: 'c10_mem_noah' },
      { t: "March: the argument, and the making up.", if: "S.flags.c10_partner", set: { c10_mem: 'partner' }, go: 'c10_mem_partner' }
    ], q: "One moment from year two" }
  ],

  c10_mem_papa: [
    { place: 'home_city' },
    { if: "S.flags.c9_flight_home", then: [
      { n: "You flew home for it, as promised. A hospital corridor that smelled of disinfectant and Mum's flask of chai. Papa, in a gown, insisting he was fine, then asking you to hold his hand when they wheeled him in." },
      { c: 'mum', t: "You came. You actually came. He pretended not to cry. He cried." }
    ], else: [
      { n: "You watched it on a video call from the library in Singapore, phone propped against a stack of books. Mum held her phone up to Papa's face in the recovery room. He gave a groggy thumbs-up and fell asleep mid-sentence." },
      { c: 'mum', t: "He's fine. He asked for you first, before the nurse, before me. Don't tell him I told you." }
    ] },
    { if: "S.flags.c9_sent_home", then: [{ th: "The S$500 I sent in August went to the physiotherapy. Papa called it 'the knee fund'. He's very proud of the knee fund." }] },
    { choice: [
      { t: "Remember the walk afterwards, when he took five slow steps and called it a marathon.", add: { confidence: 1 }, memory: { id: 'c10_papa_steps', t: "Five slow steps", d: "Papa's new knee, and a marathon of five steps." } },
      { t: "Remember what he said before the anaesthetic: 'Whatever you choose, choose it properly.'", add: { grades: 1 }, set: { c10_papa_words: true } }
    ], q: "November" },
    { go: 'c10_capstone' }
  ],

  c10_mem_cny: [
    { place: 'flat' },
    { n: "Reunion dinner at the Tans' flat in Toa Payoh. Steamboat bubbling, aunties everywhere, a cousin asking you three times what an MBA is for." },
    { if: "S.flags.c10_partner==='sophia'", then: [{ c: 'mrstan', t: "First Chinese New Year with the family. You sit next to me. Not next to her. I need to observe you." }],
      else: [{ c: 'mrstan', t: "You have no family here for New Year? Then you have this one. Sit. Eat. Don't argue." }] },
    { n: "Then the lo hei: everyone standing around the platter of raw fish salad, chopsticks raised, shouting wishes as you toss it as high as you can. The higher the toss, the luckier the year." },
    { choice: [
      { t: "Shout a wish for good health for everyone at the table.", add: { 'sophia.friendship': 2 },
        then: [{ c: 'mrtan', t: "Good! Health first. Money after. MBA last." }] },
      { t: "Shout a wish for 'huat': prosperity, loudly, in terrible Hokkien.", add: { confidence: 2 },
        then: [{ n: "The aunties lose it completely. One of them tops up your plate as a reward for effort." }] },
      { t: "Toss too high and send salad all over Mr. Tan.", add: { 'sophia.friendship': 1, energy: 1 },
        then: [{ c: 'mrtan', t: "Very lucky year coming. Very lucky. For the laundry man." }] }
    ], q: "Lo hei" },
    { memory: { id: 'c10_lo_hei', t: "Toss it higher", d: "Reunion dinner in Toa Payoh. You were family for a night." } },
    { go: 'c10_capstone' }
  ],

  c10_mem_noah: [
    { if: "S.flags.c10_noah==='go'", then: [
      { place: 'kitchen' },
      { if: "S.flags.c9_penang_promise", then: [{ n: "You kept your promise and went to Penang before Christmas. Noah's family kitchen: four generations of women telling him he was doing it wrong, and a Christmas order for six hundred jars." }],
        else: [{ n: "Noah called from Penang at midnight in December: a Christmas order for six hundred jars, a broken bottling machine, and a voice that was trying very hard not to panic." }] },
      { c: 'noah', t: "Six hundred jars. Two days. One machine, and it's dead. Talk me out of crying into the sambal." }
    ], else: [
      { place: 'kitchen' },
      { n: "December at Rosie's Kitchen: a Christmas order for six hundred jars, a broken bottling machine, and Noah at midnight in his office clothes, sleeves rolled up, refusing to let Rosie lift anything." },
      { c: 'noah', t: "Six hundred jars. Two days. One machine, and it's dead. Talk me out of crying into the sambal." }
    ] },
    { choice: [
      { t: "Fill jars by hand with him until 4 a.m.", add: { 'noah.friendship': 3, energy: -3 },
        then: [{ n: "Five hundred and ninety-eight jars by dawn. Two broke. You ate those, with toast. It was the best breakfast of the year." }] },
      { t: "Find a local café that will lend their bottling machine in exchange for jars.", add: { career: 2, 'noah.trust': 2 },
        then: [{ c: 'noah', e: 'surprised', t: "Barter. You solved a supply-chain crisis with barter. I'm putting you in charge of everything." }] }
    ], q: "Six hundred jars" },
    { memory: { id: 'c10_six_hundred', t: "Six hundred jars", d: "December, midnight, chilli everywhere. Noah didn't cry. Much." } },
    { go: 'c10_capstone' }
  ],

  c10_mem_partner: [
    { place: 'bedroom' },
    { n: "March. Your first real argument, about something small that wasn't small: a cancelled weekend, a work call taken at dinner, the feeling of coming second." },
    { if: "S.flags.c10_partner==='maya'", then: [{ c: 'maya', e: 'sad', t: "I don't need you to choose me over work. I need you to notice when you're doing it." }] },
    { if: "S.flags.c10_partner==='alex'", then: [{ c: 'alex', e: 'sad', t: "I'm tapping the table. This is the real thing. I felt like an afterthought, and I hate that I felt it." }] },
    { if: "S.flags.c10_partner==='sophia'", then: [{ c: 'sophia', e: 'sad', t: "I have a list of reasons I'm upset. I'm not going to read it. I'm just going to say: I felt alone in this." }] },
    { choice: [
      { t: "Apologise without defending yourself, and ask what would help.", run: "var k=S.flags.c10_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+4);",
        then: [{ n: "It turns out what would help is small: a phone face down at dinner, and Sunday mornings that belong to nobody else. You've kept both since." }] },
      { t: "Explain your side honestly, then listen to theirs.", run: "var k=S.flags.c10_partner; if(k && S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+2);", add: { confidence: 1 },
        then: [{ n: "It takes until 2 a.m. and two cups of Milo. Neither of you wins. Both of you understand more." }] }
    ], q: "March" },
    { memory: { id: 'c10_march', t: "Two cups of Milo", d: "Your first real argument, and how you found your way back." } },
    { go: 'c10_capstone' }
  ],

  c10_capstone: [
    { fade: "Tuesday|The capstone results" },
    { place: 'library' },
    { n: "The capstone: a semester-long consulting project for a real company, in teams of four. Your team: Jun Hao, Omar, Lena and you. The final report was due last week. The grades come out today." },
    { n: "But first, the thing nobody mentions in the brochure. Two weeks before the deadline, Jun Hao's father went into hospital, and his section never arrived." },
    { choice: [
      { t: "You covered his section yourself, quietly, and told the professor only that the team had redistributed work.", add: { grades: 1, energy: -3, confidence: 1 }, set: { c10_cap: 'covered' },
        then: [{ c: 'junhao', t: "You did my section. You didn't tell anyone why. I will not forget this. I will also make you join dragon boat. That's how I say thank you." }] },
      { t: "You split his section fairly across the team, and asked him to review it from the hospital.", add: { career: 2 }, set: { c10_cap: 'shared' },
        then: [{ c: 'omar', t: "Four people, one section each, one tired friend reviewing on his phone. That's what a team is. I used to teach this to fifteen-year-olds." }] },
      { t: "You told the professor the truth and asked for a short extension for the whole team.", add: { grades: 1, confidence: 2 }, set: { c10_cap: 'extension' },
        then: [{ n: "The professor gives you four days and says, 'This is what you should do in a real job, too.' The report is better for it." }] }
    ], q: "Looking back: the capstone" },
    { run: "var F=S.flags; F.c10_distinction = S.stats.grades >= 75; F.c10_merit = !F.c10_distinction && S.stats.grades >= 60;" },
    { if: "S.flags.c10_distinction", then: [
      { n: "The portal loads slowly, the way portals always do when it matters. Capstone: A. Overall: Distinction." },
      { th: "Distinction. Two years ago I couldn't answer Menon's first cold call. Now this." },
      { memory: { id: 'c10_distinction', t: "Distinction", d: "The portal loaded slowly. It was worth it." } }
    ] },
    { if: "S.flags.c10_merit", then: [
      { n: "The portal loads. Capstone: A minus. Overall: Merit." },
      { th: "Merit. Solid, real and mine. Nobody at my funeral will ask about my GPA anyway." }
    ] },
    { if: "!S.flags.c10_distinction && !S.flags.c10_merit", then: [
      { n: "The portal loads. Capstone: B plus. Overall: Pass." },
      { th: "A pass. Two years ago, that would have felt like failing. Now it feels like what it is: a degree I earned while learning everything else this place had to teach." }
    ] },
    { if: "S.flags.c5_recovery", then: [{ th: "And I remember October of first year, when I nearly failed midterms and turned it around. That version of me would be very proud of this one." }] },
    { place: 'hall' },
    { c: 'wendy', t: "Last check-in! I do this with everyone before graduation. It's not a test. It's a cup of tea and three questions." },
    { if: "S.flags.c10_has_job || S.flags.c9_offer==='return' || S.flags.c9_offer==='other' || S.flags.c10_found", then: [{ c: 'wendy', t: "You've got a job. Wonderful. Question one: what will you do in your first ninety days to learn the most?" }] },
    { if: "S.flags.c9_offer==='startup'", then: [{ c: 'wendy', t: "You're a founder. Terrifying. Question one: what's your plan if it takes twice as long as you think? It will." }] },
    { if: "S.flags.c9_offer==='study'", then: [{ c: 'wendy', t: "Research! Question one: who will you talk to when the research gets lonely? It will." }] },
    { if: "S.flags.c9_offer==='search' && !S.flags.c10_found", then: [{ c: 'wendy', t: "Still searching. That's normal; a third of the class is. Question one: what does a good week of searching look like, and can you do it without burning out?" }] },
    { choice: [
      { t: "Give a specific, honest answer and write it down.", add: { career: 2 }, set: { c10_wendy: 'plan' } },
      { t: "Admit you don't know yet, and ask her what other people have done.", add: { confidence: 1, grades: 1 }, set: { c10_wendy: 'ask' },
        then: [{ c: 'wendy', t: "Most people figure it out by doing it. The ones who do best keep asking. You're doing that right now." }] },
      { t: "Thank her for two years of being right about every deadline.", add: { confidence: 1 }, set: { c10_wendy: 'thanks' },
        then: [{ c: 'wendy', t: "Nobody ever thanks me for deadlines. I'm going to put this on my wall. Literally. I have a wall." }] }
    ], q: "Wendy's last check-in" },
    { go: 'c10_menon' }
  ],

  c10_lastsong: [
    { place: 'rooftop' },
    { n: "Midnight. Valentina's DJ friend announces the last song. The lights come down. Somebody starts singing along before the first line, badly, and everyone joins in." },
    { choice: [
      { t: "Dance with your partner, slowly, in the middle of everyone.", if: "S.flags.c10_partner", run: "var k=S.flags.c10_partner; if(k && S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+3);", set: { c10_song: 'partner' },
        then: [{ n: "For three and a half minutes, the rooftop disappears. Then Valentina's tambourine brings it back." }] },
      { t: "Drag Noah onto the dance floor. He came all this way.", add: { 'noah.friendship': 3 }, set: { c10_song: 'noah' },
        then: [{ c: 'noah', e: 'laugh', t: "I dance like a man assembling furniture. You know this. You did this to me." }] },
      { t: "Join the giant circle with the whole cohort, arms around shoulders.", add: { 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1, confidence: 1 }, set: { c10_song: 'circle' } },
      { t: "Watch from the railing and take it all in.", add: { energy: 2 }, set: { c10_song: 'watch' },
        then: [{ th: "I want to remember exactly how this looks. Everyone, together, one last time before the world gets bigger." }] }
    ], q: "The last song" },
    { c: 'valentina', t: "WAIT. Before anyone leaves. The class book. Everyone writes one line. I will be checking for effort." },
    { choice: [
      { t: "\"To the cohort: you made a strange city feel like home.\"", add: { confidence: 1 } },
      { t: "\"Peanut sauce is a beverage. — Alex was right.\"", add: { 'alex.friendship': 2 },
        then: [{ c: 'alex', e: 'laugh', t: "VINDICATION. In writing. Permanent. I'm going to frame this page." }] },
      { t: "\"Evidence before conclusions. Kindness before both.\"", add: { grades: 1 },
        then: [{ c: 'valentina', t: "Ugh. Deep. Fine. Full marks." }] }
    ], q: "One line in the class book" },
    { memory: { id: 'c10_last_song', t: "The last song", d: "A rooftop, everyone singing badly, and the world about to get bigger." } },
    { go: 'c10_flat' }
  ],

  c10_goodbye_city: [
    { fade: "Sunday|The morning after" },
    { place: 'kopitiam' },
    { n: "The morning after graduation, you wake before your alarm and walk through Bugis one last time as a student. The gown is back in its plastic bag. The city doesn't know anything has changed." },
    { n: "The kopitiam uncle is reading the same newspaper. The prata man is flipping dough like he's conducting an orchestra. A cat you've named three different things over two years is asleep on the same plastic stool." },
    { n: "You remember the first week: getting lost between exits A and D of the MRT, ordering 'kopi' and receiving something so sweet your teeth hurt, standing in the rain because you didn't yet know that it stops in twenty minutes. It always stops in twenty minutes." },
    { if: "S.flags.c10_where==='sg'", then: [{ th: "I'm staying. But this part, the student part, the everything-is-new part, ends today. I want to say goodbye to it properly." }] },
    { if: "S.flags.c10_where==='home'", then: [{ th: "I'm going home. I'll miss this so much it'll be embarrassing. Mum will catch me making kopi the Singapore way and pretend not to notice." }] },
    { if: "S.flags.c10_where==='partner' || S.flags.c10_where==='open'", then: [{ th: "A new city next. I came here not knowing anyone. I can do it again. I know how now." }] },
    { choice: [
      { t: "One last roti prata, kosong and egg, with too much curry.", cost: { money: 4 }, add: { energy: 3 }, set: { c10_lastmeal: 'prata' }, tag: "S$4",
        then: [{ n: "The prata man recognises you, nods, and adds an extra egg without being asked. It's the closest thing to a medal you'll get today." }] },
      { t: "Kaya toast and kopi with Noah at the kopitiam, like the first morning.", cost: { money: 6 }, add: { 'noah.friendship': 2 }, set: { c10_lastmeal: 'kaya' }, tag: "S$6",
        then: [{ c: 'noah', e: 'smile', t: "Nobody burned it this time. Feels wrong. Should I burn it? For tradition?" }] },
      { t: "Knock on Rosie's door. She'll feed you whether you're hungry or not.", add: { energy: 2, 'noah.friendship': 1 }, set: { c10_lastmeal: 'rosie' },
        then: [{ c: 'rosie', t: "I knew you would come. I made extra. I always make extra. That is the secret of life. Make extra." }] }
    ], q: "One last breakfast" },
    { n: "On the walk back, the afternoon storm arrives early, the way it does. You don't run for cover. You stand under the void deck with everyone else, waiting twenty minutes for it to stop, the way you learned to." },
    { go: 'c10_calc' }
  ]
});
