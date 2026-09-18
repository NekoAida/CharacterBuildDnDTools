/**
 * BACKGROUND TEMPLATE (D&D 2024 Player's Handbook)
 *
 * HOW TO ADD A NEW BACKGROUND IN THE FUTURE:
 * 1. Duplicate this file and rename it (e.g. `sage.js`, `criminal.js`).
 * 2. Fill in the fields.
 * 3. Export the background object from `src/data/backgrounds/index.js`.
 * 4. Place card image in `public/images/quickbuild/<bg_id>.png` (optional).
 * 5. Run `npm test` to automatically verify schema compliance!
 */

export const backgroundTemplate = {
  id: 'template_bg',
  name: 'Background Name',
  description: 'Flavor description of background...',
  image: 'images/quickbuild/template.png',
  source: "Player's Handbook",
  feat: 'Feat Name',
  abilityScores: ['str', 'dex', 'con'], // The 3 abilities player can choose to boost
  quickAbilityScores: { str: 2, con: 1 }, // Default distribution for quick-build
  grantedSkills: ['skill_1', 'skill_2'],
  toolProficiencies: ['Tool Name'],
  startingEquipment: {
    optionA: ['Item 1', 'Item 2', '10 GP'],
    optionB: '50 GP'
  }
};
