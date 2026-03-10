import { Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-white px-5 pt-6 dark:bg-black">
      <Text className="text-2xl font-semibold text-black dark:text-white">Home</Text>
      <Text className="mt-2 text-base text-neutral-700 dark:text-neutral-300">
        Your personalized board will appear here after onboarding.
      </Text>
    </View>
  );
}

