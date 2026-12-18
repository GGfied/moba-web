/** Tiny event bus + canonical event names for cross-agent contracts. */

export const Ev = {
  DAMAGE: 'damage',
  DEATH: 'death',
  MATCH_OVER: 'match_over',
  ABILITY_USED: 'ability_used',
  BASIC_ATTACK: 'basic_attack',
};

export function createBus() {
  const map = new Map();
  return {
    on(evt, fn) {
      if (!map.has(evt)) map.set(evt, new Set());
      map.get(evt).add(fn);
      return () => map.get(evt)?.delete(fn);
    },
    emit(evt, payload) {
      const set = map.get(evt);
      if (!set) return;
      for (const fn of set) fn(payload);
    },
  };
}
