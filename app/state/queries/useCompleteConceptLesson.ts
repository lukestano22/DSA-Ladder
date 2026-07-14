import { useMutation, useQueryClient } from '@tanstack/react-query';

import { getCurrentUser } from '../../lib/auth';
import { supabase } from '../../lib/supabase';

// Viewing a concept lesson's slides isn't graded practice, so unlike
// useCompleteLesson this deliberately doesn't touch streak/XP — it just
// marks the lesson done so Home/Profile progress and resolveNextLesson
// advance past it.
export function useCompleteConceptLesson() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (lessonId: string): Promise<void> => {
      const user = await getCurrentUser();
      if (!user) throw new Error('No authenticated user');

      const { error } = await supabase
        .from('user_progress')
        .upsert(
          { user_id: user.id, lesson_id: lessonId, completed_at: new Date().toISOString(), accuracy: null },
          { onConflict: 'user_id,lesson_id' }
        );
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patternProgress'] });
    },
  });
}
