// Static, hand-written copy keyed to streak milestones — not generated.
const MILESTONES: { day: number; message: string }[] = [
  { day: 1, message: "You're on the board. Day one of many." },
  { day: 3, message: 'Three days in — the habit is forming.' },
  { day: 7, message: "A full week! You're building real momentum." },
  { day: 14, message: 'Two weeks straight. This is who you are now.' },
  { day: 30, message: "30 days. You've built something serious." },
];

const FALLBACK_MESSAGE = 'Keep the streak alive — every day adds up.';

export function getStreakMessage(streak: number): string {
  const milestone = [...MILESTONES].reverse().find((entry) => streak >= entry.day);
  return milestone?.message ?? FALLBACK_MESSAGE;
}
