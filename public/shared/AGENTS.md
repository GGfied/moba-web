# AGENTS.md — contracts (`public/shared/`)

**Highest-priority zone for parallelization.** Other agents depend on this. Changes here are API changes — keep them additive when possible.

## Owns

| File | Purpose |
|------|--------|
| `types.js` | JSDoc typedefs / exported shape docs for Entity, HeroDef, AbilityId, Team |
| `events.js` | Event names + `createBus()` tiny pub/sub |
| `state-api.js` | Interface docs + accessors other systems may call (implemented by game, re-exported) |
| `constants.js` | Arena size, layers, input key codes, tick rates |

## Entity shape (canonical)

```js
// Team: 0 = player, 1 = ai
// {
//   id: string,
//   team: 0 | 1,
//   heroId: string,
//   hp: number,
//   maxHp: number,
//   x: number, z: number, rotY: number,
//   alive: boolean,
//   moveSpeed: number,
//   // combat runtime:
//   basicCd: number,
//   abilityCds: Record<string, number>,
// }
```

## Event names (canonical)

```js
export const Ev = {
  DAMAGE: 'damage',       // { targetId, sourceId, amount, hpAfter }
  DEATH: 'death',         // { entityId, killerId }
  MATCH_OVER: 'match_over', // { winnerTeam }
  ABILITY_USED: 'ability_used',
  BASIC_ATTACK: 'basic_attack',
};
```

## Rules

1. **No Three.js imports** in `shared/`.
2. **No damage formulas** here — only shapes and names.
3. Prefer string event names and plain objects (easy for every agent).
4. If game needs a new cross-system field, add it here first, then implement.
5. Do not import from `game`, `combat`, `ai`, or `ui`.

## Parallel note

Only **one** agent should edit `shared/` at a time. Everyone else waits or works behind existing contracts.
