# moba-web

Cloudflare Worker + static assets. Pushes to `main` deploy automatically via Workers Builds once Git is connected.

## Local

```bash
npm install
npm run dev
```

- Site: http://localhost:8787/
- Health: http://localhost:8787/api/health

## Connect Cloudflare (auto-deploy on push)

See the step-by-step guide in the repo conversation or follow:

1. [Cloudflare Dashboard → Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
2. **Create application** → **Import a repository**
3. Authorize GitHub and select **GGfied/moba-web**
4. Settings:
   - Production branch: `main`
   - Build command: *(empty)* or `npm install`
   - Deploy command: `npx wrangler deploy`
5. **Save and Deploy**

After that, every push to `main` triggers a new deployment.

## Structure

| Path | Purpose |
|------|--------|
| `src/index.ts` | Worker (API + asset fallback) |
| `public/` | Static HTML/CSS |
| `wrangler.toml` | Worker + assets config |
| `AGENTS.md` | Instructions for coding agents |
