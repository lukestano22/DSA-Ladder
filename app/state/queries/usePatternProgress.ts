import { useQuery } from '@tanstack/react-query';

import { supabase } from '../../lib/supabase';
import type { LessonKind, Track } from '../../types';

export interface PatternProgressLesson {
  id: string;
  kind: LessonKind;
  orderIndex: number;
  isCompleted: boolean;
}

export interface PatternProgress {
  patternId: string;
  patternName: string;
  patternDescription: string | null;
  track: Track;
  orderIndex: number;
  percentage: number; // 0-1
  lessons: PatternProgressLesson[];
}

export function usePatternProgress() {
  return useQuery({
    queryKey: ['patternProgress'],
    queryFn: async (): Promise<PatternProgress[]> => {
      const { data, error } = await supabase
        .from('view_skill_path_with_progress')
        .select(
          'pattern_id, pattern_name, pattern_description, pattern_track, pattern_order_index, lesson_id, lesson_kind, lesson_order_index, is_completed'
        );
      if (error) throw error;

      const byPattern = new Map<
        string,
        {
          name: string;
          description: string | null;
          track: Track;
          orderIndex: number;
          lessons: PatternProgressLesson[];
        }
      >();

      for (const row of data) {
        if (!row.pattern_id || !row.pattern_name || !row.lesson_id) continue;
        const entry = byPattern.get(row.pattern_id) ?? {
          name: row.pattern_name,
          description: row.pattern_description,
          track: (row.pattern_track ?? 'dsa') as Track,
          orderIndex: row.pattern_order_index ?? 0,
          lessons: [],
        };
        entry.lessons.push({
          id: row.lesson_id,
          kind: (row.lesson_kind ?? 'quiz') as LessonKind,
          orderIndex: row.lesson_order_index ?? 0,
          isCompleted: !!row.is_completed,
        });
        byPattern.set(row.pattern_id, entry);
      }

      return [...byPattern.entries()]
        .map(([patternId, entry]) => {
          const lessons = entry.lessons.sort((a, b) => a.orderIndex - b.orderIndex);
          const completed = lessons.filter((lesson) => lesson.isCompleted).length;
          return {
            patternId,
            patternName: entry.name,
            patternDescription: entry.description,
            track: entry.track,
            orderIndex: entry.orderIndex,
            percentage: lessons.length > 0 ? completed / lessons.length : 0,
            lessons,
          };
        })
        .sort((a, b) => a.orderIndex - b.orderIndex);
    },
  });
}
