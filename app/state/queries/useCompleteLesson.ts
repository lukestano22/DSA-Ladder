import { useMutation, useQueryClient } from '@tanstack/react-query';

import { getCurrentUser } from '../../lib/auth';
import { toLocalDateString } from '../../lib/date';
import { computeStreakUpdate } from '../../lib/streak';
import { supabase } from '../../lib/supabase';
import { lessonAccuracy } from '../../lib/validation';

const XP_PER_LESSON = 20;

interface CompleteLessonInput {
  lessonId: string;
  attempts: { correct: boolean }[];
}

interface CompleteLessonResult {
  streakExtended: boolean;
  currentStreak: number;
  totalXp: number;
  accuracy: number;
  lessonsCompleted: number;
}

export function useCompleteLesson() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ lessonId, attempts }: CompleteLessonInput): Promise<CompleteLessonResult> => {
      const user = await getCurrentUser();
      if (!user) throw new Error('No authenticated user');

      const accuracy = lessonAccuracy(attempts);
      const today = toLocalDateString(new Date());

      const { data: stats, error: statsError } = await supabase
        .from('user_stats')
        .select('*')
        .eq('user_id', user.id)
        .single();
      if (statsError) throw statsError;

      const streakUpdate = computeStreakUpdate({
        currentStreak: stats.current_streak,
        longestStreak: stats.longest_streak,
        lastActiveDate: stats.last_active_date,
        today,
      });
      const nextTotalXp = stats.total_xp + XP_PER_LESSON;

      const { error: updateStatsError } = await supabase
        .from('user_stats')
        .update({
          current_streak: streakUpdate.currentStreak,
          longest_streak: streakUpdate.longestStreak,
          last_active_date: streakUpdate.lastActiveDate,
          total_xp: nextTotalXp,
        })
        .eq('user_id', user.id);
      if (updateStatsError) throw updateStatsError;

      const { error: progressError } = await supabase
        .from('user_progress')
        .upsert(
          { user_id: user.id, lesson_id: lessonId, completed_at: new Date().toISOString(), accuracy },
          { onConflict: 'user_id,lesson_id' }
        );
      if (progressError) throw progressError;

      const { count, error: countError } = await supabase
        .from('user_progress')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .not('completed_at', 'is', null);
      if (countError) throw countError;

      return {
        streakExtended: streakUpdate.streakExtended,
        currentStreak: streakUpdate.currentStreak,
        totalXp: nextTotalXp,
        accuracy,
        lessonsCompleted: count ?? 0,
      };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['skillPath'] });
      queryClient.invalidateQueries({ queryKey: ['userStats'] });
      queryClient.invalidateQueries({ queryKey: ['profileStats'] });
      queryClient.invalidateQueries({ queryKey: ['patternProgress'] });
    },
  });
}
