import { TEAM } from '../shared/constants.js';
import { Ev } from '../shared/events.js';
import { getHero } from '../heroes/index.js';

/**
 * @param {HTMLElement} root
 * @param {{ bus: { on: Function }, onStart: Function, onRematch: Function }} opts
 */
export function createUI(root, opts) {
  root.innerHTML = `
    <div class="hint">WASD move · Space/J basic · Q/E abilities</div>
    <div class="hud hidden" id="hud">
      <div class="bars">
        <div class="bar-row"><span>You</span><div class="bar-track"><div class="bar-fill player" id="hp-player"></div></div></div>
        <div class="bar-row"><span>AI</span><div class="bar-track"><div class="bar-fill enemy" id="hp-ai"></div></div></div>
      </div>
      <div class="skills">
        <div class="skill" id="sk0">Q<span class="cd hidden" id="cd0"></span></div>
        <div class="skill" id="sk1">E<span class="cd hidden" id="cd1"></span></div>
      </div>
    </div>
    <div class="screen" id="title">
      <div class="panel">
        <h1>moba-web</h1>
        <p>3D 1v1 vs AI — Striker vs Warden</p>
        <button type="button" id="btn-start">Fight</button>
      </div>
    </div>
    <div class="screen hidden" id="result">
      <div class="panel">
        <h1 id="result-title">Victory</h1>
        <p id="result-sub">Rematch?</p>
        <button type="button" id="btn-rematch">Rematch</button>
      </div>
    </div>
  `;

  const hud = root.querySelector('#hud');
  const title = root.querySelector('#title');
  const result = root.querySelector('#result');
  const resultTitle = root.querySelector('#result-title');

  root.querySelector('#btn-start').addEventListener('click', () => {
    title.classList.add('hidden');
    hud.classList.remove('hidden');
    opts.onStart();
  });
  root.querySelector('#btn-rematch').addEventListener('click', () => {
    result.classList.add('hidden');
    hud.classList.remove('hidden');
    opts.onRematch();
  });

  opts.bus.on(Ev.MATCH_OVER, ({ winnerTeam }) => {
    hud.classList.add('hidden');
    result.classList.remove('hidden');
    resultTitle.textContent = winnerTeam === TEAM.PLAYER ? 'Victory' : 'Defeat';
  });

  return {
    /** @param {import('../shared/types.js').GameState} state */
    sync(state) {
      const player = state.entities.find((e) => e.team === TEAM.PLAYER);
      const ai = state.entities.find((e) => e.team === TEAM.AI);
      if (player) {
        const el = root.querySelector('#hp-player');
        el.style.transform = `scaleX(${Math.max(0, player.hp / player.maxHp)})`;
        const hero = getHero(player.heroId);
        hero.abilities.forEach((ab, i) => {
          const cd = player.abilityCds[ab.id] ?? 0;
          const cdEl = root.querySelector(`#cd${i}`);
          const sk = root.querySelector(`#sk${i}`);
          if (cd > 0) {
            cdEl.textContent = cd.toFixed(1);
            cdEl.classList.remove('hidden');
            sk.classList.remove('ready');
          } else {
            cdEl.classList.add('hidden');
            sk.classList.add('ready');
          }
        });
      }
      if (ai) {
        const el = root.querySelector('#hp-ai');
        el.style.transform = `scaleX(${Math.max(0, ai.hp / ai.maxHp)})`;
      }
    },
  };
}
