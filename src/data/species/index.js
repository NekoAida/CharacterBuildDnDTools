import { humanSpecies } from './human.js';

export const SPECIES = {
  [humanSpecies.id]: humanSpecies,
};

export const SPECIES_LIST = Object.values(SPECIES);

export const getSpecies = (id) => SPECIES[id] || null;
