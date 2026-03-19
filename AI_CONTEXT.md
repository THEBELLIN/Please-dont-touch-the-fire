# AI Context — PDTTF

Use this file to understand the project when assisting with development.

## What This Is

A 2D pixel art point-and-click web game called "Please Don't Touch The Fire". April Fools project for a scout group. Built with Phaser 3 + Vite. Art style inspired by Not Tonight. Game text is in Italian.

## Game Premise

Player sits at a bonfire in the woods at night. Scout chief leaves and says "don't touch anything." Player interacts with objects around the bonfire, triggering 13 different endings. Each ending awards a badge (brevetto). Collecting all 12 regular badges unlocks the secret 13th ending (Specialista).

## Architecture

- `src/main.js` — Phaser game config. 640×360 base resolution, pixelArt mode, FIT scaling.
- `src/data/endings.js` — Static data for all 13 endings (id, name, badge, badgeColor, text). `REGULAR_ENDINGS` excludes specialista.
- `src/state/GameState.js` — Singleton state manager. Tracks all game state (fire level, click counters, drag states, morse inputs, zones visited, etc.). Persists unlocked badges to localStorage under key `pdttf_badges`. `reset()` clears per-run state but NOT badges.
- `src/systems/EndingChecker.js` — Pure function `checkEndings()` that evaluates all ending conditions against GameState and returns the first triggered ending id or null. Thresholds are exported constants.
- `src/scenes/BootScene.js` — Asset preloading. Add `this.load.image()` / `this.load.spritesheet()` calls here.
- `src/scenes/NameInputScene.js` — First-time nickname prompt. Registers player in Firebase. Skipped if already registered (localStorage).
- `src/scenes/MainScene.js` — Main gameplay. Contains all interactive objects, drag&drop, torch/morse, fire shrink timer, zoom camera, settings panel. Calls `checkEndings()` after every interaction. Submits score to Firebase on ending unlock.
- `src/scenes/CutsceneScene.js` — Ending display. Fade to black, show ending name + text + badge. Per-ending custom animations are TODO.
- `src/scenes/BadgeScene.js` — Badge collection grid showing unlocked/locked badges.
- `src/scenes/LeaderboardScene.js` — Fetches and displays top 10 scores from Firebase.
- `src/systems/Leaderboard.js` — Firebase integration: register player, submit/update score, fetch leaderboard. Player ID persisted in localStorage.

## Endings Summary

| # | ID | Trigger | Mechanic |
|---|-----|---------|----------|
| 1 | piromane | Click fire X times | Multi-click, fire grows |
| 2 | musicista | Click guitar X times | Multi-click |
| 3 | chef | Drag sausage→stick→fire | Sequential drag&drop |
| 4 | pioggia | Click moon X times | Clouds appear, then rain |
| 5 | istruzioni | Touch nothing for 3 min | Idle timer, ANY tap voids it and stops fire shrinking |
| 6 | sartoria | Click all loose badges on scouts | Collect-all |
| 7 | hacker | Click version number in settings 7 times | Hidden easter egg |
| 8 | starlink | Click away all non-constellation stars | Collect-all, constellation remains |
| 9 | spegnifuoco | Drag water bottle onto fire | Drag&drop |
| 10 | morse | SOS pattern with torch (hold=long, tap=short) | Timed input pattern |
| 11 | dora | Zoom into all areas | Exploration, collect-all zones |
| 12 | sleepy | Drag volume to 0 in settings | UI interaction |
| 13 | specialista | Click fire after all 12 badges unlocked | Conditional, checks localStorage |

## Key Design Decisions

- Ending 5 (idle): game starts immediately, any touch voids it AND stops fire from shrinking. Fire can still be fed after touching.
- Fire shrinks every 30s if player hasn't touched anything. Stops shrinking on first touch.
- Badges persist in localStorage across sessions so player can collect over multiple plays.
- Reset button is always visible and does NOT void ending 5 (it restarts the game).
- Settings panel contains volume slider (ending 12) and hidden version number (ending 7).
- Zoom mechanic: tap an area to zoom in (camera pan + zoom), tap again to zoom out. Tracks visited zones for ending 11.

## Current State

- All game logic and ending triggers are implemented with placeholder rectangles.
- No real pixel art assets wired in yet — assets go in `public/assets/`, loaded in BootScene.
- Cutscene animations are generic (fade + text) — per-ending animations are TODO.
- Audio not implemented yet.
- Leaderboard system implemented (Firebase Realtime DB). Needs Firebase URL configured.
- Player name prompt on first visit, score auto-updates on each ending unlock.
- Ending 11 (Dora) design is tentative — may change.

## Asset Format

- Single images: PNG, any size appropriate for 640×360 canvas.
- Animated sprites: horizontal spritesheet PNG with 3 frames. E.g., 64×64 sprite → 192×64 PNG.
- Background: single PNG, 640×360.
