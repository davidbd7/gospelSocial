import React from 'react';
import { View, Text, Pressable, Linking } from 'react-native';
import type { SongPayload } from '@/src/types/board';

export interface SongCardContentProps {
  payload: SongPayload;
}

export function SongCardContent({ payload }: SongCardContentProps) {
  const handleOpenProvider = () => {
    if (payload.providerUrl) {
      Linking.openURL(payload.providerUrl).catch(() => {
        // Silently fail if unable to open
      });
    }
  };

  return (
    <View className="flex-1 bg-emerald-50 rounded-2xl p-5">
      {/* Label */}
      <Text className="text-emerald-500 text-xs font-semibold uppercase tracking-widest mb-6">
        Worship Song
      </Text>

      {/* Album art placeholder */}
      <View className="w-full aspect-square bg-emerald-100 rounded-2xl mb-6 items-center justify-center">
        <Text className="text-emerald-300 text-6xl">♪</Text>
      </View>

      {/* Track info */}
      <Text className="text-gray-900 text-xl font-bold mb-1">
        {payload.title}
      </Text>
      <Text className="text-gray-600 text-base mb-1">
        {payload.artist}
      </Text>
      {payload.album && (
        <Text className="text-gray-400 text-sm mb-6">
          {payload.album}
        </Text>
      )}

      {/* Open in provider button */}
      {payload.providerUrl && (
        <Pressable
          onPress={handleOpenProvider}
          className="bg-emerald-500 rounded-xl py-3 px-6 items-center active:opacity-80"
          accessibilityRole="button"
          accessibilityLabel={`Open in ${payload.providerName ?? 'music app'}`}
        >
          <Text className="text-white text-sm font-semibold">
            Open in {payload.providerName ?? 'Music App'}
          </Text>
        </Pressable>
      )}
    </View>
  );
}
