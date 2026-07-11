import { useQuery } from '@tanstack/react-query';

import { supabase } from '../../lib/supabase';

export function useOnboardingStatus() {
  return useQuery({
    queryKey: ['onboardingStatus'],
    queryFn: async (): Promise<boolean> => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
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
