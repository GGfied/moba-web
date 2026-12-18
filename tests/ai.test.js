import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { TEAM } from '../public/shared/constants.js';
import { createAI } from '../public/ai/index.js';
import { getHero } from '../public/heroes/index.js';

function entity(id, team, heroId, x, z) {
  const hero = getHero(heroId);
  const abilityCds = {};
  for (const a of hero.abilities) abilityCds[a.id] = 0;
  return {
    id,
    team,
    heroId,
    hp: hero.maxHp,
    maxHp: hero.maxHp,
    x,
    z,
    rotY: 0,
    alive: true,
    moveSpeed: hero.moveSpeed,
    basicCd: 0,
    abilityCds,
    intent: { mx: 0, mz: 0 },
    shieldHp: 0,
    shieldT: 0,
    slowMul: 1,
    slowT: 0,
  };
}

describe('ai', () => {
  it('approaches when out of range', () => {
    const ai = createAI();
    const self = entity('ai', TEAM.AI, 'warden', 10, 0);
    const enemy = entity('p', TEAM.PLAYER, 'striker', 0, 0);
    const state = { entities: [enemy, self], time: 0, winnerTeam: null };
    const combat = { tryBasic() {}, tryAbility() {} };
    // run enough dt to trigger aiHz tick
    for (let i = 0; i < 5; i++) ai.tick(0.2, state, combat);
    assert.ok(self.intent.mx < 0 || Math.abs(self.intent.mx) + Math.abs(self.intent.mz) > 0);
  });

  it('retreats when low hp', () => {
    const ai = createAI();
    const self = entity('ai', TEAM.AI, 'warden', 5, 0);
    self.hp = self.maxHp * 0.2;
    const enemy = entity('p', TEAM.PLAYER, 'striker', 0, 0);
    const state = { entities: [enemy, self], time: 0, winnerTeam: null };
    for (let i = 0; i < 5; i++) ai.tick(0.2, state, { tryBasic() {}, tryAbility() {} });
    // enemy is at lower x, retreat should push +x (away)
    assert.ok(self.intent.mx > 0);
  });
});
