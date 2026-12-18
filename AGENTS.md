# AGENTS.md — moba-web

## What this is

Browser **3D MOBA 1v1 vs AI**. One player, one bot, one arena. Kill the other hero to win.

Not in scope: 5v5, towers, items shop, jungle, ranked, multiplayer netcode.

## Stack

- Cloudflare Worker serves `public/`
- Three.js in the browser (CDN OK)
- `wrangler.toml` name: `moba-web`
- Deploy: push `main` → Workers Builds (`npx wrangler deploy`)

## Commands

```bash
npm install
npm run dev      # http://localhost:8787
npm run deploy
```

## Layout (keep it small)

```
src/index.ts          Worker: /api/* + pass-through assets
public/index.html     canvas + script tags
public/game.js        scene, loop, input, movement, combat, AI (one file OK until it hurts)
public/heroes.js      hero stats + abilities data
public/ui.js          HP bars, skills, win/lose
```

Split files only when a single file is hard to edit. Nested folders are optional, not required.

## Build order

1. Arena + two capsules + camera
2. WASD (or click-move) for player
3. Basic attack on cooldown
4. AI: move in range + basic attack
5. HP + death + rematch UI
6. One ability each (optional second)

## Rules for agents

1. Prefer **one working path** over clean architecture.
2. Numbers live in `heroes.js`, not scattered magic constants.
3. AI uses the same attack/range rules as the player.
4. No new frameworks, no bundler, unless the human asks.
5. Don’t add systems not on the build order list.

## Done when

Player can move, fight, kill or be killed by AI, and rematch — on workers.dev after a push.
