# AGENTS.md — `src/` (Worker)

- Handle `/api/*` as JSON if needed (`/api/health` is enough).
- Everything else: `env.ASSETS.fetch(request)`.
- No game simulation here.
- Keep `name = "moba-web"` in `wrangler.toml`.
