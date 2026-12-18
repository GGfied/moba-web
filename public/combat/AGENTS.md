# AGENTS.md — Combat (`public/combat/`)

Damage, targeting, basic attacks, abilities, cooldowns, status effects.

## Role

- Resolve **basic attacks** (range, wind-up, cooldown, projectile or instant)
- Resolve **abilities** from hero kits (see `heroes/`)
- Apply damage, shields, simple CC (slow/stun) if needed
- Emit events for UI (damage floats, death)

## Data rules

- All numbers come from hero definition tables — no magic constants scattered in code.
- Teams cannot friendly-fire in 1v1 MVP (only two units).
- Death when `hp <= 0`; lock further damage on corpses.

## Ability contract

```ts
// Conceptual — implement to match project style
interface Ability {
  id: string
  cooldownMs: number
  range: number
  castMs?: number
  execute(caster: Entity, target: Entity | null, ctx: CombatCtx): void
}
```

## Rules

1. **Server is not authoritative** in MVP — keep logic pure and deterministic for later multiplayer.
2. Cooldowns tick in combat, not in input code.
3. Range checks use XZ distance unless ability is global.
4. One target for basic attack; abilities may be skillshot or point-target (document per skill).
5. Log or event-bus kills so `ui/` and match flow can react.

## MVP kit size

Per hero: **1 passive (optional) + 1 basic + 2 actives** max. No ultimates until core feels good.
