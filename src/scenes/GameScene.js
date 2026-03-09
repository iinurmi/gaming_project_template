/**
 * GameScene — the main gameplay scene.
 *
 * Responsibilities:
 *   - Create the world, spawn entities, wire up input
 *   - Run the game loop (update is called every frame)
 *   - Delegate entity logic to classes in src/entities/
 *   - Delegate helpers to src/utils/
 */
export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    const { width, height } = this.scale;

    // Placeholder: centered "It works!" text — replace with your game world
    this.add
      .text(width / 2, height / 2, '🎮 Game Scene\nReplace me!', {
        fontSize: '32px',
        color: '#ffffff',
        align: 'center',
      })
      .setOrigin(0.5);
  }

  update(_time, _delta) {
    // Game loop — called every frame.
    // _time  → total elapsed ms since game start
    // _delta → ms since last frame (use for frame-rate-independent movement)
  }
}
