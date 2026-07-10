import { computeStreakUpdate } from './streak';

describe('computeStreakUpdate', () => {
  it('does not extend the streak for a second lesson on the same day', () => {
    const result = computeStreakUpdate({
      currentStreak: 4,
      longestStreak: 10,
      lastActiveDate: '2026-07-10',
      today: '2026-07-10',
    });
    expect(result).toEqual({
      currentStreak: 4,
      longestStreak: 10,
      lastActiveDate: '2026-07-10',
      streakExtended: false,
    });
  });

  it('increments the streak when the last active day was yesterday', () => {
    const result = computeStreakUpdate({
      currentStreak: 4,
      longestStreak: 10,
      lastActiveDate: '2026-07-09',
      today: '2026-07-10',
    });
    expect(result.currentStreak).toBe(5);
    expect(result.streakExtended).toBe(true);
    expect(result.lastActiveDate).toBe('2026-07-10');
  });

  it('resets the streak to 1 after a missed day', () => {
    const result = computeStreakUpdate({
      currentStreak: 4,
      longestStreak: 10,
      lastActiveDate: '2026-07-05',
      today: '2026-07-10',
    });
    expect(result.currentStreak).toBe(1);
    expect(result.streakExtended).toBe(true);
  });

  it('starts a fresh streak of 1 for a brand-new user with no last active date', () => {
    const result = computeStreakUpdate({
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: null,
      today: '2026-07-10',
    });
    expect(result.currentStreak).toBe(1);
    expect(result.longestStreak).toBe(1);
    expect(result.streakExtended).toBe(true);
  });

  it('only raises longestStreak when the new current streak exceeds it', () => {
    const belowRecord = computeStreakUpdate({
      currentStreak: 2,
      longestStreak: 30,
      lastActiveDate: '2026-07-09',
      today: '2026-07-10',
    });
    expect(belowRecord.longestStreak).toBe(30);

    const newRecord = computeStreakUpdate({
      currentStreak: 30,
      longestStreak: 30,
      lastActiveDate: '2026-07-09',
      today: '2026-07-10',
    });
    expect(newRecord.longestStreak).toBe(31);
  });
});
