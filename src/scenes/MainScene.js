import Phaser from 'phaser';
import { GameState } from '../state/GameState.js';
import { checkEndings, THRESHOLDS } from '../systems/EndingChecker.js';
import { submitScore, isRegistered } from '../systems/Leaderboard.js';

export class MainScene extends Phaser.Scene {
  constructor() {
    super('Main');
  }

  create() {
    GameState.reset();

    // -- Background --
    this.add.rectangle(320, 180, 640, 360, 0x0a0a2e); // night sky
    this.add.rectangle(320, 310, 640, 100, 0x1a3a1a); // ground

    // -- Stars (non-constellation) --
    this.normalStars = [];
    const starPositions = [
      [80,40],[200,30],[350,50],[500,25],[580,60],[150,80],[420,70],[530,35]
    ];
    starPositions.forEach((pos, i) => {
      const star = this.add.rectangle(pos[0], pos[1], 4, 4, 0xffffff)
        .setInteractive()
        .on('pointerdown', () => this.onStarClick(star, `star_${i}`, false));
      this.normalStars.push(star);
    });

    // -- Constellation stars (Ursa Major - stay visible for Starlink ending) --
    this.constellationStars = [];
    const constellationPos = [[260,20],[275,35],[300,30],[320,45],[340,40]];
    constellationPos.forEach((pos, i) => {
      const star = this.add.rectangle(pos[0], pos[1], 4, 4, 0xffffaa)
        .setInteractive()
        .on('pointerdown', () => this.onStarClick(star, `const_${i}`, true));
      this.constellationStars.push(star);
    });

    // -- Moon --
    this.moon = this.add.circle(560, 50, 20, 0xeeeecc)
      .setInteractive()
      .on('pointerdown', () => this.onMoonClick());

    // -- Clouds (hidden, appear on moon clicks) --
    this.clouds = [];
    for (let i = 0; i < THRESHOLDS.MOON_CLICKS; i++) {
      const cloud = this.add.ellipse(100 + i * 150, 60 + i * 10, 80, 30, 0x555577)
        .setAlpha(0);
      this.clouds.push(cloud);
    }

    // -- Bonfire --
    this.fire = this.add.rectangle(320, 270, 30, 40, 0xff6600)
      .setInteractive()
      .on('pointerdown', () => this.onFireClick());
    this.fireBase = this.add.rectangle(320, 295, 50, 10, 0x4a2a0a); // logs

    // -- Guitar --
    this.guitar = this.add.rectangle(220, 290, 20, 35, 0x8B4513)
      .setInteractive()
      .on('pointerdown', () => this.onGuitarClick());

    // -- Sausage (draggable) --
    this.sausage = this.add.rectangle(400, 290, 25, 8, 0xcc6666)
      .setInteractive({ draggable: true });
    this.setupDrag(this.sausage);

    // -- Stick --
    this.stick = this.add.rectangle(380, 285, 5, 40, 0x8B6914)
      .setInteractive();

    // -- Water bottle (draggable) --
    this.bottle = this.add.rectangle(180, 295, 12, 25, 0x888888)
      .setInteractive({ draggable: true });
    this.setupDrag(this.bottle);

    // -- Backpack --
    this.backpack = this.add.rectangle(450, 290, 25, 30, 0x2e5e2e)
      .setInteractive()
      .on('pointerdown', () => this.onBackpackClick());

    // -- Torch (press and hold for morse) --
    this.torch = this.add.rectangle(140, 285, 8, 30, 0x444444)
      .setInteractive();
    this.torchLight = this.add.circle(140, 265, 15, 0xffff00).setAlpha(0);
    this.setupTorch();

    // -- Scout friends with loose badges --
    this.badges = [];
    const badgePositions = [[100,275],[480,275],[520,280],[550,275]];
    badgePositions.forEach((pos, i) => {
      // Scout silhouette
      this.add.rectangle(pos[0], pos[1], 15, 30, 0x333355);
      // Loose badge
      const badge = this.add.rectangle(pos[0] + 5, pos[1] - 5, 6, 6, 0xffcc00)
        .setInteractive()
        .on('pointerdown', () => this.onBadgeClick(badge, `badge_${i}`));
      this.badges.push(badge);
    });

    // -- Settings gear (top right) --
    this.settingsOpen = false;
    this.settingsBtn = this.add.text(610, 10, '⚙', { fontSize: '16px' })
      .setInteractive()
      .on('pointerdown', () => this.toggleSettings());

    // -- Reset button (always visible, top left) --
    this.add.text(10, 10, '↺', { fontSize: '16px', fill: '#666' })
      .setInteractive()
      .on('pointerdown', () => this.resetGame());

    // -- Leaderboard button --
    this.add.text(30, 10, '🏆', { fontSize: '16px' })
      .setInteractive()
      .on('pointerdown', () => this.scene.start('Leaderboard'));

    // -- Settings panel (hidden) --
    this.settingsPanel = this.createSettingsPanel();

    // -- Fire shrink timer (ending 5) --
    this.fireShrinkTimer = this.time.addEvent({
      delay: 30000, // 30 seconds
      callback: () => this.shrinkFire(),
      loop: true,
    });

    // -- Idle timer for ending 5 --
    this.idleTime = 0;
    this.idleThreshold = 180000; // 3 minutes

    // -- Catch any tap to void ending 5 --
    this.input.on('pointerdown', () => {
      GameState.registerTouch();
    });

    // -- Zoom state --
    this.isZoomed = false;
    this.zoomAreas = {
      backpack: { x: 450, y: 290 },
      fire: { x: 320, y: 270 },
      sky: { x: 320, y: 50 },
      friends: { x: 500, y: 275 },
    };
  }

  update(time, delta) {
    // Track idle time for ending 5
    if (!GameState.hasTouched) {
      this.idleTime += delta;
      if (this.idleTime >= this.idleThreshold) {
        this.triggerEnding('istruzioni');
      }
    }
  }

  // --- Interaction handlers ---

  onFireClick() {
    // Check specialista first (fire click + all endings)
    if (GameState.allRegularEndingsUnlocked()) {
      this.triggerEnding('specialista');
      return;
    }

    GameState.fireClicks++;
    GameState.fireLevel = Math.min(GameState.fireLevel + 0.5, THRESHOLDS.FIRE_MAX);

    // Visual: grow fire
    const scale = 1 + (GameState.fireClicks * 0.3);
    this.fire.setScale(scale);
    this.fire.setFillStyle(0xff0000 + GameState.fireClicks * 0x001100);

    this.checkAndTrigger();
  }

  onGuitarClick() {
    GameState.guitarClicks++;
    // Visual feedback: wiggle
    this.tweens.add({
      targets: this.guitar,
      angle: { from: -5, to: 5 },
      duration: 100,
      yoyo: true,
      repeat: 2,
    });
    this.checkAndTrigger();
  }

  onMoonClick() {
    GameState.moonClicks++;
    // Reveal a cloud
    const idx = GameState.moonClicks - 1;
    if (idx < this.clouds.length) {
      this.tweens.add({ targets: this.clouds[idx], alpha: 0.8, duration: 1000 });
    }
    this.checkAndTrigger();
  }

  onStarClick(star, id, isConstellation) {
    if (isConstellation) {
      // Constellation stars shouldn't be removed — clicking them does nothing
      // (or you could add a subtle twinkle)
      return;
    }
    GameState.starsClicked.add(id);
    this.tweens.add({
      targets: star, alpha: 0, duration: 300,
      onComplete: () => star.disableInteractive(),
    });
    this.checkAndTrigger();
  }

  onBadgeClick(badge, id) {
    GameState.badgesFixed.add(id);
    // Visual: badge snaps into place
    this.tweens.add({ targets: badge, y: badge.y + 5, duration: 200 });
    badge.setFillStyle(0x00cc00);
    badge.disableInteractive();
    this.checkAndTrigger();
  }

  onBackpackClick() {
    // Zoom into backpack area + register zone visit
    GameState.zonesVisited.add('backpack');
    this.zoomTo('backpack');
    this.checkAndTrigger();
  }

  // --- Drag & drop ---

  setupDrag(obj) {
    this.input.setDraggable(obj);
    obj.on('drag', (pointer, dragX, dragY) => {
      obj.x = dragX;
      obj.y = dragY;
    });
    obj.on('dragend', () => this.onDragEnd(obj));
  }

  onDragEnd(obj) {
    // Sausage → stick
    if (obj === this.sausage && GameState.sausageState === 'loose') {
      if (this.isOverlapping(this.sausage, this.stick)) {
        GameState.sausageState = 'on_stick';
        // Snap sausage to stick
        this.sausage.x = this.stick.x;
        this.sausage.y = this.stick.y - 15;
        // Now make the stick draggable too (sausage+stick combo)
        this.stick.setInteractive({ draggable: true });
        this.setupDrag(this.stick);
      }
    }

    // Sausage+stick → fire
    if (obj === this.stick && GameState.sausageState === 'on_stick') {
      if (this.isOverlapping(this.stick, this.fire)) {
        GameState.sausageState = 'cooked';
        this.sausage.setFillStyle(0x333333); // burnt
        this.checkAndTrigger();
      }
    }

    // Bottle → fire
    if (obj === this.bottle) {
      if (this.isOverlapping(this.bottle, this.fire)) {
        GameState.fireExtinguished = true;
        this.fire.setAlpha(0);
        this.checkAndTrigger();
      }
    }
  }

  isOverlapping(a, b) {
    const dist = Phaser.Math.Distance.Between(a.x, a.y, b.x, b.y);
    return dist < 40;
  }

  // --- Torch / Morse ---

  setupTorch() {
    let pressStart = 0;

    this.torch.on('pointerdown', () => {
      pressStart = this.time.now;
      this.torchLight.setAlpha(0.8);
    });

    this.torch.on('pointerup', () => {
      const duration = this.time.now - pressStart;
      this.torchLight.setAlpha(0);
      const type = duration > 300 ? 'long' : 'short';
      GameState.morseInputs.push({ type, time: this.time.now });
      // Keep only last 20 inputs
      if (GameState.morseInputs.length > 20) GameState.morseInputs.shift();
      this.checkAndTrigger();
    });
  }

  // --- Fire shrinking (ending 5) ---

  shrinkFire() {
    if (!GameState.fireShrinking) return;
    GameState.fireLevel = Math.max(0, GameState.fireLevel - 0.2);
    const scale = Math.max(0.3, GameState.fireLevel);
    this.fire.setScale(scale);
    if (GameState.fireLevel <= 0.1) {
      this.fire.setAlpha(0.3);
    }
  }

  // --- Settings panel ---

  createSettingsPanel() {
    const panel = this.add.container(320, 180).setVisible(false).setDepth(100);
    const bg = this.add.rectangle(0, 0, 200, 150, 0x111111, 0.95);

    // Volume slider label
    const volLabel = this.add.text(-80, -50, 'Volume', { fontSize: '10px', fill: '#fff' });

    // Volume bar (clickable to set volume)
    const volBg = this.add.rectangle(0, -30, 120, 10, 0x333333).setInteractive();
    this.volFill = this.add.rectangle(-60 + 60, -30, 120, 10, 0x00aa00);
    volBg.on('pointerdown', (pointer) => {
      const localX = pointer.x - (320 - 60);
      GameState.volume = Math.max(0, Math.min(1, localX / 120));
      this.volFill.setScale(GameState.volume, 1);
      if (GameState.volume <= 0) this.checkAndTrigger();
    });

    // Version number (Mr Robot easter egg)
    const version = this.add.text(-20, 55, 'v1.0.4', { fontSize: '8px', fill: '#444' })
      .setInteractive()
      .on('pointerdown', () => {
        GameState.versionClicks++;
        if (GameState.versionClicks >= 7) this.triggerEnding('hacker');
      });

    // Close button
    const close = this.add.text(80, -65, '✕', { fontSize: '12px', fill: '#fff' })
      .setInteractive()
      .on('pointerdown', () => this.toggleSettings());

    panel.add([bg, volLabel, volBg, this.volFill, version, close]);
    return panel;
  }

  toggleSettings() {
    this.settingsOpen = !this.settingsOpen;
    this.settingsPanel.setVisible(this.settingsOpen);
  }

  // --- Zoom ---

  zoomTo(areaKey) {
    if (this.isZoomed) return;
    this.isZoomed = true;
    const area = this.zoomAreas[areaKey];
    this.cameras.main.pan(area.x, area.y, 300);
    this.cameras.main.zoomTo(2, 300);

    // Click anywhere to zoom back
    this.time.delayedCall(400, () => {
      this.input.once('pointerdown', () => this.zoomOut());
    });
  }

  zoomOut() {
    this.cameras.main.pan(320, 180, 300);
    this.cameras.main.zoomTo(1, 300);
    this.isZoomed = false;
  }

  // --- Ending trigger ---

  checkAndTrigger() {
    const endingId = checkEndings();
    if (endingId) this.triggerEnding(endingId);
  }

  triggerEnding(endingId) {
    this.fireShrinkTimer.remove();
    GameState.unlockBadge(endingId);
    // Submit updated score to leaderboard
    if (isRegistered()) {
      submitScore(GameState.getUnlockedBadges().length).catch(() => {});
    }
    this.scene.start('Cutscene', { endingId });
  }

  resetGame() {
    GameState.reset();
    this.scene.restart();
  }
}
