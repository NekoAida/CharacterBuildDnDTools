/**
 * Soldier Background (D&D 2024 Player's Handbook)
 */
export const soldierBackground = {
  id: 'soldier',
  name: 'Soldier',
  description: "Battle is in your blood, as you began training for war as soon as you reached adulthood. You've put your training to use by waging war to protect the realm.",
  image: 'images/quickbuild/soldier.png',
  source: "Player's Handbook",
  feat: 'Savage Attacker',
  abilityScores: ['str', 'dex', 'con'],
  quickAbilityScores: { str: 2, con: 1 },
  grantedSkills: ['athletics', 'intimidation'],
  toolProficiencies: ['Gaming Set (dice set)'],
  startingEquipment: {
    optionA: ['Spear', 'Shortbow', '20 Arrows', "Healer's Kit", "Gaming Set (dice)", "Traveler's Clothes", '14 GP'],
    optionB: '50 GP'
  }
};
