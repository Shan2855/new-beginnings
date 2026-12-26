/* Chapter 8 — Part B: four weekends, three scenes each. Every trip ends at c8_night.
   c8_with: 'friends' (Maya, Alex, Sophia, Valentina, plus Kenji if Sophia is the partner), 'partner' (just the two of you),
   'solo'. Noah is in Penang all weekend, so he only appears in person on the Penang trip. */
STORY.scenes(8, {
  /* ======================= Bugis at home (free) ======================= */
  c8_home1: [
    { fade: "Saturday|Bugis · Rosie's Kitchen · 9:30 a.m." },
    { place: 'kitchen' },
    { c: 'rosie', t: "Noah gone to Penang, so today you are my apprentice. Also my audience. Also my IT department. Sit." },
    { n: "Rosie's Kitchen on a Saturday morning: radio on, kettle on, a tray of kaya rolls cooling by the window and a stack of newspapers Rosie reads exclusively for the obituaries and the property prices, 'to see who died and what their flat was worth'." },
    { if: "S.flags.c8_with==='friends'", then: [
      { n: "By ten, the group has turned up for what Valentina has branded 'The Bugis Staycation: Luxury Is A State Of Mind'. Maya brings mangoes. Alex brings a speaker. Sophia brings a printed itinerary. Valentina brings sequins, at 10 a.m." },
      { if: "S.flags.c8_rivalwho==='kenji'", then: [{ c: 'kenji', t: "I have brought a laminated map of Bugis. I know you live here. The map is for me." }] }
    ] },
    { if: "S.flags.c8_partner==='maya' && S.flags.c8_with==='partner'", then: [{ c: 'maya', e: 'laugh', t: "A holiday where I can walk home if it's bad. I love it. Rosie, teach me everything." }] },
    { if: "S.flags.c8_partner==='alex' && S.flags.c8_with==='partner'", then: [{ c: 'alex', e: 'smile', t: "A staycation in your own kitchen. Very avant-garde. Rosie, I'm here to learn and to taste. Mostly taste." }] },
    { if: "S.flags.c8_partner==='sophia' && S.flags.c8_with==='partner'", then: [{ c: 'sophia', e: 'smile', t: "Mrs. Rosie. My mother sends regards and a container of sambal for comparison. She says it's 'not a competition'. It's a competition." }] },
    { if: "S.flags.c8_with==='solo'", then: [{ th: "No plans, no group chat, no cost. Just Rosie, a wok, and a Saturday that doesn't have to be anything." }] },
    { choice: [
      { t: "Ask Rosie to teach you the chilli oil, properly, start to finish.", add: { energy: -2, confidence: 1 }, set: { c8_rosie_recipe: true },
        then: [{ c: 'rosie', t: "Okay. But you watch with your nose, not your phone. Shallots first. Low fire. Patience. You young people have no patience. Patience is the recipe." }] },
      { t: "Make kaya toast and soft-boiled eggs for everyone.", add: { energy: 3, 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1 },
        then: [{ c: 'rosie', t: "Egg too hard. Toast too soft. But you made it with love, so it's okay. Love is worth thirty percent." }] },
      { t: "Help Rosie set up an Instagram account for the kitchen.", add: { career: 1 },
        then: [{ c: 'rosie', t: "My first post: a photo of my wok. Caption: 'Wok.' ...Why everyone laughing? It IS a wok." }, { n: "By evening, 'Wok.' has 340 likes. Rosie pretends not to check. She checks eleven times." }] }
    ], q: 'Saturday morning' },
    { n: "Rosie shoos you out at noon to 'go and do something healthy'." },
    { c: 'rosie', t: "Healthy means outside. Not phone. Not laptop. Outside. Where the weather is. Go and sweat a little. Sweat is free." },
    { choice: [
      { t: "Rent bikes and ride East Coast Park.", cost: { money: 8 }, set: { c8_home_pm: 'cycle' }, go: 'c8_home2', tag: 'Bike rental S$8' },
      { t: "Walk: Bugis to the river, Fort Canning, the old streets. Free.", set: { c8_home_pm: 'walk' }, add: { energy: -2 }, go: 'c8_home2', tag: 'Free' },
      { t: "Go home, close the curtains, aircon on, nap like royalty.", set: { c8_home_pm: 'nap' }, add: { energy: 8 }, go: 'c8_home2', tag: 'Free' }
    ], q: 'Saturday afternoon' }
  ],
  c8_home2: [
    { if: "S.flags.c8_home_pm==='cycle'", then: [
      { place: 'eastcoast' },
      { n: "East Coast at two in the afternoon: sea breeze, cargo ships on the horizon like a city that floats, and a cycling path full of families, serious men in lycra and one toddler on a balance bike going faster than all of them." },
      { if: "S.flags.c8_with==='friends'", then: [{ n: "Alex and Valentina rent a tandem. It goes badly. It goes badly for two kilometres. They refuse to give up." }] },
      { choice: [
        { t: "Race to the next lagoon.", add: { energy: -4, confidence: 2 },
          then: [{ n: "You lose to the toddler. You will never tell anyone this. Everyone saw." }] },
        { t: "Ride slowly and talk.", add: { energy: -1, 'maya.friendship': 1, 'sophia.friendship': 1 },
          then: [{ n: "The kind of conversation that only happens side by side, eyes on the path, nobody needing to look at anybody." }] },
        { t: "Stop at the sea wall and just watch the ships.", add: { energy: 2 },
          then: [{ th: "Somewhere out there is a ship carrying a container of things I'll buy next year. That's a strange, calming thought." }] }
      ], q: 'East Coast' }
    ] },
    { if: "S.flags.c8_home_pm==='walk'", then: [
      { place: 'city' },
      { n: "Bugis, Bras Basah, the river, then up the steps of Fort Canning, where there are three separate wedding photoshoots and one very confused tourist wandering into all of them." },
      { choice: [
        { t: "Offer to take a photo for a couple whose tripod keeps falling over.", add: { confidence: 2 },
          then: [{ n: "They're from Ipoh, married for forty years, recreating their honeymoon photo. You get it in one shot. The wife hugs you." }] },
        { t: "Find the quiet spice garden and sit on a bench.", add: { energy: 3 },
          then: [{ n: "Lemongrass, pandan, a single cat asleep in the shade. Nobody needs anything from you for forty minutes." }] },
        { t: "Climb to the top and look back at the CBD.", add: { energy: -1, career: 1 },
          then: [{ th: "From here, my office is just one window in a wall of windows. It helps to see it small." }] }
      ], q: 'Fort Canning' }
    ] },
    { if: "S.flags.c8_home_pm==='nap'", then: [
      { place: 'bedroom' },
      { n: "You wake at five, unsure what year it is. Your phone has eleven messages. Nine are the group chat. One is Mum. One is Noah, from Penang: a photo of his father pretending not to smile at a jar of chilli oil." },
      { choice: [
        { t: "Reply to Noah first: “He's smiling. Don't let him tell you otherwise.”", add: { 'noah.trust': 2 } },
        { t: "Call Mum and tell her about the nap. She'll approve.", add: { energy: 2, confidence: 1 },
          then: [{ c: 'mum', t: "Finally. A sensible child. Sleep more. Eat after." }] },
        { t: "Go back to sleep for another twenty minutes.", add: { energy: 4 } }
      ], q: 'Five p.m.' }
    ] },
    { place: 'satay' },
    { n: "Dinner. Bugis on a Saturday night: smoke, queues, and a uncle shouting 'satay, satay, satay' as if it were a prayer." },
    { n: "A busker plays an erhu version of a Taylor Swift song outside the shopping centre. Tourists film it. An auntie drops two dollars in his case and tells him to 'play something with feeling'. He switches to Teresa Teng. She stays for three songs." },
    { choice: [
      { t: "Satay and sugarcane at the street stalls.", cost: { money: 10 }, add: { energy: 3 }, set: { c8_home_dinner: 'satay' },
        then: [{ n: "Thirty sticks, peanut sauce on everything, sugarcane so cold it hurts. Perfect." }] },
      { t: "Rosie's leftovers, eaten straight from the containers.", add: { energy: 2 }, set: { c8_home_dinner: 'rosie' },
        then: [{ c: 'rosie', t: "(from her doorway) Microwave it! You're not animals! ...Okay, cold also nice." }] },
      { t: "Cook something together from whatever's in the fridge.", add: { energy: 1, confidence: 1 }, set: { c8_home_dinner: 'cook' },
        then: [{ n: "Eggs, rice, half a cabbage and Rosie's chilli. It is somehow the best fried rice anyone has ever made. Nobody can recreate it." }] }
    ], q: 'Saturday dinner' },
    { go: 'c8_home3' }
  ],
  c8_home3: [
    { fade: 'Saturday|Block 14 · Void deck · 8:30 p.m.' },
    { n: "Evening settles over the estate. Children race scooters around the pillars. A grandmother on a bench fans herself with a supermarket flyer. Someone on the seventh floor is frying garlic, and the whole block smells like dinner." },
    { place: 'c8_voiddeck' },
    { n: "Noah left his portable karaoke speaker. It has two microphones, a disco light, and a sticker that says PROPERTY OF NOAH, DO NOT JUDGE." },
    { n: "The void deck is the most democratic room in Singapore: a stone table, four stools, a notice about dengue, a wedding-tent frame waiting for next week's couple, and a breeze that somehow finds its way through every block." },
    { if: "S.flags.c8_with==='friends'", then: [
      { c: 'alex', e: 'smirk', t: "The rematch. Finally. I have been training. I've been doing vocal warm-ups in the shower for a month. My neighbours have filed a complaint. It was worth it." },
      { c: 'valentina', t: "I will be the judge. My judgement is final and completely biased." }
    ] },
    { if: "S.flags.c8_with==='partner'", then: [{ n: "Just the two of you and a void deck. Then three aunties from the fifth floor, who have heard there's a microphone." }] },
    { if: "S.flags.c8_with==='solo'", then: [{ n: "You plan to play one song quietly. Then the Saturday karaoke uncles from Block 15 arrive, see the speaker, and adopt you." }] },
    { choice: [
      { t: "A power ballad. Full commitment. Eyes closed, hand on heart.", add: { energy: -3 },
        then: [{ check: { stat: 'confidence', dc: 52, label: 'Confidence',
          pass: [{ n: "You hit the high note. You actually hit it. An auntie stops halfway to the lift to applaud. Somewhere a dog howls in solidarity." }, { add: { confidence: 3 } }, { set: { c8_karaoke: 'win' } }],
          fail: [{ n: "You miss the high note by a postcode. It doesn't matter. Everyone is screaming the chorus anyway, which is the actual point of karaoke." }, { add: { confidence: 1 } }, { set: { c8_karaoke: 'glorious' } }] } }] },
      { t: "A duet. Pick someone and drag them up.", add: { 'maya.friendship': 1, 'alex.friendship': 1, 'sophia.friendship': 1 }, set: { c8_karaoke: 'duet' },
        then: [{ n: "It's a mess. A joyful, harmonised-by-accident mess. Rosie watches from the fourth-floor corridor and films it for 'Wok.'" }] },
      { t: "Be the hype person. Lead the clapping. Run the playlist.", add: { energy: 1, confidence: 1 }, set: { c8_karaoke: 'hype' },
        then: [{ n: "You discover a talent for queueing songs that make everyone stand up. It's like event production, but louder." }] }
    ], q: 'The rematch' },
    { n: "At 10:25 p.m., a window opens on the third floor. A man in a singlet leans out. 'Eh! Some people got work tomorrow!'" },
    { choice: [
      { t: "Turn it down, apologise, and invite him down for one song.", add: { confidence: 2 },
        then: [{ n: "He comes down 'only for one'. He sings three. He is unexpectedly brilliant at Hokkien ballads. He leaves at eleven with Rosie's chilli and a new reputation." }] },
      { t: "Wrap it up. Good neighbours stop at ten-thirty.", add: { energy: 3 },
        then: [{ n: "You pack up. He waves a gruff thanks. You'll nod at each other at the lift forever now." }] },
      { t: "One last song, very, very quietly.", add: { energy: 1 },
        then: [{ n: "You whisper-sing an entire chorus. It's funnier than any loud song all night." }] }
    ], q: 'The third-floor window' },
    { go: 'c8_golden' }
  ],

  /* ======================= Pulau Ubin day trip ======================= */
  c8_ubin1: [
    { fade: 'Saturday|Changi Point · 8:20 a.m.' },
    { n: "Changi Point at eight in the morning: fishermen on the jetty, a queue of cyclists in matching jerseys, an auntie selling kueh from a cooler box and the low green line of Pulau Ubin across the water, close enough to swim to and absolutely not meant for swimming." },
    { place: 'c8_jetty' },
    { n: "The bumboat to Pulau Ubin costs S$4.50 and leaves when it has twelve passengers. Not eleven. Twelve. This is not negotiable. This has never been negotiable." },
    { if: "S.flags.c8_with==='friends'", then: [{ n: "You have six. The boat uncle looks at your group, counts, and returns to his newspaper with the serenity of a man who has waited out every impatient MBA since 1987." }] },
    { if: "S.flags.c8_with==='partner'", then: [{ n: "You have two. The boat uncle looks at you both, says 'ten more', and returns to his newspaper." }] },
    { if: "S.flags.c8_with==='solo'", then: [{ n: "You have one: you. The boat uncle says 'eleven more' with deep, peaceful finality." }] },
    { c: 'boatman', t: "Twelve, then go. Got tourist coming, sure got. Sit. Drink kopi. Island not running away." },
    { choice: [
      { t: "Recruit passengers: a family with bikes, two birdwatchers, a lost cyclist.", add: { energy: -2 },
        then: [{ check: { stat: 'confidence', dc: 48, label: 'Confidence',
          pass: [{ n: "Eight minutes later the boat is full, the birdwatchers have adopted you, and the boat uncle says 'not bad' without looking up." }, { add: { confidence: 2, energy: 2 } }],
          fail: [{ n: "The family says they're waiting for grandma. The birdwatchers are watching a bird. Forty minutes pass. You learn a lot about herons." }, { add: { grades: 1 } }] } }] },
      { t: "Buy a kopi from the stall and wait like a local.", cost: { money: 2 }, add: { energy: 3 },
        then: [{ n: "Twenty minutes, one excellent kopi, and the slow realisation that waiting is part of the trip." }] },
      { t: "Ask the boat uncle how long he's been doing this.", add: { confidence: 1 },
        then: [{ c: 'boatman', t: "Thirty-one year. Last time, island got two thousand people. Now, maybe thirty-something. All old. Weekend, all you young people come, ride bicycle, take photo, go back. Okay lah. Better than nobody." }] }
    ], q: 'Twelve passengers' },
    { place: 'c8_ubin' },
    { n: "Ten minutes across the water and you're in a different Singapore: kampong houses, rusty bicycles for rent, dogs asleep on the road, and the noise of the city replaced by insects at full volume." },
    { n: "A sign at the jetty lists the island's rules: no feeding the monkeys, no picking the plants, beware of wild boar. Underneath, someone has added in marker: 'and beware of Uncle Ong's durian prices'." },
    { choice: [
      { t: "Ride out to Chek Jawa wetlands: far, hilly, and beautiful.", add: { energy: -6, confidence: 1 }, set: { c8_ubin_route: 'chekjawa' } },
      { t: "Try the Ketam mountain-bike trail. Rocks, roots, mild terror.", add: { energy: -8, confidence: 3 }, set: { c8_ubin_route: 'ketam' } },
      { t: "Slow loop: the village, the quarry lookout, a drink in the shade.", add: { energy: -2 }, set: { c8_ubin_route: 'slow' } }
    ], q: 'Which way?' },
    { go: 'c8_ubin2' }
  ],
  c8_ubin2: [
    { fade: 'Saturday|Pulau Ubin · 11:40 a.m.' },
    { n: "Your bicycle has a basket, one working brake and a bell that rings by itself over bumps. It was rented from a shop where the owner took your S$12 without looking up from a Hokkien soap opera." },
    { place: 'c8_ubin' },
    { if: "S.flags.c8_ubin_route==='ketam'", then: [{ n: "The mountain-bike trail is a series of small humiliations. You walk your bike up two hills and pretend you're 'looking at the trees'. On the descent you scream once, loudly, joyfully." }] },
    { if: "S.flags.c8_ubin_route==='chekjawa'", then: [{ n: "The road to Chek Jawa goes up, then up again, then up in a way that feels personal. Then the boardwalk: mangroves, mudskippers, a horseshoe crab older than every dinosaur film." }] },
    { if: "S.flags.c8_ubin_route==='slow'", then: [{ n: "The quarry lookout is green, still and enormous, a lake where a mountain used to be. You sit on a bench and let the heat make you slow." }] },
    { n: "At a rest stop, you unwrap a snack. Something grey moves in the corner of your vision." },
    { if: "S.flags.c8_with==='friends'", then: [{ n: "A long-tailed macaque walks calmly up to Alex, takes his curry puff out of his hand, maintains eye contact, and eats it on the railing." }, { c: 'alex', e: 'surprised', t: "He LOOKED at me. While doing it. That was a power move. I respect him. I hate him." }] },
    { if: "S.flags.c8_with==='partner'", then: [{ n: "A long-tailed macaque walks calmly up, takes the kueh you were about to share out of your partner's hand, and eats it on the railing, maintaining eye contact." }] },
    { if: "S.flags.c8_with==='solo'", then: [{ n: "A long-tailed macaque walks calmly up, takes your banana, peels it more elegantly than you ever have, and eats it on the railing, maintaining eye contact." }] },
    { choice: [
      { t: "Let it go. Never fight a monkey. Back away slowly.", add: { grades: 1, energy: 1 },
        then: [{ n: "Correct. The monkey nods, as if you've passed a test. A ranger passing by gives you a thumbs-up." }] },
      { t: "Take a photo of the thief for the group chat.", add: { confidence: 1, 'alex.friendship': 1 },
        then: [{ n: "The photo is magnificent: the monkey mid-bite, looking directly into the lens like a criminal mugshot. It becomes the group chat icon for the rest of the year." }] },
      { t: "Try to get it back.", add: { energy: -3 },
        then: [{ n: "The monkey bares its teeth, and you instantly reconsider every life choice that led here. It also takes your sunglasses. You get them back, chewed, from the ground ten minutes later." }] }
    ], q: 'The heist' },
    { n: "By one o'clock the heat is serious. Somebody has run out of water." },
    { n: "The heat on Ubin is different from the city's: no aircon to duck into, no shopping mall to hide in, just the sun and the trees and a long red road shimmering ahead like it's thinking about something." },
    { if: "S.flags.c8_with==='friends'", then: [{ c: 'valentina', t: "I brought sequins and no water. This is the clearest summary of my life." }] },
    { if: "S.flags.c8_with==='solo'", then: [{ n: "A German cyclist, sunburnt and lost, asks if you know the way back to the jetty. Her water bottle is empty." }] },
    { choice: [
      { t: "Share your water, and slow everyone down to a sensible pace.", add: { energy: -2, 'maya.trust': 1, 'sophia.trust': 1 },
        then: [{ n: "Nobody faints. Nobody even comes close. Being the boring sensible one is underrated." }] },
      { t: "Push on to the drinks stall at the village. It's not far.", add: { energy: -4 },
        then: [{ n: "It's further than you thought. The coconut at the end is the best thing you've ever tasted." }] },
      { t: "Rest under a big tree for twenty minutes.", add: { energy: 4 },
        then: [{ n: "You lie in the shade and listen to the insects. Someone falls asleep. It may be you." }] }
    ], q: 'Heat' },
    { go: 'c8_ubin3' }
  ],
  c8_ubin3: [
    { fade: 'Saturday|Changi Village · 6:10 p.m.' },
    { n: "Your legs are trembling slightly. There's mud on your shins, a mosquito bite on your eyebrow and a feeling in your chest that you haven't had since you were a child on a holiday: tired all the way through, and happy about it." },
    { place: 'c8_seafood' },
    { n: "The boat back is full immediately, of course. At Changi Village, everyone is sunburnt in different, specific places, and very hungry." },
    { n: "On the boat back, the birdwatchers from the morning show you a photo of a white-bellied sea eagle. You show them the photo of the monkey. They agree yours is the better wildlife shot." },
    { choice: [
      { t: "Chilli crab, shared, with fried mantou to mop up the sauce.", cost: { money: 38 }, add: { energy: 4, confidence: 1 }, set: { c8_ubin_dinner: 'crab' },
        then: [{ n: "Gloves on, bibs on, all dignity off. The sauce gets everywhere. The mantou are gone in four minutes. It is worth every dollar." }] },
      { t: "Nasi lemak at the hawker centre.", cost: { money: 6 }, add: { energy: 3 }, set: { c8_ubin_dinner: 'nasi' },
        then: [{ n: "Famous for a reason: coconut rice, crispy chicken wing, sambal that makes you sweat on top of the sweat you already had." }] },
      { t: "Head home and eat instant noodles in the shower. Metaphorically.", add: { energy: 2 }, set: { c8_ubin_dinner: 'home' },
        then: [{ n: "Instant noodles, an egg, and a shower that washes off an island's worth of dust. Honestly, perfect." }] }
    ], q: 'Dinner' },
    { place: 'eastcoast' },
    { n: "Changi Beach at sunset. Planes come in low over the water every ninety seconds, wheels down, lights on, full of people coming home." },
    { if: "S.flags.c8_with==='friends'", then: [{ c: 'maya', e: 'smile', t: "Every one of those planes has someone on it who's about to have a new beginning. Isn't that terrifying? Isn't that wonderful?" }] },
    { if: "S.flags.c8_with==='partner'", then: [{ n: "Your partner leans against your shoulder, salt in their hair, and counts planes out loud until they lose count." }] },
    { if: "S.flags.c8_with==='solo'", then: [{ th: "A year ago I was on one of those planes, with one suitcase and no idea. I want to remember that version of me exists." }] },
    { choice: [
      { t: "Make a wish on a plane, out loud, and make everyone else do it too.", add: { confidence: 2, 'maya.friendship': 1, 'alex.friendship': 1 },
        then: [{ n: "The wishes range from 'a return offer' to 'that monkey choking slightly, not fatally'. You don't say yours. It's a good one." }] },
      { t: "Sit quietly and let the day settle.", add: { energy: 4 } },
      { t: "Walk barefoot along the waterline until it's dark.", add: { energy: 2, confidence: 1 },
        then: [{ n: "The water is warm. The sand is cool. Ships blink on the horizon like a city that isn't there." }] }
    ], q: 'Sunset at Changi' },
    { go: 'c8_golden' }
  ],

  /* ======================= Sentosa staycation ======================= */
  c8_stay1: [
    { fade: 'Saturday|Sentosa · 11:15 a.m.' },
    { n: "The monorail from VivoCity glides over the water in four minutes. The island opens up like a theme-park brochure: beaches, palms, cable cars swinging overhead, and twenty thousand other Singaporeans who had the same idea." },
    { place: 'c8_sentosa' },
    { n: "The hotel deal promised 'sea views, relaxation, and complimentary welcome drinks'. The welcome drink is lemon water. The sea view is of the multi-storey carpark, beyond which, if you lean, there is a small blue rectangle that may be the sea." },
    { c: 'clerk', t: "Check-in is at 3 p.m. You may leave your bags with us and enjoy the island!" },
    { n: "The lobby is all white marble and orchids and a soundtrack of gentle waves piped through hidden speakers, presumably in case guests forget the sea is right there, behind the carpark." },
    { if: "S.flags.c8_with==='friends'", then: [{ c: 'sophia', e: 'neutral', t: "The booking says 'partial sea view'. That rectangle is 'partial' in the same way a raisin is 'partial grape'." }] },
    { choice: [
      { t: "Ask, politely and specifically, whether any sea-view rooms are free.", add: { energy: -1 },
        then: [{ check: { stat: 'confidence', dc: 50, label: 'Confidence',
          pass: [{ c: 'clerk', t: "(typing for a long time) ...I can move you to the fourth floor. Actual sea. No extra charge. You were very kind about the lemon water." }, { add: { confidence: 2, energy: 2 } }, { set: { c8_upgrade: true } }],
          fail: [{ c: 'clerk', t: "I'm so sorry, we're full. But please have a voucher for a free ice cream." }, { add: { energy: 1 } }] } }] },
      { t: "Laugh it off. You didn't come for the carpark.", add: { confidence: 1, energy: 1 },
        then: [{ n: "Somebody names the carpark 'The Ocean'. For the rest of the weekend, people say 'I'm going to look at The Ocean' and mean a Toyota." }] },
      { t: "Draft a scathing review in your head, then let it go.", add: { energy: 1 },
        then: [{ th: "'One star. The lemon water was very honest.' ...Fine. Two stars. It's a good hotel. It's just a carpark." }] }
    ], q: 'The sea view' },
    { n: "The island is yours until three. Beaches, a suspension bridge, a luge, and a hammock nobody is using." },
    { choice: [
      { t: "Palawan Beach and the bridge to the 'southernmost point of continental Asia'.", add: { energy: 3, confidence: 1 }, set: { c8_stay_day: 'beach' },
        then: [{ n: "It's not really the southernmost point of continental Asia. It's an island off an island. Everyone takes the photo anyway." }] },
      { t: "The luge. Twice. Because once is never enough.", cost: { money: 27 }, add: { confidence: 2, energy: -1 }, set: { c8_stay_day: 'luge' },
        then: [{ n: "The luge is a go-kart down a hill and it brings out something feral in everyone. You overtake a ten-year-old. You will not apologise." }] },
      { t: "Hammock in the shade. Book. Zero ambition.", add: { energy: 8 }, set: { c8_stay_day: 'hammock' },
        then: [{ n: "You read eleven pages and sleep for an hour. Best ratio of the summer." }] }
    ], q: 'Until three' },
    { go: 'c8_stay2' }
  ],
  c8_stay2: [
    { fade: 'Saturday|Sentosa · 4:30 p.m.' },
    { n: "The room, when it finally opens at 3:07, smells of air freshener and new carpet. Someone immediately jumps on a bed. Someone else immediately reads the minibar price list aloud, in a tone of horror usually reserved for crime documentaries." },
    { place: 'c8_sentosa' },
    { if: "S.flags.c8_upgrade", then: [{ n: "The fourth-floor room has an actual sea, actual ships, and an actual balcony. You stand on it for a full minute feeling like a person in an advertisement." }] },
    { if: "S.flags.c8_with==='friends'", then: [
      { n: "Beach volleyball has been declared. Valentina has drawn up teams. The teams are immediately contested." },
      { choice: [
        { t: "Play hard. Dive for everything.", add: { energy: -5, confidence: 2 },
          then: [{ n: "You dive for a ball you could never reach and get a mouthful of Sentosa. The crowd (three children and a lifeguard) goes wild." }] },
        { t: "Play for laughs. Commentate every point like a sports broadcaster.", add: { 'alex.friendship': 2, 'maya.friendship': 2 },
          then: [{ c: 'alex', e: 'laugh', t: "'And the Big Four strategist goes for the spike, and... it's in the sea.' Sophia, I'm sorry. I'm not sorry." }] },
        { t: "Sit it out with a cold drink and be the referee.", add: { energy: 3 },
          then: [{ n: "You make several deeply controversial calls. There will be appeals. There will be no justice." }] }
      ], q: 'Beach volleyball' }
    ] },
    { if: "S.flags.c8_with==='partner'", then: [
      { n: "The pool is quiet. The two of you claim two loungers and a large umbrella and say almost nothing for an hour, which is its own kind of conversation." },
      { choice: [
        { t: "Swim together until the sun gets low.", add: { energy: 2 },
          run: "var k=S.flags.c8_partner; if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+2);" },
        { t: "Read side by side, feet touching.", add: { energy: 4 },
          run: "var k=S.flags.c8_partner; if(S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+2);" },
        { t: "Start a ridiculous pool-noodle duel.", add: { confidence: 1 },
          run: "var k=S.flags.c8_partner; if(S.rel[k]) S.rel[k].friendship=Math.min(100,S.rel[k].friendship+3);",
          then: [{ n: "A family nearby rates the duel. You get a seven. Harsh, but fair." }] }
      ], q: 'Poolside' }
    ] },
    { if: "S.flags.c8_with==='solo'", then: [
      { n: "Alone on a beach with a book and a towel. It's the kind of quiet you can't get in a flat with Noah in it." },
      { choice: [
        { t: "Swim far out, float on your back, and look at the sky.", add: { energy: 4, confidence: 1 } },
        { t: "Finish the whole book.", add: { grades: 1, energy: 3 } },
        { t: "Text a friend a photo of your feet in the sand. No caption.", add: { energy: 2, 'maya.friendship': 1 },
          then: [{ sms: 'maya', t: "RUDE. I'm at my desk. Enjoy it. Actually enjoy it. Promise me." }] }
      ], q: 'On your own' }
    ] },
    { n: "Dinner time. Sentosa prices are Sentosa prices." },
    { n: "A family at the next table orders a seafood platter that costs more than your week's food budget. The little boy eats only the chips. His father watches each chip like an investment going bad." },
    { choice: [
      { t: "Food court: chicken rice and a lime juice.", cost: { money: 15 }, add: { energy: 3 }, set: { c8_stay_dinner: 'foodcourt' } },
      { t: "Beach club dinner with your feet in the sand.", cost: { money: 70 }, add: { energy: 3, confidence: 2 }, set: { c8_stay_dinner: 'club' },
        then: [{ n: "Overpriced, slightly too loud, and with a sunset so outrageous it looks fake. You'd do it again." }] },
      { t: "Picnic: the snacks you packed from home, on the beach.", add: { energy: 2 }, set: { c8_stay_dinner: 'picnic' },
        then: [{ n: "Crackers, Rosie's chilli, bananas, a slightly crushed pineapple tart. Everyone pretends it's a choice, not a budget. It's both, and it's great." }] }
    ], q: 'Dinner' },
    { go: 'c8_stay3' }
  ],
  c8_stay3: [
    { fade: 'Saturday|Sentosa · 9:00 p.m.' },
    { n: "After dark, Sentosa changes: the families go home, the beach bars turn up the music, and the sea becomes a black mirror with ship lights scattered across it like dropped coins." },
    { place: 'c8_sentosa' },
    { if: "S.flags.c8_with==='friends'", then: [
      { n: "Valentina has brought a Bluetooth karaoke microphone in her beach bag. Of course she has. The rematch begins on the balcony." },
      { c: 'alex', e: 'smirk', t: "The karaoke rematch. Our first-term disgrace avenged. I have been preparing. Emotionally and vocally." }
    ] },
    { if: "S.flags.c8_with==='partner'", then: [{ n: "The hotel bar has karaoke night. There's a sign-up sheet. There's a disco ball. Your partner is already writing both your names." }] },
    { if: "S.flags.c8_with==='solo'", then: [{ n: "The hotel bar has karaoke night. A table of nurses from Manila celebrating a birthday spot you on your own and, within ninety seconds, you're one of them." }] },
    { choice: [
      { t: "Sing the big one. Commit to the key change.", add: { energy: -3 },
        then: [{ check: { stat: 'confidence', dc: 54, label: 'Confidence',
          pass: [{ n: "The key change lands. People stand. Someone at the bar films it. You are, briefly, a legend of Sentosa." }, { add: { confidence: 3 } }, { set: { c8_karaoke: 'win' } }],
          fail: [{ n: "The key change does not land. It crash-lands, gloriously. The applause is louder than if you'd nailed it. That's karaoke." }, { add: { confidence: 1 } }, { set: { c8_karaoke: 'glorious' } }] } }] },
      { t: "A duet. Make it dramatic.", add: { 'maya.friendship': 1, 'alex.friendship': 1 }, set: { c8_karaoke: 'duet' },
        run: "var k=S.flags.c8_partner; if(k && S.flags.c8_with==='partner' && S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+2);",
        then: [{ n: "You point at each other during the chorus like it's an awards show. It's terrible. It's the best thing that happens all night." }] },
      { t: "Be the hype crew. Scream every chorus from the floor.", add: { energy: -1, confidence: 1 }, set: { c8_karaoke: 'hype' } }
    ], q: 'The rematch' },
    { n: "It's nearly midnight. The island has gone quiet except for the sea and, faintly, the carpark." },
    { n: "Somewhere down the corridor, someone is still singing, one floor up, alone, a ballad in Tagalog. It's beautiful. Nobody complains." },
    { choice: [
      { t: "A night swim, while the pool's still open.", add: { energy: 2 },
        then: [{ n: "The water is warm and lit from underneath. You float and look up at a sky with almost no stars and two planes. It's enough." }] },
      { t: "Walk on the beach with your shoes in your hand.", add: { energy: 1, confidence: 1 } },
      { t: "Bed. Proper hotel pillows. All four of them.", add: { energy: 6 } }
    ], q: 'Midnight' },
    { go: 'c8_golden' }
  ],

  /* ======================= Penang ======================= */
  c8_pen1: [
    { fade: 'Saturday|Changi Airport · Terminal 4 · 5:40 a.m.' },
    { n: "Terminal 4 before dawn is bright, clean and full of people in neck pillows. A man is asleep across four chairs with his shoes neatly paired beside him. A family of nine is weighing suitcases with the intensity of a bomb squad." },
    { place: 'c8_airport' },
    { n: "The 7:05 a.m. flight to Penang. Everyone is awake in the way people are awake at 5:40 a.m.: technically." },
    { if: "S.flags.c8_with==='friends'", then: [
      { c: 'alex', e: 'surprised', t: "Okay. Nobody panic. I can't find my passport. I had it. I definitely had it. I touched it in the taxi. I'm going to be sick." },
      { c: 'sophia', e: 'neutral', t: "I KNEW one of us would do this. I just thought it would be Valentina." },
      { c: 'valentina', t: "Rude. Accurate, but rude." }
    ] },
    { if: "S.flags.c8_with!=='friends'", then: [
      { n: "At the check-in counter, you put your hand in the front pocket of your bag where your passport lives. It doesn't live there anymore." },
      { th: "No. No no no. I touched it this morning. I definitely touched it this morning. Didn't I?" }
    ] },
    { choice: [
      { t: "Stop. Breathe. Retrace every step, every pocket, calmly.", add: { confidence: 2 },
        then: [{ n: "Bag, jacket, the laptop sleeve, the inside zip pocket nobody uses because nobody remembers it exists. There it is. In the pocket nobody uses. Of course." }] },
      { t: "Empty the entire bag onto the airport floor.", add: { energy: -3 },
        then: [{ n: "Socks, chargers, a single shoe (why), sunscreen, three granola bars and, at the very bottom, wedged inside a book as a bookmark: the passport." }, { th: "I used my passport as a bookmark. I am a grown adult with an MBA in progress." }] },
      { t: "Call the taxi company immediately.", add: { energy: -1 },
        then: [{ n: "While you're on hold, someone pats the side pocket of the bag and finds it. The taxi company's hold music keeps playing for a while after, out of sheer momentum." }] }
    ], q: 'The passport' },
    { c: 'officer', t: "(at immigration, looking at the slightly crumpled passport, then at you) Holiday?" },
    { choice: [
      { t: "“Yes. Penang. Visiting a friend's family.”", add: { confidence: 1 },
        then: [{ c: 'officer', t: "Penang. Very nice. Eat the char kway teow. Next." }] },
      { t: "Over-explain the entire weekend, including the chilli business.", add: { 'noah.friendship': 1 },
        then: [{ c: 'officer', t: "...Okay. Good luck with the chilli. Next. Please. Next." }] }
    ], q: 'Immigration' },
    { fade: 'Saturday|George Town · 9:15 a.m.' },
    { place: 'c8_penang' },
    { n: "Penang hits you with heat, colour and the smell of a hundred breakfasts. Shophouses in faded pastels, five-foot ways, trishaws, and Noah waving from the arrivals hall in a T-shirt that says I SURVIVED MY MOTHER'S COOKING." },
    { n: "The Grab driver from the airport plays Hokkien pop and gives a running commentary on every building: which ones are new, which ones are haunted, and which one his cousin almost bought in 1998 'but the fengshui no good'." },
    { if: "S.flags.c8_with==='solo'", then: [{ c: 'noah', e: 'laugh', t: "You came! On your own! My mother has prepared your room. And a list of foods. The list is two pages. One is just breakfast." }] },
    { if: "S.flags.c8_with!=='solo'", then: [{ c: 'noah', e: 'laugh', t: "You came! All of you! My mother has heard. My mother is cooking. Lunch is at my parents' tomorrow. Today you belong to Penang." }] },
    { choice: [
      { t: "Char kway teow for breakfast. At 9:15 a.m. Absolutely.", add: { energy: 3 },
        then: [{ n: "Smoky, wet, with cockles and a heat that wakes you up better than any coffee. You understand, instantly, why people move here." }] },
      { t: "Drop bags and walk the street-art lanes before it gets hot.", add: { energy: -2, confidence: 1 },
        then: [{ n: "Children on a bicycle painted on a wall, with a real bicycle bolted to it. You queue behind thirty tourists to take the same photo. It's still charming." }] },
      { t: "Ask Noah to show you his childhood: school, uncles, the old kopitiam.", add: { 'noah.trust': 3 },
        then: [{ c: 'noah', t: "That's my school. That's the stall where I lost a tooth on a peanut. That's the corner where I told my dad I was moving to London. He didn't speak for a day." }] }
    ], q: 'First morning' },
    { go: 'c8_pen2' }
  ],
  c8_pen2: [
    { fade: 'Saturday|George Town · 1:30 p.m.' },
    { n: "Lunch was a plate of nasi kandar with six curries poured over the rice in a pattern the stall uncle called 'banjir', flood. You are still recovering. Everyone is still recovering. It was worth it." },
    { place: 'c8_penang' },
    { n: "Midday heat in George Town is a physical object. You move from shade to shade like a lizard with a phone." },
    { n: "Every shophouse is a different colour, every five-foot way a different tiled pattern. A trishaw uncle with a speaker strapped to his seat plays disco for tourists at walking pace. The tourists look delighted. The uncle looks bored. Both are correct." },
    { choice: [
      { t: "The clan jetties: wooden houses on stilts over the water.", add: { energy: -2, grades: 1 },
        then: [{ n: "Families have lived on these jetties for over a century. An old man mending a net nods at you. His great-grandfather built the house." }] },
      { t: "Kek Lok Si temple, up the hill: pagodas, ten thousand Buddhas, a breeze.", add: { energy: -4, confidence: 1 },
        then: [{ n: "You light incense for no one in particular and then, after a moment, for someone in particular." }] },
      { t: "A food crawl: assam laksa, cendol, rojak, more.", cost: { money: 15 }, add: { energy: 4 },
        then: [{ n: "Assam laksa so sour it rearranges your face. Cendol eaten standing in a queue. A heated debate about which cendol stall is the real one. The real one is whichever one you're at." }] }
    ], q: 'The afternoon' },
    { if: "S.flags.c8_with==='friends'", then: [
      { n: "Halfway through the afternoon, the group splits: Maya wants shopping, Sophia wants a museum, Alex wants a nap, Valentina wants 'a vibe'." },
      { choice: [
        { t: "Go with Maya: textile shops and a tailor who measures you without asking.", add: { 'maya.friendship': 3 } },
        { t: "Go with Sophia: the Peranakan Mansion museum.", add: { 'sophia.friendship': 3, grades: 1 },
          then: [{ c: 'sophia', t: "Look at these tiffin carriers. My grandmother had one exactly like this. ...Don't tell anyone I got emotional at a tiffin carrier." }] },
        { t: "Nap with Alex in the guesthouse aircon. Peak tourism.", add: { 'alex.friendship': 3, energy: 5 } }
      ], q: 'The group splits' }
    ] },
    { if: "S.flags.c8_with==='partner'", then: [
      { n: "You find a tiny café in a shophouse with old tiles, a ceiling fan and a cat asleep in the window. Your partner orders for both of you, badly, in Hokkien Noah taught them that morning." },
      { choice: [
        { t: "Stay for two hours and talk about nothing.", add: { energy: 4 },
          run: "var k=S.flags.c8_partner; if(S.rel[k]) S.rel[k].trust=Math.min(100,S.rel[k].trust+2);" },
        { t: "Buy them a small gift from the shop next door: a hand-painted tile.", cost: { money: 18 },
          run: "var k=S.flags.c8_partner; if(S.rel[k]) S.rel[k].romance=Math.min(100,S.rel[k].romance+3);",
          then: [{ n: "A tile with a tiny hand-painted bicycle. They hold it like it's made of glass, which, to be fair, it partly is." }] },
        { t: "Get gloriously lost together in the back lanes.", add: { energy: -2, confidence: 1 },
          run: "var k=S.flags.c8_partner; if(S.rel[k]) S.rel[k].friendship=Math.min(100,S.rel[k].friendship+3);" }
      ], q: 'Just the two of you' }
    ] },
    { if: "S.flags.c8_with==='solo'", then: [
      { n: "Noah's mother feeds you lunch, then a snack, then 'something small', which is a full meal. Noah's father silently refills your tea every time it drops below half." },
      { choice: [
        { t: "Offer to help in the kopitiam kitchen.", add: { energy: -3, 'noah.friendship': 2 },
          then: [{ c: 'noahma', t: "You cut like a computer person. Never mind. Noah also cut like this. Now he cut like me. You can learn." }] },
        { t: "Sit with Noah's father and ask about his engineering years.", add: { 'noah.trust': 3 },
          then: [{ c: 'noahpa', t: "Thirty years in a factory in Bayan Lepas. Microchips. Very boring. Very precise. ...Noah is precise also. With chilli. I never told him." }] },
        { t: "Accept the fourth helping. Accept your fate.", add: { energy: 3 },
          then: [{ c: 'noahma', t: "Good! Finally someone eats properly. Noah, learn from your friend." }] }
      ], q: "Noah's family" }
    ] },
    { go: 'c8_pen3' }
  ],
  c8_pen3: [
    { fade: 'Saturday|Penang · 6:15 p.m.' },
    { n: "The heat breaks slightly. Clouds gather over the hills, then think better of it. The mosques and temples on the same street take turns sounding the evening, and nobody seems to find this remarkable except you." },
    { n: "Evening. Noah, who has rejoined you, insists on one more thing: 'You cannot come to Penang and not see it from above.'" },
    { n: "He's quieter than this morning. He spent the afternoon with the distributor and his father, and whatever was said is still sitting on his face." },
    { choice: [
      { t: "Take the funicular up Penang Hill.", add: { energy: 1 }, set: { c8_pen_up: 'train' } },
      { t: "Hike up the jeep track. It's steep. It's an hour. It's character-building.", add: { energy: -10, confidence: 3 }, set: { c8_pen_up: 'hike' },
        then: [{ n: "It is extremely steep. You stop to 'admire the view' every four minutes. Noah, a local, jogs past you twice." }] },
      { t: "Stay in town for the Chulia Street night market instead.", add: { energy: 2 }, set: { c8_pen_up: 'market' } }
    ], q: 'Up the hill' },
    { if: "S.flags.c8_pen_up==='market'", then: [
      { place: 'c8_penang' },
      { n: "Chulia Street at night: wonton mee, satay, a man making apam balik with the concentration of a surgeon, and plastic stools in every direction." },
      { choice: [
        { t: "Wonton mee from the stall with the longest queue.", add: { energy: 3 } },
        { t: "Let Noah order you the things only locals eat.", add: { 'noah.friendship': 2, confidence: 1 },
          then: [{ c: 'noah', e: 'laugh', t: "That's pig intestine. You liked it. I saw your face. Don't lie to me." }] },
        { t: "People-watch from a stool, saying nothing.", add: { energy: 4 } }
      ], q: 'Chulia Street' }
    ] },
    { if: "S.flags.c8_pen_up!=='market'", then: [
      { place: 'c8_hill' },
      { n: "At the top, the whole island lies below you: George Town's roofs turning orange, the bridge to the mainland stretching into haze, ships waiting in the strait, and the sun going down behind the mainland hills like it has nowhere else to be." },
      { c: 'noah', t: "My dad brought me up here when I was nine. He pointed at the bridge and said, 'one day you'll cross that and keep going.' I did. I'm not sure he meant it as a good thing." },
      { choice: [
        { t: "“Maybe he meant: and then come back and tell me what you saw.”", add: { 'noah.trust': 3 },
          then: [{ c: 'noah', e: 'sad', t: "...Huh. That's a much nicer version. I'm going to pretend it's the real one." }] },
        { t: "Take a photo of everyone with the sunset behind. Make Noah stand in the middle.", add: { 'noah.friendship': 3, 'maya.friendship': 1 },
          then: [{ n: "The photo is slightly blurry, everyone's squinting, and it will end up framed in the kopitiam within a month." }] },
        { t: "Say nothing. Let the view be the conversation.", add: { energy: 3 } }
      ], q: 'The view' }
    ] },
    { go: 'c8_golden' }
  ]
});
