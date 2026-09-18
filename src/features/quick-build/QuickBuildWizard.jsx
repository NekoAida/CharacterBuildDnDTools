import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCharacterStore } from '../../stores/useCharacterStore.js';
import { useUIStore } from '../../stores/useUIStore.js';
import {
  CLASS_LIST,
  SPECIES_LIST,
  BACKGROUND_LIST,
  getClass,
  getSpecies,
  getBackground,
  SUGGESTED_NAMES,
  getRandomName
} from '../../data/index.js';
import { Button } from '../../components/common/Button.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import styles from './QuickBuild.module.css';

export function QuickBuildWizard() {
  const navigate = useNavigate();
  const loadQuickBuild = useCharacterStore((s) => s.loadQuickBuild);

  // Local Wizard Selection State
  const [selectedClassId, setSelectedClassId] = useState('barbarian');
  const [selectedSpeciesId, setSelectedSpeciesId] = useState('human');
  const [selectedBgId, setSelectedBgId] = useState('soldier');
  const [charName, setCharName] = useState('Valeros');
  const [searchQuery, setSearchQuery] = useState('');

  // UI state from store
  const qbScreen = useUIStore((s) => s.qbScreen);
  const qbCategory = useUIStore((s) => s.qbCategory);
  const qbDetailId = useUIStore((s) => s.qbDetailId);
  const setQbScreen = useUIStore((s) => s.setQbScreen);
  const openQbCategory = useUIStore((s) => s.openQbCategory);
  const openQbDetail = useUIStore((s) => s.openQbDetail);
  const backFromQbDetail = useUIStore((s) => s.backFromQbDetail);
  const backToQbMain = useUIStore((s) => s.backToQbMain);

  // Lookups
  const selectedClass = getClass(selectedClassId);
  const selectedSpecies = getSpecies(selectedSpeciesId);
  const selectedBg = getBackground(selectedBgId);

  const isComplete = Boolean(selectedClassId && selectedSpeciesId && selectedBgId);

  const handleFinish = () => {
    if (!isComplete) return;
    loadQuickBuild({
      name: charName.trim() || 'Adventurer',
      classId: selectedClassId,
      speciesId: selectedSpeciesId,
      backgroundId: selectedBgId
    });
    navigate('/builder');
  };

  const handleSelectDetailItem = () => {
    if (qbCategory === 'class') setSelectedClassId(qbDetailId);
    if (qbCategory === 'species') setSelectedSpeciesId(qbDetailId);
    if (qbCategory === 'background') setSelectedBgId(qbDetailId);
    backToQbMain();
  };

  // -------------------------------------------------------------
  // SCREEN 3: DETAIL VIEW
  // -------------------------------------------------------------
  if (qbScreen === 3 && qbDetailId) {
    let detailItem = null;
    if (qbCategory === 'class') detailItem = getClass(qbDetailId);
    if (qbCategory === 'species') detailItem = getSpecies(qbDetailId);
    if (qbCategory === 'background') detailItem = getBackground(qbDetailId);

    if (!detailItem) {
      return (
        <div className={styles.screenContainer}>
          <p>Item not found.</p>
          <Button onClick={backFromQbDetail}>Back</Button>
        </div>
      );
    }

    return (
      <div className={styles.screenContainer}>
        <div className={styles.topbar}>
          <Button variant="secondary" onClick={backFromQbDetail}>← Back to List</Button>
          <Button variant="gold" onClick={handleSelectDetailItem}>
            SELECT {detailItem.name.toUpperCase()}
          </Button>
        </div>

        <div className={styles.detailScreen}>
          <div className={styles.detailHero}>
            <div>
              <span className={styles.detailSource}>{detailItem.source || "PLAYER'S HANDBOOK"}</span>
              <h1 className={styles.detailName}>{detailItem.name}</h1>
              {detailItem.tagline && <p className={styles.detailTagline}>{detailItem.tagline}</p>}
              <div className={styles.detailTags}>
                <Badge variant="gold">2024 CORE</Badge>
                {detailItem.primaryAbility && <Badge variant="blue">{detailItem.primaryAbility}</Badge>}
                {detailItem.hitDie && <Badge variant="green">Hit Die: {detailItem.hitDie}</Badge>}
              </div>
            </div>
          </div>

          <div className={styles.detailBody}>
            <section className={styles.detailSection}>
              <h3>Overview</h3>
              <p>{detailItem.description}</p>
            </section>

            {detailItem.highlights && (
              <section className={styles.detailSection}>
                <h3>Playstyle Highlights</h3>
                <ul className={styles.bulletList}>
                  {detailItem.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </section>
            )}

            {detailItem.startingFeatures && (
              <section className={styles.detailSection}>
                <h3>Starting Features</h3>
                <div className={styles.featuresList}>
                  {detailItem.startingFeatures.map((feat, i) => (
                    <div key={i} className={styles.featureCard}>
                      <h4>{feat.name}</h4>
                      <p>{feat.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {detailItem.traits && (
              <section className={styles.detailSection}>
                <h3>Species Traits</h3>
                <div className={styles.featuresList}>
                  {detailItem.traits.map((t, i) => (
                    <div key={i} className={styles.featureCard}>
                      <h4>{t.name}</h4>
                      <p>{t.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {detailItem.subclasses && (
              <section className={styles.detailSection}>
                <h3>Subclasses (Unlocked at Level 3)</h3>
                <div className={styles.subclassGrid}>
                  {Object.values(detailItem.subclasses).map((sub) => (
                    <div key={sub.id} className={styles.subclassCard}>
                      <h4>{sub.name}</h4>
                      <p className={styles.subTagline}>{sub.tagline}</p>
                      <p className={styles.subDesc}>{sub.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // SCREEN 2: SELECTION LIST
  // -------------------------------------------------------------
  if (qbScreen === 2) {
    let items = [];
    let title = '';
    if (qbCategory === 'class') {
      items = CLASS_LIST;
      title = 'Choose a Class';
    } else if (qbCategory === 'species') {
      items = SPECIES_LIST;
      title = 'Choose a Species';
    } else {
      items = BACKGROUND_LIST;
      title = 'Choose a Background';
    }

    const filteredItems = items.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className={styles.screenContainer}>
        <div className={styles.topbar}>
          <Button variant="secondary" onClick={backToQbMain}>← Back to Story</Button>
        </div>

        <div className={styles.listHeader}>
          <span className={styles.listLabel}>QUICK BUILD</span>
          <h1 className={styles.listTitle}>{title}</h1>
        </div>

        <div className={styles.filtersBar}>
          <div className={styles.searchBox}>
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search options..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </div>

        <div className={styles.cardGrid}>
          {filteredItems.map((item) => {
            const isCurrentlyChosen =
              (qbCategory === 'class' && selectedClassId === item.id) ||
              (qbCategory === 'species' && selectedSpeciesId === item.id) ||
              (qbCategory === 'background' && selectedBgId === item.id);

            return (
              <div
                key={item.id}
                className={`${styles.selectionItemCard} ${isCurrentlyChosen ? styles.itemChosen : ''}`}
                onClick={() => openQbDetail(qbCategory, item.id)}
              >
                <div className={styles.itemCardHeader}>
                  <h3 className={styles.itemCardTitle}>{item.name}</h3>
                  {isCurrentlyChosen && <Badge variant="gold">CURRENTLY SELECTED</Badge>}
                </div>
                <p className={styles.itemCardDesc}>{item.description}</p>
                <div className={styles.itemCardFooter}>
                  <Button variant="outline" size="sm">Learn More &rarr;</Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // SCREEN 1: MAIN LANDING ("Start Your Story...")
  // -------------------------------------------------------------
  return (
    <div className={styles.screenContainer}>
      <div className={styles.topbar}>
        <Link to="/">
          <Button variant="secondary">← Back to Home</Button>
        </Link>
        <Button
          variant="gold"
          size="lg"
          disabled={!isComplete}
          onClick={handleFinish}
        >
          CREATE CHARACTER &rarr;
        </Button>
      </div>

      <div className={styles.heroLayout}>
        <div className={styles.heroLeft}>
          <div className={styles.heroLabel}>READY, SET,</div>
          <h1 className={styles.heroTitle}>Start your story...</h1>
          <p className={styles.heroSubtitle}>
            Your character is a combination of a Class, a Background, and a Species.
          </p>

          <div className={styles.cardSelectGrid}>
            {/* Class Card */}
            <div
              className={`${styles.selectCard} ${selectedClass ? styles.cardActive : ''}`}
              onClick={() => openQbCategory('class')}
            >
              <div className={styles.selectCardContent}>
                <span className={styles.cardLabel}>CHOOSE</span>
                <h3 className={styles.cardTitle}>Class</h3>
                <p className={styles.cardDesc}>
                  {selectedClass ? selectedClass.tagline : 'What are your vocations, special talents, and tactics?'}
                </p>
                {selectedClass && (
                  <div className={styles.chosenBadge}>✓ {selectedClass.name}</div>
                )}
              </div>
            </div>

            {/* Species Card */}
            <div
              className={`${styles.selectCard} ${selectedSpecies ? styles.cardActive : ''}`}
              onClick={() => openQbCategory('species')}
            >
              <div className={styles.selectCardContent}>
                <span className={styles.cardLabel}>CHOOSE</span>
                <h3 className={styles.cardTitle}>Species</h3>
                <p className={styles.cardDesc}>
                  {selectedSpecies ? selectedSpecies.name : 'Who are your ancestors? What traits do you inherit?'}
                </p>
                {selectedSpecies && (
                  <div className={styles.chosenBadge}>✓ {selectedSpecies.name}</div>
                )}
              </div>
            </div>

            {/* Background Card */}
            <div
              className={`${styles.selectCard} ${styles.fullWidth} ${selectedBg ? styles.cardActive : ''}`}
              onClick={() => openQbCategory('background')}
            >
              <div className={styles.selectCardContent}>
                <span className={styles.cardLabel}>CHOOSE</span>
                <h3 className={styles.cardTitle}>Background</h3>
                <p className={styles.cardDesc}>
                  {selectedBg ? `${selectedBg.name} (${selectedBg.feat})` : 'How did you spend the years leading up to adventure?'}
                </p>
                {selectedBg && (
                  <div className={styles.chosenBadge}>✓ {selectedBg.name}</div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Hero: Portrait & Name */}
        <div className={styles.heroRight}>
          <div className={styles.portraitFrame}>
            <div className={styles.portraitInner}>
              <span className={styles.portraitPlaceholder}>🛡️</span>
            </div>
          </div>

          <div className={styles.nameSection}>
            <label className={styles.nameLabel}>CHARACTER NAME</label>
            <div className={styles.nameInputRow}>
              <input
                type="text"
                className={styles.nameInput}
                value={charName}
                placeholder="Choose a Name"
                onChange={(e) => setCharName(e.target.value)}
              />
              <Button
                variant="icon"
                title="Roll random name"
                onClick={() => setCharName(getRandomName())}
              >
                🎲
              </Button>
            </div>

            <div className={styles.suggestedNamesContainer}>
              <span className={styles.suggestedLabel}>Suggested Names:</span>
              <div className={styles.namePills}>
                {SUGGESTED_NAMES.slice(0, 6).map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={styles.namePill}
                    onClick={() => setCharName(n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
