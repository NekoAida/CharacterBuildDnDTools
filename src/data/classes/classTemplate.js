/**
 * CLASS TEMPLATE (D&D 2024 Player's Handbook)
 *
 * HOW TO ADD A NEW CLASS IN THE FUTURE:
 * 1. Duplicate this file and rename it (e.g. `fighter.js`, `wizard.js`).
 * 2. Fill in each field according to the official D&D 2024 rules.
 * 3. Export the class object from `src/data/classes/index.js`.
 * 4. Place card image in `public/images/quickbuild/<class_id>.png` (optional).
 * 5. Run `npm test` to automatically verify schema compliance!
 */

export const classTemplate = {
  id: 'template_class',
  name: 'Class Name',
  tagline: 'Short catchy tagline',
  description: 'Flavor description of the class...',
  image: 'images/quickbuild/template.png',
  icon: '⚔️',
  primaryAbility: 'Strength',
  hitDie: 'd10',
  hpBase: 10,
  savingThrows: ['str', 'con'],
  skillChoices: {
    amount: 2,
    options: ['acrobatics', 'athletics', 'history', 'insight', 'intimidation', 'perception', 'survival']
  },
  weaponProficiencies: ['Simple weapons', 'Martial weapons'],
  armorTraining: ['Light armor', 'Medium armor', 'Heavy armor', 'Shields'],
  startingEquipment: {
    optionA: ['Primary Weapon', 'Secondary Weapon', "Explorer's Pack", '10 GP'],
    optionB: '75 GP'
  },
  quickStats: { str: 15, dex: 13, con: 14, int: 10, wis: 12, cha: 8 },
  quickSkills: ['athletics', 'perception'],
  quickEquipment: ['Primary Weapon', "Explorer's Pack"],
  quickGold: 10,
  highlights: [
    'Key playstyle highlight 1',
    'Key playstyle highlight 2'
  ],
  startingFeatures: [
    { name: 'Feature 1', description: 'Description of feature 1' }
  ],
  iconicGear: ['Item 1', 'Item 2'],
  features: [
    { level: 1, name: 'Level 1 Features', profBonus: '+2' },
    // Levels 2 to 20...
  ],
  subclasses: {
    subclass_id: {
      id: 'subclass_id',
      name: 'Subclass Name',
      tagline: 'Subclass tagline',
      description: 'Subclass description',
      features: [
        { level: 3, name: 'Level 3 Feature', description: 'Feature description' }
      ]
    }
  }
};
