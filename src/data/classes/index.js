import { barbarianClass } from './barbarian.js';

/**
 * Registry of all playable Classes
 */
export const CLASSES = {
  [barbarianClass.id]: barbarianClass,
};

export const CLASS_LIST = Object.values(CLASSES);

export const getClass = (id) => CLASSES[id] || null;
