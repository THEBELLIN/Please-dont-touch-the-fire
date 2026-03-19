import Phaser from 'phaser';
import { ENDINGS, REGULAR_ENDINGS } from '../data/endings.js';
import { GameState } from '../state/GameState.js';

// BadgeScene — shows the collection of unlocked badges.
// Accessible from a button in MainScene (or after cutscene).

export class BadgeScene extends Phaser.Scene {
  constructor() {
    super('Badges');
  }

  create() {
    this.add.rectangle(320, 180, 640, 360, 0x111111);

    this.add.text(320, 30, 'Brevetti', {
      fontSize: '18px', fill: '#fff', fontFamily: 'monospace',
    }).setOrigin(0.5);

    const unlocked = GameState.getUnlockedBadges();
    const allEndings = [...REGULAR_ENDINGS, 'specialista'];

    allEndings.forEach((id, i) => {
      const ending = ENDINGS[id];
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = 140 + col * 130;
      const y = 80 + row * 80;
      const isUnlocked = unlocked.includes(id);

      // Badge circle
      const color = isUnlocked ? this.getColor(ending.badgeColor) : 0x333333;
      this.add.circle(x, y, 20, color);

      // Badge name
      this.add.text(x, y + 30, isUnlocked ? ending.badge : '???', {
        fontSize: '8px', fill: isUnlocked ? '#fff' : '#555', fontFamily: 'monospace',
      }).setOrigin(0.5);
    });

    // Counter
    this.add.text(320, 330, `${unlocked.length} / ${allEndings.length}`, {
      fontSize: '12px', fill: '#888', fontFamily: 'monospace',
    }).setOrigin(0.5);

    // Back button
    this.add.text(320, 350, '[ Indietro ]', {
      fontSize: '10px', fill: '#666', fontFamily: 'monospace',
    }).setOrigin(0.5).setInteractive()
      .on('pointerdown', () => this.scene.start('Main'));
  }

  getColor(name) {
    const colors = { red: 0xcc3333, green: 0x33aa33, blue: 0x3333cc, yellow: 0xcccc33, gold: 0xffaa00 };
    return colors[name] || 0xffffff;
  }
}
