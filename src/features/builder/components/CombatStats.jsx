import React from 'react';
import { useCharacterStore, selectAllFinalScores } from '../../../stores/useCharacterStore.js';
import { getClass } from '../../../data/index.js';
import { getModifier, formatModifier, getProficiencyBonus, calculateHitPoints } from '../../../utils/dndMath.js';
import styles from './CombatStats.module.css';

export function CombatStats() {
  const level = useCharacterStore((s) => s.level);
  const classId = useCharacterStore((s) => s.classId);
  const scores = useCharacterStore(selectAllFinalScores);

  const currentClass = getClass(classId);
  const dexMod = getModifier(scores.dex);
  const conMod = getModifier(scores.con);
  const profBonus = getProficiencyBonus(level);

  // HP calculation
  const hitDieMax = currentClass?.hpBase || 10;
  const maxHp = calculateHitPoints(hitDieMax, conMod, level);

  // AC calculation (Barbarian Unarmored Defense: 10 + DEX + CON)
  const isBarbarian = classId === 'barbarian';
  const armorClass = isBarbarian ? 10 + dexMod + conMod : 10 + dexMod;

  return (
    <div className={styles.container}>
      {/* Initiative */}
      <div className={styles.statShield}>
        <span className={styles.shieldLabel}>INITIATIVE</span>
        <span className={styles.shieldValue}>{formatModifier(dexMod)}</span>
      </div>

      {/* Armor Class */}
      <div className={`${styles.statShield} ${styles.armorShield}`}>
        <span className={styles.shieldLabel}>ARMOR CLASS</span>
        <span className={styles.shieldValue}>{armorClass}</span>
        {isBarbarian && <span className={styles.shieldSub}>Unarmored</span>}
      </div>

      {/* Proficiency Bonus */}
      <div className={styles.statShield}>
        <span className={styles.shieldLabel}>PROFICIENCY</span>
        <span className={styles.shieldValue}>+{profBonus}</span>
      </div>

      {/* Hit Points */}
      <div className={styles.hpBox}>
        <div className={styles.hpHeader}>
          <span className={styles.hpLabel}>HIT POINTS</span>
          <span className={styles.hpMax}>Max: {maxHp}</span>
        </div>
        <div className={styles.hpDisplay}>
          <span className={styles.hpCurrent}>{maxHp}</span>
          <span className={styles.hpDivider}>/</span>
          <span className={styles.hpTotal}>{maxHp}</span>
        </div>
      </div>

      {/* Hit Dice */}
      <div className={styles.hpBox}>
        <div className={styles.hpHeader}>
          <span className={styles.hpLabel}>HIT DICE</span>
          <span className={styles.hpMax}>Die: {currentClass?.hitDie || 'd10'}</span>
        </div>
        <div className={styles.hpDisplay}>
          <span className={styles.hpCurrent}>{level}{currentClass?.hitDie || 'd10'}</span>
        </div>
      </div>
    </div>
  );
}
