/**
 * BootScene — runs first, before any assets are loaded.
 *
 * Responsibilities:
 *   - Set global game settings (e.g. physics, scale mode)
 *   - Load the minimal assets needed to display a loading bar (logo, progress bg)
 *   - Hand off to PreloadScene immediately after
 */
export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    // Load only what is needed to render the PreloadScene progress bar.
    // Example: this.load.image('logo', 'assets/logo.png');
  }

  create() {
    this.scene.start('PreloadScene');
  }
}
