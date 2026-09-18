import { CLASSES, CLASS_LIST, getClass } from './classes/index.js';
import { SPECIES, SPECIES_LIST, getSpecies } from './species/index.js';
import { BACKGROUNDS, BACKGROUND_LIST, getBackground } from './backgrounds/index.js';
import { FEATS, getFeat } from './feats/index.js';
import { SKILLS, SKILL_MAP } from './skills.js';

export {
  CLASSES,
  CLASS_LIST,
  getClass,
  SPECIES,
  SPECIES_LIST,
  getSpecies,
  BACKGROUNDS,
  BACKGROUND_LIST,
  getBackground,
  FEATS,
  getFeat,
  SKILLS,
  SKILL_MAP
};

export const SUGGESTED_NAMES = [
  'Jirtas', 'Iolani', 'Crispus', 'Gezim', 'Vex', 'Thorn',
  'Lyra', 'Kaelen', 'Duskwalker', 'Ashara', 'Grimjaw', 'Nyx',
  'Zephyr', 'Valeros', 'Seraphina', 'Orion', 'Ravenna', 'Thane'
];

export const getRandomName = () => {
  const idx = Math.floor(Math.random() * SUGGESTED_NAMES.length);
  return SUGGESTED_NAMES[idx];
};
