# AGENTS.md — Game / 3D (`public/game/`)

Scene, camera, arena, entity movement, main loop.

## Role

- Three.js scene graph (arena mesh, hero meshes, lights)
- Camera: elevated follow or fixed top-down tilted (MOBA-style)
- Player input → movement target / velocity
- Fixed or semi-fixed timestep for simulation; render can interpolate
- Coordinate with `combat/` for attacks and `ai/` for opponent orders

## Conventions

- **Units:** 1 world unit ≈ 1 meter. Arena roughly 40–80 units across for 1v1.
- **Y-up.** Heroes stand on XZ plane.
- **Entity** = `{ id, team, heroId, position, rotation, hp, state }`.
- Player team `0`, AI team `1`.
- Movement: click-to-move **or** WASD; pick one for MVP and stick to it (WASD + mouse aim is fine).

## Loop (suggested)

```
update(dt):
  input.sample()
  ai.think(dt)          // writes AI intent
  movement.apply(dt)    // player + AI
  combat.tick(dt)       // attacks, skills, projectiles
  ui.sync()
render():
  camera.follow(player)
  renderer.render(scene, camera)
```

## Rules

1. Do not hardcode damage numbers here — read from `heroes/` defs.
2. Arena bounds: clamp or soft-wall; no falling out of world.
3. Keep meshes simple (capsules/boxes) until art pipeline exists.
4. Expose a small API to other components: `getPlayer()`, `getEnemy()`, `getEntities()`, `isPaused()`.
5. Death → stop combat → show result via `ui/`.

## Out of scope

Navmesh baking tools, fog of war, destructible terrain.
