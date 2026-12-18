import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createBus, Ev } from '../public/shared/events.js';
import { TEAM } from '../public/shared/constants.js';
import { createCombat } from '../public/combat/index.js';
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

describe('combat', () => {
  it('basic attack damages in range', () => {
    const bus = createBus();
    const combat = createCombat();
    const state = {
      entities: [
        entity('p', TEAM.PLAYER, 'striker', 0, 0),
        entity('e', TEAM.AI, 'warden', 2, 0),
      ],
      time: 0,
      winnerTeam: null,
    };
    const ok = combat.tryBasic('p', state, bus);
    assert.equal(ok, true);
    assert.ok(state.entities[1].hp < state.entities[1].maxHp);
  });

  it('basic attack fails out of range', () => {
    const bus = createBus();
    const combat = createCombat();
    const state = {
      entities: [
        entity('p', TEAM.PLAYER, 'striker', 0, 0),
        entity('e', TEAM.AI, 'warden', 20, 0),
      ],
      time: 0,
      winnerTeam: null,
    };
    assert.equal(combat.tryBasic('p', state, bus), false);
  });

  it('killing blow emits MATCH_OVER', () => {
    const bus = createBus();
    let winner = null;
    bus.on(Ev.MATCH_OVER, (p) => {
      winner = p.winnerTeam;
    });
    const combat = createCombat();
    const enemy = entity('e', TEAM.AI, 'warden', 1, 0);
    enemy.hp = 5;
    const state = {
      entities: [entity('p', TEAM.PLAYER, 'striker', 0, 0), enemy],
      time: 0,
      winnerTeam: null,
    };
    // burst is high damage
    combat.tryAbility('p', 'burst', state, bus);
    assert.equal(enemy.alive, false);
    assert.equal(winner, TEAM.PLAYER);
  });
});
