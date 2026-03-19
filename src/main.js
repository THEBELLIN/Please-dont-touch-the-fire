import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene.js';
import { NameInputScene } from './scenes/NameInputScene.js';
import { MainScene } from './scenes/MainScene.js';
import { CutsceneScene } from './scenes/CutsceneScene.js';
import { BadgeScene } from './scenes/BadgeScene.js';
import { LeaderboardScene } from './scenes/LeaderboardScene.js';

const config = {
  type: Phaser.AUTO,
  width: 640,
  height: 360,
  pixelArt: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, NameInputScene, MainScene, CutsceneScene, BadgeScene, LeaderboardScene],
};

new Phaser.Game(config);
