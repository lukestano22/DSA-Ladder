import { useQuery } from '@tanstack/react-query';

import { supabase } from '../../lib/supabase';
import type { Difficulty, Question, QuestionType, Solutions } from '../../types';

const SESSION_LIMIT = 15;

export function useReviewQuestions() {
  return useQuery({
    queryKey: ['reviewQuestions'],
    queryFn: async (): Promise<Question[]> => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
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

      const { data: questions, error: questionsError } = await supabase
        .from('questions')
        .select('*')
        .in('id', dueQuestionIds);
      if (questionsError) throw questionsError;

      // Preserve the oldest-due-first order computed above — an `in`
      // query doesn't guarantee row order matches the id list.
      const byId = new Map(questions.map((row) => [row.id, row]));
      return dueQuestionIds
        .map((id) => byId.get(id))
        .filter((row): row is NonNullable<typeof row> => !!row)
        .map((row): Question => ({
          id: row.id,
          lessonId: row.lesson_id,
          type: row.type as QuestionType,
          orderIndex: row.order_index,
          prompt: row.prompt,
          difficulty: row.difficulty as Difficulty,
          leetcodeRef: row.leetcode_ref,
          explanation: row.explanation,
          options: row.options as Question['options'],
          solutions: row.solutions as Solutions | null,
        }));
    },
  });
}
