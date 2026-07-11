import { useQuery } from '@tanstack/react-query';

import { getCurrentUser } from '../../lib/auth';
import { supabase } from '../../lib/supabase';

interface ProfileStats {
  displayName: string;
  signupDate: string;
  lessonsDone: number;
  overallAccuracy: number;
}

export function useProfileStats() {
  return useQuery({
    queryKey: ['profileStats'],
    queryFn: async (): Promise<ProfileStats> => {
      const user = await getCurrentUser();
      if (!user) throw new Error('No authenticated user');

      const { data: progress, error } = await supabase
        .from('user_progress')
        .select('accuracy')
        .eq('user_id', user.id)
        .not('completed_at', 'is', null);
      if (error) throw error;

      const lessonsDone = progress.length;
      const overallAccuracy =
        lessonsDone > 0 ? progress.reduce((sum, row) => sum + (row.accuracy ?? 0), 0) / lessonsDone : 0;

      return {
        displayName: user.is_anonymous ? 'Guest' : (user.email ?? 'Guest'),
        signupDate: user.created_at,
        lessonsDone,
        overallAccuracy,
      };
    },
  });
}
