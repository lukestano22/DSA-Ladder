// Simple leveled scheduler, not full SM-2 — sufficient for MVP.
export function computeNextReview(wasCorrect: boolean, previousIntervalDays: number): number {
  if (!wasCorrect) return 1; // missed questions resurface tomorrow
  if (previousIntervalDays === 0) return 1;
  if (previousIntervalDays === 1) return 3;
  if (previousIntervalDays === 3) return 7;
  return Math.min(previousIntervalDays * 2, 30); // cap growth at 30 days
}
