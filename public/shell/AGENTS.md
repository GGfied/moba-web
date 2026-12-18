# AGENTS.md — shell (`public/shell/` + entry files)

Owns **wiring only**: HTML shell and `main.js` composition root.

## Owns

| File | Purpose |
|------|--------|
| `../index.html` | canvas, ui root, script `type=module` src |
| `../styles.css` | page background, global font |
| `../main.js` | import all zones, construct bus, init order, tick order |

## `main.js` responsibilities

1. `createBus()` from shared
2. `createCombat()`, `createAI()`, `createUI()`
3. `initGame(canvas, { bus, ... })`
4. Each frame: `ai.tick` → `combat.tick` → `ui.sync` (or as documented once)
5. Rematch: dispose/reinit or reset state via game API

## Rules

1. No combat formulas or AI policy in `main.js`.
2. Tick order is the integration contract — change it carefully and document in root AGENTS.
3. Keep HTML free of inline game logic.

## Forbidden

Large feature implementations — push them into the owning zone.
