import { TEAM, TICK } from '../shared/constants.js';
import { getHero } from '../heroes/index.js';

function distXZ(a, b) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

export function createAI() {
  let acc = 0;

  return {
    /**
     * @param {number} dt
     * @param {import('../shared/types.js').GameState} state
     * @param {{ tryBasic: Function, tryAbility: Function }} combat
     */
    tick(dt, state, combat) {
      if (state.winnerTeam !== null) return;
      acc += dt;
      const step = 1 / TICK.aiHz;
      if (acc < step) return;
      acc = 0;

      const self = state.entities.find((e) => e.team === TEAM.AI && e.alive);
      const enemy = state.entities.find((e) => e.team === TEAM.PLAYER && e.alive);
      if (!self || !enemy) {
        if (self) self.intent = { mx: 0, mz: 0 };
        return;
      }

      const hero = getHero(self.heroId);
      const d = distXZ(self, enemy);
      const dx = enemy.x - self.x;
      const dz = enemy.z - self.z;
      const len = Math.hypot(dx, dz) || 1;
      const nx = dx / len;
      const nz = dz / len;

      self.rotY = Math.atan2(nx, nz);

      const hpRatio = self.hp / self.maxHp;
      if (hpRatio < 0.25) {
        self.intent = { mx: -nx, mz: -nz };
        return;
      }

      // Prefer ability if ready and in range
      for (const ab of hero.abilities) {
        const cd = self.abilityCds[ab.id] ?? 0;
        if (cd > 0) continue;
        if (ab.kind === 'shield' && hpRatio < 0.55) {
          combat.tryAbility(self.id, ab.id, state, { emit() {} });
          break;
        }
        if ((ab.kind === 'damage' || ab.kind === 'slow') && d <= ab.range) {
          combat.tryAbility(self.id, ab.id, state, { emit() {} });
          break;
        }
        if (ab.kind === 'dash' && d > hero.basic.range && d < ab.range + 3) {
          combat.tryAbility(self.id, ab.id, state, { emit() {} });
          break;
        }
      }

      if (d <= hero.basic.range) {
        self.intent = { mx: 0, mz: 0 };
        combat.tryBasic(self.id, state, { emit() {} });
      } else {
        self.intent = { mx: nx, mz: nz };
      }
    },
  };
}
