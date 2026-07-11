import { useQuery } from '@tanstack/react-query';

import { getCachedQuestionsByLesson } from '../../lib/db';
import type { Question } from '../../types';

export function useLessonQuestions(lessonId: string | null) {
  return useQuery({
    queryKey: ['lessonQuestions', lessonId],
    enabled: !!lessonId,
    queryFn: async (): Promise<Question[]> => getCachedQuestionsByLesson(lessonId as string),
  });
}
