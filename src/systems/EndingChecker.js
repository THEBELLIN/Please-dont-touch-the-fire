// EndingChecker — evaluates all ending conditions after every action.
// Returns the first triggered ending id, or null.

import { GameState } from '../state/GameState.js';

// Thresholds — tweak these to balance difficulty
const FIRE_MAX = 5;           // clicks to trigger piromane
const GUITAR_CLICKS = 5;      // clicks to trigger musicista
const MOON_CLICKS = 4;        // clicks to pull in full clouds
const TOTAL_STARS = 8;        // non-constellation stars to click away
const CONSTELLATION_STARS = 5; // stars forming the constellation
const BADGES_TO_FIX = 4;      // loose badges on scouts
const ZONES_TOTAL = 4;        // zoomable areas to visit

export const THRESHOLDS = {
  FIRE_MAX,
  GUITAR_CLICKS,
  MOON_CLICKS,
  TOTAL_STARS,
  CONSTELLATION_STARS,
  BADGES_TO_FIX,
  ZONES_TOTAL,
};

export function checkEndings() {
  const s = GameState;

  // 1. Il Piromane — fire clicked too many times
  if (s.fireClicks >= FIRE_MAX) return 'piromane';

  // 2. Il Musicista Notturno — guitar clicked enough
  if (s.guitarClicks >= GUITAR_CLICKS) return 'musicista';

  // 3. Lo Chef — sausage on stick then on fire
  if (s.sausageState === 'cooked') return 'chef';

  // 4. Veglia alle stelle — moon clicked enough (clouds/rain)
  if (s.moonClicks >= MOON_CLICKS) return 'pioggia';

  // 6. Sartoria — all loose badges fixed
  if (s.badgesFixed.size >= BADGES_TO_FIX) return 'sartoria';

  // 8. Starlink — all non-constellation stars removed, constellation remains
  if (s.starsClicked.size >= TOTAL_STARS) return 'starlink';

  // 9. Better safe than sorry — bottle dragged to fire
  // (triggered directly via drag handler, but check flag)
  if (s.fireExtinguished) return 'spegnifuoco';

  // 10. Morse — SOS pattern detected
  if (checkMorseSOS(s.morseInputs)) return 'morse';

  // 11. Dora — all zones visited
  if (s.zonesVisited.size >= ZONES_TOTAL) return 'dora';

  // 12. Sleepy Joe — volume at 0
  if (s.volume <= 0) return 'sleepy';

  // 13. Specialista — fire clicked AND all 12 unlocked
  // (checked separately since fire click also triggers piromane)

  return null;
}

// Check if recent morse inputs match SOS: ··· ——— ···
function checkMorseSOS(inputs) {
  if (inputs.length < 9) return false;
  const last9 = inputs.slice(-9);
  const pattern = ['short','short','short','long','long','long','short','short','short'];
  return last9.every((input, i) => input.type === pattern[i]);
}
