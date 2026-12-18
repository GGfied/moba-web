# AGENTS.md — moba-web

Instructions for AI coding agents working on this repository.

## Project

- **Name:** moba-web
- **Platform:** Cloudflare Worker + static assets
- **Repo:** https://github.com/GGfied/moba-web
- **Deploy:** Cloudflare Workers Builds — auto-deploy on push to `main`

## Stack

- TypeScript Worker entry: `src/index.ts`
- Static site: `public/` (served via Workers Assets)
- Config: `wrangler.toml`
- Package manager: npm

## Commands

```bash
npm install
npm run dev      # local Worker + assets (wrangler dev)
npm run deploy   # manual deploy (wrangler deploy)
```

## Architecture

- HTTP traffic hits the Worker first.
- `/api/*` routes are handled in `src/index.ts`.
- Everything else is served from `public/` via the `ASSETS` binding.
- Prefer adding API routes in the Worker; keep UI static or enhance later (Vite/React/etc.).

## Conventions

- TypeScript strict mode; no `any` unless justified.
- Keep secrets in Cloudflare dashboard / `.dev.vars` locally — never commit secrets.
- Prefer small, focused commits on feature branches; production is `main`.
- Do not change `name` in `wrangler.toml` without updating the Cloudflare Worker project.

## Cloudflare deploy (for humans / agents that guide setup)

1. Dashboard → Workers & Pages → Create → Import a repository.
2. Connect GitHub → select `GGfied/moba-web`.
3. Build command: leave empty (or `npm install` if deps must install).
4. Deploy command: `npx wrangler deploy`.
5. Production branch: `main`.
6. Save and Deploy — later pushes to `main` auto-deploy.

## Out of scope (for now)

- Auth, databases, Durable Objects — add only when requested.
- Framework SSR — start static + Worker API; upgrade deliberately.
