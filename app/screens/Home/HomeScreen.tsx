import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/common/ScreenContainer';
import { colors, spacing, typography } from '../../lib/theme';

export function HomeScreen() {
  return (
    <ScreenContainer>
      <View style={styles.topBar}>
        <View style={styles.statPill}>
          <Feather name="zap" size={16} color={colors.accent} />
          <Text style={styles.statText}>0</Text>
        </View>
        <View style={styles.statPill}>
          <Feather name="star" size={16} color={colors.accent} />
          <Text style={styles.statText}>0 XP</Text>
        </View>
      </View>
      <View style={styles.center}>
        <Text style={styles.title}>Skill Path</Text>
        <Text style={styles.subtitle}>Seeded units and lessons will render here as a path.</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    paddingTop: spacing.sm,
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.bgRaised,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 999,
  },
  statText: {
    color: colors.textPrimary,
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
  },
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
    fontSize: typography.sizes.base,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
});
