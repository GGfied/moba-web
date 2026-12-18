# AGENTS.md — AI opponent (`public/ai/`)

1v1 enemy brain. Not a full MOBA lane AI — a **duelist**.

## Role

- Choose actions: approach, kite, basic attack, cast ability, retreat low HP
- Difficulty tiers later; start with **one solid medium** behavior
- Read game state only through public getters (no private player hacks beyond what the player could see)

## Suggested states

| State | Behavior |
|-------|----------|
| Engage | Move into basic-attack range, attack |
| Harass | Use long-range ability, keep distance |
| Kite | Attack then move away if player is closer / stronger |
| Retreat | HP below threshold → back off toward arena edge |
| Commit | Both low HP → all-in |

## Rules

1. AI acts on the **same combat rules** as the player (cooldowns, range).
2. Think at a fixed rate (e.g. 4–10 Hz), not every frame, to stay readable and cheap.
3. No cheating HP regen or free damage.
4. Avoid teleporting; use the same movement speed as the hero def.
5. If stuck on geometry, simple repath or slide along bounds.

## Tuning knobs (expose constants)

- Aggro range
- Retreat HP %
- Ability preference weights
- Reaction delay (ms) for fairness

## Out of scope

Machine learning, replay imitation, last-hit / jungle logic.
