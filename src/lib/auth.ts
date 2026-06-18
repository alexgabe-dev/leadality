// A simple auth mock layer. In a real app this uses the supabase auth state.
import { useState, useEffect } from 'react';
import { supabase, isMockMode } from './supabase';

export const useAuth = () => {
  const [user, setUser] = useState<any>(null);
  
  useEffect(() => {
    if (!isMockMode) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        setUser(session?.user ?? null);
      });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
      });

      return () => subscription.unsubscribe();
    } else {
      // Mock user
      setUser({ id: 'mock-user-1', email: 'demo@signalscout.com' });
    }
  }, []);

  const signOut = async () => {
    if (!isMockMode) {
      await supabase.auth.signOut();
    } else {
      // Just mock reload
      window.location.href = '/';
    }
  };

  return { user, signOut };
};
