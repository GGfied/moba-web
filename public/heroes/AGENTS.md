# AGENTS.md — Heroes (`public/heroes/`)

Hero definitions: stats, kits, identities. Data-first.

## Role

- Authoritative **static data** for each playable hero
- Map `heroId` → mesh/color placeholder, base stats, ability list
- MVP: **2 heroes** (player picks one, AI the other — or mirror same hero)

## Schema (conceptual)

```ts
interface HeroDef {
  id: string
  name: string
  baseHp: number
  moveSpeed: number
  basic: { damage: number; range: number; cooldownMs: number; windupMs: number }
  abilities: AbilityDef[]
  // visual: color or model key
}
```

## Rules

1. **Balance in data files**, not buried in combat conditionals.
2. IDs are stable strings (`"striker"`, `"warden"`) — UI and saves depend on them.
3. Do not import Three.js here; keep this layer data-only when possible.
4. New hero = new def + ability implementations registered in `combat/`.
5. Avoid copy-paste kits; shared ability helpers live in `combat/`.

## MVP heroes (suggestion)

| ID | Fantasy | Kit idea |
|----|---------|----------|
| `striker` | Fast skirmisher | Gap-close + burst |
| `warden` | Durable bruiser | Shield / slow + melee |
