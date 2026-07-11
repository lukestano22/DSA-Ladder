import { useQuery } from '@tanstack/react-query';

import { supabase } from '../../lib/supabase';

interface PatternProgress {
  patternId: string;
  patternName: string;
  percentage: number; // 0-1
}

export function usePatternProgress() {
  return useQuery({
    queryKey: ['patternProgress'],
    queryFn: async (): Promise<PatternProgress[]> => {
      const { data, error } = await supabase
        .from('view_skill_path_with_progress')
        .select('pattern_id, pattern_name, is_completed');
      if (error) throw error;

      const byPattern = new Map<string, { name: string; completed: number; total: number }>();
      for (const row of data) {
        if (!row.pattern_id || !row.pattern_name) continue;
        const entry = byPattern.get(row.pattern_id) ?? { name: row.pattern_name, completed: 0, total: 0 };
        entry.total += 1;
        if (row.is_completed) entry.completed += 1;
        byPattern.set(row.pattern_id, entry);
      }

      return [...byPattern.entries()]
        .map(([patternId, entry]) => ({
          patternId,
          patternName: entry.name,
          percentage: entry.total > 0 ? entry.completed / entry.total : 0,
        }))
        .sort((a, b) => b.percentage - a.percentage);
    },
  });
}
