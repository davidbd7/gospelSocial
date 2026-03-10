import React, { useMemo, useState, useCallback, useEffect } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';

import type { BoardCard } from '@/src/types/board';
import { getBubbleRadius } from '../engine/bubbleSizes';
import { packBubbles } from '../engine/packingLayout';
import { useBubbleDrag } from '../gestures/useBubbleDrag';
import { Bubble } from './Bubble';

export interface BubbleCanvasProps {
  cards: BoardCard[];
  expandedId: SharedValue<string | null>;
  onExpandCard: (card: BoardCard) => void;
}

interface BubbleInstance {
  card: BoardCard;
  radius: number;
  initialX: number;
  initialY: number;
  index: number;
}

function BubbleWithDrag({
  instance,
  bubblesShared,
  expandedId,
  onExpandCard,
  onPositionsUpdate,
}: {
  instance: BubbleInstance;
  bubblesShared: SharedValue<{ x: number; y: number; radius: number }[]>;
  expandedId: SharedValue<string | null>;
  onExpandCard: (card: BoardCard) => void;
  onPositionsUpdate: (positions: { x: number; y: number }[]) => void;
}) {
  const { gesture, x, y, scale, isDragging } = useBubbleDrag({
    initialX: instance.initialX,
    initialY: instance.initialY,
    bubbleIndex: instance.index,
    bubblesShared,
    onNeighborsMoved: onPositionsUpdate,
  });

  return (
    <Bubble
      card={instance.card}
      x={x}
      y={y}
      scale={scale}
      isDragging={isDragging}
      radius={instance.radius}
      gesture={gesture}
      expandedId={expandedId}
      onTap={onExpandCard}
    />
  );
}

export function BubbleCanvas({ cards, expandedId, onExpandCard }: BubbleCanvasProps) {
  const { width: screenWidth } = useWindowDimensions();
  const canvasWidth = screenWidth;

  const radii = useMemo(() => cards.map(getBubbleRadius), [cards]);

  const initialPositions = useMemo(
    () => packBubbles(radii, canvasWidth),
    [radii, canvasWidth]
  );

  const canvasHeight = useMemo(() => {
    if (initialPositions.length === 0) return 400;
    let maxY = 0;
    initialPositions.forEach((pos, i) => {
      const bottom = pos.y + radii[i] + 20;
      if (bottom > maxY) maxY = bottom;
    });
    return Math.max(maxY, 400);
  }, [initialPositions, radii]);

  const [dynamicPositions, setDynamicPositions] = useState<{ x: number; y: number }[]>(
    initialPositions
  );

  const bubbleStates = useMemo(
    () =>
      cards.map((_, i) => ({
        x: dynamicPositions[i]?.x ?? initialPositions[i]?.x ?? 0,
        y: dynamicPositions[i]?.y ?? initialPositions[i]?.y ?? 0,
        radius: radii[i],
      })),
    [cards, dynamicPositions, initialPositions, radii]
  );

  // SharedValue for worklet access — keeps bubble positions on the UI thread
  const bubblesShared = useSharedValue(bubbleStates);
  useEffect(() => {
    bubblesShared.value = bubbleStates;
  }, [bubbleStates, bubblesShared]);

  const instances: BubbleInstance[] = useMemo(
    () =>
      cards.map((card, i) => ({
        card,
        radius: radii[i],
        initialX: initialPositions[i]?.x ?? 0,
        initialY: initialPositions[i]?.y ?? 0,
        index: i,
      })),
    [cards, radii, initialPositions]
  );

  const handlePositionsUpdate = useCallback(
    (positions: { x: number; y: number }[]) => {
      setDynamicPositions(positions);
    },
    []
  );

  return (
    <View style={{ width: canvasWidth, height: canvasHeight }}>
      {instances.map((instance) => (
        <BubbleWithDrag
          key={instance.card.id}
          instance={instance}
          bubblesShared={bubblesShared}
          expandedId={expandedId}
          onExpandCard={onExpandCard}
          onPositionsUpdate={handlePositionsUpdate}
        />
      ))}
    </View>
  );
}
