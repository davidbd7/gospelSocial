import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  View,
} from 'react-native';

import { PrimaryButton } from '@/src/components/common/PrimaryButton';
import { useOnboardingStore } from '@/src/store/onboardingStore';

const MAX_CHARS = 300;

export default function OnboardingPromptScreen() {
  const router = useRouter();
  const freeformPrompt = useOnboardingStore((s) => s.freeformPrompt);
  const setFreeformPrompt = useOnboardingStore((s) => s.setFreeformPrompt);
  const completeOnboarding = useOnboardingStore((s) => s.completeOnboarding);

  const [localText, setLocalText] = useState(freeformPrompt);

  const charsLeft = MAX_CHARS - localText.length;

  function handleChange(text: string): void {
    if (text.length <= MAX_CHARS) {
      setLocalText(text);
      setFreeformPrompt(text);
    }
  }

  function handleContinue(): void {
    completeOnboarding();
    router.replace('/(tabs)');
  }

  return (
    <SafeAreaView className="flex-1 bg-[#FEFBF6] dark:bg-neutral-900">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1 px-6">
            {/* Header */}
            <View className="pt-10 pb-8">
              <Text className="mb-3 text-3xl font-bold text-neutral-900 dark:text-neutral-50">
                One last thing
              </Text>
              <Text className="text-base leading-6 text-neutral-500 dark:text-neutral-400">
                What do you want help or clarity with right now? Be as specific or open as you'd like.
              </Text>
            </View>

            {/* Text input */}
            <View className="flex-1">
              <View
                className="flex-1 rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-800"
                style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.06,
                  shadowRadius: 8,
                  elevation: 2,
                }}>
                <TextInput
                  className="flex-1 text-base leading-6 text-neutral-800 dark:text-neutral-100"
                  placeholder="E.g. I'm struggling with anxiety about my future and want peace..."
                  placeholderTextColor="#9CA3AF"
                  multiline
                  textAlignVertical="top"
                  value={localText}
                  onChangeText={handleChange}
                  maxLength={MAX_CHARS}
                  returnKeyType="default"
                  autoFocus
                />
              </View>

              {/* Character counter */}
              <View className="flex-row justify-end pt-2">
                <Text
                  className={[
                    'text-xs',
                    charsLeft < 30
                      ? 'text-rose-500 dark:text-rose-400'
                      : 'text-neutral-400 dark:text-neutral-500',
                  ].join(' ')}>
                  {charsLeft} remaining
                </Text>
              </View>
            </View>

            {/* Continue */}
            <View className="pb-8 pt-4">
              <PrimaryButton title="Complete Setup" onPress={handleContinue} />
              <Text className="mt-3 text-center text-xs text-neutral-400 dark:text-neutral-500">
                You can always update this later in settings
              </Text>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
