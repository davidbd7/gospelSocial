import React from 'react';
import { Text, View, Pressable } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import type { SharedValue } from 'react-native-reanimated';
import type { PanGesture } from 'react-native-gesture-handler';

import type { BoardCard } from '@/src/types/board';
import { BUBBLE_COLORS } from '@/src/constants/theme';

const CARD_TYPE_ICONS: Record<BoardCard['type'], string> = {
  passage: '📖',
  devotional: '✨',
  prayer: '🙏',
  song: '♪',
};

function getCardPreview(card: BoardCard): string {
  switch (card.type) {
    case 'passage': {
      const p = card.payload as import('@/src/types/board').PassagePayload;
      return p.verseText.slice(0, 60) + (p.verseText.length > 60 ? '…' : '');
    }
    case 'devotional': {
      const d = card.payload as import('@/src/types/board').DevotionalPayload;
      return d.title;
    }
    case 'prayer': {
      const pr = card.payload as import('@/src/types/board').PrayerPayload;
      return pr.prompt.slice(0, 60) + (pr.prompt.length > 60 ? '…' : '');
    }
    case 'song': {
      const s = card.payload as import('@/src/types/board').SongPayload;
      return `${s.title} · ${s.artist}`;
    }
  }
}

export interface BubbleProps {
  card: BoardCard;
  x: SharedValue<number>;
  y: SharedValue<number>;
  scale: SharedValue<number>;
  isDragging: SharedValue<boolean>;
  radius: number;
  gesture: PanGesture;
  expandedId: SharedValue<string | null>;
  onTap: (card: BoardCard) => void;
}

export function Bubble({
  card,
  x,
  y,
  scale,
  isDragging,
  radius,
  gesture,
  onTap,
}: BubbleProps) {
  const colors = BUBBLE_COLORS[card.type];
  const diameter = radius * 2;
  const icon = CARD_TYPE_ICONS[card.type];
  const preview = getCardPreview(card);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: x.value - radius },
      { translateY: y.value - radius },
      { scale: scale.value },
    ],
    opacity: isDragging.value ? 0.95 : 1,
    shadowOpacity: isDragging.value ? 0.3 : 0.12,
    shadowRadius: isDragging.value ? 20 : 8,
    elevation: isDragging.value ? 12 : 4,
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        style={[
          {
            position: 'absolute',
            width: diameter,
            height: diameter,
            borderRadius: radius,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
          },
          animatedStyle,
        ]}
      >
        <Pressable
          onPress={() => onTap(card)}
          style={{ flex: 1, borderRadius: radius, overflow: 'hidden' }}
          accessibilityRole="button"
          accessibilityLabel={`${card.type} card: ${preview}`}
        >
          <LinearGradient
            colors={[colors.from, colors.to]}
            start={{ x: 0.1, y: 0.1 }}
            end={{ x: 0.9, y: 0.9 }}
            style={{ flex: 1, borderRadius: radius, padding: 12, alignItems: 'center', justifyContent: 'center' }}
          >
            {/* Card type icon */}
            <Text style={{ fontSize: 22, marginBottom: 4 }}>{icon}</Text>

            {/* Preview text */}
            <Text
              numberOfLines={3}
              style={{
                color: '#FFFFFF',
                fontSize: radius > 70 ? 11 : 10,
                textAlign: 'center',
                lineHeight: 15,
                fontWeight: '500',
                paddingHorizontal: 4,
              }}
            >
              {preview}
            </Text>

            {/* Why label */}
            <View
              style={{
                marginTop: 6,
                backgroundColor: 'rgba(255,255,255,0.25)',
                borderRadius: 8,
                paddingHorizontal: 6,
                paddingVertical: 2,
              }}
            >
              <Text
                numberOfLines={1}
                style={{
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: 8,
                  textAlign: 'center',
                }}
              >
                {card.whyLabel}
              </Text>
            </View>
          </LinearGradient>
        </Pressable>
      </Animated.View>
    </GestureDetector>
  );
}
