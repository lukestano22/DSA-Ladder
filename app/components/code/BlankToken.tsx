import { StyleSheet, Text } from 'react-native';

import { colors, radius, typography } from '../../lib/theme';

export type BlankTokenStatus = 'empty' | 'filled' | 'correct' | 'incorrect';

interface BlankTokenProps {
  label: string;
  status: BlankTokenStatus;
  onPress: () => void;
}

// Rendered as a nested <Text>, not a <View>, so it flows inline with the
// surrounding code text — React Native supports styled Text spans nested
// inside a parent Text for exactly this "chip inside running text" case.
export function BlankToken({ label, status, onPress }: BlankTokenProps) {
  return (
    <Text onPress={onPress} style={[styles.base, statusStyles[status]]}>
      {` ${label} `}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    fontFamily: typography.mono,
    fontSize: typography.sizes.sm,
    borderRadius: radius.sm,
  },
});

const statusStyles = StyleSheet.create({
  empty: {
    color: colors.textSecondary,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
  },
  filled: {
    color: colors.bg,
    backgroundColor: colors.accent,
  },
  correct: {
    color: colors.bg,
    backgroundColor: colors.success,
  },
  incorrect: {
    color: colors.bg,
    backgroundColor: colors.error,
  },
});
