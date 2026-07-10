import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Button } from '../../components/common/Button';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { colors, spacing, typography } from '../../lib/theme';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

export function OnboardingScreen({ navigation }: Props) {
  return (
    <ScreenContainer>
      <View style={styles.center}>
        <Text style={styles.title}>Welcome to DsaLadder</Text>
        <Text style={styles.subtitle}>
          Goal selection, placement quiz, and anonymous auth setup will land here.
        </Text>
      </View>
      <Button label="Get started" onPress={() => navigation.replace('Main', { screen: 'Home' })} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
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
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.base,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
});
