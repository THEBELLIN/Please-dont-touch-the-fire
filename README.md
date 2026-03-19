# PDTTF — Please Don't Touch The Fire 🔥

A 2D pixel art point-and-click web game in the style of "Please Don't Touch Anything", built as an April Fools project.

## Concept

You're a scout at a bonfire. The scout chief leaves for a few minutes and asks you to watch the fire. Don't touch anything. You will.

13 endings, each triggered by different interactions with objects around the bonfire. Collect all 12 badges (brevetti) to unlock the secret 13th ending.

## Tech Stack

- **Phaser 3** — 2D game engine
- **Vite** — dev server + bundler
- **Vanilla JS** — no framework

## Quick Start

```bash
cd ~/Developer/PDTTF
npm run dev
```

Opens at `http://localhost:5173`. Hot-reloads on file changes.

## Build for Production

```bash
npm run build
```

Output goes to `dist/`. Deploy as a static site.

## Project Structure

```
src/
  main.js                  — Game config (640×360, pixel art)
  data/endings.js          — All 13 endings metadata
  state/GameState.js       — Central state manager + localStorage persistence
  systems/EndingChecker.js — Ending trigger conditions + thresholds
  scenes/
    BootScene.js           — Asset loading
    MainScene.js           — Main gameplay, all interactions
    CutsceneScene.js       — Ending animation + text
    BadgeScene.js          — Badge collection screen
public/
  assets/                  — Pixel art PNGs and spritesheets
```

## Art Style

Not Tonight-inspired pixel art. Base resolution 640×360, scales to fit any screen. All assets have 3-frame idle animations via spritesheets.

## Language

Game text is in Italian 🇮🇹
