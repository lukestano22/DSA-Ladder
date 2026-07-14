import { ScrollView, StyleSheet } from 'react-native';

import { TopicCard } from './TopicCard';
import { spacing } from '../../lib/theme';
import type { PatternProgress } from '../../state/queries/usePatternProgress';

interface TopicListProps {
  patterns: PatternProgress[];
  onTopicPress: (pattern: PatternProgress) => void;
}

// Every topic is always tappable, regardless of progress on other
// topics — a free browser (NeetCode/LeetCode-style), not a locked path.
export function TopicList({ patterns, onTopicPress }: TopicListProps) {
  return (
    <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
      {patterns.map((pattern) => (
        <TopicCard
          key={pattern.patternId}
          name={pattern.patternName}
          description={pattern.patternDescription}
          percentage={pattern.percentage}
          onPress={() => onTopicPress(pattern)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
    paddingBottom: spacing.lg,
  },
});
