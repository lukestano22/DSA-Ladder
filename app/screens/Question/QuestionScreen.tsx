import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { Button } from '../../components/common/Button';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { FeedbackBanner } from '../../components/question/FeedbackBanner';
import { OptionCard, type OptionStatus } from '../../components/question/OptionCard';
import { isOptionCorrect } from '../../lib/validation';
import { colors, radius, spacing, typography } from '../../lib/theme';
import type { RootStackParamList } from '../../navigation/types';
import { useCompleteLesson } from '../../state/queries/useCompleteLesson';
import { useCompletePlacement } from '../../state/queries/useCompletePlacement';
import { useLessonQuestions } from '../../state/queries/useLessonQuestions';
import { useLogAttempt } from '../../state/queries/useLogAttempt';
import { usePlacementQuestions } from '../../state/queries/usePlacementQuestions';
import { useSessionStore } from '../../state/stores/useSessionStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Question'>;

export function QuestionScreen({ route, navigation }: Props) {
  const { lessonId, questionIndex = 0, isPlacement = false } = route.params;
  const lessonQuestionsQuery = useLessonQuestions(isPlacement ? null : lessonId ?? null);
  const placementQuestionsQuery = usePlacementQuestions(isPlacement);
  const questionsQuery = isPlacement ? placementQuestionsQuery : lessonQuestionsQuery;

  const logAttempt = useLogAttempt();
  const completeLesson = useCompleteLesson();
  const completePlacement = useCompletePlacement();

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
    if (!isPlacement && lessonId) startLesson(lessonId);
  }, [isPlacement, lessonId, startLesson]);

  // Lessons mix question types (Section 5.3) — if the question at this
  // index turns out to be fill_blank, hand off to the FillBlank screen
  // instead of trying to render options for it. Placement quizzes never
  // include fill_blank questions, so this only applies to real lessons.
  useEffect(() => {
    if (!isPlacement && lessonId && currentQuestion && currentQuestion.type === 'fill_blank') {
      navigation.replace('FillBlank', { lessonId, questionIndex });
    }
  }, [isPlacement, currentQuestion, lessonId, questionIndex, navigation]);

  const progressStyle = useAnimatedStyle(() => ({
    width: withTiming(totalQuestions > 0 ? `${((questionIndex + 1) / totalQuestions) * 100}%` : '0%', {
      duration: 250,
    }),
  }));

  const handleSelect = (optionId: string) => {
    if (isAnswered || !currentQuestion?.options) return;
    setSelectedOptionId(optionId);
    setIsAnswered(true);

    const correct = isOptionCorrect(currentQuestion.options, optionId);
    logAttempt.mutate({ questionId: currentQuestion.id, correct });

    if (isPlacement) {
      setPlacementAttempts((prev) => [...prev, { lessonId: currentQuestion.lessonId, correct }]);
    } else {
      addSessionAttempt(correct);
    }
  };

  const handleContinue = () => {
    const nextIndex = questionIndex + 1;

    if (nextIndex >= totalQuestions) {
      if (isPlacement) {
        if (completePlacement.isPending) return;
        completePlacement.mutate(placementAttempts, {
          onSuccess: () => navigation.navigate('Main', { screen: 'Home' }),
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

    if (isPlacement) {
      navigation.replace('Question', { questionIndex: nextIndex, isPlacement: true });
      return;
    }

    const nextQuestion = questions[nextIndex];
    if (nextQuestion.type === 'fill_blank') {
      navigation.replace('FillBlank', { lessonId: lessonId as string, questionIndex: nextIndex });
    } else {
      navigation.replace('Question', { lessonId: lessonId as string, questionIndex: nextIndex });
    }
  };

  if (questionsQuery.isLoading || (!isPlacement && currentQuestion?.type === 'fill_blank')) {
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
      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, progressStyle]} />
      </View>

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
  progressTrack: {
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.bgRaised,
    marginTop: spacing.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent,
  },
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
