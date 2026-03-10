import { Text, TextInput, View } from 'react-native';

interface TextFieldProps {
  label: string;
  value: string;
  placeholder?: string;
  onChangeText: (next: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

export function TextField({
  label,
  value,
  placeholder,
  onChangeText,
  secureTextEntry,
  keyboardType,
  autoCapitalize,
}: TextFieldProps) {
  return (
    <View className="gap-2">
      <Text className="text-sm font-medium text-neutral-800 dark:text-neutral-200">{label}</Text>
      <TextInput
        className="h-12 rounded-xl border border-neutral-200 bg-white px-4 text-base text-black dark:border-neutral-800 dark:bg-black dark:text-white"
        value={value}
        placeholder={placeholder}
        placeholderTextColor="#8A8A8A"
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
      />
    </View>
  );
}

