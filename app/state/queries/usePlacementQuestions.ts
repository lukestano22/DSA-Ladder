import { useQuery } from '@tanstack/react-query';

import { shuffled } from '../../lib/shuffle';
import { supabase } from '../../lib/supabase';
import type { Difficulty, Question, QuestionType } from '../../types';

const PLACEMENT_POOL_SIZE = 10;

// Placement quiz reuses the multiple-choice question pool across every
// lesson (not just one), per Section 5.5 — "8-10 pattern-recognition
// questions spanning difficulty levels."
export function usePlacementQuestions(enabled: boolean) {
  return useQuery({
    queryKey: ['placementQuestions'],
    enabled,
    queryFn: async (): Promise<Question[]> => {
      const { data, error } = await supabase.from('questions').select('*').neq('type', 'fill_blank');
      if (error) throw error;

      return shuffled(data)
        .slice(0, PLACEMENT_POOL_SIZE)
        .map((row): Question => ({
          id: row.id,
          lessonId: row.lesson_id,
          type: row.type as QuestionType,
          orderIndex: row.order_index,
          prompt: row.prompt,
          difficulty: row.difficulty as Difficulty,
          leetcodeRef: row.leetcode_ref,
          explanation: row.explanation,
          options: row.options as Question['options'],
          solutions: null,
        }));
    },
  });
}
