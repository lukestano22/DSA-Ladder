import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/common/ScreenContainer';
import { useSkillPath } from '../../state/queries/useSkillPath';
import { useUserStats } from '../../state/queries/useUserStats';
import { colors, radius, spacing, typography } from '../../lib/theme';
import type { NodeState } from '../../types';

const stateIcon: Record<NodeState, keyof typeof Feather.glyphMap> = {
  completed: 'check-circle',
  active: 'play-circle',
  locked: 'lock',
};

const stateColor: Record<NodeState, string> = {
  completed: colors.success,
  active: colors.accent,
  locked: colors.locked,
};

export function HomeScreen() {
  const skillPath = useSkillPath();
  const userStats = useUserStats();

  return (
    <ScreenContainer>
      <View style={styles.topBar}>
        <View style={styles.statPill}>
          <Feather name="zap" size={16} color={colors.accent} />
          <Text style={styles.statText}>{userStats.data?.currentStreak ?? 0}</Text>
        </View>
        <View style={styles.statPill}>
          <Feather name="star" size={16} color={colors.accent} />
          <Text style={styles.statText}>{userStats.data?.totalXp ?? 0} XP</Text>
        </View>
      </View>

      {skillPath.isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} />
        </View>
      ) : skillPath.isError ? (
        <View style={styles.center}>
          <Text style={styles.subtitle}>Couldn&apos;t load the skill path. Pull to retry soon.</Text>
        </View>
      ) : (
        <View style={styles.list}>
          {skillPath.data?.map((node) => (
            <View key={node.lesson.id} style={styles.nodeRow}>
              <Feather name={stateIcon[node.state]} size={22} color={stateColor[node.state]} />
              <View style={styles.nodeText}>
                <Text style={styles.nodeUnit}>{node.unit.name}</Text>
                <Text style={styles.nodeTitle}>{node.lesson.title}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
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
    borderRadius: radius.pill,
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
  subtitle: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.base,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  list: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  nodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.bgRaised,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  nodeText: {
    flex: 1,
  },
  nodeUnit: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.xs,
  },
  nodeTitle: {
    color: colors.textPrimary,
    fontFamily: typography.bodySemiBold,
    fontSize: typography.sizes.base,
  },
});
