/* New Beginnings — places. Places without their own art reuse a related painting with a mood
   overlay ("tint") until ChatGPT delivers the dedicated background listed in docs/ART_REQUIREMENTS.md. */
window.PLACES = {
  airport: { label: 'Singapore · Jewel Changi', sheet: 'locations', cell: [0, 0] },
  city: { label: 'Singapore · Marina Bay', sheet: 'locations', cell: [1, 0] },
  room: { label: 'Your apartment · Bugis', sheet: 'locations', cell: [0, 1] },
  cafe: { label: 'Bugis · Late-night café', sheet: 'locations', cell: [1, 1] },
  campus: { label: 'SMU · Campus Green', sheet: 'locations', cell: [0, 2] },
  office: { label: 'Raffles Place · 32nd floor', sheet: 'locations', cell: [1, 2] },

  /* stand-ins (dedicated art requested) */
  taxi: { label: 'Singapore · On the road', sheet: 'locations', cell: [1, 0], tint: 'night', blur: 2 },
  hall: { label: 'SMU · Orientation hall', sheet: 'locations', cell: [1, 2], tint: 'indoor' },
  classroom: { label: 'SMU · Seminar room 3-1', sheet: 'locations', cell: [1, 2], tint: 'indoor' },
  rooftop: { label: 'Rooftop bar · Marina Bay', sheet: 'locations', cell: [1, 0], tint: 'party' },
  bay: { label: 'Marina Bay · Promenade', sheet: 'locations', cell: [1, 0], tint: 'moon' },
  clarke: { label: 'Clarke Quay · Riverside', sheet: 'locations', cell: [1, 0], tint: 'neon' },
  satay: { label: 'Bugis · Satay street', sheet: 'locations', cell: [1, 1], tint: 'warm', blur: 3 },
  prata: { label: 'Bugis · 24-hour prata', sheet: 'locations', cell: [1, 1], tint: 'fluoro', blur: 3 },
  hawker: { label: 'Bugis · Hawker centre', sheet: 'locations', cell: [1, 1], tint: 'day', blur: 3 },
  bedroom: { label: 'Your room · Bugis', sheet: 'locations', cell: [0, 1], tint: 'late' },
  mrt: { label: 'MRT · Downtown Line', sheet: 'locations', cell: [1, 0], tint: 'night', blur: 4 },
  corridor: { label: 'Block 14 · Corridor', sheet: 'locations', cell: [0, 1], tint: 'indoor', blur: 3 },
  kopitiam: { label: 'Bugis · Kopitiam', sheet: 'locations', cell: [1, 1], tint: 'day', blur: 2 },
  lawn: { label: 'SMU · Campus Green', sheet: 'locations', cell: [0, 2], tint: 'day' },
  pool: { label: 'Rooftop · Infinity pool', sheet: 'locations', cell: [1, 0], tint: 'moon', blur: 1 },
  karaoke: { label: 'Bugis · KTV room', sheet: 'locations', cell: [1, 1], tint: 'neon', blur: 4 },
  kitchen: { label: "Bugis · Rosie's Kitchen", sheet: 'locations', cell: [1, 1], tint: 'warm', blur: 2 },
  stall: { label: 'Toa Payoh · Hawker centre', sheet: 'locations', cell: [1, 1], tint: 'day', blur: 3 },
  boardroom: { label: 'Harbourline Capital · 40th floor', sheet: 'locations', cell: [1, 2] },
  club: { label: 'Tanglin · Members club', sheet: 'locations', cell: [1, 2], tint: 'warm', blur: 2 },
  library: { label: 'SMU · Library, level 4', sheet: 'locations', cell: [0, 2], tint: 'indoor', blur: 2 },
  menon_office: { label: "SMU · Prof. Menon's office", sheet: 'locations', cell: [1, 2], tint: 'indoor', blur: 3 },
  laksa: { label: 'Katong · Laksa stalls', sheet: 'locations', cell: [1, 1], tint: 'day', blur: 2 },
  /* Chapter 3 */
  river: { label: 'Kallang River · Dragon boats', sheet: 'locations', cell: [1, 0], tint: 'day', blur: 3 },
  fair: { label: 'SMU · Career fair hall', sheet: 'locations', cell: [0, 2], tint: 'indoor', blur: 3 },
  gamenight: { label: "Maya's flat · Game night", sheet: 'locations', cell: [0, 1], tint: 'warm', blur: 3 },
  tower: { label: 'Raffles Place · Interview floor', sheet: 'locations', cell: [1, 2], tint: 'day' },
  nightclub: { label: 'Clarke Quay · Club', sheet: 'locations', cell: [1, 0], tint: 'neon', blur: 3 },
  maxwell: { label: 'Maxwell · Hawker centre', sheet: 'locations', cell: [1, 1], tint: 'night', blur: 3 },
  eastcoast: { label: 'East Coast · Night ride', sheet: 'locations', cell: [1, 0], tint: 'moon', blur: 3 },
  flat: { label: 'Toa Payoh · The Tans\' flat', sheet: 'locations', cell: [0, 1], tint: 'warm', blur: 3 }
};
