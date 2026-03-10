import React from 'react';
import { View, Text, Pressable } from 'react-native';
import type { PassagePayload } from '@/src/types/board';

export interface PassageCardContentProps {
  payload: PassagePayload;
}

export function PassageCardContent({ payload }: PassageCardContentProps) {
  return (
    <View className="flex-1 bg-violet-50 rounded-2xl p-5">
      {/* Theme line */}
      <Text className="text-violet-400 text-xs font-semibold uppercase tracking-widest mb-3">
        {payload.themeLine}
      </Text>

      {/* Verse text */}
      <Text className="text-gray-800 text-base leading-relaxed font-serif flex-1">
        "{payload.verseText}"
      </Text>

      {/* Reference */}
      <Text className="text-violet-500 text-sm font-semibold mt-4 mb-3">
        — {payload.reference}
      </Text>

      {/* Divider */}
      <View className="h-px bg-violet-100 mb-4" />

      {/* Read full chapter link */}
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`Read full chapter of ${payload.bookName} chapter ${payload.chapter}`}
      >
        <Text className="text-violet-500 text-sm font-medium underline">
          Read full chapter — {payload.bookName} {payload.chapter}
        </Text>
      </Pressable>
    </View>
  );
}
