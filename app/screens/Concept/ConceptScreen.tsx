import { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { usePostHog } from 'posthog-react-native';

import { ArrayPointersDiagram } from '../../components/concept/ArrayPointersDiagram';
import { LinkedListDiagram } from '../../components/concept/LinkedListDiagram';
import { Button } from '../../components/common/Button';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { ProgressBar } from '../../components/gamification/ProgressBar';
import { colors, spacing, typography } from '../../lib/theme';
import type { RootStackParamList } from '../../navigation/types';
import { useCompleteConceptLesson } from '../../state/queries/useCompleteConceptLesson';
import { useLessonQuestions } from '../../state/queries/useLessonQuestions';

type Props = NativeStackScreenProps<RootStackParamList, 'Concept'>;

export function ConceptScreen({ route, navigation }: Props) {
  const { lessonId, nextLessonId } = route.params;
  const slidesQuery = useLessonQuestions(lessonId);
  const completeConceptLesson = useCompleteConceptLesson();
  const posthog = usePostHog();

  const [slideIndex, setSlideIndex] = useState(0);

  const slides = slidesQuery.data ?? [];
  const totalSlides = slides.length;
  const currentSlide = slides[slideIndex];
  const isLastSlide = slideIndex >= totalSlides - 1;

  const handleNext = () => {
    if (!isLastSlide) {
      setSlideIndex((index) => index + 1);
      return;
    }

    if (completeConceptLesson.isPending) return;
    completeConceptLesson.mutate(lessonId, {
      onSuccess: () => {
        posthog.capture('concept_lesson_completed', { lessonId });
        navigation.replace('Question', { lessonId: nextLessonId, questionIndex: 0 });
      },
    });
  };

  if (slidesQuery.isLoading) {
    return (
      <ScreenContainer>
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} />
        </View>
      </ScreenContainer>
    );
  }

  if (!currentSlide) {
    return (
      <ScreenContainer>
        <View style={styles.center}>
          <Text style={styles.subtitle}>No lesson content found.</Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ProgressBar progress={totalSlides > 0 ? (slideIndex + 1) / totalSlides : 0} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.prompt}>{currentSlide.prompt}</Text>

        {currentSlide.diagram?.kind === 'array_pointers' ? (
          <ArrayPointersDiagram diagram={currentSlide.diagram} />
        ) : null}
        {currentSlide.diagram?.kind === 'linked_list' ? <LinkedListDiagram diagram={currentSlide.diagram} /> : null}

        {currentSlide.explanation ? <Text style={styles.caption}>{currentSlide.explanation}</Text> : null}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label={isLastSlide ? 'Start Quiz' : 'Next'}
          onPress={handleNext}
          disabled={completeConceptLesson.isPending}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingTop: spacing.lg,
    gap: spacing.lg,
  },
  prompt: {
    color: colors.textPrimary,
    fontFamily: typography.body,
    fontSize: typography.sizes.lg,
    lineHeight: 26,
  },
  caption: {
    color: colors.accent,
    fontFamily: typography.bodySemiBold,
    fontSize: typography.sizes.sm,
  },
  footer: {
    paddingTop: spacing.md,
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
