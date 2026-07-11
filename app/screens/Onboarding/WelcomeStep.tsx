import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/common/Button';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { colors, spacing, typography } from '../../lib/theme';

interface WelcomeStepProps {
  onNext: () => void;
}

export function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <ScreenContainer>
      <View style={styles.center}>
        <Text style={styles.title}>Welcome to DsaLadder</Text>
        <Text style={styles.subtitle}>
          A few quick questions, then we&apos;ll build your path through the patterns that show up most in
          interviews.
        </Text>
      </View>
      <Button label="Get started" onPress={onNext} />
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
    fontFamily: typography.display,
    fontSize: typography.sizes.xl,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.base,
    textAlign: 'center',
  },
});
