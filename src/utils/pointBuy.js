/**
 * D&D 5e / 2024 Point Buy Calculator
 * Total budget: 27 points
 * Valid base score range: 8 - 15
 */

export const MAX_POINT_BUY_POINTS = 27;
export const MIN_BASE_SCORE = 8;
export const MAX_BASE_SCORE = 15;

export const POINT_COST_TABLE = {
  8: 0,
  9: 1,
  10: 2,
  11: 3,
  12: 4,
  13: 5,
  14: 7,
  15: 9
};

export const ABILITY_NAMES = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

export const ABILITY_LABELS = {
  str: 'Strength',
  dex: 'Dexterity',
  con: 'Constitution',
  int: 'Intelligence',
  wis: 'Wisdom',
  cha: 'Charisma'
};

/**
 * Calculate total points spent for a given baseStats object
 * @param {Record<string, number>} baseStats 
 * @returns {number}
 */
export function calculateTotalPointsSpent(baseStats) {
  if (!baseStats) return 0;
  let total = 0;
  for (const ability of ABILITY_NAMES) {
    const score = baseStats[ability] ?? MIN_BASE_SCORE;
    total += POINT_COST_TABLE[score] ?? 0;
  }
  return total;
}

/**
 * Calculate remaining points from the 27 point budget
 * @param {Record<string, number>} baseStats 
 * @returns {number}
 */
export function calculateRemainingPoints(baseStats) {
  return MAX_POINT_BUY_POINTS - calculateTotalPointsSpent(baseStats);
}

/**
 * Determine if an ability score can be incremented
 * @param {Record<string, number>} baseStats 
 * @param {string} ability 
 * @returns {boolean}
 */
export function canIncrementStat(baseStats, ability) {
  const current = baseStats?.[ability] ?? MIN_BASE_SCORE;
  if (current >= MAX_BASE_SCORE) return false;
  
  const currentCost = POINT_COST_TABLE[current] ?? 0;
  const nextCost = POINT_COST_TABLE[current + 1];
  if (nextCost === undefined) return false;

  const costDifference = nextCost - currentCost;
  const remaining = calculateRemainingPoints(baseStats);
  return remaining >= costDifference;
}

/**
 * Determine if an ability score can be decremented
 * @param {Record<string, number>} baseStats 
 * @param {string} ability 
 * @returns {boolean}
 */
export function canDecrementStat(baseStats, ability) {
  const current = baseStats?.[ability] ?? MIN_BASE_SCORE;
  return current > MIN_BASE_SCORE;
}

/**
 * Create a default baseStats object (all 8s, 0 points spent)
 * @returns {Record<string, number>}
 */
export function createDefaultBaseStats() {
  return {
    str: 8,
    dex: 8,
    con: 8,
    int: 8,
    wis: 8,
    cha: 8
  };
}
