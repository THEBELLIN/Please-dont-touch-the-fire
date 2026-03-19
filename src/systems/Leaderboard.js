// Leaderboard — submit, update, and fetch scores from Firebase Realtime Database.
//
// Setup:
// 1. Create a Firebase project at https://console.firebase.google.com
// 2. Enable Realtime Database (start in test mode for simplicity)
// 3. Set FIREBASE_URL below to your database URL
//
// Data structure in Firebase:
//   /scores/{playerId}: { name, badges, totalBadges, lastUpdated }

const FIREBASE_URL = 'https://YOUR_PROJECT.firebaseio.com';
const STORAGE_KEY_PLAYER = 'pdttf_player';

// --- Player persistence ---

function getPlayer() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY_PLAYER));
  } catch {
    return null;
  }
}

function savePlayer(player) {
  localStorage.setItem(STORAGE_KEY_PLAYER, JSON.stringify(player));
}

// --- Public API ---

export async function registerPlayer(name) {
  const res = await fetch(`${FIREBASE_URL}/scores.json`, {
    method: 'POST',
    body: JSON.stringify({ name, badges: 0, totalBadges: 13, lastUpdated: Date.now() }),
  });
  const { name: id } = await res.json();
  const player = { id, name };
  savePlayer(player);
  return player;
}

export async function submitScore(badgeCount) {
  const player = getPlayer();
  if (!player) return;
  await fetch(`${FIREBASE_URL}/scores/${player.id}.json`, {
    method: 'PATCH',
    body: JSON.stringify({ badges: badgeCount, lastUpdated: Date.now() }),
  });
}

export async function getLeaderboard(limit = 10) {
  const res = await fetch(
    `${FIREBASE_URL}/scores.json?orderBy="badges"&limitToLast=${limit}`
  );
  const data = await res.json();
  if (!data) return [];
  return Object.values(data)
    .sort((a, b) => b.badges - a.badges || a.lastUpdated - b.lastUpdated);
}

export function getCurrentPlayer() {
  return getPlayer();
}

export function isRegistered() {
  return !!getPlayer();
}
