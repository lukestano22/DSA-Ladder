import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/common/Button';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { colors, spacing, typography } from '../../lib/theme';

interface PlacementOfferStepProps {
  onStart: () => void;
  onSkip: () => void;
}

export function PlacementOfferStep({ onStart, onSkip }: PlacementOfferStepProps) {
  return (
    <ScreenContainer>
      <View style={styles.center}>
        <Text style={styles.title}>Know some of this already?</Text>
        <Text style={styles.subtitle}>
          Take a quick placement quiz and we&apos;ll skip you past the lessons you&apos;ve already got down.
        </Text>
      </View>
      <View style={styles.actions}>
        <Button label="Take placement quiz" onPress={onStart} />
        <Button label="Skip for now" onPress={onSkip} variant="secondary" />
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
    paddingHorizontal: spacing.lg,
  },
  title: {
    color: colors.textPrimary,
    fontFamily: typography.displayMedium,
    fontSize: typography.sizes.xl,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.base,
    textAlign: 'center',
  },
  actions: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
});
