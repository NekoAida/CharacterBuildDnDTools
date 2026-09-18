import React from 'react';
import { useCharacterStore } from '../../../stores/useCharacterStore.js';
import { ABILITY_NAMES, ABILITY_LABELS, canIncrementStat, canDecrementStat } from '../../../utils/pointBuy.js';
import { getModifier, formatModifier } from '../../../utils/dndMath.js';
import styles from './AbilityScoreGrid.module.css';

// Individual Ability Box component with fine-grained subscription
function AbilityBox({ ability }) {
  const baseScore = useCharacterStore((s) => s.baseStats[ability] ?? 8);
  const bgBonus = useCharacterStore((s) => s.backgroundBonus[ability] ?? 0);
  const baseStats = useCharacterStore((s) => s.baseStats);
  const incrementBaseStat = useCharacterStore((s) => s.incrementBaseStat);
  const decrementBaseStat = useCharacterStore((s) => s.decrementBaseStat);

  const totalScore = baseScore + bgBonus;
  const modifier = getModifier(totalScore);
  const canInc = canIncrementStat(baseStats, ability);
  const canDec = canDecrementStat(baseStats, ability);

  return (
    <div className={styles.abilityBox}>
      <span className={styles.abilityLabel}>{ABILITY_LABELS[ability].toUpperCase()}</span>
      
      <div className={styles.modifierDisplay}>
        {formatModifier(modifier)}
      </div>

      <div className={styles.scoreRow}>
        <div className={styles.totalScore}>
          <span className={styles.scoreNumber}>{totalScore}</span>
          <span className={styles.scoreSub}>TOTAL</span>
        </div>

        <div className={styles.pointBuyControls}>
          <div className={styles.baseLabel}>
            Base: {baseScore}
            {bgBonus > 0 && <span className={styles.bgBonusTag}>+{bgBonus}</span>}
          </div>
          <div className={styles.btnGroup}>
            <button
              type="button"
              className={styles.pointBtn}
              onClick={() => decrementBaseStat(ability)}
              disabled={!canDec}
              title="Decrease base score (-1)"
            >
              -
            </button>
            <button
              type="button"
              className={styles.pointBtn}
              onClick={() => incrementBaseStat(ability)}
              disabled={!canInc}
              title="Increase base score (+1)"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AbilityScoreGrid() {
  return (
    <div className={styles.grid}>
      {ABILITY_NAMES.map((ability) => (
        <AbilityBox key={ability} ability={ability} />
      ))}
    </div>
  );
}
