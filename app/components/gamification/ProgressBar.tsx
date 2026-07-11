import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { colors, radius } from '../../lib/theme';

interface ProgressBarProps {
  progress: number; // 0-1
  color?: string;
}

export function ProgressBar({ progress, color = colors.accent }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(1, progress));

  const style = useAnimatedStyle(() => ({
    width: withTiming(`${clamped * 100}%`, { duration: 250 }),
  }));

  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, { backgroundColor: color }, style]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.bgRaised,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
