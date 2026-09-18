import React from 'react';
import { useCharacterStore } from '../../../stores/useCharacterStore.js';
import { calculateRemainingPoints, calculateTotalPointsSpent, MAX_POINT_BUY_POINTS } from '../../../utils/pointBuy.js';
import styles from './PointBuyBanner.module.css';

export function PointBuyBanner() {
  const baseStats = useCharacterStore((s) => s.baseStats);
  const remainingPoints = calculateRemainingPoints(baseStats);
  const spentPoints = calculateTotalPointsSpent(baseStats);

  const isExact = remainingPoints === 0;
  const isOver = remainingPoints < 0;

  return (
    <div className={`${styles.banner} ${isOver ? styles.overBudget : isExact ? styles.exactBudget : ''}`}>
      <div className={styles.infoCol}>
        <span className={styles.title}>ABILITY POINT BUY (D&D 2024)</span>
        <span className={styles.desc}>
          Budget: {MAX_POINT_BUY_POINTS} Points • Base scores range from 8 to 15.
        </span>
      </div>

      <div className={styles.badgeCol}>
        <div className={styles.pointsBadge}>
          <span className={styles.badgeLabel}>POINTS REMAINING</span>
          <span className={styles.badgeValue}>{remainingPoints}</span>
        </div>
      </div>
    </div>
  );
}
