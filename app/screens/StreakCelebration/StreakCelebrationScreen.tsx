import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Button } from '../../components/common/Button';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { colors, spacing, typography } from '../../lib/theme';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'StreakCelebration'>;

export function StreakCelebrationScreen({ navigation }: Props) {
  return (
    <ScreenContainer>
      <View style={styles.center}>
        <Feather name="zap" size={48} color={colors.accent} />
        <Text style={styles.streakNumber}>0</Text>
        <Text style={styles.title}>Streak celebration lands here</Text>
        <View style={styles.chipRow}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>0 lessons</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>0% accuracy</Text>
          </View>
        </View>
      </View>
      <Button label="Continue" onPress={() => navigation.navigate('Main', { screen: 'Home' })} />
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
  streakNumber: {
    color: colors.textPrimary,
    fontFamily: typography.display,
    fontSize: typography.sizes.xxl,
  },
  title: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.base,
    textAlign: 'center',
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  chip: {
    backgroundColor: colors.bgRaised,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
  },
  chipText: {
    color: colors.textPrimary,
    fontFamily: typography.bodyMedium,
    fontSize: typography.sizes.sm,
  },
});
