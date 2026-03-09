# Code Review Task

Perform comprehensive code review. Be thorough but concise.

## Check For:

**Logging** — No `console.log` statements left in code
**Error Handling** — Try-catch for async operations, helpful error messages
**update() Hygiene** — No async calls, no heavy computation, no object allocation in the hot path (`update()` runs every frame)
**Asset Convention** — All assets loaded in `PreloadScene.js` and referenced by key string, not file path
**Scene Isolation** — No `import Phaser` in scene files (Phaser is an ambient global), no direct DOM manipulation inside scenes
**Entity Convention** — Scenes extend `Phaser.Scene`, entity files in `src/entities/`, scene files in `src/scenes/`
**JS Conventions** — No `var`, no hardcoded magic numbers (use named constants), no unused variables
**Production Readiness** — No TODOs, no debug flags, no hardcoded secrets
**Architecture** — Follows existing patterns, code in correct directory

## Output Format

### ✅ Looks Good
- [Item 1]
- [Item 2]

### ⚠️ Issues Found
- **[Severity]** [File:line] - [Issue description]
  - Fix: [Suggested fix]

### 📊 Summary
- Files reviewed: X
- Critical issues: X
- Warnings: X

## Severity Levels
- **CRITICAL** - Crashes, data loss, security issues
- **HIGH** - Bugs, broken game logic, performance issues in hot path
- **MEDIUM** - Code quality, maintainability, convention violations
- **LOW** - Style, minor improvements
