/**
 * SPECIES TEMPLATE (D&D 2024 Player's Handbook)
 *
 * HOW TO ADD A NEW SPECIES IN THE FUTURE:
 * 1. Duplicate this file and rename it (e.g. `elf.js`, `dwarf.js`).
 * 2. Fill in the fields.
 * 3. Export the species object from `src/data/species/index.js`.
 * 4. Place card image in `public/images/quickbuild/<species_id>.png` (optional).
 * 5. Run `npm test` to automatically verify schema compliance!
 */

export const speciesTemplate = {
  id: 'template_species',
  name: 'Species Name',
  description: 'Flavor description of the species...',
  image: 'images/quickbuild/template.png',
  source: "Player's Handbook",
  creatureType: 'Humanoid',
  size: 'Medium',
  speed: 30,
  traits: [
    { name: 'Darkvision', description: 'You have Darkvision with a range of 60 feet.' },
    { name: 'Trait Name', description: 'Description of trait.' }
  ],
  grantedSkills: []
};
