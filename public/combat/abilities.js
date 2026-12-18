import { Ev } from '../shared/events.js';
import { getHero } from '../heroes/index.js';
import { applyDamage } from './damage.js';
import { ARENA } from '../shared/constants.js';

function distXZ(a, b) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

function clampArena(entity) {
  const h = ARENA.halfSize - 0.5;
  entity.x = Math.max(-h, Math.min(h, entity.x));
  entity.z = Math.max(-h, Math.min(h, entity.z));
}

/**
 * @param {string} attackerId
 * @param {string} abilityId
 * @param {import('../shared/types.js').GameState} state
 * @param {{ emit: Function }} bus
 */
export function tryAbility(attackerId, abilityId, state, bus) {
  const attacker = state.entities.find((e) => e.id === attackerId);
  if (!attacker?.alive) return false;

  const hero = getHero(attacker.heroId);
  const ability = hero.abilities.find((a) => a.id === abilityId);
  if (!ability) return false;

  const cd = attacker.abilityCds[abilityId] ?? 0;
  if (cd > 0) return false;

  const target = state.entities.find((e) => e.team !== attacker.team && e.alive);

  if (ability.kind === 'dash') {
    const facingX = Math.sin(attacker.rotY);
    const facingZ = Math.cos(attacker.rotY);
    attacker.x += facingX * ability.power;
    attacker.z += facingZ * ability.power;
    clampArena(attacker);
  } else if (ability.kind === 'damage') {
    if (!target || distXZ(attacker, target) > ability.range) return false;
    applyDamage(target, ability.power, attacker, bus);
  } else if (ability.kind === 'shield') {
    attacker.shieldHp = (attacker.shieldHp || 0) + ability.power;
    attacker.shieldT = (ability.durationMs ?? 2000) / 1000;
  } else if (ability.kind === 'slow') {
    if (!target || distXZ(attacker, target) > ability.range) return false;
    target.slowMul = Math.min(target.slowMul ?? 1, 1 - ability.power);
    target.slowT = (ability.durationMs ?? 2000) / 1000;
  } else {
    return false;
  }

  attacker.abilityCds[abilityId] = ability.cooldownMs / 1000;
  bus.emit(Ev.ABILITY_USED, { attackerId, abilityId });
  return true;
}
