import React from 'react';
import { useCharacterStore, selectAllFinalScores } from '../../../stores/useCharacterStore.js';
import { SKILLS } from '../../../data/skills.js';
import { getModifier, formatModifier, getProficiencyBonus } from '../../../utils/dndMath.js';
import styles from './SkillsList.module.css';

export function SkillsList() {
  const level = useCharacterStore((s) => s.level);
  const proficientSkills = useCharacterStore((s) => s.proficientSkills);
  const toggleSkillProficiency = useCharacterStore((s) => s.toggleSkillProficiency);
  const scores = useCharacterStore(selectAllFinalScores);

  const profBonus = getProficiencyBonus(level);

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <h3 className={styles.header}>Skills</h3>
        <span className={styles.headerSub}>Click circle to toggle proficiency</span>
      </div>

      <div className={styles.skillsGrid}>
        {SKILLS.map((skill) => {
          const isProf = proficientSkills.includes(skill.id);
          const abilityMod = getModifier(scores[skill.ability]);
          const totalBonus = isProf ? abilityMod + profBonus : abilityMod;

          return (
            <div
              key={skill.id}
              className={`${styles.skillRow} ${isProf ? styles.proficientRow : ''}`}
              onClick={() => toggleSkillProficiency(skill.id)}
            >
              <div className={styles.leftCol}>
                <span className={isProf ? styles.profDotFilled : styles.profDotEmpty}>
                  {isProf ? '●' : '○'}
                </span>
                <span className={styles.skillName}>{skill.name}</span>
                <span className={styles.abilityTag}>{skill.ability.toUpperCase()}</span>
              </div>
              <span className={styles.bonusValue}>{formatModifier(totalBonus)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
