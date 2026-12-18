# AGENTS.md — Client shell (`public/`)

Static files Cloudflare serves. This is the **game client** surface.

## Role

- `index.html` — canvas host, script tags, minimal chrome
- CSS — menus, HUD layout (game-world chrome stays in `ui/`)
- Boot sequence: load Three.js → init game → start loop

## Rules

1. Keep `index.html` thin: mount point + script entry, no game logic.
2. MVP may use Three.js from CDN to avoid a bundler; if adding a bundler later, document the build command in root `AGENTS.md` and Cloudflare build settings.
3. All gameplay code lives under `public/game`, `combat`, `ai`, `heroes`, `ui` — not inline in HTML.
4. Paths are root-relative (`/styles.css`, `/game/main.js`) so Worker asset serving works.
5. Mobile: touch controls are optional later; desktop WASD + mouse first.

## Boot checklist

1. Create renderer, scene, camera
2. Load or spawn arena + two heroes
3. Bind input
4. Start AI tick
5. Start render/game loop
6. Mount HUD
