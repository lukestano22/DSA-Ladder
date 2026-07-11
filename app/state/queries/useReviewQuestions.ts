import { useQuery } from '@tanstack/react-query';

import { getCurrentUser } from '../../lib/auth';
import { getCachedQuestionsByIds } from '../../lib/db';
import { supabase } from '../../lib/supabase';
import type { Question } from '../../types';

const SESSION_LIMIT = 15;

export function useReviewQuestions() {
  return useQuery({
    queryKey: ['reviewQuestions'],
    queryFn: async (): Promise<Question[]> => {
      const user = await getCurrentUser();
      if (!user) throw new Error('No authenticated user');

      const { data: attempts, error: attemptsError } = await supabase
        .from('user_question_attempts')
        .select('question_id, attempted_at, next_review_at')
        .eq('user_id', user.id)
        .order('attempted_at', { ascending: false });
      if (attemptsError) throw attemptsError;

      // Attempts are append-only, so a question can have several rows —
      // only the most recent one's next_review_at reflects whether it's
      // actually due (an older row's date may have already passed even
      // though a later re-attempt pushed it back out).
      const latestByQuestion = new Map<string, string | null>();
      for (const attempt of attempts) {
        if (!latestByQuestion.has(attempt.question_id)) {
          latestByQuestion.set(attempt.question_id, attempt.next_review_at);
        }
      }

      const now = new Date().toISOString();
      const dueQuestionIds = [...latestByQuestion.entries()]
        .filter((entry): entry is [string, string] => !!entry[1] && entry[1] <= now)
        .sort((a, b) => a[1].localeCompare(b[1]))
        .slice(0, SESSION_LIMIT)
        .map(([questionId]) => questionId);

      if (dueQuestionIds.length === 0) return [];

      // The actual question content (prompt/options/solutions) is "content"
      // per Section 8, so it comes from the local cache, not another
      // network round-trip.
      const byId = new Map(getCachedQuestionsByIds(dueQuestionIds).map((q) => [q.id, q]));
      return dueQuestionIds.map((id) => byId.get(id)).filter((q): q is Question => !!q);
    },
  });
}
