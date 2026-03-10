import React, { useEffect } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

import type { BoardCard } from '@/src/types/board';
import { BUBBLE_COLORS } from '@/src/constants/theme';

const BUBBLE_RADIUS = 60;
const BUBBLE_DIAMETER = BUBBLE_RADIUS * 2;

const CARD_TYPE_ICONS: Record<BoardCard['type'], string> = {
  passage: '📖',
  devotional: '✨',
  prayer: '🙏',
  song: '♪',
};

interface TodaysBubbleProps {
  card: BoardCard;
  index: number;
  onPress: (card: BoardCard) => void;
}

function TodaysBubble({ card, index, onPress }: TodaysBubbleProps) {
  const scale = useSharedValue(1);
  const colors = BUBBLE_COLORS[card.type];
  const icon = CARD_TYPE_ICONS[card.type];

  useEffect(() => {
    // Stagger the breathing animation per bubble
    const delay = index * 200;
    const timer = setTimeout(() => {
      scale.value = withRepeat(
        withSequence(
          withTiming(1.03, { duration: 1800, easing: Easing.inOut(Easing.sin) }),
          withTiming(0.97, { duration: 1800, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      );
    }, delay);
    return () => clearTimeout(timer);
  }, [index]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          width: BUBBLE_DIAMETER,
          height: BUBBLE_DIAMETER,
          borderRadius: BUBBLE_RADIUS,
          marginRight: 12,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 4,
        },
        animatedStyle,
      ]}
    >
      <Pressable
        onPress={() => onPress(card)}
        style={{ flex: 1, borderRadius: BUBBLE_RADIUS, overflow: 'hidden' }}
        accessibilityRole="button"
        accessibilityLabel={`Today's ${card.type} card`}
      >
        <LinearGradient
          colors={[colors.from, colors.to]}
          start={{ x: 0.1, y: 0.1 }}
          end={{ x: 0.9, y: 0.9 }}
          style={{
            flex: 1,
            borderRadius: BUBBLE_RADIUS,
            alignItems: 'center',
            justifyContent: 'center',
            padding: 8,
          }}
        >
          <Text style={{ fontSize: 20, marginBottom: 4 }}>{icon}</Text>
          <Text
            numberOfLines={2}
            style={{
              color: '#FFFFFF',
              fontSize: 9,
              textAlign: 'center',
              fontWeight: '600',
            }}
          >
            {card.type.charAt(0).toUpperCase() + card.type.slice(1)}
          </Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

export interface TodaysBoardProps {
  cards: BoardCard[];
  onExpandCard: (card: BoardCard) => void;
}

export function TodaysBoard({ cards, onExpandCard }: TodaysBoardProps) {
  return (
    <View className="mb-4">
      <Text className="text-gray-500 text-xs font-semibold uppercase tracking-widest px-4 mb-3">
        Today's Board
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 4 }}
        scrollEnabled
      >
        {cards.slice(0, 5).map((card, index) => (
          <TodaysBubble
            key={card.id}
            card={card}
            index={index}
            onPress={onExpandCard}
          />
        ))}
      </ScrollView>
    </View>
  );
}
