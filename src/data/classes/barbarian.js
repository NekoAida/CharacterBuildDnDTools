/**
 * Barbarian Class Data (D&D 2024 Player's Handbook)
 */
export const barbarianClass = {
  id: 'barbarian',
  name: 'Barbarian',
  tagline: 'A Fierce Warrior of Primal Rage',
  description: 'Barbarians are mighty warriors powered by primal forces of the multiverse that manifest as a Rage.',
  image: 'images/quickbuild/barbarian.png',
  icon: '🪓',
  primaryAbility: 'Strength',
  hitDie: 'd12',
  hpBase: 12,
  savingThrows: ['str', 'con'],
  skillChoices: {
    amount: 2,
    options: ['animal_handling', 'athletics', 'intimidation', 'nature', 'perception', 'survival']
  },
  weaponProficiencies: ['Simple weapons', 'Martial weapons'],
  armorTraining: ['Light armor', 'Medium armor', 'Shields'],
  startingEquipment: {
    optionA: ['Greataxe', '4 Handaxes', "Explorer's Pack", '15 GP'],
    optionB: '75 GP'
  },
  // Quick Build recommendations
  quickStats: { str: 15, dex: 13, con: 14, int: 8, wis: 10, cha: 12 },
  quickSkills: ['athletics', 'perception'],
  quickEquipment: ['Greataxe', '4 Handaxes', "Explorer's Pack"],
  quickGold: 15,
  highlights: [
    'Storm with Rage and charge headlong into danger.',
    'Channel primal forces to fuel uncanny reflexes and heightened senses.',
    'Fight with reckless abandon to overpower enemies.'
  ],
  startingFeatures: [
    { name: 'Rage', description: 'Enter a rage to gain resistance to bludgeoning, piercing, and slashing damage, advantage on Strength checks, and bonus melee damage.' },
    { name: 'Unarmored Defense', description: 'While not wearing armor, your AC equals 10 + DEX modifier + CON modifier (Shields still allowed).' },
    { name: 'Weapon Mastery', description: 'Use the mastery properties of 2 weapons you are proficient with.' }
  ],
  iconicGear: ['Greataxe, Greatsword, or Maul', 'Handaxes', 'Minimal or medium armor'],
  features: [
    { level: 1, name: 'Rage, Unarmored Defense, Weapon Mastery', profBonus: '+2', rages: 2, rageDamage: '+2', weaponMastery: 2 },
    { level: 2, name: 'Danger Sense, Reckless Attack', profBonus: '+2', rages: 2, rageDamage: '+2', weaponMastery: 2 },
    { level: 3, name: 'Barbarian Subclass, Primal Knowledge', profBonus: '+2', rages: 3, rageDamage: '+2', weaponMastery: 2 },
    { level: 4, name: 'Ability Score Improvement', profBonus: '+2', rages: 3, rageDamage: '+2', weaponMastery: 3 },
    { level: 5, name: 'Extra Attack, Fast Movement', profBonus: '+3', rages: 3, rageDamage: '+2', weaponMastery: 3 },
    { level: 6, name: 'Subclass Feature', profBonus: '+3', rages: 4, rageDamage: '+2', weaponMastery: 3 },
    { level: 7, name: 'Feral Instinct, Instinctive Pounce', profBonus: '+3', rages: 4, rageDamage: '+2', weaponMastery: 3 },
    { level: 8, name: 'Ability Score Improvement', profBonus: '+3', rages: 4, rageDamage: '+2', weaponMastery: 3 },
    { level: 9, name: 'Brutal Strike', profBonus: '+4', rages: 4, rageDamage: '+3', weaponMastery: 3 },
    { level: 10, name: 'Subclass Feature', profBonus: '+4', rages: 4, rageDamage: '+3', weaponMastery: 4 },
    { level: 11, name: 'Relentless Rage', profBonus: '+4', rages: 4, rageDamage: '+3', weaponMastery: 4 },
    { level: 12, name: 'Ability Score Improvement', profBonus: '+4', rages: 5, rageDamage: '+3', weaponMastery: 4 },
    { level: 13, name: 'Brutal Strike Improvement', profBonus: '+5', rages: 5, rageDamage: '+3', weaponMastery: 4 },
    { level: 14, name: 'Subclass Feature', profBonus: '+5', rages: 5, rageDamage: '+3', weaponMastery: 4 },
    { level: 15, name: 'Persistent Rage', profBonus: '+5', rages: 5, rageDamage: '+3', weaponMastery: 4 },
    { level: 16, name: 'Ability Score Improvement', profBonus: '+5', rages: 5, rageDamage: '+4', weaponMastery: 4 },
    { level: 17, name: 'Brutal Strike Improvement', profBonus: '+6', rages: 6, rageDamage: '+4', weaponMastery: 4 },
    { level: 18, name: 'Indomitable Might', profBonus: '+6', rages: 6, rageDamage: '+4', weaponMastery: 4 },
    { level: 19, name: 'Epic Boon Feat', profBonus: '+6', rages: 6, rageDamage: '+4', weaponMastery: 4 },
    { level: 20, name: 'Primal Champion', profBonus: '+6', rages: 99, rageDamage: '+4', weaponMastery: 4 }
  ],
  subclasses: {
    berserker: {
      id: 'berserker',
      name: 'Path of the Berserker',
      tagline: 'Channel Rage into Violent Fury',
      description: 'For some Barbarians, rage is a means to an end—that end being violence. The Path of the Berserker is a path of untrammeled fury.',
      features: [
        { level: 3, name: 'Frenzy', description: 'When your Rage is active, using Reckless Attack allows you to deal additional 1d6 damage to the first target you hit on your turn.' },
        { level: 6, name: 'Mindless Rage', description: 'You have Immunity to the Charmed and Frightened conditions while your Rage is active.' },
        { level: 10, name: 'Retaliation', description: 'When you take damage from a creature within 5 feet of you, you can use your Reaction to make a melee weapon attack against that creature.' },
        { level: 14, name: 'Intimidating Presence', description: 'As a Bonus Action, you unleash a terrifying roar. Each creature of your choice within 30 feet must make a WIS save or be Frightened.' }
      ]
    },
    'wild-heart': {
      id: 'wild-heart',
      name: 'Path of the Wild Heart',
      tagline: 'Attune to the Natural World',
      description: 'You attune your Rage with nature and animal spirits, gaining supernatural animalistic strengths.',
      features: [
        { level: 3, name: 'Animal Speaker', description: 'You can cast Beast Sense and Speak with Animals as Rituals.' },
        { level: 3, name: 'Rage of the Wilds', description: 'Choose Bear, Eagle, or Wolf spirit when you rage for specialized combat benefits.' },
        { level: 6, name: 'Aspect of the Wilds', description: 'Gain exploration and sensory benefits of animal spirits.' }
      ]
    },
    'world-tree': {
      id: 'world-tree',
      name: 'Path of the World Tree',
      tagline: 'Connect to the Cosmic World Tree',
      description: 'Channel vitality from Yggdrasil, the Cosmic Tree, granting temporary HP and battlefield teleportation.',
      features: [
        { level: 3, name: 'Vitality of the Tree', description: 'When you enter your Rage and at the start of your turns, grant temporary HP to yourself or an ally.' },
        { level: 6, name: 'Branches of the Tree', description: 'Summon spectral roots to pull enemies towards you when they end their turn within 30 feet.' }
      ]
    },
    zealot: {
      id: 'zealot',
      name: 'Path of the Zealot',
      tagline: 'Rage Beyond Death Itself',
      description: 'Some deities inspire their followers to pitch themselves into a ferocious battle fury fueled by divine power.',
      features: [
        { level: 3, name: 'Divine Fury', description: 'While raging, the first creature you hit on each turn takes extra Radiant or Necrotic damage.' },
        { level: 3, name: 'Warrior of the Gods', description: 'Spells that restore you to life do not require material components.' },
        { level: 6, name: 'Fanatical Focus', description: 'Reroll a failed saving throw once per Rage.' }
      ]
    }
  }
};
