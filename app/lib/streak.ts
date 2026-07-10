import { addDays } from './date';

export interface StreakUpdateInput {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  today: string;
}

export interface StreakUpdateResult {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  streakExtended: boolean;
}

export function computeStreakUpdate({
  currentStreak,
  longestStreak,
  lastActiveDate,
  today,
}: StreakUpdateInput): StreakUpdateResult {
  if (lastActiveDate === today) {
    // Already active today (e.g. a second lesson) — streak doesn't change again.
    return { currentStreak, longestStreak, lastActiveDate: today, streakExtended: false };
  }

  const yesterday = addDays(today, -1);
  const isConsecutive = lastActiveDate === yesterday;
  const nextStreak = isConsecutive ? currentStreak + 1 : 1;

  return {
    currentStreak: nextStreak,
    longestStreak: Math.max(longestStreak, nextStreak),
    lastActiveDate: today,
    streakExtended: true,
  };
}
