import React, { useEffect } from 'react';
import { View, Text, Pressable, Modal, SafeAreaView } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import type { BoardCard } from '@/src/types/board';
import { PassageCardContent } from './cards/PassageCardContent';
import { DevotionalCardContent } from './cards/DevotionalCardContent';
import { PrayerCardContent } from './cards/PrayerCardContent';
import { SongCardContent } from './cards/SongCardContent';

export interface BubbleExpandedProps {
  card: BoardCard;
  onClose: () => void;
}

const SPRING_CONFIG = { damping: 20, stiffness: 250, mass: 0.9 };

function CardContentSwitch({ card }: { card: BoardCard }) {
  switch (card.type) {
    case 'passage':
      return (
        <PassageCardContent
          payload={card.payload as import('@/src/types/board').PassagePayload}
        />
      );
    case 'devotional':
      return (
        <DevotionalCardContent
          payload={card.payload as import('@/src/types/board').DevotionalPayload}
        />
      );
    case 'prayer':
      return (
        <PrayerCardContent
          payload={card.payload as import('@/src/types/board').PrayerPayload}
        />
      );
    case 'song':
      return (
        <SongCardContent
          payload={card.payload as import('@/src/types/board').SongPayload}
        />
      );
  }
}

export function BubbleExpanded({ card, onClose }: BubbleExpandedProps) {
  const scale = useSharedValue(0.7);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1.0, SPRING_CONFIG);
    opacity.value = withSpring(1, { damping: 20, stiffness: 300 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Modal
      transparent
      animationType="none"
      visible
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {/* Backdrop */}
      <Pressable
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.55)',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
        }}
        accessibilityLabel="Close card"
      >
        <Animated.View
          style={[
            {
              width: '100%',
              maxHeight: '85%',
              borderRadius: 24,
              overflow: 'hidden',
              backgroundColor: '#FFFFFF',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.25,
              shadowRadius: 24,
              elevation: 20,
            },
            animatedStyle,
          ]}
        >
          {/* Stop propagation so tapping inside doesn't close */}
          <Pressable onPress={(e) => e.stopPropagation()} style={{ flex: 1 }}>
            <SafeAreaView style={{ flex: 1 }}>
              {/* Header */}
              <View className="flex-row items-center justify-between px-5 pt-4 pb-2">
                <Text className="text-gray-400 text-xs uppercase tracking-widest font-semibold">
                  {card.type}
                </Text>
                <Pressable
                  onPress={onClose}
                  className="w-8 h-8 rounded-full bg-gray-100 items-center justify-center active:bg-gray-200"
                  accessibilityRole="button"
                  accessibilityLabel="Close"
                  hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                  <Text className="text-gray-600 text-base font-bold">✕</Text>
                </Pressable>
              </View>

              {/* Card content */}
              <View className="flex-1 px-4 pb-4">
                <CardContentSwitch card={card} />
              </View>
            </SafeAreaView>
          </Pressable>
        </Animated.View>
      </Pressable>
    </Modal>
  );
}
