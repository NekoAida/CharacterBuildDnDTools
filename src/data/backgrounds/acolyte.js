/**
 * Acolyte Background (D&D 2024 Player's Handbook)
 */
export const acolyteBackground = {
  id: 'acolyte',
  name: 'Acolyte',
  description: 'You devoted yourself to service in a temple, performing sacred rites and learning to channel divine power under priesthood guidance.',
  image: 'images/quickbuild/acolyte.png',
  source: "Player's Handbook",
  feat: 'Magic Initiate (Cleric)',
  abilityScores: ['int', 'wis', 'cha'],
  quickAbilityScores: { wis: 2, int: 1 },
  grantedSkills: ['insight', 'religion'],
  toolProficiencies: ["Calligrapher's Supplies"],
  startingEquipment: {
    optionA: ["Calligrapher's Supplies", 'Book (prayers)', 'Holy Symbol', 'Parchment (10 sheets)', 'Robe', '8 GP'],
    optionB: '50 GP'
  }
};
