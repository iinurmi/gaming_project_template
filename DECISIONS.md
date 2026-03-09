# Architecture Decisions

Significant choices where future developers might ask "why did we do it this way?"

---

## 2026-03-09 — Vite over Next.js

**Why:** Browser games do not need server-side rendering. Vite gives us instant HMR, native ES module support, and a dramatically simpler build pipeline. Next.js adds complexity (SSR, routing, React tree) that provides zero benefit for a canvas-based game.

---

## 2026-03-09 — Phaser 3 as the game framework

**Why:** Battle-tested, actively maintained, and ships scene management, input handling, asset loading, cameras, physics, tweens, and particle systems out of the box. The alternative (rolling a custom Canvas/WebGL renderer) would cost weeks with no game-specific payoff.

---

## 2026-03-09 — Vanilla JavaScript (no TypeScript)

**Why:** Game loops, Phaser internals, and dynamic entity composition fight TypeScript's static model constantly. The overhead of maintaining strict types across a fast-moving game codebase outweighs the benefit. JSDoc `@type` annotations can be used in hot spots if IDE completion is needed without a full TS build.

---

## 2026-03-09 — Tailwind CSS kept (v4 Vite plugin)

**Why:** Game UIs need HTML overlays — menus, HUD panels, leaderboards, settings screens. Tailwind keeps those components fast to build and consistent without writing custom CSS. The canvas itself is unstyled by Phaser, so there is no conflict.

---

## 2026-03-09 — No Supabase by default

**Why:** Shipping the minimal useful thing first. Supabase adds env-var setup, migration files, and RLS rules — none of which are needed until the game needs online features. Instructions for adding it are in README.md.

---

## 2026-03-09 — Three-scene pipeline: Boot → Preload → Game

**Why:** Separating boot (global config), preload (asset loading + progress bar), and gameplay is the Phaser community's standard pattern. It keeps each scene single-responsibility and makes it easy to add a MainMenuScene between Preload and Game later.

---

## 2026-03-09 — `Phaser` declared as ESLint global, not imported per-scene

**Why:** Phaser sets `window.Phaser` as a side-effect of the single import in `main.js`. Re-importing Phaser in every scene file is redundant (the bundle is identical) and creates noise. Instead, `Phaser` is declared `readonly` in `eslint.config.mjs` globals so linters treat it as intentionally ambient — same pattern as `window` or `document`.

---

## 2026-03-09 — `/document` runs before `/commit`, not after

**Why:** Documentation (DECISIONS.md, CLAUDE.md) belongs in the same commit as the code it describes. Running `/document` first means the commit message can be derived directly from the git diff — no duplication of thought.

**Rule:** Workflow order is always `/dev` → `/review` → `/document` → `/commit`.

---

## 2026-03-09 — `.claude/settings.local.json` excluded from git

**Why:** The `*.local.*` naming convention signals machine-local config (same pattern as `.env.local`). Different developers may want different permission scopes. Gitignoring it prevents accidental commits and merge conflicts on a file that isn't truly shared state.
