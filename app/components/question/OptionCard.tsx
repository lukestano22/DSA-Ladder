import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { colors, radius, spacing, typography } from '../../lib/theme';

export type OptionStatus = 'idle' | 'correct' | 'incorrect' | 'muted';

interface OptionCardProps {
  label: string;
  status: OptionStatus;
  disabled: boolean;
  onPress: () => void;
}

const IDLE_BG = colors.bgRaised;
const IDLE_BORDER = colors.border;
const CORRECT_BG = colors.successTint;
const INCORRECT_BG = colors.errorTint;

// 0 = idle, 1 = correct, 2 = incorrect — interpolated so the tapped card's
// color transitions smoothly instead of snapping (Section 5.2).
function statusToProgress(status: OptionStatus): number {
  if (status === 'correct') return 1;
  if (status === 'incorrect') return 2;
  return 0;
}

export function OptionCard({ label, status, disabled, onPress }: OptionCardProps) {
  const progress = useSharedValue(statusToProgress(status));

  useEffect(() => {
    progress.value = withTiming(statusToProgress(status), { duration: 220 });
  }, [status, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(progress.value, [0, 1, 2], [IDLE_BG, CORRECT_BG, INCORRECT_BG]),
    borderColor: interpolateColor(progress.value, [0, 1, 2], [IDLE_BORDER, colors.success, colors.error]),
  }));

  return (
    <Pressable onPress={onPress} disabled={disabled}>
      {({ pressed }) => (
        <Animated.View
          style={[
            styles.base,
            animatedStyle,
            status === 'muted' && styles.muted,
            pressed && status === 'idle' && styles.pressed,
          ]}
        >
          <Text style={[styles.label, status === 'muted' && styles.mutedLabel]}>{label}</Text>
        </Animated.View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    borderWidth: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  pressed: {
    opacity: 0.85,
  },
  muted: {
    opacity: 0.5,
  },
  label: {
    color: colors.textPrimary,
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.base,
  },
  mutedLabel: {
    color: colors.textSecondary,
  },
});
