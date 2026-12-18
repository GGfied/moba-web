# AGENTS.md — moba-web (root)

Master instructions for AI coding agents. Nested `AGENTS.md` files in each component folder override and extend this file for work in that area.

## Product

**moba-web** — browser-based **3D MOBA**, currently **1v1 vs AI**.

- Top-down / elevated third-person arena combat
- One player hero vs one AI hero
- Core loop: move → position → basic attack → abilities → objective (kill opponent)
- Ship playable slice first; towers, lanes, jungle, items come later

## Stack

| Layer | Choice |
|-------|--------|
| Host | Cloudflare Worker + static assets |
| Config | `wrangler.toml` (`name = "moba-web"`) |
| 3D | Three.js (CDN or bundled later) |
| Language | TypeScript where possible; plain JS OK in `public/` for zero-build MVP |
| Deploy | Workers Builds — push to `main` → auto-deploy |

## Repo map

```
/
├── AGENTS.md                 ← you are here
├── src/                      ← Worker (API, routing)
│   └── AGENTS.md
├── public/                   ← shipped static client
│   ├── AGENTS.md
│   ├── game/                 ← 3D scene, loop, input
│   │   └── AGENTS.md
│   ├── combat/               ← damage, skills, targeting
│   │   └── AGENTS.md
│   ├── ai/                   ← opponent brain
│   │   └── AGENTS.md
│   ├── heroes/               ← hero defs, stats, kits
│   │   └── AGENTS.md
│   └── ui/                   ← HUD, menus, HP bars
│       └── AGENTS.md
├── wrangler.toml
└── package.json
```

## Commands

```bash
npm install
npm run dev      # wrangler dev — local Worker + assets
npm run deploy   # wrangler deploy
```

## Global rules

1. **1v1 vs AI only** until product expands — no 5v5, no matchmaking, no ranked.
2. Prefer **deterministic game state** (tick-based or fixed dt) so AI and combat stay testable.
3. **No secrets in git.** Use `.dev.vars` / dashboard vars.
4. Keep Worker name `moba-web` in sync with Cloudflare project name.
5. Small PRs: one component concern per change when possible.
6. Before inventing systems (inventory, fog of war, replay), check if the 1v1 kill loop is fun.

## Definition of done (MVP)

- [ ] Arena loads in browser
- [ ] Player moves and basic-attacks
- [ ] AI pathfinds/chases and fights
- [ ] Abilities (at least 1–2) with cooldowns
- [ ] HP / death / win-lose screen
- [ ] Runs on workers.dev after push to `main`

## When unsure

Read the nearest component `AGENTS.md`. Prefer simple, readable code over engine abstractions.
