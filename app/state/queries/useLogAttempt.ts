import { useMutation } from '@tanstack/react-query';

import { supabase } from '../../lib/supabase';
import { computeNextReview } from '../../lib/spacedRepetition';

interface LogAttemptInput {
  questionId: string;
  correct: boolean;
}

export function useLogAttempt() {
  return useMutation({
    mutationFn: async ({ questionId, correct }: LogAttemptInput) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error('No authenticated user');

      const { data: lastAttempt } = await supabase
        .from('user_question_attempts')
        .select('attempted_at, next_review_at')
        .eq('user_id', user.id)
        .eq('question_id', questionId)
        .order('attempted_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      let previousIntervalDays = 0;
      if (lastAttempt?.next_review_at) {
        const attemptedAtMs = new Date(lastAttempt.attempted_at).getTime();
        const nextReviewAtMs = new Date(lastAttempt.next_review_at).getTime();
        previousIntervalDays = Math.round((nextReviewAtMs - attemptedAtMs) / (1000 * 60 * 60 * 24));
      }

      const nextIntervalDays = computeNextReview(correct, previousIntervalDays);
      const nextReviewAt = new Date(Date.now() + nextIntervalDays * 24 * 60 * 60 * 1000).toISOString();

      const { error } = await supabase.from('user_question_attempts').insert({
        user_id: user.id,
        question_id: questionId,
        correct,
        next_review_at: nextReviewAt,
      });
      if (error) throw error;
    },
    onError: (error) => {
      console.error('Failed to log attempt:', error);
    },
  });
}
