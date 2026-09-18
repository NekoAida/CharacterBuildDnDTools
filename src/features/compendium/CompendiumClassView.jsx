import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PageLayout } from '../../components/layout/PageLayout.jsx';
import { getClass } from '../../data/classes/index.js';
import { useCharacterStore } from '../../stores/useCharacterStore.js';
import { Button } from '../../components/common/Button.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import styles from './CompendiumClassView.module.css';

export function CompendiumClassView() {
  const { classId } = useParams();
  const navigate = useNavigate();
  const setClass = useCharacterStore((s) => s.setClass);
  const currentClass = getClass(classId);

  if (!currentClass) {
    return (
      <PageLayout>
        <div className={styles.container}>
          <h2>Class Not Found</h2>
          <p>The requested class "{classId}" is not currently in the compendium.</p>
          <Link to="/">
            <Button variant="secondary">Back to Home</Button>
          </Link>
        </div>
      </PageLayout>
    );
  }

  const handleBuildThisClass = () => {
    setClass(currentClass.id);
    navigate('/builder');
  };

  return (
    <PageLayout maxWidth="1100px">
      <div className={styles.container}>
        {/* Navigation Breadcrumb */}
        <nav className={styles.breadcrumb}>
          <Link to="/">Home</Link>
          <span className={styles.separator}>›</span>
          <span>Classes</span>
          <span className={styles.separator}>›</span>
          <span className={styles.current}>{currentClass.name}</span>
        </nav>

        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerTitleRow}>
            <span className={styles.icon}>{currentClass.icon}</span>
            <div>
              <h1 className={styles.title}>{currentClass.name}</h1>
              <p className={styles.subtitle}>{currentClass.tagline}</p>
            </div>
          </div>
          <Button variant="gold" size="lg" onClick={handleBuildThisClass}>
            ⚡ Build a {currentClass.name}
          </Button>
        </header>

        {/* Description Section */}
        <section className={styles.section}>
          <p className={styles.descText}>{currentClass.description}</p>
        </section>

        {/* Core Traits Table */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Core {currentClass.name} Traits</h2>
          <table className={styles.table}>
            <tbody>
              <tr>
                <th>Primary Ability</th>
                <td>{currentClass.primaryAbility}</td>
              </tr>
              <tr>
                <th>Hit Point Die</th>
                <td>{currentClass.hitDie} per {currentClass.name} level</td>
              </tr>
              <tr>
                <th>Saving Throw Proficiencies</th>
                <td>{currentClass.savingThrows.map(s => s.toUpperCase()).join(' and ')}</td>
              </tr>
              <tr>
                <th>Skill Proficiencies</th>
                <td>Choose {currentClass.skillChoices.amount}: {currentClass.skillChoices.options.join(', ')}</td>
              </tr>
              <tr>
                <th>Weapon Proficiencies</th>
                <td>{currentClass.weaponProficiencies.join(', ')}</td>
              </tr>
              <tr>
                <th>Armor Training</th>
                <td>{currentClass.armorTraining.join(', ')}</td>
              </tr>
              <tr>
                <th>Starting Equipment</th>
                <td>
                  <strong>Option A:</strong> {currentClass.startingEquipment.optionA.join(', ')}<br />
                  <strong>Option B:</strong> {currentClass.startingEquipment.optionB}
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Features Table (1-20) */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{currentClass.name} Features Progression</h2>
          <div className={styles.tableWrapper}>
            <table className={`${styles.table} ${styles.progressionTable}`}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'center' }}>Level</th>
                  <th style={{ textAlign: 'center' }}>PB</th>
                  <th>Class Features</th>
                  {currentClass.features[0]?.rages !== undefined && (
                    <th style={{ textAlign: 'center' }}>Rages</th>
                  )}
                  {currentClass.features[0]?.rageDamage !== undefined && (
                    <th style={{ textAlign: 'center' }}>Rage Dmg</th>
                  )}
                  {currentClass.features[0]?.weaponMastery !== undefined && (
                    <th style={{ textAlign: 'center' }}>Mastery</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {currentClass.features.map((f) => (
                  <tr key={f.level}>
                    <td style={{ textAlign: 'center', fontWeight: 700 }}>{f.level}</td>
                    <td style={{ textAlign: 'center' }}>{f.profBonus}</td>
                    <td>{f.name}</td>
                    {f.rages !== undefined && (
                      <td style={{ textAlign: 'center' }}>{f.rages === 99 ? '∞' : f.rages}</td>
                    )}
                    {f.rageDamage !== undefined && (
                      <td style={{ textAlign: 'center' }}>{f.rageDamage}</td>
                    )}
                    {f.weaponMastery !== undefined && (
                      <td style={{ textAlign: 'center' }}>{f.weaponMastery}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Subclasses */}
        {currentClass.subclasses && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{currentClass.name} Subclasses (Level 3+)</h2>
            <div className={styles.subclassGrid}>
              {Object.values(currentClass.subclasses).map((sub) => (
                <div key={sub.id} className={styles.subclassCard}>
                  <h3 className={styles.subclassName}>{sub.name}</h3>
                  <span className={styles.subclassTagline}>{sub.tagline}</span>
                  <p className={styles.subclassDesc}>{sub.description}</p>
                  <div className={styles.subclassFeaturesList}>
                    {sub.features.map((sf, idx) => (
                      <div key={idx} className={styles.subFeatureItem}>
                        <strong>Level {sf.level}: {sf.name}</strong> — {sf.description}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </PageLayout>
  );
}
