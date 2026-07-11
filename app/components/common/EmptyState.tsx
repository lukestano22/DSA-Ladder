import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '../../lib/theme';

interface EmptyStateProps {
  message: string;
}

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  message: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.base,
    textAlign: 'center',
  },
});
