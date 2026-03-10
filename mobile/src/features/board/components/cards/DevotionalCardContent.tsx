import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import type { DevotionalPayload } from '@/src/types/board';

export interface DevotionalCardContentProps {
  payload: DevotionalPayload;
}

export function DevotionalCardContent({ payload }: DevotionalCardContentProps) {
  return (
    <ScrollView
      className="flex-1 bg-sky-50 rounded-2xl"
      contentContainerClassName="p-5"
      showsVerticalScrollIndicator={false}
    >
      {/* Passage reference badge */}
      <Text className="text-sky-400 text-xs font-semibold uppercase tracking-widest mb-2">
        {payload.passageReference}
      </Text>

      {/* Title */}
      <Text className="text-gray-900 text-2xl font-bold mb-4">
        {payload.title}
      </Text>

      {/* Body */}
      <Text className="text-gray-700 text-base leading-relaxed mb-6">
        {payload.body}
      </Text>

      {/* Reflection Questions */}
      <View className="mb-6">
        <Text className="text-sky-600 text-sm font-bold uppercase tracking-wide mb-3">
          Reflection Questions
        </Text>
        {payload.reflectionQuestions.map((q, i) => (
          <View key={i} className="flex-row mb-2">
            <Text className="text-sky-400 text-sm font-bold mr-2">{i + 1}.</Text>
            <Text className="text-gray-700 text-sm leading-relaxed flex-1">{q}</Text>
          </View>
        ))}
      </View>

      {/* Prayer Points */}
      <View className="bg-sky-100 rounded-xl p-4">
        <Text className="text-sky-600 text-sm font-bold uppercase tracking-wide mb-3">
          Prayer Points
        </Text>
        {payload.prayerPoints.map((point, i) => (
          <View key={i} className="flex-row mb-2 items-start">
            <Text className="text-sky-400 text-base mr-2">•</Text>
            <Text className="text-gray-700 text-sm leading-relaxed flex-1">{point}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
