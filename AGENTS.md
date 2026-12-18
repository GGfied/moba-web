# AGENTS.md — moba-web (root)

## Goal for agents

Maximize **parallel agent development**: many agents can work at the same time without editing the same files or inventing conflicting APIs.

## Product (fixed)

3D browser MOBA, **1v1 vs AI** only. Kill the enemy hero to win. No 5v5, towers, shop, or multiplayer netcode until explicitly requested.

## Stack (fixed)

| Piece | Choice |
|-------|--------|
| Host | Cloudflare Worker + assets |
| Worker name | `moba-web` |
| 3D | Three.js |
| Language | JS modules in `public/` (no bundler required) |
| Deploy | push `main` → `npx wrangler deploy` |

```bash
npm install && npm run dev   # http://localhost:8787
```

## Parallel ownership (do not cross)

| Agent zone | Owns (write) | Must not edit |
|------------|--------------|---------------|
| **worker** | `src/**`, `wrangler.toml`, `package.json` | `public/**` |
| **contracts** | `public/shared/**` only | everything else |
| **game** | `public/game/**` | `public/ai`, `combat`, `heroes`, `ui`, `src` |
| **combat** | `public/combat/**` | `public/game`, `ai`, `ui`, `src` |
| **ai** | `public/ai/**` | `public/game`, `combat`, `heroes`, `ui` |
| **heroes** | `public/heroes/**` | runtime systems |
| **ui** | `public/ui/**`, HUD CSS | simulation code |
| **shell** | `public/index.html`, `public/styles.css`, `public/main.js` | deep systems |

If a change needs two zones, **stop** and only update `public/shared/` contracts first (or ask the human).

## How parallel work stays coherent

1. **Contracts first** — `public/shared/` defines types, events, and function signatures. Implementations depend on contracts, not on each other.
2. **One owner per file** — never two agents editing the same path in one session.
3. **No drive-by refactors** outside your zone.
4. **Import direction** (allowed):
   - `main` → game, ui, ai, combat, heroes, shared
   - `game` → shared, heroes (read-only data)
   - `combat` → shared, heroes (read-only data)
   - `ai` → shared only (reads state via shared APIs, does not import game internals)
   - `ui` → shared only
   - `heroes` → shared types only (data, almost no imports)
5. **Stubs are OK** — if a dependency is unfinished, export a stub that matches the contract so other agents are not blocked.

## Build order (for humans / lead agent)

1. `public/shared` contracts + empty stubs
2. `heroes` data
3. `game` scene + movement + loop calling stubs
4. `combat` wired to real damage
5. `ai` using shared state accessors
6. `ui` reflecting shared state
7. `shell` ties `main.js` together

Agents on steps 4–6 can run **in parallel** once step 1–3 stubs exist.

## Definition of done (MVP)

- [ ] Two heroes in an arena
- [ ] Player moves + basic attack
- [ ] AI moves + basic attack
- [ ] HP, death, rematch
- [ ] Live on Worker after push to `main`

## Nested AGENTS.md

Each zone has its own `AGENTS.md` with **public API**, **file list**, and **forbidden** actions. Follow the nearest file.
