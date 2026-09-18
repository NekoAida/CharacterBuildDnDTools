import { alertFeat } from './alert.js';
import { savageAttackerFeat } from './savageAttacker.js';
import { magicInitiateClericFeat } from './magicInitiate.js';

export const FEATS = {
  [alertFeat.id]: alertFeat,
  [savageAttackerFeat.id]: savageAttackerFeat,
  [magicInitiateClericFeat.id]: magicInitiateClericFeat,
};

export const getFeat = (id) => FEATS[id] || null;
