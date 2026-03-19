import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload() {
    this.add.text(320, 180, 'Loading...', {
      fontSize: '16px', fill: '#fff', fontFamily: 'monospace',
    }).setOrigin(0.5);

    // Load assets here as you create them, e.g.:
    // this.load.image('bg', 'assets/background.png');
    // this.load.spritesheet('fire', 'assets/fire.png', { frameWidth: 64, frameHeight: 64 });
  }

  create() {
    this.scene.start('NameInput');
  }
}
