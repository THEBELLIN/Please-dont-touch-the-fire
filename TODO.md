# TODO

## Assets
- [ ] Draw/finalize background (woods, sky, bonfire area) — 640×360 PNG
- [ ] Draw all interactive objects as individual PNGs (fire, guitar, bottle, sausage, stick, backpack, torch, moon)
- [ ] Draw scout friend silhouettes with loose badges
- [ ] Draw stars (normal + constellation)
- [ ] Create 3-frame spritesheets for animated objects
- [ ] Draw badge/brevetto icons for the collection screen
- [ ] Draw the badge board foreground asset
- [ ] Draw cutscene frames for each ending

## Wire Assets Into Code
- [ ] Load all assets in BootScene `preload()`
- [ ] Replace placeholder rectangles with sprites in MainScene
- [ ] Set up spritesheet animations (idle loops)
- [ ] Position everything correctly on the background
- [ ] Update badge positions in BadgeScene to match the board asset

## Endings to Finalize
- [ ] Fill in missing ending texts (starlink, spegnifuoco, sleepy, specialista)
- [ ] Build per-ending cutscene animations in CutsceneScene
- [ ] Decide on ending 11 (Dora) — keep zoom mechanic or redesign
- [ ] Decide on ending 7 (Mr Robot) trigger — version number clicks is current plan

## Audio
- [ ] Background ambient (crackling fire, crickets, night sounds)
- [ ] Guitar sound for ending 2
- [ ] Fire growing/shrinking sounds
- [ ] Rain/thunder for ending 4
- [ ] Morse beep for torch
- [ ] Per-ending cutscene music/sfx
- [ ] Hidden SOS morse in background music (ending 10 hint)

## Polish
- [ ] Intro sequence (scout chief gives instructions, walks away)
- [ ] Tune all thresholds (fire clicks, idle timer, shrink speed, etc.)
- [ ] Mobile touch testing — make sure drag&drop feels good
- [ ] Add badge collection button to MainScene UI
- [ ] Fade transitions between scenes
- [ ] Volume slider visual feedback in settings
- [ ] Test all 13 endings work correctly
- [ ] Test badge persistence across sessions (localStorage)
- [ ] Test the 13th ending unlock flow

## Deploy
- [ ] Set Firebase URL in `src/systems/Leaderboard.js`
- [ ] `npm run build` → test production build
- [ ] Host as static site on target website
- [ ] Test on mobile browsers (iOS Safari, Android Chrome)
