/* Season 1 stakes expansion art only. Loaded after the story registries so it
   does not change scene IDs, choices, flags, relationships, or save state.
   The guards also allow old-build save-test fixtures to omit upgraded scenes. */
(function () {
  'use strict';
  const portraits = ['nurul', 'msang', 'unclelim', 'mdmyeo', 'celeste'];
  const places = ['bazaar', 'tiffin', 'reunion', 'u7_latenight', 'u7_stairwell',
    'u8_homestay', 'u8_market', 'u9_northlight', 'u9_rooftop', 'u10_riverboat', 'u10_conference'];
  for (const id of portraits) {
    if (!window.CAST[id]) continue;
    window.CAST[id].art = { ...window.CAST[id].art,
      neutral: { file: 'assets/art/season1/characters/' + id + '_neutral.webp' } };
  }
  for (const id of places) {
    const p = window.PLACES[id];
    if (!p) continue;
    // Preserve the existing location ID and the exact narrative label.
    // New illustrations already contain the correct time-of-day lighting.
    const { sheet, cell, tint, blur, ...other } = p;
    window.PLACES[id] = { ...other, file: 'assets/art/season1/places/' + id + '.webp' };
  }
})();
