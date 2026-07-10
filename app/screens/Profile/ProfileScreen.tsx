import { StyleSheet, Text, View } from 'react-native';

import { ScreenContainer } from '../../components/common/ScreenContainer';
import { colors, spacing, typography } from '../../lib/theme';

export function ProfileScreen() {
  return (
    <ScreenContainer>
      <View style={styles.center}>
        <Text style={styles.title}>Guest</Text>
        <Text style={styles.subtitle}>Preparing since —</Text>
        <View style={styles.chipRow}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>0 streak</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>0 lessons</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>0% accuracy</Text>
          </View>
        </View>
        <Text style={styles.subtitle}>Per-pattern progress bars land here.</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  title: {
    color: colors.textPrimary,
    fontFamily: typography.display,
    fontSize: typography.sizes.xl,
  },
  subtitle: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    textAlign: 'center',
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginVertical: spacing.md,
  },
  chip: {
    backgroundColor: colors.bgRaised,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
  },
  chipText: {
    color: colors.textPrimary,
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
  },
});
