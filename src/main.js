import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene.js';
import { MainScene } from './scenes/MainScene.js';
import { CutsceneScene } from './scenes/CutsceneScene.js';
import { BadgeScene } from './scenes/BadgeScene.js';

const config = {
  type: Phaser.AUTO,
  width: 640,
  height: 360,
  pixelArt: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, MainScene, CutsceneScene, BadgeScene],
};

new Phaser.Game(config);
