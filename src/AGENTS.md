# AGENTS.md — Worker (`src/`)

Cloudflare Worker entry and edge API. Does **not** run the game simulation (client-authoritative for 1v1 vs AI MVP).

## Role

- Serve static client from `public/` via Assets binding
- Optional lightweight API: health, future config, feature flags
- Later: auth, match history, cosmetics — not now

## Key files

- `src/index.ts` — `fetch` handler
- `wrangler.toml` — `main`, `assets.directory = "./public"`, `name = "moba-web"`

## Patterns

```ts
export interface Env {
  ASSETS: Fetcher;
  // add bindings here (KV, D1) only when needed
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      // JSON APIs only — no HTML here
      return handleApi(url, request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
```

## Rules

1. **API under `/api/*` only.** Everything else → assets.
2. Always return proper status codes and `content-type`.
3. CORS only if a non-Worker origin needs it (unlikely for same-origin static).
4. Do not put game combat logic in the Worker for MVP.
5. `compatibility_date` stays current; don't break deploy for style renames.
6. Deploy command for CI: `npx wrangler deploy`.

## Out of scope

WebSockets match server, authoritative simulation, anti-cheat — defer until multiplayer.
