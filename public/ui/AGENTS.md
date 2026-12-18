# AGENTS.md — UI / HUD (`public/ui/`)

Menus, HUD, HP bars, cooldowns, win/lose.

## Role

- In-world or screen-space HP bars
- Skill buttons + cooldown sweeps (Q/W or 1/2)
- Start screen: Play, optional hero select
- End screen: Victory / Defeat + Retry
- Do not own game rules — only reflect state

## Rules

1. HUD reads from game/combat public state; it never applies damage.
2. Prefer DOM overlay for menus; canvas text only if already in-engine.
3. Accessibility: keyboard for skills (Q/E or 1/2), readable contrast.
4. Keep CSS in dedicated files; avoid huge inline styles in JS.
5. Pause / end must stop input and AI via game API, not by freezing the tab.

## Screens

1. **Boot / title** → Start
2. **Match HUD** — HP, skills, minimal instructions
3. **Result** — winner, Rematch button

## Out of scope

Settings cloud sync, chat, inventory screens, battle pass.
