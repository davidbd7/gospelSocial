import { useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';

import { useAuthStore } from '@/src/store/authStore';
import { useOnboardingStore } from '@/src/store/onboardingStore';

export function useAuthGate(): void {
  const router = useRouter();
  const segments = useSegments();
  const session = useAuthStore((s) => s.session);
  const isInitializing = useAuthStore((s) => s.isInitializing);
  const hasCompletedOnboarding = useOnboardingStore((s) => s.hasCompletedOnboarding);

  useEffect(() => {
    if (isInitializing) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inOnboarding = segments[0] === 'onboarding';

    if (!session && !inAuthGroup) {
      router.replace('/(auth)/sign-in');
      return;
    }

    if (session && inAuthGroup) {
      if (!hasCompletedOnboarding) {
        router.replace('/onboarding/lane-select');
      } else {
        router.replace('/(tabs)');
      }
      return;
    }

    if (session && !hasCompletedOnboarding && !inOnboarding && !inAuthGroup) {
      router.replace('/onboarding/lane-select');
    }
  }, [hasCompletedOnboarding, isInitializing, router, segments, session]);
}
