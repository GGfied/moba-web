import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createBus, Ev } from '../public/shared/events.js';
import { ARENA, TEAM, TICK } from '../public/shared/constants.js';

describe('shared/events', () => {
  it('createBus delivers payloads', () => {
    const bus = createBus();
    let got = null;
    bus.on(Ev.DAMAGE, (p) => {
      got = p;
    });
    bus.emit(Ev.DAMAGE, { amount: 5 });
    assert.equal(got.amount, 5);
  });

  it('unsubscribe works', () => {
    const bus = createBus();
    let n = 0;
    const off = bus.on(Ev.DEATH, () => {
      n += 1;
    });
    off();
    bus.emit(Ev.DEATH, {});
    assert.equal(n, 0);
  });
});

describe('shared/constants', () => {
  it('has arena and teams', () => {
    assert.equal(ARENA.halfSize, 20);
    assert.equal(TEAM.PLAYER, 0);
    assert.equal(TEAM.AI, 1);
    assert.ok(TICK.aiHz > 0);
  });
});
