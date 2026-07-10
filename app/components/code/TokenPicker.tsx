import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';

import { colors, radius, spacing, typography } from '../../lib/theme';
import type { Blank } from '../../types';

interface TokenPickerProps {
  blank: Blank;
  onSelect: (token: string) => void;
}

function shuffled<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function TokenPicker({ blank, onSelect }: TokenPickerProps) {
  // Recomputed each time this component mounts (i.e. each time a blank is
  // tapped open), matching the spec's "order shuffled per render".
  const options = useMemo(() => shuffled([blank.correctToken, ...blank.distractors]), [blank]);

  return (
    <View style={styles.row}>
      {options.map((token) => (
        <Pressable key={token} style={styles.chip} onPress={() => onSelect(token)}>
          <Text style={styles.chipText}>{token}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgRaised,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  chipText: {
    color: colors.textPrimary,
    fontFamily: typography.mono,
    fontSize: typography.sizes.sm,
  },
});
