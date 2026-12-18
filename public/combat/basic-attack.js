import { Ev } from '../shared/events.js';
import { getHero } from '../heroes/index.js';
import { applyDamage } from './damage.js';

function distXZ(a, b) {
  const dx = a.x - b.x;
  const dz = a.z - b.z;
  return Math.hypot(dx, dz);
}

/**
 * @param {string} attackerId
 * @param {import('../shared/types.js').GameState} state
 * @param {{ emit: Function }} bus
 */
export function tryBasic(attackerId, state, bus) {
  const attacker = state.entities.find((e) => e.id === attackerId);
  if (!attacker?.alive) return false;
  if (attacker.basicCd > 0) return false;

  const hero = getHero(attacker.heroId);
  const target = state.entities.find((e) => e.team !== attacker.team && e.alive);
  if (!target) return false;

  if (distXZ(attacker, target) > hero.basic.range) return false;

  attacker.basicCd = hero.basic.cooldownMs / 1000;
  applyDamage(target, hero.basic.damage, attacker, bus);
  bus.emit(Ev.BASIC_ATTACK, { attackerId, targetId: target.id });
  return true;
}
