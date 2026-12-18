import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getHero, HERO_IDS } from '../public/heroes/index.js';

describe('heroes', () => {
  it('exports striker and warden', () => {
    assert.ok(HERO_IDS.includes('striker'));
    assert.ok(HERO_IDS.includes('warden'));
  });

  it('each hero has basic + 2 abilities with kinds', () => {
    for (const id of HERO_IDS) {
      const h = getHero(id);
      assert.ok(h.maxHp > 0);
      assert.ok(h.basic.damage > 0);
      assert.equal(h.abilities.length, 2);
      for (const a of h.abilities) {
        assert.ok(['dash', 'damage', 'shield', 'slow'].includes(a.kind));
      }
    }
  });
});
