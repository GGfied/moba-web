# moba-web

Browser **3D MOBA 1v1 vs AI** on Cloudflare Workers.

**Play:** https://moba-web.chunyuan90.workers.dev

## Controls

| Key | Action |
|-----|--------|
| WASD | Move |
| Space / J | Basic attack |
| Q / 1 | Ability 1 |
| E / 2 | Ability 2 |

You are **Striker**; AI is **Warden**.

## Local

```bash
npm install
npm run dev
npm test
```

## Deploy

Push to `main` — Workers Builds runs `npx wrangler deploy`.
