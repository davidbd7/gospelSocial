import { Text, View } from 'react-native';

export default function FeedRoute() {
  return (
    <View className="flex-1 items-center justify-center bg-white px-5 dark:bg-neutral-900">
      <Text className="text-2xl font-semibold text-neutral-800 dark:text-white">Feed</Text>
      <Text className="mt-2 text-center text-base text-neutral-500 dark:text-neutral-400">
        See what people you follow are sharing. Coming soon after the social features are built.
      </Text>
    </View>
  );
}
