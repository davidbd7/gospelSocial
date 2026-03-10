import { ActivityIndicator, Text, View } from 'react-native';

interface LoadingScreenProps {
  title?: string;
}

export default function LoadingScreen({ title }: LoadingScreenProps) {
  return (
    <View className="flex-1 items-center justify-center bg-white px-6 dark:bg-black">
      <ActivityIndicator />
      <Text className="mt-4 text-sm text-neutral-700 dark:text-neutral-300">{title ?? 'Loading…'}</Text>
    </View>
  );
}

