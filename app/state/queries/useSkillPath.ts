import { useQuery } from '@tanstack/react-query';

import { supabase } from '../../lib/supabase';
import type { NodeState, SkillPathNode } from '../../types';

function toNodeState(isCompleted: boolean, allPreviousCompleted: boolean): NodeState {
  if (isCompleted) return 'completed';
  if (allPreviousCompleted) return 'active';
  return 'locked';
}

export function useSkillPath() {
  return useQuery({
    queryKey: ['skillPath'],
    queryFn: async (): Promise<SkillPathNode[]> => {
      const { data, error } = await supabase
        .from('view_skill_path_with_progress')
        .select('*')
        .order('global_order', { ascending: true });
      if (error) throw error;

      return (data ?? []).map((row): SkillPathNode => ({
        lesson: {
          id: row.lesson_id!,
          unitId: row.unit_id!,
          orderIndex: row.lesson_order_index!,
          title: row.lesson_title!,
        },
        unit: {
          id: row.unit_id!,
          patternId: row.pattern_id!,
          name: row.unit_name!,
          orderIndex: row.unit_order_index!,
        },
        pattern: {
          id: row.pattern_id!,
          slug: row.pattern_slug!,
          name: row.pattern_name!,
          orderIndex: row.pattern_order_index!,
          description: null,
        },
        state: toNodeState(!!row.is_completed, !!row.all_previous_completed),
      }));
    },
  });
}
