import { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors } from '../../lib/theme';

const THICKNESS = 4;

interface Point {
  x: number;
  y: number;
}

interface PathConnectorProps {
  from: Point;
  to: Point;
  traveled: boolean;
}

// Renders a right-angle "elbow" between two node centers: down from `from`,
// across to `to`'s x, then down into `to` — mirrors the mockup's zigzag path.
export function PathConnector({ from, to, traveled }: PathConnectorProps) {
  const midY = (from.y + to.y) / 2;
  const color = traveled ? colors.success : colors.border;

  return (
    <Fragment>
      <View
        style={[
          styles.segment,
          {
            left: from.x - THICKNESS / 2,
            top: from.y,
            height: Math.max(midY - from.y, 0),
            backgroundColor: color,
          },
        ]}
      />
      <View
        style={[
          styles.segment,
          {
            left: Math.min(from.x, to.x) - THICKNESS / 2,
            top: midY - THICKNESS / 2,
            width: Math.abs(to.x - from.x) + THICKNESS,
            height: THICKNESS,
            backgroundColor: color,
          },
        ]}
      />
      <View
        style={[
          styles.segment,
          {
            left: to.x - THICKNESS / 2,
            top: midY,
            height: Math.max(to.y - midY, 0),
            backgroundColor: color,
          },
        ]}
      />
    </Fragment>
  );
}

const styles = StyleSheet.create({
  segment: {
    position: 'absolute',
    width: THICKNESS,
  },
});
