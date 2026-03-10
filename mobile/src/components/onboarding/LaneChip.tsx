import { Pressable, Text, View } from 'react-native';

import type { Lane } from '@/src/types/onboarding';

export interface LaneChipProps {
  lane: Lane;
  isSelected: boolean;
  onToggle: () => void;
}

export function LaneChip({ lane, isSelected, onToggle }: LaneChipProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: isSelected }}
      accessibilityLabel={lane.name}
      onPress={onToggle}
      className={[
        'flex-row items-center gap-1.5 rounded-full px-3 py-2 m-1 active:opacity-70',
        isSelected
          ? 'bg-indigo-100 border border-indigo-300 dark:bg-indigo-900 dark:border-indigo-600'
          : 'bg-white border border-neutral-200 dark:bg-neutral-800 dark:border-neutral-600',
      ].join(' ')}>
      <Text className="text-base">{lane.emoji}</Text>
      <Text
        className={[
          'text-sm font-medium',
          isSelected
            ? 'text-indigo-700 dark:text-indigo-300'
            : 'text-neutral-700 dark:text-neutral-300',
        ].join(' ')}>
        {lane.name}
      </Text>
      {isSelected && (
        <View className="ml-0.5 h-4 w-4 items-center justify-center rounded-full bg-indigo-500 dark:bg-indigo-400">
          <Text className="text-[10px] font-bold text-white">✓</Text>
        </View>
      )}
    </Pressable>
  );
}
