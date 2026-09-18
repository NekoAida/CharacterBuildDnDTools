/**
 * D&D 5e / 2024 Math & Calculation Engine
 */

/**
 * Calculate ability score modifier according to D&D rules: floor((score - 10) / 2)
 * @param {number} score 
 * @returns {number}
 */
export function getModifier(score) {
  if (typeof score !== 'number' || isNaN(score)) return 0;
  return Math.floor((score - 10) / 2);
}

/**
 * Format a numeric modifier with a leading '+' if non-negative
 * @param {number} modifier 
 * @returns {string} e.g. "+3", "+0", "-1"
 */
export function formatModifier(modifier) {
  if (typeof modifier !== 'number' || isNaN(modifier)) return '+0';
  return modifier >= 0 ? `+${modifier}` : `${modifier}`;
}

/**
 * Calculate Proficiency Bonus according to character level (Level 1-20)
 * Level 1-4: +2
 * Level 5-8: +3
 * Level 9-12: +4
 * Level 13-16: +5
 * Level 17-20: +6
 * @param {number} level 
 * @returns {number}
 */
export function getProficiencyBonus(level) {
  const lvl = Math.max(1, Math.min(20, Number(level) || 1));
  return Math.ceil(lvl / 4) + 1;
}

/**
 * Calculate maximum Hit Points at Level 1 (or by level)
 * Level 1 HP: Base Hit Die max value + CON modifier
 * @param {number} hitDieMax (e.g. 12 for Barbarian d12, 10 for Fighter d10)
 * @param {number} conModifier
 * @param {number} level
 * @returns {number}
 */
export function calculateHitPoints(hitDieMax, conModifier, level = 1) {
  const baseDie = Number(hitDieMax) || 10;
  const conMod = Number(conModifier) || 0;
  const lvl = Math.max(1, Number(level) || 1);
  
  // Level 1: max hit die + CON mod
  const level1Hp = Math.max(1, baseDie + conMod);
  if (lvl === 1) return level1Hp;

  // Subsequent levels: average die roll rounded up ((baseDie / 2) + 1) + CON mod
  const avgDiePerLevel = Math.floor(baseDie / 2) + 1;
  const hpPerSubsequentLevel = Math.max(1, avgDiePerLevel + conMod);
  return level1Hp + (lvl - 1) * hpPerSubsequentLevel;
}
