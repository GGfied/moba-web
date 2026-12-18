# AGENTS.md — heroes (`public/heroes/`)

**Data-only zone.** Safe to parallelize with game/ai/ui as long as `shared` types are stable.

## Owns

| File | Purpose |
|------|--------|
| `index.js` | `export function getHero(id)`, `export const HERO_IDS` |
| `striker.js` | Fast skirmisher def |
| `warden.js` | Durable bruiser def |

## HeroDef contract

```js
// {
//   id: 'striker' | 'warden',
//   name: string,
//   maxHp: number,
//   moveSpeed: number,
//   color: number, // hex for placeholder mesh
//   basic: { damage, range, cooldownMs, windupMs },
//   abilities: [{
//     id: string,   // e.g. 'dash', 'shield'
//     name: string,
//     cooldownMs: number,
//     range: number,
//     // combat reads these; execution lives in combat/
//     kind: 'dash' | 'damage' | 'shield' | 'slow',
//     power: number,
//     durationMs?: number,
//   }],
// }
```

## MVP numbers (starting point — tune later)

**striker:** maxHp 100, moveSpeed 8, basic 12 dmg / range 3 / cd 600ms  
**warden:** maxHp 140, moveSpeed 6.5, basic 15 dmg / range 2.2 / cd 700ms

Each has **exactly 2** abilities for MVP.

## Rules

1. Export pure data + getters. No scene, no DOM, no AI.
2. Do not balance by editing `combat/` — change numbers here.
3. New hero = new file + register in `index.js`.
4. Ability `kind` must be something `combat` already supports (or add kind in combat in a separate task).

## Forbidden

Editing `public/combat/**`, `public/game/**`, or Three.js usage.
