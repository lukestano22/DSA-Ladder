import { Fragment } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../../lib/theme';
import type { Diagram } from '../../types';

interface LinkedListDiagramProps {
  diagram: Extract<Diagram, { kind: 'linked_list' }>;
}

export function LinkedListDiagram({ diagram }: LinkedListDiagramProps) {
  const pointersByIndex = new Map<number, string[]>();
  for (const pointer of diagram.pointers ?? []) {
    const labels = pointersByIndex.get(pointer.index) ?? [];
    labels.push(pointer.label);
    pointersByIndex.set(pointer.index, labels);
  }

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {diagram.nodes.map((node, index) => {
        const labels = pointersByIndex.get(index);
        return (
          <Fragment key={index}>
            <View style={styles.column}>
              <View style={styles.labelSlot}>
                {labels?.map((label) => (
                  <Text key={label} style={styles.label}>
                    {label}
                  </Text>
                ))}
              </View>
              <View style={[styles.node, labels && styles.nodeActive]}>
                <Text style={styles.value}>{node}</Text>
              </View>
            </View>
            {index < diagram.nodes.length - 1 ? <Text style={styles.arrow}>{'→'}</Text> : null}
          </Fragment>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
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
  node: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accentTint,
  },
  value: {
    color: colors.textPrimary,
    fontFamily: typography.monoMedium,
    fontSize: typography.sizes.base,
  },
  arrow: {
    color: colors.textSecondary,
    fontSize: typography.sizes.lg,
    marginHorizontal: spacing.xs,
    marginBottom: 14,
  },
});
