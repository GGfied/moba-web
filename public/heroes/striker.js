/** @type {import('../shared/types.js').HeroDef} */
export const striker = {
  id: 'striker',
  name: 'Striker',
  maxHp: 100,
  moveSpeed: 8,
  color: 0x38bdf8,
  basic: { damage: 12, range: 3.2, cooldownMs: 600, windupMs: 80 },
  abilities: [
    {
      id: 'dash',
      name: 'Dash',
      cooldownMs: 5000,
      range: 8,
      kind: 'dash',
      power: 5,
    },
    {
      id: 'burst',
      name: 'Burst',
      cooldownMs: 7000,
      range: 4,
      kind: 'damage',
      power: 28,
    },
  ],
};
