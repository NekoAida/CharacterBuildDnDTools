import React from 'react';
import { useCharacterStore } from '../../../stores/useCharacterStore.js';
import { getClass, getSpecies, getBackground, getFeat } from '../../../data/index.js';
import { Badge } from '../../../components/common/Badge.jsx';
import styles from './FeaturesTab.module.css';

export function FeaturesTab() {
  const level = useCharacterStore((s) => s.level);
  const classId = useCharacterStore((s) => s.classId);
  const speciesId = useCharacterStore((s) => s.speciesId);
  const backgroundId = useCharacterStore((s) => s.backgroundId);
  const subclassId = useCharacterStore((s) => s.subclassId);

  const currentClass = getClass(classId);
  const currentSpecies = getSpecies(speciesId);
  const currentBackground = getBackground(backgroundId);

  // Filter class features up to current level
  const unlockedClassFeatures = (currentClass?.features || []).filter((f) => f.level <= level);

  // Subclass features
  const subclass = currentClass?.subclasses?.[subclassId];
  const unlockedSubclassFeatures = (subclass?.features || []).filter((f) => f.level <= level);

  return (
    <div className={styles.container}>
      {/* Background Feat */}
      {currentBackground && (
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Origin Feat ({currentBackground.name})</h3>
            <Badge variant="gold">BACKGROUND</Badge>
          </div>
          <div className={styles.featureCard}>
            <h4 className={styles.featureName}>{currentBackground.feat}</h4>
            <p className={styles.featureDesc}>Granted by your background upbringing.</p>
          </div>
        </section>
      )}

      {/* Species Traits */}
      {currentSpecies && (
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Species Traits ({currentSpecies.name})</h3>
            <Badge variant="blue">SPECIES</Badge>
          </div>
          <div className={styles.featureGrid}>
            {(currentSpecies.traits || []).map((trait, i) => (
              <div key={i} className={styles.featureCard}>
                <h4 className={styles.featureName}>{trait.name}</h4>
                <p className={styles.featureDesc}>{trait.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Class & Subclass Progression */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>
            Class Features ({currentClass?.name || 'Class'} - Level {level})
          </h3>
          <Badge variant="gold">CLASS</Badge>
        </div>

        <div className={styles.featureGrid}>
          {unlockedClassFeatures.map((f, i) => (
            <div key={i} className={styles.featureCard}>
              <div className={styles.featureMeta}>
                <span className={styles.levelBadge}>Level {f.level}</span>
                <h4 className={styles.featureName}>{f.name}</h4>
              </div>
              {f.description && <p className={styles.featureDesc}>{f.description}</p>}
              <div className={styles.traitsPillRow}>
                {f.rages !== undefined && <span className={styles.pill}>Rages: {f.rages}</span>}
                {f.rageDamage && <span className={styles.pill}>Rage Dmg: {f.rageDamage}</span>}
                {f.weaponMastery && <span className={styles.pill}>Mastery: {f.weaponMastery}</span>}
              </div>
            </div>
          ))}

          {/* Subclass Features */}
          {unlockedSubclassFeatures.map((f, i) => (
            <div key={`sub-${i}`} className={`${styles.featureCard} ${styles.subclassCard}`}>
              <div className={styles.featureMeta}>
                <span className={styles.subclassBadge}>Subclass • Lvl {f.level}</span>
                <h4 className={styles.featureName}>{f.name}</h4>
              </div>
              <p className={styles.featureDesc}>{f.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
