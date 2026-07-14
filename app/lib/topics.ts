import type { LessonKind } from '../types';

export interface TopicLesson {
  id: string;
  kind: LessonKind;
  orderIndex: number;
  isCompleted: boolean;
}

export interface ResolvedLesson {
  id: string;
  kind: LessonKind;
}

// Topics are freely choosable (no locking between topics), but within a
// single topic the concept lesson still comes before its quizzes — this
// picks up wherever that topic was left off, or replays the last lesson
// once everything in it is done.
export function resolveNextLesson(lessons: TopicLesson[]): ResolvedLesson | null {
  if (lessons.length === 0) return null;

  const sorted = [...lessons].sort((a, b) => a.orderIndex - b.orderIndex);
  const firstIncomplete = sorted.find((lesson) => !lesson.isCompleted);
  const target = firstIncomplete ?? sorted[sorted.length - 1];

  return { id: target.id, kind: target.kind };
}
