import Phaser from 'phaser';
import { getLeaderboard, getCurrentPlayer } from '../systems/Leaderboard.js';

export class LeaderboardScene extends Phaser.Scene {
  constructor() {
    super('Leaderboard');
  }

  async create() {
    this.add.rectangle(320, 180, 640, 360, 0x0a0a1a);

    this.add.text(320, 25, 'Classifica', {
      fontSize: '18px', fill: '#fff', fontFamily: 'monospace',
    }).setOrigin(0.5);

    const loading = this.add.text(320, 180, 'Caricamento...', {
      fontSize: '12px', fill: '#888', fontFamily: 'monospace',
    }).setOrigin(0.5);

    try {
      const scores = await getLeaderboard(10);
      loading.destroy();

      const player = getCurrentPlayer();

      scores.forEach((entry, i) => {
        const y = 60 + i * 26;
        const isMe = player && entry.name === player.name;
        const color = isMe ? '#ffcc00' : '#ccc';
        const prefix = `${i + 1}.`;

        this.add.text(80, y, prefix, { fontSize: '11px', fill: '#666', fontFamily: 'monospace' });
        this.add.text(110, y, entry.name, { fontSize: '11px', fill: color, fontFamily: 'monospace' });
        this.add.text(450, y, `${entry.badges}/13 brevetti`, { fontSize: '11px', fill: color, fontFamily: 'monospace' });
      });

      if (scores.length === 0) {
        this.add.text(320, 180, 'Nessun punteggio ancora!', {
          fontSize: '12px', fill: '#666', fontFamily: 'monospace',
        }).setOrigin(0.5);
      }
    } catch {
      loading.setText('Errore di connessione');
    }

    this.add.text(320, 340, '← Indietro', {
      fontSize: '10px', fill: '#666', fontFamily: 'monospace',
    }).setOrigin(0.5).setInteractive()
      .on('pointerdown', () => this.scene.start('Main'));
  }
}
