import { useState } from 'react';
import { Link } from 'expo-router';
import { Text, View } from 'react-native';

import { PrimaryButton } from '@/src/components/common/PrimaryButton';
import { signOut } from '@/src/lib/api/auth';
import { useAuthStore } from '@/src/store/authStore';

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const [isSigningOut, setIsSigningOut] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onSignOut = async (): Promise<void> => {
    setErrorMessage(null);
    setIsSigningOut(true);
    try {
      await signOut();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Sign out failed';
      setErrorMessage(message);
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <View className="flex-1 bg-white px-5 pt-6 dark:bg-black">
      <Text className="text-2xl font-semibold text-black dark:text-white">Profile</Text>
      {user ? (
        <View className="mt-4 gap-4">
          <Text className="text-base text-neutral-700 dark:text-neutral-300">Signed in as {user.email ?? 'your account'}.</Text>
          {errorMessage ? <Text className="text-sm text-red-600 dark:text-red-400">{errorMessage}</Text> : null}
          <PrimaryButton title={isSigningOut ? 'Signing out…' : 'Sign out'} isDisabled={isSigningOut} onPress={onSignOut} />
        </View>
      ) : (
        <View className="mt-4 gap-4">
          <Text className="text-base text-neutral-700 dark:text-neutral-300">
            Sign in to save your preferences and keep your board in sync across devices.
          </Text>
          <Link href="/(auth)/sign-in" asChild>
            <PrimaryButton title="Sign in" />
          </Link>
          <Link href="/(auth)/sign-up" asChild>
            <PrimaryButton title="Create account" />
          </Link>
        </View>
      )}
    </View>
  );
}

