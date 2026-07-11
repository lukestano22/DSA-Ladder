import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { LoadingState } from '../../components/common/LoadingState';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { colors, spacing, typography } from '../../lib/theme';
import { useReviewQuestions } from '../../state/queries/useReviewQuestions';

export function ReviewScreen() {
  const navigation = useNavigation();
  const reviewQuery = useReviewQuestions();
  const dueCount = reviewQuery.data?.length ?? 0;

  const handleStart = () => {
    navigation.navigate('Question', { questionIndex: 0, isReview: true });
  };

  if (reviewQuery.isLoading) {
    return (
      <ScreenContainer>
        <LoadingState />
      </ScreenContainer>
    );
  }

  if (dueCount === 0) {
    return (
      <ScreenContainer>
        <EmptyState message="All caught up! Nothing due for review right now." />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.center}>
        <Text style={styles.title}>Review</Text>
        <Text style={styles.subtitle}>
          {dueCount} question{dueCount === 1 ? '' : 's'} due, oldest first.
        </Text>
      </View>
      <Button label="Start review" onPress={handleStart} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  title: {
    color: colors.textPrimary,
    fontFamily: typography.display,
    fontSize: typography.sizes.xl,
  },
  subtitle: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.base,
    textAlign: 'center',
  },
});
