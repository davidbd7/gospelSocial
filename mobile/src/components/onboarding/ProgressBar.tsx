import { View } from 'react-native';

export interface ProgressBarProps {
  total: number;
  current: number;
}

export function ProgressBar({ total, current }: ProgressBarProps) {
  const dots = Array.from({ length: total }, (_, i) => i);

  if (total <= 20) {
    return (
      <View className="flex-row items-center justify-center gap-1 px-4">
        {dots.map((i) => (
          <View
            key={i}
            className={[
              'rounded-full',
              i < current
                ? 'h-2 w-2 bg-indigo-500 dark:bg-indigo-400'
                : i === current
                  ? 'h-2.5 w-2.5 bg-indigo-400 dark:bg-indigo-500'
                  : 'h-1.5 w-1.5 bg-neutral-200 dark:bg-neutral-700',
            ].join(' ')}
          />
        ))}
      </View>
    );
  }

  // Fallback bar for large decks
  const progress = total > 0 ? current / total : 0;
  return (
    <View className="mx-6 h-1.5 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700">
      <View
        className="h-full rounded-full bg-indigo-500 dark:bg-indigo-400"
        style={{ width: `${progress * 100}%` }}
      />
    </View>
  );
}
