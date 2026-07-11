import { useMutation, useQueryClient } from '@tanstack/react-query';

import { getCurrentUser } from '../../lib/auth';
import { supabase } from '../../lib/supabase';

// A lesson only needs to be represented by a couple of placement
// questions, not fully covered, so this is intentionally lenient — mostly
// right is enough to skip a lesson you clearly already know.
const PLACEMENT_PASS_THRESHOLD = 0.7;

interface PlacementAttempt {
  lessonId: string;
  correct: boolean;
}

export function useCompletePlacement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (attempts: PlacementAttempt[]) => {
      const user = await getCurrentUser();
      if (!user) throw new Error('No authenticated user');

      const byLesson = new Map<string, { correct: number; total: number }>();
      for (const attempt of attempts) {
        const stats = byLesson.get(attempt.lessonId) ?? { correct: 0, total: 0 };
        stats.total += 1;
        if (attempt.correct) stats.correct += 1;
        byLesson.set(attempt.lessonId, stats);
      }

      for (const [lessonId, stats] of byLesson) {
        const accuracy = stats.correct / stats.total;
        if (accuracy < PLACEMENT_PASS_THRESHOLD) continue;

        const { error } = await supabase
          .from('user_progress')
          .upsert(
            { user_id: user.id, lesson_id: lessonId, completed_at: new Date().toISOString(), accuracy },
            { onConflict: 'user_id,lesson_id' }
          );
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['skillPath'] });
      queryClient.invalidateQueries({ queryKey: ['profileStats'] });
      queryClient.invalidateQueries({ queryKey: ['patternProgress'] });
    },
  });
}
