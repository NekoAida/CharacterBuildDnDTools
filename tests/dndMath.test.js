import { describe, it, expect } from 'vitest';
import { getModifier, formatModifier, getProficiencyBonus, calculateHitPoints } from '../src/utils/dndMath.js';

describe('dndMath Utility Tests', () => {
  describe('getModifier', () => {
    it('calculates modifiers correctly for standard ability scores', () => {
      expect(getModifier(10)).toBe(0);
      expect(getModifier(11)).toBe(0);
      expect(getModifier(12)).toBe(1);
      expect(getModifier(13)).toBe(1);
      expect(getModifier(14)).toBe(2);
      expect(getModifier(15)).toBe(2);
      expect(getModifier(16)).toBe(3);
      expect(getModifier(18)).toBe(4);
      expect(getModifier(20)).toBe(5);
    });

    it('calculates negative modifiers correctly', () => {
      expect(getModifier(8)).toBe(-1);
      expect(getModifier(9)).toBe(-1);
      expect(getModifier(7)).toBe(-2);
      expect(getModifier(6)).toBe(-2);
      expect(getModifier(3)).toBe(-4);
      expect(getModifier(1)).toBe(-5);
    });

    it('handles non-numeric or edge inputs safely', () => {
      expect(getModifier(null)).toBe(0);
      expect(getModifier(undefined)).toBe(0);
      expect(getModifier(NaN)).toBe(0);
    });
  });

  describe('formatModifier', () => {
    it('prepends + for positive modifiers and 0', () => {
      expect(formatModifier(3)).toBe('+3');
      expect(formatModifier(0)).toBe('+0');
    });

    it('retains negative signs', () => {
      expect(formatModifier(-1)).toBe('-1');
      expect(formatModifier(-3)).toBe('-3');
    });
  });

  describe('getProficiencyBonus', () => {
    it('calculates proficiency bonus according to 5e/2024 level tiers', () => {
      // Levels 1-4: +2
      expect(getProficiencyBonus(1)).toBe(2);
      expect(getProficiencyBonus(4)).toBe(2);
      // Levels 5-8: +3
      expect(getProficiencyBonus(5)).toBe(3);
      expect(getProficiencyBonus(8)).toBe(3);
      // Levels 9-12: +4
      expect(getProficiencyBonus(9)).toBe(4);
      expect(getProficiencyBonus(12)).toBe(4);
      // Levels 13-16: +5
      expect(getProficiencyBonus(13)).toBe(5);
      expect(getProficiencyBonus(16)).toBe(5);
      // Levels 17-20: +6
      expect(getProficiencyBonus(17)).toBe(6);
      expect(getProficiencyBonus(20)).toBe(6);
    });
  });

  describe('calculateHitPoints', () => {
    it('calculates Level 1 Barbarian (d12) HP correctly with CON mod', () => {
      // Barbarian d12, CON mod +2 (CON 14) -> 12 + 2 = 14
      expect(calculateHitPoints(12, 2, 1)).toBe(14);
      // With CON mod -1 -> 12 - 1 = 11
      expect(calculateHitPoints(12, -1, 1)).toBe(11);
    });

    it('calculates Level 5 Barbarian HP correctly', () => {
      // Lvl 1: 12 + 2 = 14
      // Lvl 2-5 (4 lvls): avg die ((12/2)+1 = 7) + 2 = 9 per level. 4 * 9 = 36
      // Total: 14 + 36 = 50
      expect(calculateHitPoints(12, 2, 5)).toBe(50);
    });
  });
});
