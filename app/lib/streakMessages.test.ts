import { getStreakMessage } from './streakMessages';

describe('getStreakMessage', () => {
  it('falls back for a streak below the first milestone', () => {
    expect(getStreakMessage(0)).toBe('Keep the streak alive — every day adds up.');
  });

  it('matches the exact day-1 milestone', () => {
    expect(getStreakMessage(1)).toBe("You're on the board. Day one of many.");
  });

  it('matches the highest milestone at or below the streak, not just an exact match', () => {
    expect(getStreakMessage(20)).toBe('Two weeks straight. This is who you are now.');
  });

  it('uses the 30-day milestone for any streak of 30 or more', () => {
    expect(getStreakMessage(100)).toBe("30 days. You've built something serious.");
  });
});
