# AGENTS.md — UI (`public/ui/`)

Owns **DOM HUD and screens**. Read-only toward game state.

## Owns

| File | Purpose |
|------|--------|
| `hud.js` | HP bars, ability cooldown display |
| `screens.js` | title, victory/defeat, rematch button |
| `index.js` | `createUI(rootEl, bus)` → `{ sync(state), destroy() }` |
| `hud.css` | (optional) styles for HUD only |

## Public API

```js
export function createUI(root, bus) {
  return {
    sync(state), // call each frame or on events
    destroy(),
  };
}
```

Subscribe to `Ev.MATCH_OVER` for end screen. Rematch button should call a callback provided by `main.js` (e.g. `onRematch`), not import game internals.

## Rules

1. Never set `entity.hp` or call `combat`.
2. Desktop layout first.
3. Skill keys displayed: `1` / `2` or `Q` / `E` — match whatever `input.js` uses (document in shared constants).

## Forbidden

Three.js scene edits, AI, Worker, hero balance.
