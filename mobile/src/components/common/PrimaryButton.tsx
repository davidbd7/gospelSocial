import { Pressable, Text, type PressableProps } from 'react-native';

interface PrimaryButtonProps extends Omit<PressableProps, 'children'> {
  title: string;
  isDisabled?: boolean;
}

export function PrimaryButton({ title, isDisabled, ...props }: PrimaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      className={[
        'h-12 items-center justify-center rounded-xl bg-black dark:bg-white',
        isDisabled ? 'opacity-40' : 'active:opacity-80',
      ].join(' ')}
      disabled={isDisabled}
      {...props}>
      <Text className="text-base font-semibold text-white dark:text-black">{title}</Text>
    </Pressable>
  );
}

