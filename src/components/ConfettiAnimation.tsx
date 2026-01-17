import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withDelay, 
  withRepeat, 
  withTiming, 
  Easing 
} from 'react-native-reanimated';
import { colors } from '../theme/colors';

const { width, height } = Dimensions.get('window');
const NUM_CONFETTI = 50;
const CONFETTI_COLORS = [
  colors.gold.primary, 
  colors.maroon.primary, 
  colors.green.light, 
  colors.ivory.primary
];

const ConfettiPiece = ({ index }: { index: number }) => {
  const x = useSharedValue(Math.random() * width);
  const y = useSharedValue(-50);
  const rotation = useSharedValue(0);
  const color = CONFETTI_COLORS[index % CONFETTI_COLORS.length];

  useEffect(() => {
    // Randomize duration and delay for natural feel
    const duration = 3000 + Math.random() * 2000;
    const delay = Math.random() * 1000;

    y.value = withDelay(delay, withRepeat(withTiming(height + 100, {
      duration: duration,
      easing: Easing.linear,
    }), -1));

    x.value = withDelay(delay, withRepeat(withTiming(x.value + (Math.random() - 0.5) * 100, {
      duration: duration,
      easing: Easing.linear, // Swing effect can be more complex, keeping simple linear fallback
    }), -1));

    rotation.value = withDelay(delay, withRepeat(withTiming(360, {
      duration: duration * 0.8,
    }), -1));
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: x.value },
        { translateY: y.value },
        { rotate: `${rotation.value}deg` },
        { rotateX: `${rotation.value}deg` },
      ],
      backgroundColor: color,
    };
  });

  return <Animated.View style={[styles.piece, animatedStyle]} />;
};

export const ConfettiAnimation = () => {
  return (
    <View style={styles.container} pointerEvents="none">
      {Array.from({ length: NUM_CONFETTI }).map((_, i) => (
        <ConfettiPiece key={i} index={i} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
  },
  piece: {
    width: 10,
    height: 10,
    position: 'absolute',
    borderRadius: 2,
  },
});
