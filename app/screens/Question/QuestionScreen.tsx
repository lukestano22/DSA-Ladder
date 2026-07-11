import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useQueryClient } from '@tanstack/react-query';
import { usePostHog } from 'posthog-react-native';

import { Button } from '../../components/common/Button';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { ProgressBar } from '../../components/gamification/ProgressBar';
import { FeedbackBanner } from '../../components/question/FeedbackBanner';
import { OptionCard, type OptionStatus } from '../../components/question/OptionCard';
import { isOptionCorrect } from '../../lib/validation';
import { colors, spacing, typography } from '../../lib/theme';
import { resolveQuestionScreen } from '../../navigation/questionRouting';
import type { RootStackParamList } from '../../navigation/types';
import { useCompleteLesson } from '../../state/queries/useCompleteLesson';
import { useCompletePlacement } from '../../state/queries/useCompletePlacement';
import { useLessonQuestions } from '../../state/queries/useLessonQuestions';
import { useLogAttempt } from '../../state/queries/useLogAttempt';
import { usePlacementQuestions } from '../../state/queries/usePlacementQuestions';
import { useReviewQuestions } from '../../state/queries/useReviewQuestions';
import { useSessionStore } from '../../state/stores/useSessionStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Question'>;

export function QuestionScreen({ route, navigation }: Props) {
  const { lessonId, questionIndex = 0, isPlacement = false, isReview = false } = route.params;
  const lessonQuestionsQuery = useLessonQuestions(!isPlacement && !isReview ? lessonId ?? null : null);
  const placementQuestionsQuery = usePlacementQuestions(isPlacement);
  const reviewQuestionsQuery = useReviewQuestions();
  const questionsQuery = isPlacement ? placementQuestionsQuery : isReview ? reviewQuestionsQuery : lessonQuestionsQuery;

  const logAttempt = useLogAttempt();
  const completeLesson = useCompleteLesson();
  const completePlacement = useCompletePlacement();
  const queryClient = useQueryClient();
  const posthog = usePostHog();

  const startLesson = useSessionStore((state) => state.startLesson);
  const addSessionAttempt = useSessionStore((state) => state.addSessionAttempt);
  const resetSession = useSessionStore((state) => state.resetSession);

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [placementAttempts, setPlacementAttempts] = useState<{ lessonId: string; correct: boolean }[]>([]);

  const questions = questionsQuery.data ?? [];
  const totalQuestions = questions.length;
  const currentQuestion = questions[questionIndex];

  useEffect(() => {
    if (!isPlacement && !isReview && lessonId) startLesson(lessonId);
  }, [isPlacement, isReview, lessonId, startLesson]);

  // Lessons (and review sessions) mix question types (Section 5.3) — if the
  // question at this index turns out to be fill_blank, hand off to the
  // FillBlank screen instead of trying to render options for it. Placement
  // quizzes never include fill_blank questions.
  useEffect(() => {
    if (currentQuestion && currentQuestion.type === 'fill_blank') {
      const { params } = resolveQuestionScreen({
        isPlacement,
        isReview,
        lessonId,
        questionIndex,
        questionType: currentQuestion.type,
      });
      navigation.replace('FillBlank', params);
    }
  }, [isPlacement, isReview, currentQuestion, lessonId, questionIndex, navigation]);

  const handleSelect = (optionId: string) => {
    if (isAnswered || !currentQuestion?.options) return;
    setSelectedOptionId(optionId);
    setIsAnswered(true);

    const correct = isOptionCorrect(currentQuestion.options, optionId);
    logAttempt.mutate({ questionId: currentQuestion.id, correct });
    posthog.capture('question_answered', {
      questionId: currentQuestion.id,
      type: currentQuestion.type,
      correct,
      mode: isPlacement ? 'placement' : isReview ? 'review' : 'lesson',
    });

    if (isPlacement) {
      setPlacementAttempts((prev) => [...prev, { lessonId: currentQuestion.lessonId, correct }]);
    } else if (!isReview) {
      addSessionAttempt(correct);
    }
  };

  const handleContinue = () => {
    const nextIndex = questionIndex + 1;

    if (nextIndex >= totalQuestions) {
      if (isReview) {
        queryClient.invalidateQueries({ queryKey: ['reviewQuestions'] });
        navigation.navigate('Main', { screen: 'Review' });
        return;
      }

      if (isPlacement) {
        if (completePlacement.isPending) return;
        completePlacement.mutate(placementAttempts, {
          onSuccess: () => {
            posthog.capture('placement_completed', { questionCount: placementAttempts.length });
            navigation.navigate('Main', { screen: 'Home' });
          },
        });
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
      isPlacement,
      isReview,
      lessonId,
      questionIndex: nextIndex,
      questionType: questions[nextIndex].type,
    });
    navigation.replace(screen, params);
  };

  if (questionsQuery.isLoading || currentQuestion?.type === 'fill_blank') {
    return (
      <ScreenContainer>
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} />
        </View>
      </ScreenContainer>
    );
  }

  if (!currentQuestion) {
    return (
      <ScreenContainer>
        <View style={styles.center}>
          <Text style={styles.subtitle}>No questions found.</Text>
        </View>
      </ScreenContainer>
    );
  }

  const selectedOption = currentQuestion.options?.find((option) => option.id === selectedOptionId);

  return (
    <ScreenContainer>
      <ProgressBar progress={totalQuestions > 0 ? (questionIndex + 1) / totalQuestions : 0} />

      <View style={styles.content}>
        <Text style={styles.prompt}>{currentQuestion.prompt}</Text>
        {currentQuestion.leetcodeRef ? <Text style={styles.leetcodeRef}>{currentQuestion.leetcodeRef}</Text> : null}

        {currentQuestion.options ? (
          <View style={styles.options}>
            {currentQuestion.options.map((option) => {
              let status: OptionStatus = 'idle';
              if (isAnswered) {
                if (option.id === selectedOptionId) {
                  status = option.correct ? 'correct' : 'incorrect';
                } else if (option.correct) {
                  status = 'correct';
                } else {
                  status = 'muted';
                }
              }
              return (
                <OptionCard
                  key={option.id}
                  label={option.label}
                  status={status}
                  disabled={isAnswered}
                  onPress={() => handleSelect(option.id)}
                />
              );
            })}
          </View>
        ) : (
          <Text style={styles.subtitle}>Fill-in-the-blank questions aren&apos;t supported on this screen yet.</Text>
        )}
      </View>

      {isAnswered && selectedOption ? (
        <FeedbackBanner
          correct={selectedOption.correct}
          explanation={selectedOption.explanation}
          onContinue={handleContinue}
        />
      ) : (
        <View style={styles.footer}>
          <Button label="Continue" onPress={handleContinue} disabled />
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
  options: {
    gap: spacing.sm,
    marginTop: spacing.sm,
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
