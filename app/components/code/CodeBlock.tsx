import { StyleSheet, Text, View } from 'react-native';

import { tokenizeCode } from '../../lib/codeTokenizer';
import { colors, radius, spacing, typography } from '../../lib/theme';
import type { Blank } from '../../types';
import { BlankToken, type BlankTokenStatus } from './BlankToken';

interface CodeBlockProps {
  code: string;
  blanks: Blank[];
  filledTokens: Record<string, string>;
  checked: boolean;
  revealedBlankIds: Set<string>;
  onBlankPress: (blankId: string) => void;
}

export function CodeBlock({ code, blanks, filledTokens, checked, revealedBlankIds, onBlankPress }: CodeBlockProps) {
  const segments = tokenizeCode(code);
  const blankById = new Map(blanks.map((blank) => [blank.id, blank]));

  return (
    <View style={styles.card}>
      <Text style={styles.code}>
        {segments.map((segment, index) => {
          if (segment.type === 'text') {
            return <Text key={index}>{segment.value}</Text>;
          }

          const blank = blankById.get(segment.id);
          if (!blank) return null;

          const filledValue = filledTokens[segment.id];
          let status: BlankTokenStatus = 'empty';
          let label = '____';

          if (filledValue) {
            label = filledValue;
            status = 'filled';

            if (checked) {
              const isRevealed = revealedBlankIds.has(segment.id);
              if (filledValue === blank.correctToken) {
                status = 'correct';
              } else if (isRevealed) {
                status = 'correct';
                label = blank.correctToken;
              } else {
                status = 'incorrect';
              }
            }
          }

          return (
            <BlankToken key={segment.id} label={label} status={status} onPress={() => onBlankPress(segment.id)} />
          );
        })}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgRaised,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  code: {
    color: colors.textPrimary,
    fontFamily: typography.mono,
    fontSize: typography.sizes.sm,
    lineHeight: 22,
  },
});
