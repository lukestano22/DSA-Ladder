import { useQuery } from '@tanstack/react-query';

import { supabase } from '../../lib/supabase';
import type { Difficulty, Question, QuestionType, Solutions } from '../../types';

export function useLessonQuestions(lessonId: string | null) {
  return useQuery({
    queryKey: ['lessonQuestions', lessonId],
    enabled: !!lessonId,
    queryFn: async (): Promise<Question[]> => {
      const { data, error } = await supabase
        .from('questions')
        .select('*')
        .eq('lesson_id', lessonId as string)
        .order('order_index', { ascending: true });
      if (error) throw error;

      return data.map((row): Question => ({
        id: row.id,
        lessonId: row.lesson_id,
        type: row.type as QuestionType,
        orderIndex: row.order_index,
        prompt: row.prompt,
        difficulty: row.difficulty as Difficulty,
        leetcodeRef: row.leetcode_ref,
        explanation: row.explanation,
        options: row.options as Question['options'],
        solutions: row.solutions as Solutions | null,
      }));
    },
  });
}
