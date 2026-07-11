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
        quickBuild: resolve(__dirname, 'quick-build.html'),

        // Class pages
        barbarian: resolve(__dirname, 'rules/classes/classes/barbarian.html'),
        bard: resolve(__dirname, 'rules/classes/classes/bard.html'),
        cleric: resolve(__dirname, 'rules/classes/classes/cleric.html'),
        druid: resolve(__dirname, 'rules/classes/classes/druid.html'),
        fighter: resolve(__dirname, 'rules/classes/classes/fighter.html'),
        monk: resolve(__dirname, 'rules/classes/classes/monk.html'),
        paladin: resolve(__dirname, 'rules/classes/classes/paladin.html'),
        ranger: resolve(__dirname, 'rules/classes/classes/ranger.html'),
        rogue: resolve(__dirname, 'rules/classes/classes/rogue.html'),
        sorcerer: resolve(__dirname, 'rules/classes/classes/sorcerer.html'),
        warlock: resolve(__dirname, 'rules/classes/classes/warlock.html'),
        wizard: resolve(__dirname, 'rules/classes/classes/wizard.html'),

        // Rule category pages
        weaponMasteries: resolve(__dirname, 'rules/weapon-masteries.html'),
        species: resolve(__dirname, 'rules/species/index.html'),
        backgrounds: resolve(__dirname, 'rules/backgrounds/index.html'),
        feats: resolve(__dirname, 'rules/feats/index.html'),
      },
    },
  },
});
