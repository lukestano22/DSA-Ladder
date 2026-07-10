import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../../lib/theme';

interface UnitBannerProps {
  patternName: string;
  unitName: string;
}

export function UnitBanner({ patternName, unitName }: UnitBannerProps) {
  return (
    <View style={styles.banner}>
      <Text style={styles.pattern}>{patternName.toUpperCase()}</Text>
      <Text style={styles.unit}>{unitName}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.bgRaised,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: radius.lg,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  pattern: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.xs,
    letterSpacing: 0.5,
  },
  unit: {
    color: colors.textPrimary,
    fontFamily: typography.displayMedium,
    fontSize: typography.sizes.lg,
    marginTop: 2,
  },
});
