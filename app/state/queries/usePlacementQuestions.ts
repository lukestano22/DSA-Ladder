import { useQuery } from '@tanstack/react-query';

import { getCachedNonFillBlankQuestionsByTrack } from '../../lib/db';
import { shuffled } from '../../lib/shuffle';
import type { Question } from '../../types';

const PLACEMENT_POOL_SIZE = 10;

// Placement quiz reuses the multiple-choice question pool across every DSA
// lesson (not just one), per Section 5.5 — "8-10 pattern-recognition
// questions spanning difficulty levels." Scoped to the dsa track only:
// OS is a separately-studied track now, so pre-completing OS lessons via
// a DSA-flavored placement quiz wouldn't make sense.
export function usePlacementQuestions(enabled: boolean) {
  return useQuery({
    queryKey: ['placementQuestions'],
    enabled,
    queryFn: async (): Promise<Question[]> =>
      shuffled(getCachedNonFillBlankQuestionsByTrack('dsa')).slice(0, PLACEMENT_POOL_SIZE),
  });
}
