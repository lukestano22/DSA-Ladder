import { StyleSheet, Text } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';

import { colors, radius, spacing, typography } from '../../lib/theme';

export type OptionStatus = 'idle' | 'correct' | 'incorrect' | 'muted';

interface OptionCardProps {
  label: string;
  status: OptionStatus;
  disabled: boolean;
  onPress: () => void;
}

export function OptionCard({ label, status, disabled, onPress }: OptionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [styles.base, statusStyles[status], pressed && status === 'idle' && styles.pressed]}
    >
      <Text style={[styles.label, status === 'muted' && styles.mutedLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgRaised,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  pressed: {
    opacity: 0.85,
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

const statusStyles = StyleSheet.create({
  idle: {},
  correct: {
    borderColor: colors.success,
    backgroundColor: 'rgba(111, 199, 184, 0.12)',
  },
  incorrect: {
    borderColor: colors.error,
    backgroundColor: 'rgba(216, 120, 90, 0.12)',
  },
  muted: {
    opacity: 0.5,
  },
});
