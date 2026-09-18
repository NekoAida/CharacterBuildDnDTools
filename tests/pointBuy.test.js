import { describe, it, expect } from 'vitest';
import {
  calculateTotalPointsSpent,
  calculateRemainingPoints,
  canIncrementStat,
  canDecrementStat,
  createDefaultBaseStats,
  MAX_POINT_BUY_POINTS,
  POINT_COST_TABLE
} from '../src/utils/pointBuy.js';

describe('pointBuy Utility Tests', () => {
  it('correctly maps D&D 2024 point costs for base scores 8 through 15', () => {
    expect(POINT_COST_TABLE[8]).toBe(0);
    expect(POINT_COST_TABLE[9]).toBe(1);
    expect(POINT_COST_TABLE[10]).toBe(2);
    expect(POINT_COST_TABLE[11]).toBe(3);
    expect(POINT_COST_TABLE[12]).toBe(4);
    expect(POINT_COST_TABLE[13]).toBe(5);
    expect(POINT_COST_TABLE[14]).toBe(7);
    expect(POINT_COST_TABLE[15]).toBe(9);
  });

  it('calculates 0 points spent for default all-8 stats (27 remaining)', () => {
    const stats = createDefaultBaseStats();
    expect(calculateTotalPointsSpent(stats)).toBe(0);
    expect(calculateRemainingPoints(stats)).toBe(MAX_POINT_BUY_POINTS);
  });

  it('calculates standard point-buy build (15, 15, 15, 8, 8, 8 = 9 + 9 + 9 = 27 pts)', () => {
    const stats = { str: 15, dex: 15, con: 15, int: 8, wis: 8, cha: 8 };
    expect(calculateTotalPointsSpent(stats)).toBe(27);
    expect(calculateRemainingPoints(stats)).toBe(0);
  });

  it('calculates balanced build (15, 14, 13, 12, 10, 8 = 9 + 7 + 5 + 4 + 2 + 0 = 27 pts)', () => {
    const stats = { str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 };
    expect(calculateTotalPointsSpent(stats)).toBe(27);
    expect(calculateRemainingPoints(stats)).toBe(0);
  });

  describe('canIncrementStat & canDecrementStat', () => {
    it('allows incrementing when points are available and score < 15', () => {
      const stats = createDefaultBaseStats();
      expect(canIncrementStat(stats, 'str')).toBe(true);
    });

    it('prevents incrementing when score is already 15 (hard cap)', () => {
      const stats = { str: 15, dex: 8, con: 8, int: 8, wis: 8, cha: 8 };
      expect(canIncrementStat(stats, 'str')).toBe(false);
    });

    it('prevents incrementing when not enough remaining points for next tier (e.g. 13->14 costs 2 pts)', () => {
      // 26 points spent, 1 point left:
      // str: 15 (9), dex: 15 (9), con: 14 (7), int: 9 (1) = 26 pts. Remaining = 1.
      // con is 14. Next cost is 15 (diff = 9 - 7 = 2 pts). Since remaining is 1, cannot increment!
      const stats = { str: 15, dex: 15, con: 14, int: 9, wis: 8, cha: 8 };
      expect(calculateRemainingPoints(stats)).toBe(1);
      expect(canIncrementStat(stats, 'con')).toBe(false);
      // But int is 9. Next cost is 10 (diff = 2 - 1 = 1 pt). Remaining is 1, so int CAN increment!
      expect(canIncrementStat(stats, 'int')).toBe(true);
    });

    it('prevents decrementing below minimum 8', () => {
      const stats = createDefaultBaseStats();
      expect(canDecrementStat(stats, 'str')).toBe(false);
    });

    it('allows decrementing when score > 8', () => {
      const stats = { str: 10, dex: 8, con: 8, int: 8, wis: 8, cha: 8 };
      expect(canDecrementStat(stats, 'str')).toBe(true);
    });
  });
});
