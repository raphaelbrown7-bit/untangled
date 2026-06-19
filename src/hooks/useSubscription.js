import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';

export function useSubscription() {
  const [tier, setTier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    base44.auth.me()
      .then(user => {
        if (user && user.email) {
          setIsLoggedIn(true);
          setTier(user?.subscription_tier || 'free');
        } else {
          setIsLoggedIn(false);
          setTier('free');
        }
      })
      .catch(() => {
        setIsLoggedIn(false);
        setTier('free');
      })
      .finally(() => setLoading(false));
  }, []);

  const isPro = tier === 'pro';
  const isFree = tier === 'free';

  return { tier, isPro, isFree, loading, isLoggedIn };
}