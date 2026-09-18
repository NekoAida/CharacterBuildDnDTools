/**
 * Human Species Data (D&D 2024 Player's Handbook)
 */
export const humanSpecies = {
  id: 'human',
  name: 'Human',
  description: 'Found throughout the multiverse, humans are as varied as they are numerous. Known for ambition, ingenuity, and boundless curiosity.',
  image: 'images/quickbuild/human.png',
  source: "Player's Handbook",
  creatureType: 'Humanoid',
  size: 'Medium',
  speed: 30,
  traits: [
    {
      name: 'Resourceful',
      description: 'You gain Heroic Inspiration whenever you finish a Long Rest.'
    },
    {
      name: 'Skillful',
      description: 'You gain proficiency in one skill of your choice.'
    },
    {
      name: 'Versatile',
      description: 'You gain an Origin feat of your choice.'
    }
  ],
  grantedSkills: []
};
