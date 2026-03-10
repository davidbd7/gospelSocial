import { useMemo, useState } from 'react';
import { Link } from 'expo-router';
import { Text, View } from 'react-native';

import { signIn } from '@/src/lib/api/auth';
import { PrimaryButton } from '@/src/components/common/PrimaryButton';
import { TextField } from '@/src/components/common/TextField';

export default function SignInScreen() {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isValid = useMemo(() => email.includes('@') && password.length >= 8, [email, password]);

  const onSubmit = async (): Promise<void> => {
    setErrorMessage(null);
    setIsSubmitting(true);
    try {
      await signIn({ email, password });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Sign in failed';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className="flex-1 bg-white px-5 pt-10 dark:bg-black">
      <Text className="text-3xl font-semibold text-black dark:text-white">Welcome back</Text>
      <Text className="mt-2 text-base text-neutral-700 dark:text-neutral-300">
        Sign in to keep your board, saves, and settings in sync.
      </Text>

      <View className="mt-8 gap-4">
        <TextField
          label="Email"
          value={email}
          placeholder="you@example.com"
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextField
          label="Password"
          value={password}
          placeholder="Minimum 8 characters"
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
        />

        {errorMessage ? (
          <Text className="text-sm text-red-600 dark:text-red-400">{errorMessage}</Text>
        ) : null}

        <PrimaryButton title={isSubmitting ? 'Signing in…' : 'Sign in'} isDisabled={!isValid || isSubmitting} onPress={onSubmit} />

        <Text className="text-sm text-neutral-700 dark:text-neutral-300">
          New here?{' '}
          <Link href="/(auth)/sign-up" className="font-semibold text-black dark:text-white">
            Create an account
          </Link>
        </Text>
      </View>
    </View>
  );
}

