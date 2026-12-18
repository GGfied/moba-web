import { Ev } from '../shared/events.js';
import { TEAM } from '../shared/constants.js';

/**
 * @param {import('../shared/types.js').Entity} target
 * @param {number} amount
 * @param {import('../shared/types.js').Entity | null} source
 * @param {{ emit: Function }} bus
 */
export function applyDamage(target, amount, source, bus) {
  if (!target.alive || amount <= 0) return 0;

  let dmg = amount;
  if (target.shieldHp > 0) {
    const absorbed = Math.min(target.shieldHp, dmg);
    target.shieldHp -= absorbed;
    dmg -= absorbed;
  }

  if (dmg > 0) {
    target.hp = Math.max(0, target.hp - dmg);
  }

  bus.emit(Ev.DAMAGE, {
    targetId: target.id,
    sourceId: source?.id ?? null,
    amount: amount,
    hpAfter: target.hp,
  });

  if (target.hp <= 0) {
    target.alive = false;
    target.hp = 0;
    target.intent = { mx: 0, mz: 0 };
    bus.emit(Ev.DEATH, {
      entityId: target.id,
      killerId: source?.id ?? null,
    });
    const winnerTeam = source ? source.team : (target.team === TEAM.PLAYER ? TEAM.AI : TEAM.PLAYER);
    bus.emit(Ev.MATCH_OVER, { winnerTeam });
  }

  return amount;
}
