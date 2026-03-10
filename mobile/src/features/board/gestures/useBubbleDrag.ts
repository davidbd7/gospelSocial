import { Gesture } from 'react-native-gesture-handler';
import {
  useSharedValue,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import type { PanGesture } from 'react-native-gesture-handler';
import type { SharedValue } from 'react-native-reanimated';

import { repelNeighbors } from '../engine/forceRelaxation';

interface UseBubbleDragOptions {
  initialX: number;
  initialY: number;
  bubbleIndex: number;
  bubblesShared: SharedValue<{ x: number; y: number; radius: number }[]>;
  onNeighborsMoved: (positions: { x: number; y: number }[]) => void;
}

export interface BubbleDragResult {
  gesture: PanGesture;
  x: SharedValue<number>;
  y: SharedValue<number>;
  scale: SharedValue<number>;
  isDragging: SharedValue<boolean>;
}

const SPRING_CONFIG = { damping: 18, stiffness: 200, mass: 0.8 };

export function useBubbleDrag({
  initialX,
  initialY,
  bubbleIndex,
  bubblesShared,
  onNeighborsMoved,
}: UseBubbleDragOptions): BubbleDragResult {
  const x = useSharedValue(initialX);
  const y = useSharedValue(initialY);
  const scale = useSharedValue(1);
  const isDragging = useSharedValue(false);

  const startX = useSharedValue(initialX);
  const startY = useSharedValue(initialY);

  const gesture = Gesture.Pan()
    .activateAfterLongPress(150)
    .onBegin(() => {
      'worklet';
      isDragging.value = true;
      scale.value = withSpring(1.08, SPRING_CONFIG);
      startX.value = x.value;
      startY.value = y.value;
    })
    .onUpdate((event) => {
      'worklet';
      x.value = startX.value + event.translationX;
      y.value = startY.value + event.translationY;

      const bubbles = bubblesShared.value;
      const updated = bubbles.map((b, i) =>
        i === bubbleIndex ? { ...b, x: x.value, y: y.value } : b
      );

      const newPositions = repelNeighbors(updated, bubbleIndex, updated.map((b) => ({ x: b.x, y: b.y })));
      runOnJS(onNeighborsMoved)(newPositions);
    })
    .onEnd(() => {
      'worklet';
      isDragging.value = false;
      scale.value = withSpring(1.0, SPRING_CONFIG);
      x.value = withSpring(x.value, SPRING_CONFIG);
      y.value = withSpring(y.value, SPRING_CONFIG);
    });

  return { gesture, x, y, scale, isDragging };
}
