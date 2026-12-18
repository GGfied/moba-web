# AGENTS.md — AI (`public/ai/`)

Owns **decisions only** for team `1`. Issues intents; does not move meshes directly if movement is applied in game — set fields the movement system understands.

## Owns

| File | Purpose |
|------|--------|
| `brain.js` | state machine / scoring |
| `index.js` | `createAI()` → `{ tick(dt, state, combat, bus) }` |

## Public API

```js
export function createAI(options = {}) {
  return {
    // reads state.entities; calls combat.tryBasic / tryAbility;
    // sets intent on AI entity: { moveX, moveZ } or target position fields agreed in shared
    tick(dt, state, combat, bus),
  };
}
```

Agree intent fields in `shared` (e.g. `entity.intent = { mx, mz }` or `targetX/targetZ`). Game `movement.js` consumes the same fields for player (from input) and AI (from brain).

## Behavior (MVP medium)

1. If enemy dead → idle.
2. If own hp &lt; 25% → retreat (move away from enemy).
3. If in basic range → `tryBasic`.
4. If ability ready and in range → `tryAbility`.
5. Else approach enemy.

Think at ~5–10 Hz (accumulator), not every frame.

## Rules

1. No cheating stats.
2. Import **shared + combat API only** — do not import `game/scene.js` or Three.js.
3. Difficulty knobs as options passed into `createAI`.

## Forbidden

Editing combat formulas, hero numbers, HUD, Worker.
