/* New Beginnings — cast and art sources.
   Each art entry is either { file } or { sheet, cell:[col,row] }. Expressions fall back to neutral,
   so new files from ChatGPT can be added one at a time, e.g. maya: { smile: { file: 'assets/art/maya_smile.webp' } }. */
window.SHEETS = {
  characters: { file: 'assets/art/characters.webp', cols: 2, rows: 2 },
  locations: { file: 'assets/art/locations.webp', cols: 2, rows: 3 }
};

window.CAST = {
  player: {
    name: '{name}', color: '#c9a46a',
    art: { neutral: { file: 'assets/art/player.webp' } }
  },
  maya: {
    name: 'Maya', color: '#8e2c45', role: 'Cohort connector',
    bio: 'Ex-management trainee from Delhi who knows everyone by week one. Warm, quick, quietly homesick.',
    art: { neutral: { sheet: 'characters', cell: [0, 0] } }
  },
  alex: {
    name: 'Alex', color: '#56603f', role: 'The charmer',
    bio: 'Ex-tech product manager. Knows the best food in every city and never says what he actually wants.',
    art: { neutral: { sheet: 'characters', cell: [1, 0] } }
  },
  sophia: {
    name: 'Sophia', color: '#27365f', role: 'The front-runner',
    bio: 'Ex-Big Four strategist with a five-year plan in a leather notebook. Competitive, precise, more fragile than she looks.',
    art: { neutral: { sheet: 'characters', cell: [0, 1] } }
  },
  noah: {
    name: 'Noah', color: '#2f5d86', role: 'Your roommate',
    bio: 'Second-year MBA, ex-engineer, professional optimist. Knows every 24-hour food place in Bugis.',
    art: { neutral: { sheet: 'characters', cell: [1, 1] } }
  },
  mum: { name: 'Mum', color: '#8a6a4a', phone: true },
  director: { name: 'Programme Director', color: '#4a4a4a' },
  recruiter: { name: 'Unknown number', color: '#4a4a4a', phone: true },

  /* Recurring supporting cast (art requested in docs/ART_REQUIREMENTS.md; shown without a sprite until then). */
  rosie: { art: { neutral: { file: 'assets/art/characters/rosie_neutral.webp' } }, name: 'Aunty Rosie', color: '#a8553a', role: 'Next-door neighbour',
    bio: 'Retired hawker, 68. Knows everything that happens on the fourteenth floor before it happens. Feeds people as a form of surveillance.' },
  menon: { art: { neutral: { file: 'assets/art/characters/menon_neutral.webp' } }, name: 'Prof. Menon', color: '#5a4a6a', role: 'Strategy professor',
    bio: 'Legendary cold-caller. Ex-consulting partner. Dry as a cracker and twice as sharp.' },
  grace: { art: { neutral: { file: 'assets/art/characters/grace_neutral.webp' } }, name: 'Grace Lee', color: '#1f4a5a', role: 'Head of Talent, Harbourline Capital',
    bio: 'Decides which MBAs get the most coveted internship in Singapore. Hates rehearsed answers.' },
  marcus: { art: { neutral: { file: 'assets/art/characters/marcus_neutral.webp' } }, name: 'Marcus Wee', color: '#7a5a1a', role: 'Alumnus founder',
    bio: 'SMU MBA, class of 2019. Fintech founder, Series B, very good watch. Recruits people the way other people collect business cards.' },
  priya: { name: 'Priya', color: '#6a3a5a', role: 'Second-year, ex-Harbourline intern',
    bio: 'Interned at Harbourline and turned down the return offer. Nobody knows why.' },
  valentina: { art: { neutral: { file: 'assets/art/characters/valentina_neutral.webp' } }, name: 'Valentina', color: '#b0306a', role: 'First-year, party organiser',
    bio: 'From Bogotá. Ex-events producer. Owns more sequins than shirts. Throws parties the way generals plan campaigns.' },
  kenji: { name: 'Kenji', color: '#3a6a5a', role: 'First-year, frameworks enthusiast',
    bio: 'Ex-operations analyst from Osaka. Brought a laser pointer to orientation. Builds Excel models for fun. Secretly lonely.' },
  junhao: { name: 'Jun Hao', color: '#3a4a7a', role: 'First-year, ex-army officer',
    bio: 'Former captain. Runs everything like a drill. Dragon-boat obsessive. Laughs exactly once a day, and it is worth waiting for.' },
  daniel: { name: 'Daniel Ho', color: '#4a5a6a', role: 'Engagement manager, Strand & Pike',
    bio: 'SMU alumnus, tired, kind, painfully honest about consulting life.' },
  wendy: { name: 'Wendy', color: '#6a6a3a', role: 'Career office coordinator', bio: 'Knows every deadline. Nobody listens to her until week six.' },
  mrstan: { name: 'Mrs. Tan', color: '#8a4a3a', role: "Sophia's mother", bio: 'Has run an economic-rice stall in Toa Payoh for thirty years. Judges character by how you hold a tray.' },
  riya: { name: 'Riya', color: '#b05a7a', phone: true },
  arjun: { name: 'Arjun Rao', color: '#2a4a5a', role: 'Vice President, Harbourline Capital' },
  ktv: { name: 'KTV manager', color: '#4a4a4a' },
  ong: { name: 'Prof. Ong', color: '#6a4a6a', role: 'Marketing professor' },
  ethan: { name: 'Ethan', color: '#5a7a9a', role: 'Undergrad, your tutoring student' },
  victor: { name: 'Victor Lim', color: '#2a3a5a', role: 'Managing Director, Crane Whitfield (investment bank)' },
  ines: { name: 'Inès Moreau', color: '#5a2a6a', role: 'Co-founder and CEO, Lumen AI' },
  hana: { name: 'Hana Park', color: '#2a6a6a', role: 'Product Director, Tessera (global tech)' },
  mrtan: { name: 'Mr. Tan', color: '#6a5a3a', role: "Sophia's father" },
  lena: { name: 'Lena', color: '#4a6a5a', role: 'First-year, ex-nurse from Manila' },
  omar: { name: 'Omar', color: '#6a5a4a', role: 'First-year, ex-teacher from Cairo' },
  dj: { name: 'DJ', color: '#4a4a4a' },
  uncle: { name: 'Taxi uncle', color: '#4a4a4a' }
};

/* Characters whose relationship meters appear in the People panel. */
window.PEOPLE = ['maya', 'alex', 'sophia', 'noah'];
