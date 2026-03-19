# Development Guide

## Prerequisites

- Node.js 22+ (managed via mise: `mise use node@22`)
- npm with access to public registry (use `--registry https://registry.npmjs.org` if needed)

## Running Locally

```bash
npm run dev
```

Vite dev server at `http://localhost:5173` with hot reload.

## Adding Assets

1. Place PNGs in `public/assets/`
2. Load them in `src/scenes/BootScene.js`:

```js
// Single image
this.load.image('guitar', 'assets/guitar.png');

// Spritesheet (3-frame animation): file should be 3 frames side by side horizontally
this.load.spritesheet('fire', 'assets/fire.png', { frameWidth: 64, frameHeight: 64 });
```

3. Replace placeholder rectangles in `MainScene.js`:

```js
// Before (placeholder):
this.fire = this.add.rectangle(320, 270, 30, 40, 0xff6600);

// After (real asset):
this.fire = this.add.sprite(320, 270, 'fire');
```

## Adding Sprite Animations

For assets with 3-frame idle loops, create the animation in `MainScene.create()`:

```js
this.anims.create({
  key: 'fire_idle',
  frames: this.anims.generateFrameNumbers('fire', { start: 0, end: 2 }),
  frameRate: 4,    // frames per second — lower = slower, cozier
  repeat: -1,      // loop forever
});
this.fire.play('fire_idle');
```

Spritesheet format: all frames in one PNG, laid out horizontally. For a 64×64 sprite with 3 frames, the PNG is 192×64.

## Adding a New Ending

1. Add entry in `src/data/endings.js`
2. Add state tracking in `src/state/GameState.js` if needed
3. Add trigger condition in `src/systems/EndingChecker.js`
4. Add interaction handler in `src/scenes/MainScene.js`

## Ending Trigger Types

| Type | Example | How it works |
|------|---------|-------------|
| Multi-click | Fire, Guitar | Increment counter in GameState, check threshold |
| Drag & drop | Sausage→stick→fire, Bottle→fire | `setInteractive({ draggable: true })`, check overlap on `dragend` |
| Idle timer | Don't touch anything | `update()` tracks elapsed time, any tap voids it |
| Hold pattern | Torch morse SOS | Track `pointerdown`/`pointerup` durations, match pattern |
| Collect all | Stars, Badges | Track clicked items in a Set, check `.size` |
| UI interaction | Volume slider, Version clicks | Settings panel elements trigger state changes |
| Conditional | Specialista | Check `allRegularEndingsUnlocked()` before allowing |

## Tuning Thresholds

All trigger thresholds are in `src/systems/EndingChecker.js`:

```js
const FIRE_MAX = 5;           // fire clicks for piromane
const GUITAR_CLICKS = 5;      // guitar clicks for musicista
const MOON_CLICKS = 4;        // moon clicks for rain/clouds
const TOTAL_STARS = 8;        // non-constellation stars
const BADGES_TO_FIX = 4;      // loose badges on scouts
const ZONES_TOTAL = 4;        // zoomable areas for dora
```

Fire shrink interval (ending 5) is in `MainScene.create()`: `delay: 30000` (30s).
Idle threshold is `180000` (3 minutes).

## Zoom Mechanic

Defined in `MainScene.zoomAreas`. To add a new zoomable area:

```js
this.zoomAreas = {
  backpack: { x: 450, y: 290 },
  // add more:
  newArea: { x: 100, y: 150 },
};
```

Then call `this.zoomTo('newArea')` from an interaction handler and add `GameState.zonesVisited.add('newArea')` for the Dora ending.

## Cutscene Animations

Per-ending cutscenes go in `CutsceneScene.create()`. Currently it's a generic fade-to-black + text. To add custom animations per ending:

```js
if (endingId === 'piromane') {
  // fire grows, screen turns orange, etc.
}
```

## Testing on Mobile

Run with `--host` to expose on local network:

```bash
npx vite --host
```

Then open the network URL on your phone (same WiFi).

## Building for Production

```bash
npm run build
npm run preview  # test the production build locally
```

Output in `dist/` — deploy as static files to any web host.

## Leaderboard

Uses Firebase Realtime Database. Config in `src/systems/Leaderboard.js`.

### Setup Firebase
1. Go to https://console.firebase.google.com
2. Create a project
3. Enable Realtime Database (start in test mode)
4. Copy the database URL
5. Set `FIREBASE_URL` in `src/systems/Leaderboard.js`

### Flow
1. First visit → NameInputScene prompts for a nickname → stored in localStorage + Firebase
2. Every time an ending is unlocked → score (badge count) is updated in Firebase
3. Leaderboard scene fetches top 10 by badge count

### Firebase Database Rules (test mode)
```json
{
  "rules": {
    ".read": true,
    ".write": true,
    "scores": {
      ".indexOn": ["badges"]
    }
  }
}
```

Note: test mode rules expire after 30 days. For the April Fools game this is fine.
