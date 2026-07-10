import type { Blank, Option } from '../types';

export function isOptionCorrect(options: Option[], selectedId: string): boolean {
  return options.some((option) => option.id === selectedId && option.correct);
}

export function isBlankCorrect(blank: Blank, selectedToken: string): boolean {
  return blank.correctToken === selectedToken;
}

export function lessonAccuracy(attempts: { correct: boolean }[]): number {
  if (attempts.length === 0) return 0;
  const correctCount = attempts.filter((attempt) => attempt.correct).length;
  return correctCount / attempts.length;
}
