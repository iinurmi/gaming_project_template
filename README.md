# My Game

A 2D browser game built with Vite, Phaser 3, and Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js v20+ — [download here](https://nodejs.org/en/download)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
   cd YOUR_REPO
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Commands

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start Vite dev server (port 3000)    |
| `npm run build`   | Production build → `dist/`           |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Check for code issues with ESLint    |
| `npm run format`  | Auto-format all files with Prettier  |

## Project Structure

```
index.html              # Vite entry point — contains #game-container div
src/
  main.js               # Phaser game config and boot
  scenes/
    BootScene.js        # First scene — minimal setup, then → PreloadScene
    PreloadScene.js     # Asset loading with progress bar, then → GameScene
    GameScene.js        # Main gameplay scene (extend this)
  entities/             # Game entity classes (Player, Enemy, etc.)
  utils/                # Shared helper functions
  styles/
    main.css            # Tailwind CSS entry point
public/                 # Static assets (images, audio, fonts, tilemaps)
```

## Tech Stack

- **Build tool**: [Vite](https://vitejs.dev) — fast HMR, ES modules
- **Game framework**: [Phaser 3](https://phaser.io) — Canvas/WebGL, scene management, input, physics
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) — for HTML UI outside the canvas
- **Linting**: ESLint + Prettier

## Adding Assets

Place all static game assets (sprites, audio, tilemaps) in `public/assets/`.
Reference them in `PreloadScene.js`:

```js
this.load.image('player', 'assets/player.png');
this.load.audio('bgm', 'assets/bgm.mp3');
```

Vite serves the `public/` directory at the root URL.

## Notes on Supabase / Backend

This project has no backend. If you need leaderboards, cloud saves, or auth, Supabase is a good fit:

```bash
npm install @supabase/supabase-js
```

Create `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
In Vite, only env vars prefixed with `VITE_` are exposed to the browser.
