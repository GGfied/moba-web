# AGENTS.md — Worker (`src/`)

Parallel-safe: almost never conflicts with client agents.

## Owns

- `src/index.ts` — fetch handler
- `wrangler.toml` — name `moba-web`, assets `./public`
- `package.json` scripts

## Rules

1. `/api/*` JSON only; else `env.ASSETS.fetch`.
2. No game simulation.
3. Do not restructure `public/` to “help” client agents.
