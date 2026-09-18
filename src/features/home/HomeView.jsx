import React from 'react';
import { Link } from 'react-router-dom';
import { PageLayout } from '../../components/layout/PageLayout.jsx';
import { Button } from '../../components/common/Button.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import styles from './HomeView.module.css';

const CLASS_TILES = [
  { id: 'barbarian', name: 'Barbarian', icon: '🪓', desc: 'Primal warriors powered by rage', ready: true },
  { id: 'bard', name: 'Bard', icon: '🎵', desc: 'Masters of song, speech, and magic', ready: false },
  { id: 'cleric', name: 'Cleric', icon: '✨', desc: 'Miraculous priests wielding divine power', ready: false },
  { id: 'druid', name: 'Druid', icon: '🌿', desc: 'Priests of the Old Faith wielding primal magic', ready: false },
  { id: 'fighter', name: 'Fighter', icon: '⚔️', desc: 'Masters of martial combat and weapons', ready: false },
  { id: 'monk', name: 'Monk', icon: '👊', desc: 'Martial artists channeling mystical Ki', ready: false },
  { id: 'paladin', name: 'Paladin', icon: '🛡️', desc: 'Holy warriors bound by sacred oaths', ready: false },
  { id: 'ranger', name: 'Ranger', icon: '🏹', desc: 'Deadly hunters and protectors of the wild', ready: false },
  { id: 'rogue', name: 'Rogue', icon: '🗝️', desc: 'Masters of stealth, finesse, and vulnerability', ready: false },
  { id: 'sorcerer', name: 'Sorcerer', icon: '🔥', desc: 'Spellcasters who carry innate magical power', ready: false },
  { id: 'warlock', name: 'Warlock', icon: '🔮', desc: 'Wielders of magic derived from otherworldly patrons', ready: false },
  { id: 'wizard', name: 'Wizard', icon: '📖', desc: 'Scholarly magic-users mastering the arcane', ready: false },
];

export function HomeView() {
  return (
    <PageLayout>
      <div className={styles.hero}>
        <div className={styles.heroBadge}>
          <Badge variant="gold">D&D 5E 2024 PLAYER'S HANDBOOK</Badge>
        </div>
        <h1 className={styles.heroTitle}>D&D Character Tools</h1>
        <p className={styles.heroSubtitle}>
          Build, customize, and manage your ready-to-play characters with 2024 rules, Point Buy calculations, and live interactive sheets.
        </p>

        <div className={styles.heroActions}>
          <Link to="/quick-build">
            <Button variant="gold" size="lg">
              ⚡ Quick Build (Ready in Seconds)
            </Button>
          </Link>
          <Link to="/builder">
            <Button variant="outline" size="lg">
              🛠️ Advanced Character Sheet
            </Button>
          </Link>
        </div>
      </div>

      <section className={styles.compendiumSection}>
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>Classes Compendium</h2>
            <p className={styles.sectionDesc}>Explore features, hit dice, weapon masteries, and subclasses.</p>
          </div>
        </div>

        <div className={styles.classGrid}>
          {CLASS_TILES.map((cls) => (
            <Link
              key={cls.id}
              to={cls.ready ? `/compendium/classes/${cls.id}` : '#'}
              className={`${styles.classCard} ${!cls.ready ? styles.cardDisabled : ''}`}
            >
              <div className={styles.classIcon}>{cls.icon}</div>
              <div className={styles.classInfo}>
                <div className={styles.classNameRow}>
                  <h3 className={styles.className}>{cls.name}</h3>
                  {cls.ready ? (
                    <Badge variant="gold" size="sm">2024 PHB</Badge>
                  ) : (
                    <Badge variant="default" size="sm">Phase 2</Badge>
                  )}
                </div>
                <p className={styles.classDesc}>{cls.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
