import Phaser from 'phaser';
import { ENDINGS } from '../data/endings.js';

// CutsceneScene — plays the ending animation then shows the text + badge.
// Receives { endingId } from MainScene.

export class CutsceneScene extends Phaser.Scene {
  constructor() {
    super('Cutscene');
  }

  create() {
    const { endingId } = this.scene.settings.data;
    const ending = ENDINGS[endingId];

    // Black background with fade in
    const bg = this.add.rectangle(320, 180, 640, 360, 0x000000).setAlpha(0);
    this.tweens.add({ targets: bg, alpha: 1, duration: 1000 });

    // TODO: per-ending cutscene animations go here.
    // For now, just show the text after a delay.

    this.time.delayedCall(1500, () => {
      // Ending name
      this.add.text(320, 120, ending.name, {
        fontSize: '20px', fill: '#fff', fontFamily: 'monospace',
      }).setOrigin(0.5).setAlpha(0).setName('title');

      // Ending text
      this.add.text(320, 170, ending.text || '...', {
        fontSize: '12px', fill: '#ccc', fontFamily: 'monospace',
        wordWrap: { width: 500 }, align: 'center',
      }).setOrigin(0.5).setAlpha(0).setName('body');

      // Badge earned
      this.add.text(320, 230, `🏅 ${ending.badge}`, {
        fontSize: '14px', fill: '#ffcc00', fontFamily: 'monospace',
      }).setOrigin(0.5).setAlpha(0).setName('badge');

      // Fade in text
      this.children.list.forEach(child => {
        if (child.name) {
          this.tweens.add({ targets: child, alpha: 1, duration: 800, delay: 300 });
        }
      });

      // Prompt to continue
      this.time.delayedCall(2000, () => {
        this.add.text(320, 310, '[ Tocca per continuare ]', {
          fontSize: '10px', fill: '#666', fontFamily: 'monospace',
        }).setOrigin(0.5);

        this.input.once('pointerdown', () => {
          this.scene.start('Main');
        });
      });
    });
  }
}
