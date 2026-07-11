import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useQueryClient } from '@tanstack/react-query';
import { usePostHog } from 'posthog-react-native';

import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { EmptyState } from '../../components/common/EmptyState';
import { LoadingState } from '../../components/common/LoadingState';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { ProgressBar } from '../../components/gamification/ProgressBar';
import { StatChip } from '../../components/gamification/StatChip';
import { ensureSession } from '../../lib/auth';
import { supabase } from '../../lib/supabase';
import { colors, spacing, typography } from '../../lib/theme';
import type { RootStackParamList, TabParamList } from '../../navigation/types';
import { GOALS } from '../Onboarding/GoalStep';
import { useCompleteOnboarding } from '../../state/queries/useCompleteOnboarding';
import { usePatternProgress } from '../../state/queries/usePatternProgress';
import { useProfileStats } from '../../state/queries/useProfileStats';
import { useUserStats } from '../../state/queries/useUserStats';

function formatSignupDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function ProfileScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<TabParamList>>();
  const queryClient = useQueryClient();
  const posthog = usePostHog();

  const profileStats = useProfileStats();
  const userStats = useUserStats();
  const patternProgress = usePatternProgress();
  const updateGoal = useCompleteOnboarding();

  const handleSignOut = () => {
    Alert.alert(
      'Sign out?',
      "This resets your streak, XP, and progress — there's no way back into this guest account.",
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign out',
          style: 'destructive',
          onPress: async () => {
            posthog.capture('signed_out');
            await supabase.auth.signOut();
            queryClient.clear();
            await ensureSession();
            navigation
              .getParent<NativeStackNavigationProp<RootStackParamList>>()
              ?.reset({ index: 0, routes: [{ name: 'Onboarding' }] });
          },
        },
      ]
    );
  };

  const handleGoalChange = (minutes: number) => {
    updateGoal.mutate(minutes);
    posthog.capture('daily_goal_changed', { minutes });
  };

  if (profileStats.isLoading || userStats.isLoading) {
    return (
      <ScreenContainer>
        <LoadingState />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.name}>{profileStats.data?.displayName}</Text>
          <Text style={styles.subtitle}>
            {profileStats.data ? `Preparing since ${formatSignupDate(profileStats.data.signupDate)}` : ''}
          </Text>
        </View>

        <View style={styles.chipRow}>
          <StatChip label={`${userStats.data?.currentStreak ?? 0} day streak`} />
          <StatChip label={`${profileStats.data?.lessonsDone ?? 0} lessons`} />
          <StatChip label={`${Math.round((profileStats.data?.overallAccuracy ?? 0) * 100)}% accuracy`} />
        </View>

        <Text style={styles.sectionTitle}>Daily goal</Text>
        <View style={styles.goalRow}>
          {GOALS.map((goal) => {
            const selected = goal.minutes === userStats.data?.dailyGoalMinutes;
            return (
              <Pressable
                key={goal.id}
                onPress={() => handleGoalChange(goal.minutes)}
                style={[styles.goalPill, selected && styles.goalPillSelected]}
              >
                <Text style={[styles.goalPillText, selected && styles.goalPillTextSelected]}>{goal.minutes} min</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Patterns</Text>
        {patternProgress.isLoading ? (
          <LoadingState />
        ) : patternProgress.data && patternProgress.data.length > 0 ? (
          <View style={styles.patternList}>
            {patternProgress.data.map((pattern) => (
              <Card key={pattern.patternId} style={styles.patternCard}>
                <View style={styles.patternHeader}>
                  <Text style={styles.patternName}>{pattern.patternName}</Text>
                  <Text style={styles.patternPercentage}>{Math.round(pattern.percentage * 100)}%</Text>
                </View>
                <ProgressBar progress={pattern.percentage} />
              </Card>
            ))}
          </View>
        ) : (
          <EmptyState message="No patterns started yet." />
        )}

        <Button label="Sign out" onPress={handleSignOut} variant="secondary" />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  header: {
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  name: {
    color: colors.textPrimary,
    fontFamily: typography.display,
    fontSize: typography.sizes.xl,
  },
  subtitle: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontFamily: typography.bodySemiBold,
    fontSize: typography.sizes.base,
  },
  goalRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: -spacing.sm,
  },
  goalPill: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgRaised,
    borderRadius: 999,
    paddingVertical: spacing.sm,
  },
  goalPillSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  goalPillText: {
    color: colors.textSecondary,
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
  },
  goalPillTextSelected: {
    color: colors.bg,
  },
  patternList: {
    gap: spacing.sm,
    marginTop: -spacing.sm,
  },
  patternCard: {
    gap: spacing.sm,
  },
  patternHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  patternName: {
    color: colors.textPrimary,
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.base,
  },
  patternPercentage: {
    color: colors.textSecondary,
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
  },
});
