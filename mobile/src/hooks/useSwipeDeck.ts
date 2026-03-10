import { Gesture } from 'react-native-gesture-handler';
import {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  runOnJS,
  type SharedValue,
  type AnimatedStyle,
} from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';

import {
  SWIPE_X_THRESHOLD,
  SWIPE_Y_THRESHOLD,
  CARD_SPRING,
  SWIPE_SPRING,
  FLY_OUT_X,
  FLY_OUT_Y,
  MAX_ROTATION_DEG,
} from '@/src/constants/swipeThresholds';
import type { SwipeDirection } from '@/src/types/onboarding';

interface UseSwipeDeckOptions {
  onSwipeComplete: (direction: SwipeDirection) => void;
  isEnabled: boolean;
}

interface UseSwipeDeckReturn {
  gesture: ReturnType<typeof Gesture.Pan>;
  topCardStyle: AnimatedStyle<ViewStyle>;
  tintStyle: AnimatedStyle<ViewStyle>;
  card2Style: AnimatedStyle<ViewStyle>;
  card3Style: AnimatedStyle<ViewStyle>;
  hintOpacities: {
    right: SharedValue<number>;
    left: SharedValue<number>;
    up: SharedValue<number>;
  };
}

export function useSwipeDeck({
  onSwipeComplete,
  isEnabled,
}: UseSwipeDeckOptions): UseSwipeDeckReturn {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const hintRight = useSharedValue(0);
  const hintLeft = useSharedValue(0);
  const hintUp = useSharedValue(0);

  function flyCard(direction: SwipeDirection): void {
    'worklet';
    if (direction === 'right') {
      translateX.value = withSpring(FLY_OUT_X, SWIPE_SPRING, () => {
        'worklet';
        runOnJS(onSwipeComplete)(direction);
      });
    } else if (direction === 'left') {
      translateX.value = withSpring(-FLY_OUT_X, SWIPE_SPRING, () => {
        'worklet';
        runOnJS(onSwipeComplete)(direction);
      });
    } else {
      translateY.value = withSpring(FLY_OUT_Y, SWIPE_SPRING, () => {
        'worklet';
        runOnJS(onSwipeComplete)(direction);
      });
    }
  }

  function resetCard(): void {
    'worklet';
    translateX.value = withSpring(0, CARD_SPRING);
    translateY.value = withSpring(0, CARD_SPRING);
    hintRight.value = withSpring(0, CARD_SPRING);
    hintLeft.value = withSpring(0, CARD_SPRING);
    hintUp.value = withSpring(0, CARD_SPRING);
  }

  const gesture = Gesture.Pan()
    .enabled(isEnabled)
    .onUpdate((e) => {
      'worklet';
      translateX.value = e.translationX;
      translateY.value = e.translationY;

      const xRatio = Math.abs(e.translationX) / SWIPE_X_THRESHOLD;
      const yRatio = Math.abs(e.translationY) / Math.abs(SWIPE_Y_THRESHOLD);

      if (e.translationX > 0) {
        hintRight.value = Math.min(1, xRatio);
        hintLeft.value = 0;
      } else {
        hintLeft.value = Math.min(1, xRatio);
        hintRight.value = 0;
      }

      if (e.translationY < 0) {
        hintUp.value = Math.min(1, yRatio);
      } else {
        hintUp.value = 0;
      }
    })
    .onEnd((e) => {
      'worklet';
      const pastXThreshold = Math.abs(e.translationX) > SWIPE_X_THRESHOLD;
      const pastYThreshold = e.translationY < SWIPE_Y_THRESHOLD;

      if (pastYThreshold && Math.abs(e.translationX) < SWIPE_X_THRESHOLD) {
        flyCard('up');
      } else if (pastXThreshold && e.translationX > 0) {
        flyCard('right');
      } else if (pastXThreshold && e.translationX < 0) {
        flyCard('left');
      } else {
        resetCard();
      }
    });

  const topCardStyle = useAnimatedStyle<ViewStyle>(() => {
    const rotation = interpolate(
      translateX.value,
      [-SWIPE_X_THRESHOLD * 2, 0, SWIPE_X_THRESHOLD * 2],
      [-MAX_ROTATION_DEG, 0, MAX_ROTATION_DEG],
    );
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotation}deg` },
      ],
    };
  });

  const tintStyle = useAnimatedStyle<ViewStyle>(() => {
    const xAbs = Math.abs(translateX.value);
    const xRatio = Math.min(1, xAbs / SWIPE_X_THRESHOLD);
    const yRatio =
      translateY.value < 0
        ? Math.min(1, Math.abs(translateY.value) / Math.abs(SWIPE_Y_THRESHOLD))
        : 0;

    let backgroundColor = 'transparent';
    let opacity = 0;

    if (yRatio > 0 && xAbs < SWIPE_X_THRESHOLD * 0.5) {
      backgroundColor = '#3B82F6';
      opacity = yRatio * 0.35;
    } else if (translateX.value > 0) {
      backgroundColor = '#22C55E';
      opacity = xRatio * 0.35;
    } else if (translateX.value < 0) {
      backgroundColor = '#EF4444';
      opacity = xRatio * 0.35;
    }

    return { backgroundColor, opacity } as ViewStyle;
  });

  const card2Style = useAnimatedStyle<ViewStyle>(() => {
    const xRatio = Math.min(1, Math.abs(translateX.value) / SWIPE_X_THRESHOLD);
    const yRatio =
      translateY.value < 0
        ? Math.min(1, Math.abs(translateY.value) / Math.abs(SWIPE_Y_THRESHOLD))
        : 0;
    const ratio = Math.max(xRatio, yRatio);
    const scale = interpolate(ratio, [0, 1], [0.92, 1.0]);
    return { transform: [{ scale }] };
  });

  const card3Style = useAnimatedStyle<ViewStyle>(() => {
    const xRatio = Math.min(1, Math.abs(translateX.value) / SWIPE_X_THRESHOLD);
    const yRatio =
      translateY.value < 0
        ? Math.min(1, Math.abs(translateY.value) / Math.abs(SWIPE_Y_THRESHOLD))
        : 0;
    const ratio = Math.max(xRatio, yRatio);
    const scale = interpolate(ratio, [0, 1], [0.84, 0.92]);
    return { transform: [{ scale }] };
  });

  return {
    gesture,
    topCardStyle,
    tintStyle,
    card2Style,
    card3Style,
    hintOpacities: { right: hintRight, left: hintLeft, up: hintUp },
  };
}
