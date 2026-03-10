import React from 'react';
import { View, Text } from 'react-native';
import type { PrayerPayload } from '@/src/types/board';

export interface PrayerCardContentProps {
  payload: PrayerPayload;
}

export function PrayerCardContent({ payload }: PrayerCardContentProps) {
  return (
    <View className="flex-1 bg-orange-50 rounded-2xl p-5">
      {/* Theme badge */}
      <Text className="text-orange-400 text-xs font-semibold uppercase tracking-widest mb-4">
        {payload.theme}
      </Text>

      {/* Decorative quote mark */}
      <Text className="text-orange-200 text-6xl font-serif leading-none mb-2 -mt-2">
        "
      </Text>

      {/* Prayer prompt text */}
      <Text className="text-gray-800 text-base leading-loose italic flex-1 -mt-4">
        {payload.prompt}
      </Text>

      {/* Divider */}
      <View className="h-px bg-orange-100 mt-4 mb-4" />

      <Text className="text-orange-400 text-xs text-center">
        Speak this prayer aloud or in your heart
      </Text>
    </View>
  );
}
