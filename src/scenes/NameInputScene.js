import Phaser from 'phaser';
import { registerPlayer, isRegistered } from '../systems/Leaderboard.js';

// NameInputScene — prompts the player for a nickname on first play.
// After registering, starts the main game. Skipped if already registered.

export class NameInputScene extends Phaser.Scene {
  constructor() {
    super('NameInput');
  }

  create() {
    if (isRegistered()) {
      this.scene.start('Main');
      return;
    }

    this.add.rectangle(320, 180, 640, 360, 0x0a0a1a);

    this.add.text(320, 100, 'Come ti chiami, esploratore?', {
      fontSize: '14px', fill: '#fff', fontFamily: 'monospace',
    }).setOrigin(0.5);

    // HTML input overlay — Phaser doesn't have native text input,
    // so we create a DOM element on top of the canvas.
    const input = document.createElement('input');
    input.type = 'text';
    input.maxLength = 16;
    input.placeholder = 'Il tuo nome...';
    Object.assign(input.style, {
      position: 'absolute', top: '50%', left: '50%',
      transform: 'translate(-50%, -50%)',
      fontSize: '20px', padding: '8px 16px',
      background: '#111', color: '#fff', border: '2px solid #444',
      fontFamily: 'monospace', textAlign: 'center',
      outline: 'none', borderRadius: '4px', width: '200px',
    });
    document.body.appendChild(input);
    input.focus();

    const hint = this.add.text(320, 250, 'Premi Invio per continuare', {
      fontSize: '10px', fill: '#666', fontFamily: 'monospace',
    }).setOrigin(0.5);

    const submit = async () => {
      const name = input.value.trim();
      if (!name) return;
      input.disabled = true;
      hint.setText('Registrazione...');
      try {
        await registerPlayer(name);
        input.remove();
        this.scene.start('Main');
      } catch {
        hint.setText('Errore, riprova');
        input.disabled = false;
      }
    };

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submit();
    });

    // Also add a tap-to-submit button for mobile
    this.add.text(320, 290, '[ Conferma ]', {
      fontSize: '12px', fill: '#aaa', fontFamily: 'monospace',
    }).setOrigin(0.5).setInteractive()
      .on('pointerdown', submit);

    // Cleanup if scene is shut down
    this.events.on('shutdown', () => input.remove());
  }
}
