# AGENTS.md — combat (`public/combat/`)

Owns **attacks, abilities, damage, cooldowns**. Reads hero defs; writes HP via entity objects from state; emits events on `bus`.

## Owns

| File | Purpose |
|------|--------|
| `tick.js` | `tick(dt, state, bus)` — cooldowns, windups, projectiles |
| `basic-attack.js` | range check, windup, apply damage |
| `abilities.js` | dispatch by `kind` from hero def |
| `damage.js` | `applyDamage(target, amount, source, bus)` |
| `index.js` | exports `createCombat()` → `{ tick, tryBasic, tryAbility }` |

## Public API

```js
export function createCombat() {
  return {
    tick(dt, state, bus),
    tryBasic(attackerId, state, bus),
    tryAbility(attackerId, abilityId, state, bus),
  };
}
```

`state` is the object from `game.getState()` (plain entities). Mutate `entity.hp`, `entity.alive`, CDs on those objects; emit `Ev.DAMAGE`, `Ev.DEATH`, `Ev.MATCH_OVER`.

## Rules

1. All numbers from `getHero(entity.heroId)` — no local balance constants.
2. Same rules for player and AI.
3. Dead entities neither deal nor take further damage.
4. Ability `kind` handlers: start with `damage`, `dash`, `shield`, `slow`.
5. No rendering, no DOM, no pathfinding.

## Forbidden

Changing hero base stats files (except reading them). Changing AI decisions. Changing camera.
