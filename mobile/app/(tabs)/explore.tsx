import { Text, View } from 'react-native';

export default function ExploreRoute() {
  return (
    <View className="flex-1 items-center justify-center bg-white px-5 dark:bg-neutral-900">
      <Text className="text-2xl font-semibold text-neutral-800 dark:text-white">Explore</Text>
      <Text className="mt-2 text-center text-base text-neutral-500 dark:text-neutral-400">
        Discover trending cards and find people to follow. Coming soon.
      </Text>
    </View>
  );
}
