import type { RootStackParamList } from './types';
import type { QuestionType } from '../types';

interface ResolveQuestionScreenInput {
  isPlacement: boolean;
  isReview: boolean;
  lessonId?: string;
  questionIndex: number;
  questionType: QuestionType;
}

interface ResolvedQuestionScreen {
  screen: 'Question' | 'FillBlank';
  params: RootStackParamList['Question'];
}

// Question and FillBlank hand off to whichever of the two matches the next
// question's type, in whichever mode (normal lesson / placement / review)
// the session is in. Shared so both screens navigate identically.
export function resolveQuestionScreen({
  isPlacement,
  isReview,
  lessonId,
  questionIndex,
  questionType,
}: ResolveQuestionScreenInput): ResolvedQuestionScreen {
  const screen = questionType === 'fill_blank' ? 'FillBlank' : 'Question';

  if (isPlacement) {
    return { screen, params: { questionIndex, isPlacement: true } };
  }
  if (isReview) {
    return { screen, params: { questionIndex, isReview: true } };
  }
  return { screen, params: { lessonId, questionIndex } };
}
