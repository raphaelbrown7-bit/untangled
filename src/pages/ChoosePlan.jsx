import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Check } from 'lucide-react';

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';

const FREE_FEATURES = [
  '3 preview lessons',
  'Core crypto concepts',
  'Clear learning path',
  'Market orientation overview',
];

const PRO_FEATURES = [
  'All 12 lessons unlocked',
  'Full Ask Untangled AI — unlimited',
  'Wave GPS live dashboard',
  'Signal vs Noise tool',
  'Profit planning toolkit',
  'Weekly intelligence briefings',
  'Priority content updates',
];

export default function ChoosePlan() {
  const navigate = useNavigate();

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const isPro = user?.subscription_tier === 'pro';
  const isFree = user && !isPro;

  return (
    <div style={{ minHeight: '100vh', background: '#0d0d1a', fontFamily: ff, color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 20px', position: 'relative', overflow: 'hidden' }}>

      {/* Ambient glows */}
      <div style={{ position: 'fixed', top: '-20%', left: '-10%', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(100,60,220,0.08) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', bottom: '-15%', right: '-10%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 780 }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.55rem', marginBottom: '1.25rem' }}>
            <div style={{ width: 32, height: 32, borderRadius: '0.6rem', background: 'linear-gradient(135deg,#8C5AFF,#5a2fd4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 18px rgba(140,90,255,0.4)' }}>
              <span style={{ fontSize: '0.85rem', color: 'white', fontWeight: 800 }}>✦</span>
            </div>
            <span style={{ fontSize: '0.95rem', fontWeight: 800, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.9)', textTransform: 'uppercase' }}>UNTANGLED</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: 900, color: 'white', margin: '0 0 0.75rem', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
            Choose your path
          </h1>
          <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.42)', margin: 0, maxWidth: 420, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6 }}>
            Build real crypto clarity — at the pace that's right for you.
          </p>
        </motion.div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>

          {/* Free Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ background: 'rgba(12,10,28,0.85)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: '1.35rem', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <div>
              <div style={{ display: 'inline-block', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.7)', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 999, padding: '0.25rem 0.75rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
                Free — Awareness
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white', margin: '0 0 0.5rem' }}>Free</h2>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.42)', margin: 0, lineHeight: 1.6 }}>
                Start understanding crypto without the noise.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', flex: 1 }}>
              {FREE_FEATURES.map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Check size={10} color="#a78bfa" />
                  </div>
                  <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)' }}>{f}</span>
                </div>
              ))}
            </div>

            {isFree ? (
              <button disabled style={{ width: '100%', padding: '0.85rem', borderRadius: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: 600, cursor: 'not-allowed' }}>
                Your Current Plan
              </button>
            ) : (
              <button
                onClick={() => navigate('/FreeAwareness')}
                style={{ width: '100%', padding: '0.85rem', borderRadius: '0.75rem', background: 'transparent', border: '1px solid rgba(139,92,246,0.4)', color: '#a78bfa', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s' }}
              >
                Start Free
              </button>
            )}
          </motion.div>

          {/* Pro Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{ background: 'rgba(12,10,28,0.92)', border: '2px solid rgba(139,92,246,0.55)', borderRadius: '1.35rem', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', overflow: 'hidden', boxShadow: '0 0 60px rgba(139,92,246,0.18)' }}
          >
            {/* Glow behind card */}
            <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />

            {/* Recommended badge */}
            <div style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.1em', color: '#8b5cf6', background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.35)', borderRadius: 999, padding: '0.25rem 0.7rem', textTransform: 'uppercase' }}>
              Recommended
            </div>

            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'inline-block', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.1em', color: '#a78bfa', background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.35)', borderRadius: 999, padding: '0.25rem 0.75rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
                Pro — Navigation
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white', margin: '0 0 0.5rem' }}>Pro</h2>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.42)', margin: 0, lineHeight: 1.6 }}>
                Learn to move, position, and decide calmly inside markets.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', flex: 1, position: 'relative', zIndex: 1 }}>
              {PRO_FEATURES.map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Check size={10} color="#c4b5fd" />
                  </div>
                  <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.78)' }}>{f}</span>
                </div>
              ))}
            </div>

            <div style={{ position: 'relative', zIndex: 1 }}>
              {isPro ? (
                <button disabled style={{ width: '100%', padding: '0.85rem', borderRadius: '0.75rem', background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.3)', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', fontWeight: 600, cursor: 'not-allowed' }}>
                  Your Current Plan ✓
                </button>
              ) : (
                <button
                  onClick={() => base44.auth.redirectToLogin(window.location.pathname)}
                  style={{ width: '100%', padding: '0.85rem', borderRadius: '0.75rem', background: 'linear-gradient(135deg,#7c3aed,#5b21b6)', border: '1px solid rgba(167,139,250,0.4)', color: 'white', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 24px rgba(124,58,237,0.4)', transition: 'all 0.15s' }}
                >
                  Get Pro Access →
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ textAlign: 'center', fontSize: '0.82rem', color: 'rgba(255,255,255,0.3)', margin: 0, lineHeight: 1.7 }}
        >
          Questions are welcome. Sign in to use Ask Untangled and save your conversations.
        </motion.p>
      </div>
    </div>
  );
}
