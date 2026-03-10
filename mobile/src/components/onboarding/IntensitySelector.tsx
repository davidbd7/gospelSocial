import { Pressable, Text, View } from 'react-native';
import Animated, { FadeIn, SlideInUp, FadeOut, SlideOutDown } from 'react-native-reanimated';

import type { Intensity } from '@/src/types/onboarding';

export interface IntensitySelectorProps {
  onSelect: (intensity: Intensity) => void;
  onSkip: () => void;
}

interface IntensityOption {
  value: Intensity;
  label: string;
  emoji: string;
  className: string;
  textClassName: string;
}

const OPTIONS: IntensityOption[] = [
  {
    value: 'low',
    label: 'A little',
    emoji: '🌱',
    className: 'bg-emerald-50 border border-emerald-200 dark:bg-emerald-950 dark:border-emerald-700',
    textClassName: 'text-emerald-700 dark:text-emerald-300',
  },
  {
    value: 'medium',
    label: 'Somewhat',
    emoji: '🌿',
    className: 'bg-amber-50 border border-amber-200 dark:bg-amber-950 dark:border-amber-700',
    textClassName: 'text-amber-700 dark:text-amber-300',
  },
  {
    value: 'high',
    label: 'Very much',
    emoji: '🔥',
    className: 'bg-rose-50 border border-rose-200 dark:bg-rose-950 dark:border-rose-700',
    textClassName: 'text-rose-700 dark:text-rose-300',
  },
];

export function IntensitySelector({ onSelect, onSkip }: IntensitySelectorProps) {
  return (
    <Animated.View
      entering={FadeIn.duration(200).delay(50)}
      exiting={FadeOut.duration(150)}
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        top: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
      }}>
      <Animated.View
        entering={SlideInUp.springify().damping(20).stiffness(200)}
        exiting={SlideOutDown.duration(200)}
        className="rounded-t-3xl bg-white px-6 pb-10 pt-6 dark:bg-neutral-900">
        {/* Handle bar */}
        <View className="mb-6 self-center h-1 w-10 rounded-full bg-neutral-200 dark:bg-neutral-700" />

        <Text className="mb-1 text-center text-lg font-bold text-neutral-800 dark:text-neutral-100">
          How much does this relate?
        </Text>
        <Text className="mb-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
          This helps us personalize your experience
        </Text>

        <View className="gap-3">
          {OPTIONS.map((option) => (
            <Pressable
              key={option.value}
              accessibilityRole="button"
              accessibilityLabel={option.label}
              onPress={() => onSelect(option.value)}
              className={[
                'flex-row items-center gap-3 rounded-2xl px-5 py-4 active:opacity-70',
                option.className,
              ].join(' ')}>
              <Text className="text-2xl">{option.emoji}</Text>
              <Text className={['text-base font-semibold', option.textClassName].join(' ')}>
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={onSkip}
          className="mt-4 items-center py-3 active:opacity-70">
          <Text className="text-sm text-neutral-400 dark:text-neutral-500">Skip</Text>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}
