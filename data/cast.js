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
  rosie: { name: 'Aunty Rosie', color: '#a8553a', role: 'Next-door neighbour',
    bio: 'Retired hawker, 68. Knows everything that happens on the fourteenth floor before it happens. Feeds people as a form of surveillance.' },
  menon: { name: 'Prof. Menon', color: '#5a4a6a', role: 'Strategy professor',
    bio: 'Legendary cold-caller. Ex-McKinsey partner. Dry as a cracker and twice as sharp.' },
  grace: { name: 'Grace Lee', color: '#1f4a5a', role: 'Head of Talent, Harbourline Capital',
    bio: 'Decides which MBAs get the most coveted internship in Singapore. Hates rehearsed answers.' },
  marcus: { name: 'Marcus Wee', color: '#7a5a1a', role: 'Alumnus founder',
    bio: 'SMU MBA, class of 2019. Fintech founder, Series B, very good watch. Recruits people the way other people collect business cards.' },
  priya: { name: 'Priya', color: '#6a3a5a', role: 'Second-year, ex-Harbourline intern',
    bio: 'Interned at Harbourline and turned down the return offer. Nobody knows why.' },
  dj: { name: 'DJ', color: '#4a4a4a' },
  uncle: { name: 'Taxi uncle', color: '#4a4a4a' }
};

/* Characters whose relationship meters appear in the People panel. */
window.PEOPLE = ['maya', 'alex', 'sophia', 'noah'];
