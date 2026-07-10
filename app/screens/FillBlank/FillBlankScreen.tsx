import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { Button } from '../../components/common/Button';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { CodeBlock } from '../../components/code/CodeBlock';
import { TokenPicker } from '../../components/code/TokenPicker';
import { FeedbackBanner } from '../../components/question/FeedbackBanner';
import { isBlankCorrect } from '../../lib/validation';
import { colors, radius, spacing, typography } from '../../lib/theme';
import type { RootStackParamList } from '../../navigation/types';
import { useCompleteLesson } from '../../state/queries/useCompleteLesson';
import { useLessonQuestions } from '../../state/queries/useLessonQuestions';
import { useLogAttempt } from '../../state/queries/useLogAttempt';
import { useSessionStore } from '../../state/stores/useSessionStore';

type Props = NativeStackScreenProps<RootStackParamList, 'FillBlank'>;

export function FillBlankScreen({ route, navigation }: Props) {
  const { lessonId, questionIndex = 0 } = route.params;
  const questionsQuery = useLessonQuestions(lessonId);
  const logAttempt = useLogAttempt();
  const completeLesson = useCompleteLesson();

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
    startLesson(lessonId);
  }, [lessonId, startLesson]);

  // Mirror of QuestionScreen's redirect: if this index turns out to hold a
  // multiple-choice question, hand off instead of rendering blanks for it.
  useEffect(() => {
    if (currentQuestion && currentQuestion.type !== 'fill_blank') {
      navigation.replace('Question', { lessonId, questionIndex });
    }
  }, [currentQuestion, lessonId, questionIndex, navigation]);

  const progressStyle = useAnimatedStyle(() => ({
    width: withTiming(totalQuestions > 0 ? `${((questionIndex + 1) / totalQuestions) * 100}%` : '0%', {
      duration: 250,
    }),
  }));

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
    addSessionAttempt(correct);
    logAttempt.mutate({ questionId: currentQuestion.id, correct });
  };

  const handleContinue = () => {
    const nextIndex = questionIndex + 1;
    if (nextIndex >= totalQuestions) {
      if (completeLesson.isPending) return;
      const attempts = useSessionStore.getState().sessionAttempts;
      completeLesson.mutate(
        { lessonId, attempts },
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
    const nextQuestion = questions[nextIndex];
    if (nextQuestion.type === 'fill_blank') {
      navigation.replace('FillBlank', { lessonId, questionIndex: nextIndex });
    } else {
      navigation.replace('Question', { lessonId, questionIndex: nextIndex });
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, progressStyle]} />
      </View>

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
