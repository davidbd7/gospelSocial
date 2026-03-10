import { useEffect } from 'react';

import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/store/authStore';

export function useAuthBootstrap(): void {
  const setSession = useAuthStore((s) => s.setSession);
  const setInitializing = useAuthStore((s) => s.setInitializing);

  useEffect(() => {
    let isMounted = true;

    const bootstrap = async (): Promise<void> => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) throw new Error(`getSession failed: ${error.message}`);
        if (isMounted) setSession(data.session);
      } finally {
        if (isMounted) setInitializing(false);
      }
    };

    void bootstrap();

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => {
      isMounted = false;
      subscription.subscription.unsubscribe();
    };
  }, [setInitializing, setSession]);
}

