import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/common/ScreenContainer';
import { colors, spacing, typography } from '../../lib/theme';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'FillBlank'>;

export function FillBlankScreen({ route }: Props) {
  const { lessonId } = route.params;

  return (
    <ScreenContainer>
      <View style={styles.center}>
        <Text style={styles.title}>Fill-in-the-blank</Text>
        <Text style={styles.subtitle}>Tappable code tokenizer for lesson {lessonId} lands here.</Text>
        <View style={styles.codeBlockPlaceholder}>
          <Text style={styles.codeText}>{'def two_sum(nums, target):'}</Text>
          <Text style={styles.codeText}>{'    ____'}</Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  title: {
    color: colors.textPrimary,
    fontFamily: typography.display,
    fontSize: typography.sizes.xl,
  },
  subtitle: {
    color: colors.textSecondary,
    fontFamily: typography.body,
    fontSize: typography.sizes.base,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  codeBlockPlaceholder: {
    backgroundColor: colors.bgRaised,
    borderRadius: 8,
    padding: spacing.md,
    width: '100%',
  },
  codeText: {
    color: colors.textPrimary,
    fontFamily: typography.mono,
    fontSize: typography.sizes.sm,
  },
});
