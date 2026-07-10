import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  // Base path for GitHub Pages deployment
  // Change this to match your GitHub repository name
  base: '/CharacterBuildDnDTools/',

  build: {
    rollupOptions: {
      input: {
        // Homepage
        main: resolve(__dirname, 'index.html'),
        characterBuilder: resolve(__dirname, 'character-builder.html'),

        // Class pages
        barbarian: resolve(__dirname, 'rules/classes/barbarian.html'),
        bard: resolve(__dirname, 'rules/classes/bard.html'),
        cleric: resolve(__dirname, 'rules/classes/cleric.html'),
        druid: resolve(__dirname, 'rules/classes/druid.html'),
        fighter: resolve(__dirname, 'rules/classes/fighter.html'),
        monk: resolve(__dirname, 'rules/classes/monk.html'),
        paladin: resolve(__dirname, 'rules/classes/paladin.html'),
        ranger: resolve(__dirname, 'rules/classes/ranger.html'),
        rogue: resolve(__dirname, 'rules/classes/rogue.html'),
        sorcerer: resolve(__dirname, 'rules/classes/sorcerer.html'),
        warlock: resolve(__dirname, 'rules/classes/warlock.html'),
        wizard: resolve(__dirname, 'rules/classes/wizard.html'),

        // Rule category pages
        weaponMasteries: resolve(__dirname, 'rules/weapon-masteries.html'),
        species: resolve(__dirname, 'rules/species.html'),
        backgrounds: resolve(__dirname, 'rules/backgrounds.html'),
        feats: resolve(__dirname, 'rules/feats.html'),
      },
    },
  },
});
