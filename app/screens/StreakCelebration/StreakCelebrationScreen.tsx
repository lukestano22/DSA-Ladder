import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { Button } from '../../components/common/Button';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { getStreakMessage } from '../../lib/streakMessages';
import { colors, radius, spacing, typography } from '../../lib/theme';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'StreakCelebration'>;

export function StreakCelebrationScreen({ route, navigation }: Props) {
  const { currentStreak, accuracy, lessonsCompleted } = route.params;
  const scale = useSharedValue(0.5);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 8 });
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
          <View style={styles.chip}>
            <Text style={styles.chipText}>{lessonsCompleted} lessons</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>{Math.round(accuracy * 100)}% accuracy</Text>
          </View>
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
  chip: {
    backgroundColor: colors.bgRaised,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  chipText: {
    color: colors.textPrimary,
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
  },
});
