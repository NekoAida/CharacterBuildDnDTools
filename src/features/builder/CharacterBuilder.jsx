import React from 'react';
import { PageLayout } from '../../components/layout/PageLayout.jsx';
import { useUIStore } from '../../stores/useUIStore.js';
import { BuilderHeader } from './components/BuilderHeader.jsx';
import { PointBuyBanner } from './components/PointBuyBanner.jsx';
import { AbilityScoreGrid } from './components/AbilityScoreGrid.jsx';
import { CombatStats } from './components/CombatStats.jsx';
import { SavingThrowsList } from './components/SavingThrowsList.jsx';
import { SkillsList } from './components/SkillsList.jsx';
import { InventoryTab } from './components/InventoryTab.jsx';
import { FeaturesTab } from './components/FeaturesTab.jsx';
import { SpellsTab } from './components/SpellsTab.jsx';
import styles from './CharacterBuilder.module.css';

export function CharacterBuilder() {
  const activeTab = useUIStore((s) => s.activeBuilderTab);
  const setActiveTab = useUIStore((s) => s.setActiveBuilderTab);

  return (
    <PageLayout maxWidth="1300px">
      <div className={styles.builderContainer}>
        {/* Main Interactive Header (Always visible) */}
        <BuilderHeader />

        {/* Tab Navigation Navigation Bar */}
        <nav className={styles.tabNav}>
          <button
            type="button"
            className={`${styles.tabBtn} ${activeTab === 'details' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('details')}
          >
            👤 Ability Scores & Skills
          </button>
          <button
            type="button"
            className={`${styles.tabBtn} ${activeTab === 'inventory' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('inventory')}
          >
            🎒 Inventory & Coins
          </button>
          <button
            type="button"
            className={`${styles.tabBtn} ${activeTab === 'features' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('features')}
          >
            ✨ Features & Traits
          </button>
          <button
            type="button"
            className={`${styles.tabBtn} ${activeTab === 'spells' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('spells')}
          >
            📖 Spells
          </button>
        </nav>

        {/* Tab Content Panes */}
        <div className={styles.tabContent}>
          {activeTab === 'details' && (
            <div className={styles.detailsPane}>
              <PointBuyBanner />
              <AbilityScoreGrid />
              <CombatStats />
              
              <div className={styles.skillsAndSavesRow}>
                <div className={styles.colSaves}>
                  <SavingThrowsList />
                </div>
                <div className={styles.colSkills}>
                  <SkillsList />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inventory' && <InventoryTab />}
          {activeTab === 'features' && <FeaturesTab />}
          {activeTab === 'spells' && <SpellsTab />}
        </div>
      </div>
    </PageLayout>
  );
}
