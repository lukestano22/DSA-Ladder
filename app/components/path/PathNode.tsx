import { useEffect } from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Feather } from '@expo/vector-icons';

import { colors } from '../../lib/theme';
import type { NodeState } from '../../types';

export const NODE_SIZE_BY_STATE: Record<NodeState, number> = {
  completed: 60,
  active: 72,
  locked: 60,
};

const iconByState: Record<NodeState, keyof typeof Feather.glyphMap> = {
  completed: 'check',
  active: 'play',
  locked: 'lock',
};

interface PathNodeProps {
  state: NodeState;
  onPress: () => void;
  style?: ViewStyle;
}

export function PathNode({ state, onPress, style }: PathNodeProps) {
  const pulse = useSharedValue(0);
  const shake = useSharedValue(0);

  useEffect(() => {
    pulse.value = state === 'active' ? withRepeat(withTiming(1, { duration: 900 }), -1, true) : 0;
  }, [state, pulse]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pulse.value * 0.08 }, { translateX: shake.value }],
    opacity: 1 - pulse.value * 0.15,
  }));

  const handlePress = () => {
    if (state === 'locked') {
      // eslint-disable-next-line react-hooks/immutability -- Reanimated shared values are mutated via `.value` by design, outside React's render/state model.
      shake.value = withSequence(
        withTiming(-6, { duration: 40 }),
        withTiming(6, { duration: 80 }),
        withTiming(-4, { duration: 80 }),
        withTiming(0, { duration: 60 })
      );
      return;
    }
    onPress();
  };

  const size = NODE_SIZE_BY_STATE[state];

  return (
    <Pressable onPress={handlePress} style={style} hitSlop={12}>
      <Animated.View
        style={[
          styles.base,
          { width: size, height: size, borderRadius: size / 2 },
          stateStyles[state],
          animatedStyle,
        ]}
      >
        <Feather
          name={iconByState[state]}
          size={state === 'active' ? 30 : 26}
          color={state === 'locked' ? colors.locked : colors.bg}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const stateStyles = StyleSheet.create({
  completed: {
    backgroundColor: colors.success,
  },
  active: {
    backgroundColor: colors.accent,
  },
  locked: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.locked,
  },
});
