/** Shared constants — agents in other zones import these; do not duplicate. */

export const ARENA = {
  halfSize: 20, // playable XZ in [-20, 20]
};

export const TEAM = {
  PLAYER: 0,
  AI: 1,
};

export const TICK = {
  aiHz: 8,
  maxDt: 0.05,
};

export const KEYS = {
  ability1: 'KeyQ',
  ability2: 'KeyE',
};
