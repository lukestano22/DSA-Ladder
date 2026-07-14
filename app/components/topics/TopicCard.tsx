import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Pressable } from 'react-native-gesture-handler';

import { Card } from '../common/Card';
import { ProgressBar } from '../gamification/ProgressBar';
import { colors, spacing, typography } from '../../lib/theme';

interface TopicCardProps {
  name: string;
  description: string | null;
  percentage: number;
  onPress: () => void;
}

export function TopicCard({ name, description, percentage, onPress }: TopicCardProps) {
  const isComplete = percentage >= 1;

  return (
    <Pressable onPress={onPress}>
      {({ pressed }) => (
        <Card style={pressed ? styles.cardPressed : undefined}>
          <View style={styles.header}>
            <View style={styles.titleGroup}>
              <Text style={styles.name}>{name}</Text>
              {description ? (
                <Text style={styles.description} numberOfLines={2}>
                  {description}
                </Text>
              ) : null}
            </View>
            <Feather
              name={isComplete ? 'check-circle' : 'chevron-right'}
              size={20}
              color={isComplete ? colors.success : colors.textSecondary}
            />
          </View>
          <View style={styles.progressRow}>
            <View style={styles.progressTrack}>
              <ProgressBar progress={percentage} color={isComplete ? colors.success : colors.accent} />
            </View>
            <Text style={styles.percentage}>{Math.round(percentage * 100)}%</Text>
          </View>
        </Card>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardPressed: {
    opacity: 0.85,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  titleGroup: {
    flex: 1,
  },
  name: {
    color: colors.textPrimary,
    fontFamily: typography.bodySemiBold,
    fontSize: typography.sizes.base,
  },
  description: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    marginTop: 2,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  progressTrack: {
    flex: 1,
  },
  percentage: {
    color: colors.textSecondary,
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.xs,
    width: 36,
    textAlign: 'right',
  },
});
