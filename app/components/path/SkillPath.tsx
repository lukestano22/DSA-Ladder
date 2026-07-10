import { useState } from 'react';
import { LayoutChangeEvent, ScrollView, StyleSheet, View } from 'react-native';

import { spacing } from '../../lib/theme';
import type { SkillPathNode } from '../../types';
import { PathConnector } from './PathConnector';
import { NODE_SIZE_BY_STATE, PathNode } from './PathNode';
import { UnitBanner } from './UnitBanner';

const ROW_HEIGHT = 110;
const AMPLITUDE = 50;
const MAX_NODE_SIZE = Math.max(...Object.values(NODE_SIZE_BY_STATE));

interface UnitGroup {
  unitId: string;
  patternName: string;
  unitName: string;
  nodes: SkillPathNode[];
}

function groupByUnit(nodes: SkillPathNode[]): UnitGroup[] {
  const groups: UnitGroup[] = [];
  for (const node of nodes) {
    const currentGroup = groups[groups.length - 1];
    if (currentGroup && currentGroup.unitId === node.unit.id) {
      currentGroup.nodes.push(node);
    } else {
      groups.push({
        unitId: node.unit.id,
        patternName: node.pattern.name,
        unitName: node.unit.name,
        nodes: [node],
      });
    }
  }
  return groups;
}

// Alternates each node left/right of center — a simple index-based zigzag,
// not random, so the path renders identically on every load.
function xOffset(index: number) {
  return index % 2 === 0 ? -AMPLITUDE : AMPLITUDE;
}

interface NodeClusterProps {
  nodes: SkillPathNode[];
  onNodePress: (node: SkillPathNode) => void;
}

function NodeCluster({ nodes, onNodePress }: NodeClusterProps) {
  const [width, setWidth] = useState(0);

  const handleLayout = (event: LayoutChangeEvent) => {
    setWidth(event.nativeEvent.layout.width);
  };

  const centers = nodes.map((_, index) => ({
    x: width / 2 + xOffset(index),
    y: index * ROW_HEIGHT + MAX_NODE_SIZE / 2,
  }));

  return (
    <View
      style={[styles.cluster, { height: nodes.length * ROW_HEIGHT + MAX_NODE_SIZE }]}
      onLayout={handleLayout}
    >
      {width > 0 &&
        nodes.slice(1).map((node, index) => (
          <PathConnector
            key={`connector-${node.lesson.id}`}
            from={centers[index]}
            to={centers[index + 1]}
            traveled={nodes[index].state === 'completed'}
          />
        ))}
      {width > 0 &&
        nodes.map((node, index) => {
          const size = NODE_SIZE_BY_STATE[node.state];
          return (
            <PathNode
              key={node.lesson.id}
              state={node.state}
              onPress={() => onNodePress(node)}
              style={{
                position: 'absolute',
                left: centers[index].x - size / 2,
                top: centers[index].y - size / 2,
              }}
            />
          );
        })}
    </View>
  );
}

interface SkillPathProps {
  nodes: SkillPathNode[];
  onNodePress: (node: SkillPathNode) => void;
}

export function SkillPath({ nodes, onNodePress }: SkillPathProps) {
  const groups = groupByUnit(nodes);

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {groups.map((group) => (
        <View key={group.unitId} style={styles.group}>
          <UnitBanner patternName={group.patternName} unitName={group.unitName} />
          <NodeCluster nodes={group.nodes} onNodePress={onNodePress} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xl,
  },
  group: {
    marginBottom: spacing.lg,
  },
  cluster: {
    width: '100%',
  },
});
