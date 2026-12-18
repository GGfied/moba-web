import { tryBasic } from './basic-attack.js';
import { tryAbility } from './abilities.js';

export function createCombat() {
  return {
    /**
     * @param {number} dt
     * @param {import('../shared/types.js').GameState} state
     */
    tick(dt, state) {
      for (const e of state.entities) {
        if (e.basicCd > 0) e.basicCd = Math.max(0, e.basicCd - dt);
        for (const id of Object.keys(e.abilityCds)) {
          if (e.abilityCds[id] > 0) {
            e.abilityCds[id] = Math.max(0, e.abilityCds[id] - dt);
          }
        }
        if (e.shieldT > 0) {
          e.shieldT -= dt;
          if (e.shieldT <= 0) {
            e.shieldT = 0;
            e.shieldHp = 0;
          }
        }
        if (e.slowT > 0) {
          e.slowT -= dt;
          if (e.slowT <= 0) {
            e.slowT = 0;
            e.slowMul = 1;
          }
        }
      }
    },
    tryBasic,
    tryAbility,
  };
}
