import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';

import { PrimaryButton } from '@/src/components/common/PrimaryButton';
import { LaneGrid } from '@/src/components/onboarding/LaneGrid';
import { useOnboardingCards } from '@/src/hooks/useOnboardingCards';
import { useOnboardingStore } from '@/src/store/onboardingStore';

const MIN_LANES = 3;

export default function LaneSelectScreen() {
  const router = useRouter();
  const selectedLaneIds = useOnboardingStore((s) => s.selectedLaneIds);
  const toggleLane = useOnboardingStore((s) => s.toggleLane);
  const hydrateCards = useOnboardingStore((s) => s.hydrateCards);

  const cards = useOnboardingCards(selectedLaneIds);

  const canContinue = selectedLaneIds.length >= MIN_LANES;

  function handleContinue(): void {
    if (!canContinue) return;
    hydrateCards(cards);
    router.push('/onboarding/swipe-deck');
  }

  return (
    <SafeAreaView className="flex-1 bg-[#FEFBF6] dark:bg-neutral-900">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View className="px-6 pb-4 pt-10">
          <Text className="mb-2 text-3xl font-bold text-neutral-900 dark:text-neutral-50">
            What's on your heart?
          </Text>
          <Text className="text-base leading-6 text-neutral-500 dark:text-neutral-400">
            Select 3–5 areas you'd like to explore. We'll personalize your experience around them.
          </Text>
        </View>

        {/* Selection counter */}
        <View className="px-6 pb-4">
          <View className="flex-row items-center gap-2">
            <View
              className={[
                'rounded-full px-3 py-1',
                selectedLaneIds.length >= MIN_LANES
                  ? 'bg-indigo-100 dark:bg-indigo-900'
                  : 'bg-neutral-100 dark:bg-neutral-800',
              ].join(' ')}>
              <Text
                className={[
                  'text-sm font-semibold',
                  selectedLaneIds.length >= MIN_LANES
                    ? 'text-indigo-700 dark:text-indigo-300'
                    : 'text-neutral-500 dark:text-neutral-400',
                ].join(' ')}>
                {selectedLaneIds.length} / 5 selected
              </Text>
            </View>
            {!canContinue && (
              <Text className="text-xs text-neutral-400 dark:text-neutral-500">
                Choose at least {MIN_LANES}
              </Text>
            )}
          </View>
        </View>

        {/* Lane grid */}
        <View className="flex-1 px-2 pb-6">
          <LaneGrid selectedLaneIds={selectedLaneIds} onToggleLane={toggleLane} />
        </View>
      </ScrollView>

      {/* Continue button */}
      <View className="border-t border-neutral-100 px-6 pb-8 pt-4 dark:border-neutral-800">
        <PrimaryButton
          title="Continue"
          isDisabled={!canContinue}
          onPress={handleContinue}
        />
      </View>
    </SafeAreaView>
  );
}
