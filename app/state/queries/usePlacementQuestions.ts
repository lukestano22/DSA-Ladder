import { useQuery } from '@tanstack/react-query';

import { getCachedNonFillBlankQuestions } from '../../lib/db';
import { shuffled } from '../../lib/shuffle';
import type { Question } from '../../types';

const PLACEMENT_POOL_SIZE = 10;

// Placement quiz reuses the multiple-choice question pool across every
// lesson (not just one), per Section 5.5 — "8-10 pattern-recognition
// questions spanning difficulty levels."
export function usePlacementQuestions(enabled: boolean) {
  return useQuery({
    queryKey: ['placementQuestions'],
    enabled,
    queryFn: async (): Promise<Question[]> =>
      shuffled(getCachedNonFillBlankQuestions()).slice(0, PLACEMENT_POOL_SIZE),
  });
}
