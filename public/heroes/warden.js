/** @type {import('../shared/types.js').HeroDef} */
export const warden = {
  id: 'warden',
  name: 'Warden',
  maxHp: 140,
  moveSpeed: 6.5,
  color: 0xfbbf24,
  basic: { damage: 15, range: 2.4, cooldownMs: 700, windupMs: 100 },
  abilities: [
    {
      id: 'shield',
      name: 'Shield',
      cooldownMs: 8000,
      range: 0,
      kind: 'shield',
      power: 35,
      durationMs: 2500,
    },
    {
      id: 'slow',
      name: 'Cripple',
      cooldownMs: 6000,
      range: 5,
      kind: 'slow',
      power: 0.45,
      durationMs: 2000,
    },
  ],
};
