import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';

const AuthContext = createContext({ userId: '', ready: false });
export const useAppAuth = () => useContext(AuthContext);
export function AppAuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState({ userId: '', ready: false });
  const queryClient = useQueryClient();
  const router = useRouter();
  useEffect(() => {
    let active = true;
    void supabase.auth.getUser().then(({ data }) => { if (active) setAuth({ userId: data.user?.id ?? '', ready: true }); });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event !== 'SIGNED_IN' && event !== 'SIGNED_OUT' && event !== 'USER_UPDATED') return;
      setAuth({ userId: session?.user.id ?? '', ready: true });
      void router.invalidate();
      if (event !== 'SIGNED_OUT') void queryClient.invalidateQueries();
    });
    return () => { active = false; data.subscription.unsubscribe(); };
  }, [queryClient, router]);
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}