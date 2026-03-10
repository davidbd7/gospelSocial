import { create } from 'zustand';

import type { Session, User } from '@supabase/supabase-js';

interface AuthState {
  session: Session | null;
  user: User | null;
  isInitializing: boolean;
  setSession: (session: Session | null) => void;
  setInitializing: (isInitializing: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  isInitializing: true,
  setSession: (session: Session | null): void =>
    set(() => ({
      session,
      user: session?.user ?? null,
    })),
  setInitializing: (isInitializing: boolean): void => set(() => ({ isInitializing })),
}));

