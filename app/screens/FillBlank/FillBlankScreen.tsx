import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useQueryClient } from '@tanstack/react-query';
import { usePostHog } from 'posthog-react-native';

import { Button } from '../../components/common/Button';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { CodeBlock } from '../../components/code/CodeBlock';
import { TokenPicker } from '../../components/code/TokenPicker';
import { ProgressBar } from '../../components/gamification/ProgressBar';
import { FeedbackBanner } from '../../components/question/FeedbackBanner';
import { isBlankCorrect } from '../../lib/validation';
import { colors, spacing, typography } from '../../lib/theme';
import { resolveQuestionScreen } from '../../navigation/questionRouting';
import type { RootStackParamList } from '../../navigation/types';
import { useCompleteLesson } from '../../state/queries/useCompleteLesson';
import { useLessonQuestions } from '../../state/queries/useLessonQuestions';
import { useLogAttempt } from '../../state/queries/useLogAttempt';
import { useReviewQuestions } from '../../state/queries/useReviewQuestions';
import { useSessionStore } from '../../state/stores/useSessionStore';

type Props = NativeStackScreenProps<RootStackParamList, 'FillBlank'>;

export function FillBlankScreen({ route, navigation }: Props) {
  const { lessonId, questionIndex = 0, isReview = false } = route.params;
  const lessonQuestionsQuery = useLessonQuestions(!isReview ? lessonId ?? null : null);
  const reviewQuestionsQuery = useReviewQuestions();
  const questionsQuery = isReview ? reviewQuestionsQuery : lessonQuestionsQuery;

  const logAttempt = useLogAttempt();
  const completeLesson = useCompleteLesson();
  const queryClient = useQueryClient();
  const posthog = usePostHog();

  const startLesson = useSessionStore((state) => state.startLesson);
  const addSessionAttempt = useSessionStore((state) => state.addSessionAttempt);
  const resetSession = useSessionStore((state) => state.resetSession);

  const [filledTokens, setFilledTokens] = useState<Record<string, string>>({});
  const [activeBlankId, setActiveBlankId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [revealedBlankIds, setRevealedBlankIds] = useState<Set<string>>(new Set());

  const questions = questionsQuery.data ?? [];
  const totalQuestions = questions.length;
  const currentQuestion = questions[questionIndex];
  const solution = currentQuestion?.solutions?.python;

  useEffect(() => {
    if (!isReview && lessonId) startLesson(lessonId);
  }, [isReview, lessonId, startLesson]);

  // Mirror of QuestionScreen's redirect: if this index turns out to hold a
  // multiple-choice question, hand off instead of rendering blanks for it.
  useEffect(() => {
    if (currentQuestion && currentQuestion.type !== 'fill_blank') {
      const { params } = resolveQuestionScreen({
        isPlacement: false,
        isReview,
        lessonId,
        questionIndex,
        questionType: currentQuestion.type,
      });
      navigation.replace('Question', params);
    }
  }, [isReview, currentQuestion, lessonId, questionIndex, navigation]);

  if (questionsQuery.isLoading || currentQuestion?.type !== 'fill_blank') {
    return (
      <ScreenContainer>
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} />
        </View>
      </ScreenContainer>
    );
  }

  if (!currentQuestion || !solution) {
    return (
      <ScreenContainer>
        <View style={styles.center}>
          <Text style={styles.subtitle}>No fill-in-the-blank content found for this question.</Text>
        </View>
      </ScreenContainer>
    );
  }

  const allFilled = solution.blanks.every((blank) => filledTokens[blank.id]);
  const allCorrect = checked && solution.blanks.every((blank) => isBlankCorrect(blank, filledTokens[blank.id]));
  const activeBlank = solution.blanks.find((blank) => blank.id === activeBlankId);

  const handleBlankPress = (blankId: string) => {
    if (checked) {
      setRevealedBlankIds((prev) => {
        const next = new Set(prev);
        if (next.has(blankId)) {
          next.delete(blankId);
        } else {
          next.add(blankId);
        }
        return next;
      });
      return;
    }
    setActiveBlankId(blankId);
  };

  const handleTokenSelect = (token: string) => {
    if (!activeBlankId) return;
    setFilledTokens((prev) => ({ ...prev, [activeBlankId]: token }));
    setActiveBlankId(null);
  };

  const handleCheck = () => {
    setChecked(true);
    const correct = solution.blanks.every((blank) => isBlankCorrect(blank, filledTokens[blank.id]));
    logAttempt.mutate({ questionId: currentQuestion.id, correct });
    posthog.capture('question_answered', {
      questionId: currentQuestion.id,
      type: currentQuestion.type,
      correct,
      mode: isReview ? 'review' : 'lesson',
    });
    if (!isReview) addSessionAttempt(correct);
  };

  const handleContinue = () => {
    const nextIndex = questionIndex + 1;

    if (nextIndex >= totalQuestions) {
      if (isReview) {
        queryClient.invalidateQueries({ queryKey: ['reviewQuestions'] });
        navigation.navigate('Main', { screen: 'Review' });
        return;
      }

      if (completeLesson.isPending) return;
      const attempts = useSessionStore.getState().sessionAttempts;
      completeLesson.mutate(
        { lessonId: lessonId as string, attempts },
        {
          onSuccess: (result) => {
            resetSession();
            posthog.capture('lesson_completed', {
              lessonId: lessonId as string,
              accuracy: result.accuracy,
              streakExtended: result.streakExtended,
            });
            if (result.streakExtended) {
              navigation.navigate('StreakCelebration', {
                currentStreak: result.currentStreak,
                accuracy: result.accuracy,
                lessonsCompleted: result.lessonsCompleted,
              });
            } else {
              navigation.navigate('Main', { screen: 'Home' });
            }
          },
        }
      );
      return;
    }

    const { screen, params } = resolveQuestionScreen({
      isPlacement: false,
      isReview,
      lessonId,
      questionIndex: nextIndex,
      questionType: questions[nextIndex].type,
    });
    navigation.replace(screen, params);
  };

  return (
    <ScreenContainer>
      <ProgressBar progress={totalQuestions > 0 ? (questionIndex + 1) / totalQuestions : 0} />

      <View style={styles.content}>
        <Text style={styles.prompt}>{currentQuestion.prompt}</Text>
        {currentQuestion.leetcodeRef ? <Text style={styles.leetcodeRef}>{currentQuestion.leetcodeRef}</Text> : null}

        <CodeBlock
          code={solution.code}
          blanks={solution.blanks}
          filledTokens={filledTokens}
          checked={checked}
          revealedBlankIds={revealedBlankIds}
          onBlankPress={handleBlankPress}
        />

        {activeBlank ? <TokenPicker blank={activeBlank} onSelect={handleTokenSelect} /> : null}
      </View>

      {checked ? (
        <FeedbackBanner correct={allCorrect} explanation={currentQuestion.explanation} onContinue={handleContinue} />
      ) : (
        <View style={styles.footer}>
          <Button label="Check" onPress={handleCheck} disabled={!allFilled} />
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingTop: spacing.lg,
    gap: spacing.md,
  },
  prompt: {
    color: colors.textPrimary,
    fontFamily: typography.bodySemiBold,
    fontSize: typography.sizes.lg,
    lineHeight: 26,
  },
  leetcodeRef: {
    color: colors.textSecondary,
    fontFamily: typography.mono,
    fontSize: typography.sizes.xs,
  },
  footer: {
    paddingBottom: spacing.md,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  subtitle: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.base,
    textAlign: 'center',
  },
});
