import { soldierBackground } from './soldier.js';
import { acolyteBackground } from './acolyte.js';

export const BACKGROUNDS = {
  [soldierBackground.id]: soldierBackground,
  [acolyteBackground.id]: acolyteBackground,
};

export const BACKGROUND_LIST = Object.values(BACKGROUNDS);

export const getBackground = (id) => BACKGROUNDS[id] || null;
