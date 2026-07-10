import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { SkillPath } from '../../components/path/SkillPath';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { useSkillPath } from '../../state/queries/useSkillPath';
import { useUserStats } from '../../state/queries/useUserStats';
import { colors, radius, spacing, typography } from '../../lib/theme';
import type { SkillPathNode } from '../../types';

export function HomeScreen() {
  const navigation = useNavigation();
  const skillPath = useSkillPath();
  const userStats = useUserStats();

  const handleNodePress = (node: SkillPathNode) => {
    navigation.navigate('Question', { lessonId: node.lesson.id });
  };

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
        <SkillPath nodes={skillPath.data ?? []} onNodePress={handleNodePress} />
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
    paddingBottom: spacing.md,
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
});
