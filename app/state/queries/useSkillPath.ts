import { useQuery } from '@tanstack/react-query';

import { getCurrentUser } from '../../lib/auth';
import { getCachedSkillPathContent } from '../../lib/db';
import { computeSkillPathNodes } from '../../lib/skillPath';
import { supabase } from '../../lib/supabase';
import type { SkillPathNode } from '../../types';

export function useSkillPath() {
  return useQuery({
    queryKey: ['skillPath'],
    queryFn: async (): Promise<SkillPathNode[]> => {
      // Content (lessons/units/patterns) comes from the local cache so the
      // path renders even offline; only per-user progress needs the network.
      const contentRows = getCachedSkillPathContent();

      let completedLessonIds = new Set<string>();
      try {
        const user = await getCurrentUser();
        if (user) {
          const { data, error } = await supabase
            .from('user_progress')
            .select('lesson_id')
            .eq('user_id', user.id)
            .not('completed_at', 'is', null);
          if (error) throw error;
          completedLessonIds = new Set(data.map((row) => row.lesson_id));
        }
      } catch {
        // Offline or request failed — fall back to rendering the cached
        // content with unknown progress rather than a hard error.
      }

      return computeSkillPathNodes(contentRows, completedLessonIds);
    },
  });
}
