import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { usePostHog } from 'posthog-react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { Button } from '../../components/common/Button';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { StatChip } from '../../components/gamification/StatChip';
import { getStreakMessage } from '../../lib/streakMessages';
import { colors, spacing, typography } from '../../lib/theme';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'StreakCelebration'>;

export function StreakCelebrationScreen({ route, navigation }: Props) {
  const { currentStreak, accuracy, lessonsCompleted } = route.params;
  const scale = useSharedValue(0.5);
  const posthog = usePostHog();

  useEffect(() => {
    scale.value = withSpring(1, { damping: 8 });
    posthog.capture('streak_celebration_shown', { currentStreak, accuracy, lessonsCompleted });
    // Only fire once per mount — deps intentionally exclude posthog/props.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scale]);

  const flameStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleContinue = () => {
    navigation.navigate('Main', { screen: 'Home' });
  };

  return (
    <ScreenContainer>
      <View style={styles.center}>
        <Animated.View style={flameStyle}>
          <Feather name="zap" size={56} color={colors.accent} />
        </Animated.View>
        <Text style={styles.streakNumber}>{currentStreak}</Text>
        <Text style={styles.streakLabel}>day streak</Text>
        <Text style={styles.message}>{getStreakMessage(currentStreak)}</Text>
        <View style={styles.chipRow}>
          <StatChip label={`${lessonsCompleted} lessons`} />
          <StatChip label={`${Math.round(accuracy * 100)}% accuracy`} />
        </View>
      </View>
      <Button label="Continue" onPress={handleContinue} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  streakNumber: {
    color: colors.textPrimary,
    fontFamily: typography.display,
    fontSize: typography.sizes.xxl,
    marginTop: spacing.md,
  },
  streakLabel: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
  },
  message: {
    color: colors.textPrimary,
    fontFamily: typography.body,
    fontSize: typography.sizes.base,
    textAlign: 'center',
    marginTop: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
});
