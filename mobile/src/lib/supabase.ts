import 'react-native-url-polyfill/auto';

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';

import { getEnv } from '@/src/lib/env';

type StorageKey = string;

interface AsyncStorageLike {
  getItem: (key: StorageKey) => Promise<string | null>;
  setItem: (key: StorageKey, value: string) => Promise<void>;
  removeItem: (key: StorageKey) => Promise<void>;
}

const secureStoreAdapter: AsyncStorageLike = {
  getItem: async (key: StorageKey): Promise<string | null> => {
    const value = await SecureStore.getItemAsync(key);
    return value ?? null;
  },
  setItem: async (key: StorageKey, value: string): Promise<void> => {
    await SecureStore.setItemAsync(key, value);
  },
  removeItem: async (key: StorageKey): Promise<void> => {
    await SecureStore.deleteItemAsync(key);
  },
};

const env = getEnv();

export const supabase: SupabaseClient = createClient(env.EXPO_PUBLIC_SUPABASE_URL, env.EXPO_PUBLIC_SUPABASE_ANON_KEY, {
  auth: {
    storage: secureStoreAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

