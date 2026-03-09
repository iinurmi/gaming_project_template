/**
 * PreloadScene — loads all game assets and shows a progress bar.
 *
 * Responsibilities:
 *   - Queue every asset the game needs (images, spritesheets, audio, tilemaps)
 *   - Display a progress bar so the player knows the game is loading
 *   - Start GameScene once all assets are ready
 */
export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  preload() {
    // ── Progress bar ──────────────────────────────────────────────────────────
    const { width, height } = this.scale;
    const barWidth = 320;
    const barHeight = 20;
    const barX = (width - barWidth) / 2;
    const barY = height / 2 - barHeight / 2;

    // Background track — Phaser tracks the object; no variable needed
    this.add.rectangle(barX, barY, barWidth, barHeight, 0x222222).setOrigin(0, 0);
    const bar = this.add.rectangle(barX, barY, 0, barHeight, 0x44ff88).setOrigin(0, 0);

    this.load.on('progress', (value) => {
      bar.width = barWidth * value;
    });

    // ── Assets ────────────────────────────────────────────────────────────────
    // Add your game assets here, e.g.:
    // this.load.image('player', 'assets/player.png');
    // this.load.audio('bgm', 'assets/bgm.mp3');
  }

  create() {
    this.scene.start('GameScene');
  }
}
