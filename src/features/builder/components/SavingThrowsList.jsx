import React from 'react';
import { useCharacterStore, selectAllFinalScores } from '../../../stores/useCharacterStore.js';
import { getClass } from '../../../data/index.js';
import { ABILITY_NAMES, ABILITY_LABELS } from '../../../utils/pointBuy.js';
import { getModifier, formatModifier, getProficiencyBonus } from '../../../utils/dndMath.js';
import styles from './SavingThrowsList.module.css';

export function SavingThrowsList() {
  const level = useCharacterStore((s) => s.level);
  const classId = useCharacterStore((s) => s.classId);
  const scores = useCharacterStore(selectAllFinalScores);

  const currentClass = getClass(classId);
  const profSaves = currentClass?.savingThrows || [];
  const profBonus = getProficiencyBonus(level);

  return (
    <div className={styles.container}>
      <h3 className={styles.header}>Saving Throws</h3>
      <div className={styles.list}>
        {ABILITY_NAMES.map((stat) => {
          const isProf = profSaves.includes(stat);
          const mod = getModifier(scores[stat]);
          const totalSave = isProf ? mod + profBonus : mod;

          return (
            <div
              key={stat}
              className={`${styles.row} ${isProf ? styles.proficientRow : ''}`}
            >
              <div className={styles.indicator}>
                <span className={isProf ? styles.profDotFilled : styles.profDotEmpty}>
                  {isProf ? '●' : '○'}
                </span>
                <span className={styles.statName}>{ABILITY_LABELS[stat]}</span>
              </div>
              <span className={styles.saveValue}>{formatModifier(totalSave)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
