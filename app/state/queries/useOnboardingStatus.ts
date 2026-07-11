import { useQuery } from '@tanstack/react-query';

import { getCurrentUser } from '../../lib/auth';
import { supabase } from '../../lib/supabase';

export function useOnboardingStatus() {
  return useQuery({
    queryKey: ['onboardingStatus'],
    queryFn: async (): Promise<boolean> => {
      const user = await getCurrentUser();
      if (!user) throw new Error('No authenticated user');

      const { data, error } = await supabase
        .from('user_stats')
        .select('onboarding_completed')
        .eq('user_id', user.id)
        .single();
      if (error) throw error;

      return data.onboarding_completed;
    },
  });
}
