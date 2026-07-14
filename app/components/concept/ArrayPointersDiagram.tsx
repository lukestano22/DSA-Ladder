import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../../lib/theme';
import type { Diagram } from '../../types';

interface ArrayPointersDiagramProps {
  diagram: Extract<Diagram, { kind: 'array_pointers' }>;
}

export function ArrayPointersDiagram({ diagram }: ArrayPointersDiagramProps) {
  const pointersByIndex = new Map<number, string[]>();
  for (const pointer of diagram.pointers) {
    const labels = pointersByIndex.get(pointer.index) ?? [];
    labels.push(pointer.label);
    pointersByIndex.set(pointer.index, labels);
  }

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {diagram.values.map((value, index) => {
        const labels = pointersByIndex.get(index);
        return (
          <View key={index} style={styles.column}>
            <View style={styles.labelSlot}>
              {labels?.map((label) => (
                <Text key={label} style={styles.label}>
                  {label}
                </Text>
              ))}
            </View>
            <View style={[styles.cell, labels && styles.cellActive]}>
              <Text style={styles.value}>{value}</Text>
            </View>
            <View style={styles.labelSlot}>{labels ? <Text style={styles.arrow}>{'↑'}</Text> : null}</View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  column: {
    alignItems: 'center',
  },
  labelSlot: {
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: colors.accent,
    fontFamily: typography.bodySemiBold,
    fontSize: typography.sizes.xs,
  },
  arrow: {
    color: colors.accent,
    fontSize: typography.sizes.sm,
  },
  cell: {
    width: 44,
    height: 44,
    marginHorizontal: 3,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accentTint,
  },
  value: {
    color: colors.textPrimary,
    fontFamily: typography.monoMedium,
    fontSize: typography.sizes.base,
  },
});
