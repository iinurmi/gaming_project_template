/**
 * main.js — entry point.
 *
 * Creates the Phaser game instance with a scene pipeline:
 *   BootScene → PreloadScene → GameScene
 *
 * Edit the config below to change canvas size, physics engine, background
 * colour, or other global game settings.
 */

import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene.js';
import { PreloadScene } from './scenes/PreloadScene.js';
import { GameScene } from './scenes/GameScene.js';

/** @type {Phaser.Types.Core.GameConfig} */
const config = {
  type: Phaser.AUTO, // WebGL with Canvas fallback
  width: 800,
  height: 600,
  backgroundColor: '#1a1a2e',
  parent: 'game-container', // matches the div id in index.html
  scene: [BootScene, PreloadScene, GameScene],
  // Uncomment to enable Arcade physics:
  // physics: {
  //   default: 'arcade',
  //   arcade: { gravity: { y: 300 }, debug: false },
  // },
};

// Boot the game
new Phaser.Game(config);
