import { StyleSheet, Text, View } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';
import { Feather } from '@expo/vector-icons';

import { Button } from '../../components/common/Button';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { colors, radius, spacing, typography } from '../../lib/theme';

export type GoalId = 'casual' | 'regular' | 'serious' | 'intense';

export const GOALS: { id: GoalId; label: string; description: string; minutes: number }[] = [
  { id: 'casual', label: 'Casual', description: '5 minutes a day', minutes: 5 },
  { id: 'regular', label: 'Regular', description: '10 minutes a day', minutes: 10 },
  { id: 'serious', label: 'Serious', description: '20 minutes a day', minutes: 20 },
  { id: 'intense', label: 'Intense', description: '30 minutes a day', minutes: 30 },
];

interface GoalStepProps {
  selectedGoal: GoalId | null;
  onSelect: (goal: GoalId) => void;
  onNext: () => void;
}

export function GoalStep({ selectedGoal, onSelect, onNext }: GoalStepProps) {
  return (
    <ScreenContainer>
      <Text style={styles.title}>What&apos;s your pace?</Text>
      <Text style={styles.subtitle}>You can change this later in your profile.</Text>

      <View style={styles.list}>
        {GOALS.map((goal) => {
          const selected = goal.id === selectedGoal;
          return (
            <Pressable
              key={goal.id}
              onPress={() => onSelect(goal.id)}
              style={[styles.card, selected && styles.cardSelected]}
            >
              <View style={[styles.radio, selected && styles.radioSelected]}>
                {selected ? <Feather name="check" size={14} color={colors.bg} /> : null}
              </View>
              <View>
                <Text style={styles.cardLabel}>{goal.label}</Text>
                <Text style={styles.cardDescription}>{goal.description}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <Button label="Continue" onPress={onNext} disabled={!selectedGoal} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.textPrimary,
    fontFamily: typography.displayMedium,
    fontSize: typography.sizes.xl,
    marginTop: spacing.lg,
  },
  subtitle: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  list: {
    flex: 1,
    gap: spacing.sm,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.bgRaised,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  cardSelected: {
    borderColor: colors.accent,
    backgroundColor: 'rgba(232,168,124,0.1)',
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.locked,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  cardLabel: {
    color: colors.textPrimary,
    fontFamily: typography.bodySemiBold,
    fontSize: typography.sizes.base,
  },
  cardDescription: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.sm,
    marginTop: 2,
  },
});
