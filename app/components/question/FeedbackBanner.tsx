import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Animated, { SlideInDown } from 'react-native-reanimated';

import { Button } from '../common/Button';
import { colors, radius, spacing, typography } from '../../lib/theme';

interface FeedbackBannerProps {
  correct: boolean;
  explanation: string;
  onContinue: () => void;
}

export function FeedbackBanner({ correct, explanation, onContinue }: FeedbackBannerProps) {
  const color = correct ? colors.success : colors.error;

  return (
    <Animated.View entering={SlideInDown.duration(250)} style={[styles.banner, { borderTopColor: color }]}>
      <View style={styles.header}>
        <Feather name={correct ? 'check-circle' : 'x-circle'} size={20} color={color} />
        <Text style={[styles.headerText, { color }]}>{correct ? 'Correct!' : 'Not quite'}</Text>
      </View>
      <Text style={styles.explanation}>{explanation}</Text>
      <Button label="Continue" onPress={onContinue} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderTopWidth: 3,
    backgroundColor: colors.bgRaised,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  headerText: {
    fontFamily: typography.bodySemiBold,
    fontSize: typography.sizes.base,
  },
  explanation: {
    color: colors.textPrimary,
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    lineHeight: 20,
  },
});
