import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { SafeAreaView, Text, View } from 'react-native';

import { SwipeCardDeck } from '@/src/components/onboarding/SwipeCardDeck';
import { useOnboardingStore } from '@/src/store/onboardingStore';
import type { Intensity, SwipeDirection } from '@/src/types/onboarding';

export default function SwipeDeckScreen() {
  const router = useRouter();

  const cards = useOnboardingStore((s) => s.cards);
  const currentIndex = useOnboardingStore((s) => s.currentIndex);
  const pendingSwipe = useOnboardingStore((s) => s.pendingSwipe);
  const recordSwipe = useOnboardingStore((s) => s.recordSwipe);
  const recordIntensity = useOnboardingStore((s) => s.recordIntensity);
  const skipIntensity = useOnboardingStore((s) => s.skipIntensity);

  const isDone = currentIndex >= cards.length && cards.length > 0;

  useEffect(() => {
    if (isDone) {
      router.replace('/onboarding/prompt');
    }
  }, [isDone, router]);

  function handleSwipeComplete(direction: SwipeDirection): void {
    recordSwipe(direction);
  }

  function handleIntensitySelect(intensity: Intensity): void {
    recordIntensity(intensity);
  }

  function handleIntensitySkip(): void {
    skipIntensity();
  }

  if (cards.length === 0) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-[#FEFBF6] dark:bg-neutral-900">
        <Text className="text-neutral-400 dark:text-neutral-500">No cards to show.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#FEFBF6] dark:bg-neutral-900">
      <View className="px-6 pb-2 pt-6">
        <Text className="text-2xl font-bold text-neutral-800 dark:text-neutral-100">
          Does this relate?
        </Text>
        <Text className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Swipe right if it resonates, left if not, up if you're curious
        </Text>
      </View>

      <SwipeCardDeck
        cards={cards}
        currentIndex={currentIndex}
        pendingSwipe={pendingSwipe}
        onSwipeComplete={handleSwipeComplete}
        onIntensitySelect={handleIntensitySelect}
        onIntensitySkip={handleIntensitySkip}
      />
    </SafeAreaView>
  );
}
