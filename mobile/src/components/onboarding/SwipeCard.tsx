import { Text, View } from 'react-native';
import Animated, { type AnimatedStyle } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';

import { CARD_WIDTH, CARD_HEIGHT } from '@/src/constants/swipeThresholds';
import { LANES } from '@/src/constants/lanes';
import type { SwipeItem } from '@/src/types/onboarding';

export interface SwipeCardProps {
  item: SwipeItem;
  animatedStyle: AnimatedStyle<ViewStyle>;
  tintStyle: AnimatedStyle<ViewStyle>;
  isTopCard: boolean;
}

export function SwipeCard({ item, animatedStyle, tintStyle, isTopCard }: SwipeCardProps) {
  const lane = LANES.find((l) => l.id === item.laneId);

  return (
    <Animated.View
      style={[
        {
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
          borderRadius: 24,
          backgroundColor: '#FFFFFF',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.12,
          shadowRadius: 24,
          elevation: 8,
          overflow: 'hidden',
          position: 'absolute',
        },
        animatedStyle,
      ]}>
      {/* Lane badge */}
      <View className="absolute left-5 top-5 flex-row items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 dark:bg-indigo-950">
        {lane && <Text className="text-sm">{lane.emoji}</Text>}
        <Text className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          {lane?.name ?? item.laneId}
        </Text>
      </View>

      {/* Statement text */}
      <View className="flex-1 items-center justify-center px-8">
        <Text className="text-center text-xl font-semibold leading-8 text-neutral-800 dark:text-neutral-100">
          {item.text}
        </Text>
      </View>

      {/* Bottom hint */}
      {isTopCard && (
        <View className="absolute bottom-6 left-0 right-0 items-center">
          <Text className="text-xs text-neutral-400 dark:text-neutral-500">
            Swipe to respond
          </Text>
        </View>
      )}

      {/* Tint overlay — driven by parent animated style */}
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: 24,
          },
          tintStyle,
        ]}
      />
    </Animated.View>
  );
}
