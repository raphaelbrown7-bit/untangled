import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSubscription } from '@/hooks/useSubscription';
import { motion } from 'framer-motion';
import { Lock, Zap } from 'lucide-react';

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';

export default function ProGate({ children, feature = 'This content' }) {
  const { isPro, loading } = useSubscription();
  const [timedOut, setTimedOut] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), 3000);
    return () => clearTimeout(t);
  }, []);

  // Still loading but not timed out — show nothing briefly
  if (loading && !timedOut) return (
    <div style={{ padding: '2rem', textAlign: 'center', fontFamily: ff, color: 'rgba(255,255,255,0.2)', fontSize: '0.8rem' }}>
      Loading...
    </div>
  );

  // Logged out or free user — show upgrade gate
  if (!isPro) return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        borderRadius: '1.1rem',
        background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(109,40,217,0.06))',
        border: '1px solid rgba(139,92,246,0.25)',
        padding: '2rem 1.5rem',
        textAlign: 'center',
        fontFamily: ff,
      }}
    >
      <div style={{
        width: 48, height: 48, borderRadius: '50%',
        background: 'rgba(139,92,246,0.15)',
        border: '1px solid rgba(139,92,246,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 1rem',
      }}>
        <Lock size={20} color="#a78bfa" />
      </div>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'white', margin: '0 0 0.4rem' }}>
        {feature} is for Pro members
      </h3>
      <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)', margin: '0 0 1.25rem', lineHeight: 1.6 }}>
        Upgrade to Untangled Pro to unlock this and all premium content.
      </p>
      <motion.button
        whileHover={{ scale: 1.03, boxShadow: '0 0 24px rgba(139,92,246,0.5)' }}
        whileTap={{ scale: 0.97 }}
        onClick={() => navigate('/ChoosePlan')}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
          padding: '0.7rem 1.4rem', borderRadius: '0.75rem',
          background: 'linear-gradient(135deg,#7c3aed,#5b21b6)',
          border: '1px solid rgba(167,139,250,0.4)',
          cursor: 'pointer', fontSize: '0.85rem', fontWeight: 700,
          color: 'white', boxShadow: '0 0 20px rgba(139,92,246,0.35)',
        }}
      >
        <Zap size={15} /> Upgrade to Pro
      </motion.button>
    </motion.div>
  );

  return children;
}

export function ProBadge() {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '2px 7px', borderRadius: '0.4rem',
      background: 'linear-gradient(135deg,#7c3aed,#5b21b6)',
      fontSize: '0.62rem', fontWeight: 800, color: 'white',
      letterSpacing: '0.06em', fontFamily: ff,
    }}>PRO</span>
  );
}