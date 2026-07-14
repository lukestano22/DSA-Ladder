import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { EmptyState } from '../../components/common/EmptyState';
import { LoadingState } from '../../components/common/LoadingState';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { TopicList } from '../../components/topics/TopicList';
import { resolveNextLesson } from '../../lib/topics';
import { colors, radius, spacing, typography } from '../../lib/theme';
import { usePatternProgress, type PatternProgress } from '../../state/queries/usePatternProgress';
import { useUserStats } from '../../state/queries/useUserStats';
import type { Track } from '../../types';

const TRACKS: { id: Track; label: string }[] = [
  { id: 'dsa', label: 'DSA' },
  { id: 'os', label: 'OS' },
];

export function HomeScreen() {
  const navigation = useNavigation();
  const patternProgress = usePatternProgress();
  const userStats = useUserStats();

  const [selectedTrack, setSelectedTrack] = useState<Track>('dsa');

  const topics = (patternProgress.data ?? []).filter((pattern) => pattern.track === selectedTrack);

  const handleTopicPress = (pattern: PatternProgress) => {
    const next = resolveNextLesson(pattern.lessons);
    if (!next) return;

    if (next.kind === 'concept') {
      const firstQuiz = pattern.lessons.find((lesson) => lesson.kind === 'quiz');
      navigation.navigate('Concept', { lessonId: next.id, nextLessonId: firstQuiz?.id ?? next.id });
      return;
    }

    navigation.navigate('Question', { lessonId: next.id, questionIndex: 0 });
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

      <View style={styles.trackRow}>
        {TRACKS.map((track) => {
          const selected = track.id === selectedTrack;
          return (
            <Pressable
              key={track.id}
              onPress={() => setSelectedTrack(track.id)}
              style={[styles.trackPill, selected && styles.trackPillSelected]}
            >
              <Text style={[styles.trackPillText, selected && styles.trackPillTextSelected]}>{track.label}</Text>
            </Pressable>
          );
        })}
      </View>

      {patternProgress.isLoading ? (
        <LoadingState />
      ) : patternProgress.isError ? (
        <EmptyState message="Couldn't load topics. Pull to retry soon." />
      ) : topics.length === 0 ? (
        <EmptyState message="No topics here yet." />
      ) : (
        <TopicList patterns={topics} onTopicPress={handleTopicPress} />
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
  trackRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  trackPill: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgRaised,
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
  },
  trackPillSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  trackPillText: {
    color: colors.textSecondary,
    fontFamily: typography.bodySemiBold,
    fontSize: typography.sizes.base,
  },
  trackPillTextSelected: {
    color: colors.bg,
  },
});
