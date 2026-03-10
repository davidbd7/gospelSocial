import { Text } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';

export interface SwipeHintLabelsProps {
  hintOpacities: {
    right: SharedValue<number>;
    left: SharedValue<number>;
    up: SharedValue<number>;
  };
}

export function SwipeHintLabels({ hintOpacities }: SwipeHintLabelsProps) {
  const relatesStyle = useAnimatedStyle(() => ({
    opacity: hintOpacities.right.value,
  }));

  const notMeStyle = useAnimatedStyle(() => ({
    opacity: hintOpacities.left.value,
  }));

  const curiousStyle = useAnimatedStyle(() => ({
    opacity: hintOpacities.up.value,
  }));

  return (
    <>
      {/* RELATES — right side */}
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            top: '40%',
            left: 20,
            transform: [{ rotate: '-20deg' }],
          },
          relatesStyle,
        ]}>
        <Text
          style={{
            fontSize: 22,
            fontWeight: '800',
            color: '#22C55E',
            borderWidth: 3,
            borderColor: '#22C55E',
            borderRadius: 6,
            paddingHorizontal: 8,
            paddingVertical: 4,
            letterSpacing: 1,
          }}>
          RELATES
        </Text>
      </Animated.View>

      {/* NOT ME — left side */}
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            top: '40%',
            right: 20,
            transform: [{ rotate: '20deg' }],
          },
          notMeStyle,
        ]}>
        <Text
          style={{
            fontSize: 22,
            fontWeight: '800',
            color: '#EF4444',
            borderWidth: 3,
            borderColor: '#EF4444',
            borderRadius: 6,
            paddingHorizontal: 8,
            paddingVertical: 4,
            letterSpacing: 1,
          }}>
          NOT ME
        </Text>
      </Animated.View>

      {/* CURIOUS — top */}
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            top: '25%',
            alignSelf: 'center',
          },
          curiousStyle,
        ]}>
        <Text
          style={{
            fontSize: 22,
            fontWeight: '800',
            color: '#3B82F6',
            borderWidth: 3,
            borderColor: '#3B82F6',
            borderRadius: 6,
            paddingHorizontal: 8,
            paddingVertical: 4,
            letterSpacing: 1,
          }}>
          CURIOUS
        </Text>
      </Animated.View>
    </>
  );
}
