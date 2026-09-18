import React from 'react';
import { useCharacterStore } from '../../../stores/useCharacterStore.js';
import { getClass } from '../../../data/index.js';
import styles from './SpellsTab.module.css';

export function SpellsTab() {
  const classId = useCharacterStore((s) => s.classId);
  const currentClass = getClass(classId);

  // In D&D 2024, Barbarians are martial characters without inherent spellcasting
  const hasSpellcasting = classId === 'wizard' || classId === 'cleric' || classId === 'bard' || classId === 'druid' || classId === 'sorcerer' || classId === 'warlock';

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h3 className={styles.title}>Spellcasting</h3>
        {hasSpellcasting ? (
          <div>Spellcasting slots and spellbook available for magical classes.</div>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>⚔️</span>
            <h4>No Spellcasting Available</h4>
            <p>
              {currentClass?.name || 'This class'} relies on martial prowess, rage, and combat masteries rather than spellcasting slots.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
