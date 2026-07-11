import { useMutation, useQueryClient } from '@tanstack/react-query';

import { getCurrentUser } from '../../lib/auth';
import { supabase } from '../../lib/supabase';

export function useCompleteOnboarding() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (dailyGoalMinutes: number) => {
      const user = await getCurrentUser();
      if (!user) throw new Error('No authenticated user');

      const { error } = await supabase
        .from('user_stats')
        .update({ daily_goal_minutes: dailyGoalMinutes, onboarding_completed: true })
        .eq('user_id', user.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userStats'] });
      queryClient.invalidateQueries({ queryKey: ['onboardingStatus'] });
    },
  });
}
