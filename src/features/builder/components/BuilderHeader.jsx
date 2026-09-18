import React from 'react';
import { useCharacterStore } from '../../../stores/useCharacterStore.js';
import { CLASS_LIST, SPECIES_LIST, BACKGROUND_LIST, getClass } from '../../../data/index.js';
import { Button } from '../../../components/common/Button.jsx';
import { exportCharacterToJson, importCharacterFromJson } from '../../../utils/fileIO.js';
import styles from './BuilderHeader.module.css';

export function BuilderHeader() {
  // Fine-grained subscriptions: only re-render this header when these fields change
  const name = useCharacterStore((s) => s.name);
  const level = useCharacterStore((s) => s.level);
  const classId = useCharacterStore((s) => s.classId);
  const speciesId = useCharacterStore((s) => s.speciesId);
  const backgroundId = useCharacterStore((s) => s.backgroundId);
  const subclassId = useCharacterStore((s) => s.subclassId);

  const setName = useCharacterStore((s) => s.setName);
  const setLevel = useCharacterStore((s) => s.setLevel);
  const setClass = useCharacterStore((s) => s.setClass);
  const setSpecies = useCharacterStore((s) => s.setSpecies);
  const setBackground = useCharacterStore((s) => s.setBackground);
  const setSubclass = useCharacterStore((s) => s.setSubclass);
  const resetCharacter = useCharacterStore((s) => s.resetCharacter);
  const importCharacter = useCharacterStore((s) => s.importCharacter);

  const currentClass = getClass(classId);
  const subclasses = currentClass?.subclasses ? Object.values(currentClass.subclasses) : [];

  const handleExport = () => {
    const fullState = useCharacterStore.getState();
    exportCharacterToJson(fullState);
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await importCharacterFromJson(file);
      importCharacter(data);
      alert('Character loaded successfully!');
    } catch (err) {
      alert('Failed to import file: ' + err.message);
    }
    e.target.value = '';
  };

  return (
    <header className={styles.header}>
      <div className={styles.topRow}>
        <div className={styles.nameBlock}>
          <input
            type="text"
            className={styles.nameInput}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Character Name"
          />
        </div>

        <div className={styles.actionButtons}>
          <label className={styles.fileInputLabel}>
            📥 Import JSON
            <input type="file" accept=".json" onChange={handleImportFile} style={{ display: 'none' }} />
          </label>
          <Button variant="secondary" size="sm" onClick={handleExport}>
            📤 Export JSON
          </Button>
          <Button variant="danger" size="sm" onClick={() => {
            if (window.confirm('Reset this character to default? All local changes will be cleared.')) {
              resetCharacter();
            }
          }}>
            ↺ Reset
          </Button>
        </div>
      </div>

      <div className={styles.selectRow}>
        {/* Species Select */}
        <div className={styles.selectGroup}>
          <label>SPECIES</label>
          <select value={speciesId} onChange={(e) => setSpecies(e.target.value)}>
            {SPECIES_LIST.map((sp) => (
              <option key={sp.id} value={sp.id}>{sp.name}</option>
            ))}
          </select>
        </div>

        {/* Class Select */}
        <div className={styles.selectGroup}>
          <label>CLASS</label>
          <select value={classId} onChange={(e) => setClass(e.target.value)}>
            {CLASS_LIST.map((cls) => (
              <option key={cls.id} value={cls.id}>{cls.name}</option>
            ))}
          </select>
        </div>

        {/* Level Select */}
        <div className={styles.selectGroup}>
          <label>LEVEL</label>
          <select value={level} onChange={(e) => setLevel(Number(e.target.value))}>
            {Array.from({ length: 20 }, (_, i) => i + 1).map((lvl) => (
              <option key={lvl} value={lvl}>Level {lvl}</option>
            ))}
          </select>
        </div>

        {/* Subclass Select (Unlocked only at Level 3+) */}
        <div className={styles.selectGroup}>
          <label>
            SUBCLASS {level < 3 && <span className={styles.lockedHint}>(Lvl 3+)</span>}
          </label>
          <select
            value={subclassId}
            disabled={level < 3 || subclasses.length === 0}
            onChange={(e) => setSubclass(e.target.value)}
            className={level < 3 ? styles.disabledSelect : ''}
          >
            <option value="">
              {level < 3 ? 'Unlocks at Level 3' : '-- Choose Subclass --'}
            </option>
            {subclasses.map((sub) => (
              <option key={sub.id} value={sub.id}>{sub.name}</option>
            ))}
          </select>
        </div>

        {/* Background Select */}
        <div className={styles.selectGroup}>
          <label>BACKGROUND</label>
          <select value={backgroundId} onChange={(e) => setBackground(e.target.value)}>
            {BACKGROUND_LIST.map((bg) => (
              <option key={bg.id} value={bg.id}>{bg.name}</option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
