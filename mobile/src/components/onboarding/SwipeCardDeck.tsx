import { View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import type { ViewStyle } from 'react-native';
import type { AnimatedStyle } from 'react-native-reanimated';

import { CARD_WIDTH, CARD_HEIGHT } from '@/src/constants/swipeThresholds';
import type { Intensity, PendingSwipe, SwipeDirection, SwipeItem } from '@/src/types/onboarding';
import { useSwipeDeck } from '@/src/hooks/useSwipeDeck';

import { IntensitySelector } from './IntensitySelector';
import { ProgressBar } from './ProgressBar';
import { SwipeCard } from './SwipeCard';
import { SwipeHintLabels } from './SwipeHintLabels';

export interface SwipeCardDeckProps {
  cards: SwipeItem[];
  currentIndex: number;
  pendingSwipe: PendingSwipe | null;
  onSwipeComplete: (direction: SwipeDirection) => void;
  onIntensitySelect: (intensity: Intensity) => void;
  onIntensitySkip: () => void;
}

const EMPTY_ANIMATED_STYLE: AnimatedStyle<ViewStyle> = { opacity: 0, backgroundColor: 'transparent' };

export function SwipeCardDeck({
  cards,
  currentIndex,
  pendingSwipe,
  onSwipeComplete,
  onIntensitySelect,
  onIntensitySkip,
}: SwipeCardDeckProps) {
  const isEnabled = pendingSwipe === null;

  const { gesture, topCardStyle, tintStyle, card2Style, card3Style, hintOpacities } =
    useSwipeDeck({ onSwipeComplete, isEnabled });

  const topCard = cards[currentIndex];
  const card2 = cards[currentIndex + 1];
  const card3 = cards[currentIndex + 2];

  return (
    <View className="flex-1">
      {/* Progress */}
      <View className="pb-6 pt-4">
        <ProgressBar total={cards.length} current={currentIndex} />
      </View>

      {/* Card stack */}
      <View
        style={{ width: CARD_WIDTH, height: CARD_HEIGHT, alignSelf: 'center' }}
        className="relative">
        {/* Card 3 (back) */}
        {card3 && (
          <SwipeCard
            item={card3}
            animatedStyle={card3Style}
            tintStyle={EMPTY_ANIMATED_STYLE}
            isTopCard={false}
          />
        )}

        {/* Card 2 (middle) */}
        {card2 && (
          <SwipeCard
            item={card2}
            animatedStyle={card2Style}
            tintStyle={EMPTY_ANIMATED_STYLE}
            isTopCard={false}
          />
        )}

        {/* Top card (interactive) */}
        {topCard && (
          <GestureDetector gesture={gesture}>
            <View style={{ position: 'absolute', width: CARD_WIDTH, height: CARD_HEIGHT }}>
              <SwipeCard
                item={topCard}
                animatedStyle={topCardStyle}
                tintStyle={tintStyle}
                isTopCard
              />
              <SwipeHintLabels hintOpacities={hintOpacities} />
            </View>
          </GestureDetector>
        )}
      </View>

      {/* Intensity overlay */}
      {pendingSwipe !== null && (
        <IntensitySelector onSelect={onIntensitySelect} onSkip={onIntensitySkip} />
      )}
    </View>
  );
}
