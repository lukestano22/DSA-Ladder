import { useMutation } from '@tanstack/react-query';

import { getCurrentUser } from '../../lib/auth';
import { getPendingAttempts, queuePendingAttempt, removePendingAttempt } from '../../lib/db';
import { computeNextReview } from '../../lib/spacedRepetition';
import { supabase } from '../../lib/supabase';

interface LogAttemptInput {
  questionId: string;
  correct: boolean;
}

function generateLocalId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const DAY_MS = 1000 * 60 * 60 * 24;

export function useLogAttempt() {
  return useMutation({
    mutationFn: async ({ questionId, correct }: LogAttemptInput) => {
      const user = await getCurrentUser();
      if (!user) throw new Error('No authenticated user');

      let previousIntervalDays = 0;
      try {
        const { data: lastAttempt, error: lastAttemptError } = await supabase
          .from('user_question_attempts')
          .select('attempted_at, next_review_at')
          .eq('user_id', user.id)
          .eq('question_id', questionId)
          .order('attempted_at', { ascending: false })
          .limit(1)
          .maybeSingle();
        if (lastAttemptError) throw lastAttemptError;

        if (lastAttempt?.next_review_at) {
          const attemptedAtMs = new Date(lastAttempt.attempted_at).getTime();
          const nextReviewAtMs = new Date(lastAttempt.next_review_at).getTime();
          previousIntervalDays = Math.round((nextReviewAtMs - attemptedAtMs) / DAY_MS);
        }
      } catch {
        // Offline — fall back to the most recently queued local attempt for
        // this question, if any, so a run of offline answers still steps
        // the interval forward instead of resetting to day one each time.
        const lastQueued = getPendingAttempts()
          .filter((attempt) => attempt.questionId === questionId)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
        if (lastQueued) {
          const createdAtMs = new Date(lastQueued.createdAt).getTime();
          const nextReviewAtMs = new Date(lastQueued.nextReviewAt).getTime();
          previousIntervalDays = Math.round((nextReviewAtMs - createdAtMs) / DAY_MS);
        }
      }

      const nextIntervalDays = computeNextReview(correct, previousIntervalDays);
      const nextReviewAt = new Date(Date.now() + nextIntervalDays * DAY_MS).toISOString();

      // Write locally first (optimistic) so the attempt is never lost to a
      // dropped connection, then try to sync it immediately.
      const localId = generateLocalId();
      queuePendingAttempt({ id: localId, userId: user.id, questionId, correct, nextReviewAt });

      try {
        const { error } = await supabase.from('user_question_attempts').insert({
          user_id: user.id,
          question_id: questionId,
          correct,
          next_review_at: nextReviewAt,
        });
        if (error) throw error;
        removePendingAttempt(localId);
      } catch {
        // Left queued — flushPendingAttempts retries on reconnect/app open.
      }
    },
    onError: (error) => {
      console.error('Failed to log attempt:', error);
    },
  });
}
