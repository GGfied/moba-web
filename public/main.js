import { createBus, Ev } from './shared/events.js';
import { TEAM } from './shared/constants.js';
import { createCombat } from './combat/index.js';
import { createAI } from './ai/index.js';
import { initGame } from './game/index.js';
import { createUI } from './ui/index.js';
import { getHero } from './heroes/index.js';

const canvas = document.querySelector('#game');
const uiRoot = document.querySelector('#ui-root');

const bus = createBus();
const combat = createCombat();
const ai = createAI();

let game = null;
let running = false;
let last = 0;
let abilityLatch = [false, false];

function wireMatch() {
  if (game) game.dispose();
  game = initGame(canvas, {
    playerHeroId: 'striker',
    aiHeroId: 'warden',
  });
  bus.on(Ev.MATCH_OVER, ({ winnerTeam }) => {
    running = false;
    game.setWinner(winnerTeam);
  });
}

const ui = createUI(uiRoot, {
  bus,
  onStart() {
    wireMatch();
    running = true;
    last = performance.now();
  },
  onRematch() {
    wireMatch();
    running = true;
    last = performance.now();
  },
});

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000 || 0);
  last = now;

  if (!game) {
    return;
  }

  if (running) {
    game.stepMovement(dt);
    const state = game.getState();

    // Player combat input
    const player = state.entities.find((e) => e.team === TEAM.PLAYER);
    if (player?.alive) {
      if (game.wantsBasic()) combat.tryBasic(player.id, state, bus);
      const hero = getHero(player.heroId);
      hero.abilities.forEach((ab, i) => {
        const down = game.wantsAbility(i);
        if (down && !abilityLatch[i]) {
          combat.tryAbility(player.id, ab.id, state, bus);
        }
        abilityLatch[i] = down;
      });
    }

    ai.tick(dt, state, {
      tryBasic: (id, st) => combat.tryBasic(id, st, bus),
      tryAbility: (id, ab, st) => combat.tryAbility(id, ab, st, bus),
    });
    combat.tick(dt, state);
    ui.sync(state);
  }

  game.render();
}

requestAnimationFrame(frame);
