import { striker } from './striker.js';
import { warden } from './warden.js';

const HEROES = {
  [striker.id]: striker,
  [warden.id]: warden,
};

export const HERO_IDS = Object.keys(HEROES);

export function getHero(id) {
  const h = HEROES[id];
  if (!h) throw new Error(`Unknown hero: ${id}`);
  return h;
}
