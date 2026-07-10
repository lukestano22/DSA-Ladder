import { useQuery } from '@tanstack/react-query';

import { supabase } from '../../lib/supabase';
import type { UserStats } from '../../types';

export function useUserStats() {
  return useQuery({
    queryKey: ['userStats'],
    queryFn: async (): Promise<UserStats> => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error('No authenticated user');

      const { data, error } = await supabase
        .from('user_stats')
        .select('*')
        .eq('user_id', user.id)
        .single();
      if (error) throw error;

      return {
        userId: data.user_id,
        currentStreak: data.current_streak,
        longestStreak: data.longest_streak,
        lastActiveDate: data.last_active_date,
        totalXp: data.total_xp,
        dailyGoalMinutes: data.daily_goal_minutes,
      };
    },
  });
}
