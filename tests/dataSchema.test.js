import { describe, it, expect } from 'vitest';
import { ClassSchema } from '../src/data/schemas/classSchema.js';
import { SpeciesSchema } from '../src/data/schemas/speciesSchema.js';
import { BackgroundSchema } from '../src/data/schemas/backgroundSchema.js';
import { CLASS_LIST } from '../src/data/classes/index.js';
import { SPECIES_LIST } from '../src/data/species/index.js';
import { BACKGROUND_LIST } from '../src/data/backgrounds/index.js';

describe('Data Schema Validation Tests', () => {
  it('validates all registered classes against ClassSchema', () => {
    expect(CLASS_LIST.length).toBeGreaterThan(0);
    for (const cls of CLASS_LIST) {
      const result = ClassSchema.safeParse(cls);
      if (!result.success) {
        console.error(`Class validation failed for ${cls.id}:`, result.error.format());
      }
      expect(result.success, `Class ${cls.id} should match ClassSchema`).toBe(true);
    }
  });

  it('validates all registered species against SpeciesSchema', () => {
    expect(SPECIES_LIST.length).toBeGreaterThan(0);
    for (const sp of SPECIES_LIST) {
      const result = SpeciesSchema.safeParse(sp);
      if (!result.success) {
        console.error(`Species validation failed for ${sp.id}:`, result.error.format());
      }
      expect(result.success, `Species ${sp.id} should match SpeciesSchema`).toBe(true);
    }
  });

  it('validates all registered backgrounds against BackgroundSchema', () => {
    expect(BACKGROUND_LIST.length).toBeGreaterThan(0);
    for (const bg of BACKGROUND_LIST) {
      const result = BackgroundSchema.safeParse(bg);
      if (!result.success) {
        console.error(`Background validation failed for ${bg.id}:`, result.error.format());
      }
      expect(result.success, `Background ${bg.id} should match BackgroundSchema`).toBe(true);
    }
  });
});
