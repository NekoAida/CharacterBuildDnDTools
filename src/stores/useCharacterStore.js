import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getClass } from '../data/classes/index.js';
import { getSpecies } from '../data/species/index.js';
import { getBackground } from '../data/backgrounds/index.js';
import {
  canIncrementStat,
  canDecrementStat,
  POINT_COST_TABLE,
  createDefaultBaseStats
} from '../utils/pointBuy.js';
import { calculateHitPoints } from '../utils/dndMath.js';

const INITIAL_CHARACTER_STATE = {
  name: 'Valeros',
  portrait: 'images/quickbuild/portrait-default.png',
  level: 1,
  classId: 'barbarian',
  speciesId: 'human',
  backgroundId: 'soldier',
  subclassId: '', // Unlocked at level >= 3

  // Core ability scores separated into Base (8-15) and Background Bonus
  baseStats: createDefaultBaseStats(),
  backgroundBonus: { str: 2, dex: 0, con: 1, int: 0, wis: 0, cha: 0 },

  // Proficiencies
  proficientSkills: ['athletics', 'intimidation', 'perception'],

  // Equipment & Inventory
  equipmentOption: 'optionA',
  inventory: [
    { id: '1', name: 'Greataxe', quantity: 1, type: 'Weapon' },
    { id: '2', name: 'Handaxe', quantity: 4, type: 'Weapon' },
    { id: '3', name: "Explorer's Pack", quantity: 1, type: 'Gear' }
  ],
  currency: {
    cp: 0,
    sp: 0,
    ep: 0,
    gp: 15,
    pp: 0
  },

  // Notes & Details
  notes: ''
};

export const useCharacterStore = create(
  persist(
    (set, get) => ({
      ...INITIAL_CHARACTER_STATE,

      // --- Actions ---
      setName: (name) => set({ name }),
      setPortrait: (portrait) => set({ portrait }),

      setLevel: (level) => {
        const lvl = Math.max(1, Math.min(20, Number(level) || 1));
        set((state) => ({
          level: lvl,
          // Lock/clear subclass if level drops below 3
          subclassId: lvl >= 3 ? state.subclassId : ''
        }));
      },

      setSubclass: (subclassId) => {
        const { level } = get();
        if (level >= 3) {
          set({ subclassId });
        }
      },

      setClass: (classId) => {
        const cls = getClass(classId);
        if (!cls) return;

        set((state) => {
          // Auto-load starting equipment from class if option A selected
          const startingItems = cls.startingEquipment?.optionA?.map((item, idx) => ({
            id: `item-${idx}`,
            name: item,
            quantity: 1,
            type: 'Equipment'
          })) || [];

          return {
            classId,
            subclassId: state.level >= 3 ? state.subclassId : '',
            inventory: startingItems,
            currency: {
              ...state.currency,
              gp: cls.quickGold || 15
            }
          };
        });
      },

      setSpecies: (speciesId) => {
        const sp = getSpecies(speciesId);
        if (!sp) return;
        set({ speciesId });
      },

      setBackground: (backgroundId) => {
        const bg = getBackground(backgroundId);
        if (!bg) return;

        set((state) => {
          // Distribute background bonuses according to background quick distribution
          const newBonuses = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
          if (bg.quickAbilityScores) {
            for (const [stat, bonus] of Object.entries(bg.quickAbilityScores)) {
              newBonuses[stat] = bonus;
            }
          }

          // Add granted background skills to proficient skills
          const newSkills = Array.from(new Set([...state.proficientSkills, ...(bg.grantedSkills || [])]));

          return {
            backgroundId,
            backgroundBonus: newBonuses,
            proficientSkills: newSkills
          };
        });
      },

      // --- Point Buy / Base Stats Actions ---
      incrementBaseStat: (stat) => {
        const { baseStats } = get();
        if (canIncrementStat(baseStats, stat)) {
          set({
            baseStats: {
              ...baseStats,
              [stat]: baseStats[stat] + 1
            }
          });
        }
      },

      decrementBaseStat: (stat) => {
        const { baseStats } = get();
        if (canDecrementStat(baseStats, stat)) {
          set({
            baseStats: {
              ...baseStats,
              [stat]: baseStats[stat] - 1
            }
          });
        }
      },

      setBaseStat: (stat, value) => {
        const val = Math.max(8, Math.min(15, Number(value) || 8));
        set((state) => ({
          baseStats: {
            ...state.baseStats,
            [stat]: val
          }
        }));
      },

      setBackgroundBonus: (stat, value) => {
        set((state) => ({
          backgroundBonus: {
            ...state.backgroundBonus,
            [stat]: Number(value) || 0
          }
        }));
      },

      // --- Proficiencies ---
      toggleSkillProficiency: (skillId) => {
        set((state) => {
          const exists = state.proficientSkills.includes(skillId);
          return {
            proficientSkills: exists
              ? state.proficientSkills.filter(s => s !== skillId)
              : [...state.proficientSkills, skillId]
          };
        });
      },

      // --- Currency & Inventory ---
      setCurrency: (type, amount) => {
        set((state) => ({
          currency: {
            ...state.currency,
            [type]: Math.max(0, Number(amount) || 0)
          }
        }));
      },

      addItem: (item) => {
        set((state) => ({
          inventory: [...state.inventory, { ...item, id: `inv-${Date.now()}` }]
        }));
      },

      removeItem: (itemId) => {
        set((state) => ({
          inventory: state.inventory.filter(i => i.id !== itemId)
        }));
      },

      // --- Quick Build Loader ---
      loadQuickBuild: ({ name, classId, speciesId, backgroundId }) => {
        const cls = getClass(classId);
        const bg = getBackground(backgroundId);

        // Auto assign recommended stats
        const baseStats = cls?.quickStats ? { ...cls.quickStats } : createDefaultBaseStats();
        // Ensure within 8-15
        for (const s of Object.keys(baseStats)) {
          baseStats[s] = Math.max(8, Math.min(15, baseStats[s]));
        }

        const backgroundBonus = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
        if (bg?.quickAbilityScores) {
          for (const [k, v] of Object.entries(bg.quickAbilityScores)) {
            backgroundBonus[k] = v;
          }
        }

        const proficientSkills = Array.from(new Set([
          ...(cls?.quickSkills || []),
          ...(bg?.grantedSkills || [])
        ]));

        const inventory = (cls?.quickEquipment || []).map((eq, i) => ({
          id: `qb-eq-${i}`,
          name: eq,
          quantity: 1,
          type: 'Gear'
        }));

        set({
          name: name || 'Adventurer',
          classId,
          speciesId,
          backgroundId,
          level: 1,
          subclassId: '',
          baseStats,
          backgroundBonus,
          proficientSkills,
          inventory,
          currency: {
            cp: 0,
            sp: 0,
            ep: 0,
            gp: cls?.quickGold || 15,
            pp: 0
          }
        });
      },

      // --- Whole Sheet Import / Reset ---
      importCharacter: (importedData) => {
        if (!importedData || typeof importedData !== 'object') return;
        set({
          ...INITIAL_CHARACTER_STATE,
          ...importedData,
          // Guard level and subclass
          level: Math.max(1, Math.min(20, importedData.level || 1)),
          subclassId: (importedData.level >= 3) ? (importedData.subclassId || '') : '',
          baseStats: { ...createDefaultBaseStats(), ...(importedData.baseStats || {}) },
          backgroundBonus: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0, ...(importedData.backgroundBonus || {}) }
        });
      },

      resetCharacter: () => {
        set(INITIAL_CHARACTER_STATE);
        localStorage.removeItem('dnd5e_character_draft');
      }
    }),
    {
      name: 'dnd5e_character_draft',
      version: 1,
      migrate: (persistedState, version) => {
        if (version === 0) {
          return INITIAL_CHARACTER_STATE;
        }
        return persistedState;
      }
    }
  )
);

// --- High Performance Selectors ---
export const selectFinalAbilityScore = (state, stat) => {
  const base = state.baseStats[stat] ?? 8;
  const bonus = state.backgroundBonus[stat] ?? 0;
  return base + bonus;
};

export const selectAllFinalScores = (state) => ({
  str: (state.baseStats.str || 8) + (state.backgroundBonus.str || 0),
  dex: (state.baseStats.dex || 8) + (state.backgroundBonus.dex || 0),
  con: (state.baseStats.con || 8) + (state.backgroundBonus.con || 0),
  int: (state.baseStats.int || 8) + (state.backgroundBonus.int || 0),
  wis: (state.baseStats.wis || 8) + (state.backgroundBonus.wis || 0),
  cha: (state.baseStats.cha || 8) + (state.backgroundBonus.cha || 0),
});
