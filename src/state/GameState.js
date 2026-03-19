// GameState — central state manager.
// Tracks everything: fire level, clicked objects, unlocked endings, idle status.
// Persists badge collection to localStorage for the 13th ending.

import { REGULAR_ENDINGS } from '../data/endings.js';

const STORAGE_KEY = 'pdttf_badges';

class GameStateManager {
  constructor() {
    this.reset();
  }

  reset() {
    // Fire: 0 = out, 1 = normal, grows with clicks, shrinks over time
    this.fireLevel = 1;
    this.fireShrinking = true; // stops on first touch

    // Ending 5: voided on any tap
    this.hasTouched = false;

    // Click counters
    this.fireClicks = 0;
    this.guitarClicks = 0;
    this.moonClicks = 0;

    // Stars: track which ones have been clicked away
    this.starsClicked = new Set();
    this.constellationStarsClicked = new Set();

    // Badges on scouts clicked
    this.badgesFixed = new Set();

    // Sausage state: 'loose' → 'on_stick' → 'cooked'
    this.sausageState = 'loose';

    // Morse: array of { type: 'short'|'long', time }
    this.morseInputs = [];

    // Zones visited (for Dora ending)
    this.zonesVisited = new Set();

    // Settings version clicks (Mr Robot)
    this.versionClicks = 0;

    // Volume (Sleepy Joe)
    this.volume = 1;
  }

  // --- Badge persistence (localStorage) ---

  getUnlockedBadges() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  unlockBadge(endingId) {
    const badges = this.getUnlockedBadges();
    if (!badges.includes(endingId)) {
      badges.push(endingId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(badges));
    }
  }

  allRegularEndingsUnlocked() {
    const badges = this.getUnlockedBadges();
    return REGULAR_ENDINGS.every(id => badges.includes(id));
  }

  clearBadges() {
    localStorage.removeItem(STORAGE_KEY);
  }

  // --- Touch tracking ---

  registerTouch() {
    if (!this.hasTouched) {
      this.hasTouched = true;
      this.fireShrinking = false;
    }
  }
}

export const GameState = new GameStateManager();
