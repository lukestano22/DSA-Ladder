import { getPendingAttempts, removePendingAttempt } from './db';
import { supabase } from './supabase';

// Attempts are append-only and never conflict (Section 8), so flushing is
// just "try to insert each queued row, drop it once it lands" — no merge
// logic needed.
export async function flushPendingAttempts(): Promise<void> {
  const pending = getPendingAttempts();

  for (const attempt of pending) {
    try {
      const { error } = await supabase.from('user_question_attempts').insert({
        user_id: attempt.userId,
        question_id: attempt.questionId,
        correct: attempt.correct,
        next_review_at: attempt.nextReviewAt,
      });
      if (error) throw error;
      removePendingAttempt(attempt.id);
    } catch {
      // Still offline (or a transient failure) — leave it queued and try
      // again on the next reconnect or app open.
    }
  }
}
