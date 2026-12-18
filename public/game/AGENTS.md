# AGENTS.md — game / 3D (`public/game/`)

Owns the **scene, loop, movement, entity transforms**. Other systems tick through hooks you call.

## Owns

| File | Purpose |
|------|--------|
| `main-loop.js` | rAF / fixed dt, calls update + render |
| `scene.js` | Three.js scene, lights, arena mesh, renderer, camera |
| `entities.js` | spawn/get player & AI entities, positions |
| `input.js` | WASD + mouse aim (or click-move — pick WASD+aim) |
| `movement.js` | apply velocity, clamp to arena |
| `index.js` | public init/start/stop used by `public/main.js` |

## Public API (other zones may rely on)

```js
// index.js
export function initGame(canvas, { playerHeroId, aiHeroId, bus }): GameHandle
// GameHandle:
//   start(), stop(), isRunning()
//   getState(): { entities: Entity[], time: number, winnerTeam: null | 0 | 1 }
//   getEntity(id): Entity | null
```

Implement `getState` so **ai** and **ui** never reach into Three.js objects.

## Loop contract

```text
dt = clamp(rawDt, 0, 0.05)
input.sample()
// ai system.tick(dt, getState, issueOrders)  — called from main.js or here via injected deps
movement.apply(dt)
// combat.tick(dt, getState, bus)
camera.follow(player)
renderer.render
```

Prefer **dependency injection**: `initGame` receives `{ combat, ai, bus }` or `main.js` wires tick order so game does not import `ai`/`combat` implementations if that blocks parallel work. Minimum: `main.js` owns tick order; `game` only exposes state + movement.

## Rules

1. Placeholder meshes only (capsule/box + hero color from def).
2. Arena: flat plane, bounds from `shared/constants.js`.
3. Y-up; move on XZ.
4. Do not apply damage or decide AI actions here.
5. On death event from bus, freeze movement of dead entities.

## Forbidden

Editing ability damage, AI policy, DOM HUD, Worker code.
