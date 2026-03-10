import * as Sentry from '@sentry/react-native';

import { getEnv } from '@/src/lib/env';

export function initSentry(): void {
  const env = getEnv();
  const dsn = env.EXPO_PUBLIC_SENTRY_DSN;
  if (!dsn) return;

  Sentry.init({
    dsn,
    enableNative: true,
  });
}

