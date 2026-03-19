import Phaser from 'phaser';
import { ENDINGS, REGULAR_ENDINGS } from '../data/endings.js';
import { GameState } from '../state/GameState.js';

// Badge positions — update these x/y values to match the blank spots
// on your foreground asset. Open the PNG and note the center of each slot.
const BADGE_POSITIONS = {
  piromane:    { x: 100, y: 100 },
  musicista:   { x: 200, y: 100 },
  chef:        { x: 300, y: 100 },
  pioggia:     { x: 400, y: 100 },
  istruzioni:  { x: 500, y: 100 },
  sartoria:    { x: 100, y: 200 },
  hacker:      { x: 200, y: 200 },
  starlink:    { x: 300, y: 200 },
  spegnifuoco: { x: 400, y: 200 },
  morse:       { x: 500, y: 200 },
  dora:        { x: 150, y: 300 },
  sleepy:      { x: 300, y: 300 },
  specialista: { x: 450, y: 300 },
};

export class BadgeScene extends Phaser.Scene {
  constructor() {
    super('Badges');
  }

  create() {
    // Foreground asset with blank badge slots
    // Replace with: this.add.image(320, 180, 'badge_board');
    this.add.rectangle(320, 180, 640, 360, 0x111111);

    const unlocked = GameState.getUnlockedBadges();

    Object.entries(BADGE_POSITIONS).forEach(([id, pos]) => {
      if (!unlocked.includes(id)) return;

      const ending = ENDINGS[id];

      // Replace with: this.add.image(pos.x, pos.y, `badge_${id}`);
      this.add.circle(pos.x, pos.y, 15, this.getColor(ending.badgeColor));
      this.add.text(pos.x, pos.y + 22, ending.badge, {
        fontSize: '7px', fill: '#fff', fontFamily: 'monospace',
      }).setOrigin(0.5);
    });

    // Counter
    this.add.text(320, 345, `${unlocked.length} / ${Object.keys(BADGE_POSITIONS).length}`, {
      fontSize: '12px', fill: '#888', fontFamily: 'monospace',
    }).setOrigin(0.5);

    // Back
    this.add.text(30, 15, '← Indietro', {
      fontSize: '10px', fill: '#666', fontFamily: 'monospace',
    }).setInteractive().on('pointerdown', () => this.scene.start('Main'));
  }

  getColor(name) {
    const colors = { red: 0xcc3333, green: 0x33aa33, blue: 0x3333cc, yellow: 0xcccc33, gold: 0xffaa00 };
    return colors[name] || 0xffffff;
  }
}
